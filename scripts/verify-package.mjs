import { spawn } from "node:child_process";
import {
  mkdtemp,
  mkdir,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const npmExecPath = process.env.npm_execpath;

if (!npmExecPath) {
  throw new Error("Ejecuta esta verificación con npm run pack:check.");
}

const tempDir = await mkdtemp(path.join(os.tmpdir(), "quickit-ui-package-"));
const packDir = path.join(tempDir, "pack");
const consumersDir = path.join(tempDir, "consumers");

function run(command, args, cwd, { echo = true } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";

    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (echo && stdout) process.stdout.write(stdout);
      if (stderr) process.stderr.write(stderr);

      if (code !== 0) {
        reject(
          new Error(
            `Falló ${path.basename(command)} ${args.join(" ")} (código ${code}).`,
          ),
        );
        return;
      }

      resolve({ stdout, stderr });
    });
  });
}

function runNpm(args, cwd, options) {
  return run(process.execPath, [npmExecPath, ...args], cwd, options);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  await mkdir(packDir, { recursive: true });
  await mkdir(consumersDir, { recursive: true });

  console.log("Construyendo la librería desde un dist limpio...");
  await runNpm(["run", "build"], rootDir);

  console.log("Empaquetando y revisando los archivos publicados...");
  const packResult = await runNpm(
    ["pack", "--json", "--pack-destination", packDir],
    rootDir,
    { echo: false },
  );
  const [packageInfo] = JSON.parse(packResult.stdout);
  const packedFiles = new Set(packageInfo.files.map(({ path: file }) => file));
  const requiredFiles = [
    "dist/quickit-ui.js",
    "dist/quickit-ui.cjs",
    "dist/quickit-ui.d.ts",
    "dist/styles.css",
    "dist/styles.css.d.ts",
  ];

  for (const file of requiredFiles) {
    assert(packedFiles.has(file), `Falta ${file} en el tarball.`);
  }
  assert(
    ![...packedFiles].some(
      (file) =>
        file.endsWith(".map") || file === "dist/quickit-ui.css",
    ),
    "El tarball incluye source maps o el CSS duplicado.",
  );

  const tarballPath = path.join(packDir, packageInfo.filename);
  const tarballStats = await stat(tarballPath);
  console.log(
    `Tarball: ${(tarballStats.size / 1024).toFixed(1)} kB comprimido; ` +
      `${(packageInfo.unpackedSize / 1024).toFixed(1)} kB desempaquetado; ` +
      `${packageInfo.entryCount} archivos.`,
  );

  for (const react of [
    {
      label: "react-18",
      version: "18.3.1",
      typesVersion: "18.3.27",
      domTypesVersion: "18.3.7",
    },
    {
      label: "react-19",
      version: "19.2.4",
      typesVersion: "19.2.14",
      domTypesVersion: "19.2.3",
    },
  ]) {
    const consumerDir = path.join(consumersDir, react.label);
    await mkdir(consumerDir, { recursive: true });
    await writeFile(
      path.join(consumerDir, "package.json"),
      JSON.stringify(
        {
          name: "quickit-ui-package-consumer",
          private: true,
          type: "module",
        },
        null,
        2,
      ),
    );
    console.log(`Instalando el tarball en consumidor ${react.label}...`);
    await runNpm(
      [
        "install",
        "--no-save",
        "--no-package-lock",
        "--ignore-scripts",
        "--no-audit",
        "--no-fund",
        tarballPath,
        `react@${react.version}`,
        `react-dom@${react.version}`,
        `@types/react@${react.typesVersion}`,
        `@types/react-dom@${react.domTypesVersion}`,
        "typescript@6.0.2",
      ],
      consumerDir,
    );

    await writeFile(
      path.join(consumerDir, "verify-esm.mjs"),
      `import { ButtonGroup, ButtonGroupDivider } from "quickit-ui";
if (ButtonGroupDivider !== ButtonGroup.Divider) {
  throw new Error("El alias ESM no coincide con ButtonGroup.Divider.");
}
`,
    );
    await writeFile(
      path.join(consumerDir, "verify-cjs.cjs"),
      `const { ButtonGroup, ButtonGroupDivider } = require("quickit-ui");
if (ButtonGroupDivider !== ButtonGroup.Divider) {
  throw new Error("El alias CJS no coincide con ButtonGroup.Divider.");
}
`,
    );
    await writeFile(
      path.join(consumerDir, "consumer.tsx"),
      `import { Alert, ButtonGroup, ButtonGroupDivider, EmptyState } from "quickit-ui";
import "quickit-ui/styles.css";

const Divider: typeof ButtonGroup.Divider = ButtonGroupDivider;

export function ConsumerFixture() {
  return (
    <>
      <ButtonGroup color="primary" variant="outline">
        <ButtonGroupDivider id="named-divider" orientation="vertical" />
        <Divider />
        <ButtonGroup.Divider />
      </ButtonGroup>
      <Alert title={<span>React ${react.version.split(".")[0]}</span>} />
      <EmptyState title={<span>Sin datos</span>} />
    </>
  );
}
`,
    );
    await writeFile(
      path.join(consumerDir, "tsconfig.json"),
      JSON.stringify(
        {
          compilerOptions: {
            target: "ES2022",
            module: "ESNext",
            moduleResolution: "Bundler",
            jsx: "react-jsx",
            strict: true,
            noEmit: true,
            skipLibCheck: false,
            types: ["react"],
          },
          include: ["consumer.tsx"],
        },
        null,
        2,
      ),
    );
    await writeFile(
      path.join(consumerDir, "index.html"),
      '<div id="root"></div><script type="module" src="/entry.js"></script>',
    );
    await writeFile(
      path.join(consumerDir, "entry.js"),
      `import "quickit-ui/styles.css";
import { ButtonGroup, ButtonGroupDivider } from "quickit-ui";
if (ButtonGroupDivider !== ButtonGroup.Divider) {
  throw new Error("El alias del consumidor Vite no coincide.");
}
`,
    );

    console.log(
      `Comprobando ESM, CJS, tipos y CSS con ${react.label}...`,
    );
    await run(process.execPath, ["verify-esm.mjs"], consumerDir);
    await run(process.execPath, ["verify-cjs.cjs"], consumerDir);
    await run(
      process.execPath,
      [
        path.join(rootDir, "node_modules", "typescript", "bin", "tsc"),
        "--project",
        path.join(consumerDir, "tsconfig.json"),
      ],
      consumerDir,
    );
    await run(
      process.execPath,
      [
        path.join(rootDir, "node_modules", "vite", "bin", "vite.js"),
        "build",
        "--outDir",
        "consumer-dist",
      ],
      consumerDir,
    );

    const consumerAssets = path.join(consumerDir, "consumer-dist", "assets");
    const cssFiles = (await readdir(consumerAssets)).filter((file) =>
      file.endsWith(".css"),
    );
    assert(
      cssFiles.length > 0,
      `El subpath CSS no generó ningún archivo con ${react.label}.`,
    );
    const css = await readFile(
      path.join(consumerAssets, cssFiles[0]),
      "utf8",
    );
    assert(css.length > 0, `El CSS está vacío con ${react.label}.`);
    assert(
      css.includes("--qk-radius"),
      `El CSS compilado no contiene los tokens de Quickit con ${react.label}.`,
    );
  }

  console.log("Verificación del tarball completada.");
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
