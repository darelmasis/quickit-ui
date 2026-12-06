import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  ACTION_CONTROL_THEME_CLASSES,
  BADGE_THEME_CLASSES,
  CHECKBOX_THEME_CLASSES,
  FORM_CONTROL_THEME_CLASSES,
  PROGRESS_THEME_CLASSES,
  RADIO_THEME_CLASSES,
  RANGE_THEME_CLASSES,
  SWITCH_THEME_CLASSES,
  TABS_THEME_CLASSES,
} from "@/lib/theme/theme-classes";

const STYLES_PATH = path.resolve(process.cwd(), "src", "lib", "styles.css");
const STYLES_SOURCE = readFileSync(STYLES_PATH, "utf8");
const PALETTE = new Map(
  Array.from(
    STYLES_SOURCE.matchAll(
      /--color-([a-z]+)-(\d+):\s*oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\);/g,
    ),
    ([, color, shade, lightness, chroma, hue]) => [
      `${color}-${shade}`,
      oklchToRgb(
        Number(lightness),
        Number(chroma),
        Number(hue),
      ),
    ],
  ),
);
const SEMANTIC_COLORS = [
  "neutral",
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
];
const THEMES = ["light", "dark"];

function oklchToRgb(lightness, chroma, hue) {
  const radians = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(radians);
  const b = chroma * Math.sin(radians);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];

  return linear.map((channel) => {
    const clipped = Math.min(1, Math.max(0, channel));
    return clipped <= 0.0031308
      ? clipped * 12.92
      : 1.055 * clipped ** (1 / 2.4) - 0.055;
  });
}

function colorForToken(token) {
  if (token === "white") return [1, 1, 1];
  if (token === "black") return [0, 0, 0];

  const color = PALETTE.get(token);
  if (!color) {
    throw new Error(`No existe el token de color "${token}" en styles.css.`);
  }
  return color;
}

function tokenFromClass(className, utility, state = "") {
  const prefix = state ? `${state}:` : "";
  const match = className.match(
    new RegExp(
      `(?:^|\\s)${prefix}${utility}-(white|black|(?:neutral|blue|purple|green|red|amber|cyan)-\\d+)(?:/(\\d+))?(?=\\s|$)`,
    ),
  );
  return match
    ? { token: match[1], alpha: Number(match[2] ?? 100) / 100 }
    : null;
}

function composite(foreground, background, alpha = 1) {
  return foreground.map(
    (channel, index) => channel * alpha + background[index] * (1 - alpha),
  );
}

function luminance(rgb) {
  const channels = rgb.map((channel) =>
    channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return (
    channels[0] * 0.2126 +
    channels[1] * 0.7152 +
    channels[2] * 0.0722
  );
}

function contrastRatio(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort(
    (left, right) => right - left,
  );
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function themeSurface(theme) {
  return colorForToken(theme === "dark" ? "neutral-950" : "white");
}

function resolveColor(className, utility, theme, state = "") {
  const token = tokenFromClass(className, utility, state);
  if (!token) return null;

  const base = colorForToken(token.token);
  if (utility === "bg" && token.alpha < 1) {
    return composite(base, themeSurface(theme), token.alpha);
  }
  return base;
}

function stateContrast(className, utility, states, background) {
  const token = states
    .map((state) => tokenFromClass(className, utility, state))
    .find(Boolean);
  if (!token) return null;

  const color = colorForToken(token.token);
  return contrastRatio(
    token.alpha < 1 ? composite(color, background, token.alpha) : color,
    background,
  );
}

function textContrast(className, theme, fallbackBackground) {
  const foreground =
    resolveColor(className, "text", theme) ??
    resolveColor(className, "text", theme, "hover");
  const background =
    resolveColor(className, "bg", theme) ?? fallbackBackground;

  if (!foreground) {
    throw new Error(`No se pudo determinar el color del texto: ${className}`);
  }

  return contrastRatio(foreground, background);
}

function contrastLabel(label, ratio, threshold) {
  return `${label}: ${ratio.toFixed(2)}:1 (mínimo ${threshold}:1)`;
}

describe("Matriz de contraste de componentes prioritarios", () => {
  it("mantiene contraste AA en mensajes de error sobre previews claros y oscuros", () => {
    const backgrounds = {
      light: colorForToken("neutral-50"),
      dark: colorForToken("neutral-800"),
    };
    const failures = [];

    for (const theme of THEMES) {
      const foreground = resolveColor(
        FORM_CONTROL_THEME_CLASSES[theme].message,
        "text",
        theme,
      );
      const ratio = contrastRatio(foreground, backgrounds[theme]);
      if (ratio < 4.5) {
        failures.push(
          contrastLabel(`FormControl mensaje ${theme}`, ratio, 4.5),
        );
      }
    }

    expect(failures, failures.join("\n")).toEqual([]);
  });

  it("mantiene texto AA en variantes y estados base/hover de Button y Badge", () => {
    const results = [];

    for (const theme of THEMES) {
      for (const [variant, colors] of Object.entries(
        ACTION_CONTROL_THEME_CLASSES[theme],
      )) {
        for (const [color, className] of Object.entries(colors)) {
          const background =
            resolveColor(className, "bg", theme) ?? themeSurface(theme);
          results.push({
            label: `Button ${theme}/${variant}/${color}`,
            ratio: textContrast(className, theme, background),
          });

          const hoverBackground =
            resolveColor(className, "bg", theme, "hover") ?? background;
          const hoverText =
            resolveColor(className, "text", theme, "hover") ??
            resolveColor(className, "text", theme);
          if (hoverText) {
            results.push({
              label: `Button hover ${theme}/${variant}/${color}`,
              ratio: contrastRatio(hoverText, hoverBackground),
            });
          }
        }
      }

      for (const [variant, colors] of Object.entries(BADGE_THEME_CLASSES[theme])) {
        for (const [color, className] of Object.entries(colors)) {
          results.push({
            label: `Badge ${theme}/${variant}/${color}`,
            ratio: textContrast(className, theme, themeSurface(theme)),
          });
        }
      }
    }

    const failures = results
      .filter(({ ratio }) => ratio < 4.5)
      .map(({ label, ratio }) => contrastLabel(label, ratio, 4.5));

    expect(failures, failures.join("\n")).toEqual([]);
  });

  it("mantiene contraste AA en tabs inactivas y activas", () => {
    const failures = [];

    for (const theme of THEMES) {
      const { list, triggerIdle, triggerActive, bubbleActive } =
        TABS_THEME_CLASSES[theme];
      const listBackground =
        resolveColor(list, "bg", theme) ?? themeSurface(theme);
      const idleRatio = contrastRatio(
        resolveColor(triggerIdle, "text", theme),
        listBackground,
      );
      if (idleRatio < 4.5) {
        failures.push(
          contrastLabel(`Tabs idle ${theme}`, idleRatio, 4.5),
        );
      }
      const idleHoverRatio = contrastRatio(
        resolveColor(triggerIdle, "text", theme, "hover"),
        listBackground,
      );
      if (idleHoverRatio < 4.5) {
        failures.push(
          contrastLabel(`Tabs hover ${theme}`, idleHoverRatio, 4.5),
        );
      }

      for (const color of SEMANTIC_COLORS) {
        const activeBackground =
          resolveColor(bubbleActive[color], "bg", theme) ?? listBackground;
        const activeRatio = textContrast(
          triggerActive[color],
          theme,
          activeBackground,
        );
        if (activeRatio < 4.5) {
          failures.push(
            contrastLabel(`Tabs active ${theme}/${color}`, activeRatio, 4.5),
          );
        }
      }
    }

    expect(failures, failures.join("\n")).toEqual([]);
  });

  it("mantiene contraste no textual AA para bordes y selecciones", () => {
    const failures = [];

    for (const theme of THEMES) {
      for (const [name, className] of [
        ["Checkbox", CHECKBOX_THEME_CLASSES[theme].box.idle],
        ["Radio", RADIO_THEME_CLASSES[theme].box],
      ]) {
        const border = resolveColor(className, "border", theme);
        const background =
          resolveColor(className, "bg", theme) ?? themeSurface(theme);
        const ratio = contrastRatio(border, background);
        if (ratio < 3) {
          failures.push(contrastLabel(`${name} unchecked ${theme}`, ratio, 3));
        }

        const hoverState = name === "Radio" ? "peer-hover" : "hover";
        const hoverBorder = resolveColor(className, "border", theme, hoverState);
        const hoverBackground =
          resolveColor(className, "bg", theme, hoverState) ?? background;
        const hoverRatio = contrastRatio(hoverBorder, hoverBackground);
        if (hoverRatio < 3) {
          failures.push(
            contrastLabel(`${name} unchecked hover ${theme}`, hoverRatio, 3),
          );
        }
      }

      for (const color of SEMANTIC_COLORS) {
        const switchTrack = resolveColor(
          SWITCH_THEME_CLASSES[theme].checked[color],
          "bg",
          theme,
        );
        const thumbClass =
          SWITCH_THEME_CLASSES[theme].thumbChecked?.[color] ??
          SWITCH_THEME_CLASSES[theme].thumb;
        const switchThumb = resolveColor(thumbClass, "bg", theme);
        const switchRatio = contrastRatio(switchTrack, switchThumb);
        if (switchRatio < 3) {
          failures.push(
            contrastLabel(`Switch checked ${theme}/${color}`, switchRatio, 3),
          );
        }
      }

      for (const [name, trackClasses, fills] of [
        [
          "Progress",
          PROGRESS_THEME_CLASSES.trackByColor[theme] ?? {},
          PROGRESS_THEME_CLASSES.fill[theme],
        ],
        [
          "Range",
          RANGE_THEME_CLASSES[theme].trackByColor ?? {},
          RANGE_THEME_CLASSES[theme].colors,
        ],
      ]) {
        const defaultTrack =
          name === "Progress"
            ? PROGRESS_THEME_CLASSES.track[theme]
            : RANGE_THEME_CLASSES[theme].track;

        for (const color of SEMANTIC_COLORS) {
          const trackClass = trackClasses[color] ?? defaultTrack;
          const track = resolveColor(trackClass, "bg", theme);
          const fill = resolveColor(fills[color], "bg", theme);
          const ratio = contrastRatio(track, fill);
          if (ratio < 3) {
            failures.push(
              contrastLabel(`${name} ${theme}/${color}`, ratio, 3),
            );
          }
        }
      }
    }

    expect(failures, failures.join("\n")).toEqual([]);
  });

  it("mantiene contraste de foco visible y de indicadores seleccionados", () => {
    const failures = [];

    for (const theme of THEMES) {
      const surface = themeSurface(theme);
      const focusedComponents = [
        ...Object.entries(ACTION_CONTROL_THEME_CLASSES[theme]).flatMap(
          ([variant, colors]) =>
            Object.entries(colors).map(([color, className]) => [
              `Button focus ${theme}/${variant}/${color}`,
              className,
              ["focus-visible"],
              surface,
            ]),
        ),
        [
          `Checkbox focus ${theme}`,
          CHECKBOX_THEME_CLASSES[theme].box.focus,
          ["focus-visible"],
          surface,
        ],
        [
          `Radio focus ${theme}`,
          RADIO_THEME_CLASSES[theme].focus,
          ["peer-focus-visible"],
          surface,
        ],
        [
          `Switch focus ${theme}`,
          SWITCH_THEME_CLASSES[theme].idle,
          ["focus-visible"],
          surface,
        ],
        [
          `Tabs focus ${theme}`,
          TABS_THEME_CLASSES[theme].triggerIdle,
          ["focus-visible"],
          resolveColor(TABS_THEME_CLASSES[theme].list, "bg", theme) ?? surface,
        ],
        [
          `Range focus ${theme}`,
          RANGE_THEME_CLASSES[theme].thumb,
          ["focus-visible"],
          resolveColor(RANGE_THEME_CLASSES[theme].track, "bg", theme) ?? surface,
        ],
      ];

      for (const [label, className, states, background] of focusedComponents) {
        const ratio =
          stateContrast(className, "outline", states, background) ??
          stateContrast(className, "ring", states, background);
        if (ratio === null || ratio < 3) {
          failures.push(
            ratio === null
              ? `${label}: falta un indicador de foco medible`
              : contrastLabel(label, ratio, 3),
          );
        }
      }

      for (const color of SEMANTIC_COLORS) {
        const checkboxClass = CHECKBOX_THEME_CLASSES[theme].box.colors[color];
        const checkboxFill = tokenFromClass(
          checkboxClass,
          "bg",
          "peer-checked",
        );
        const checkboxText = tokenFromClass(
          checkboxClass,
          "text",
          "peer-checked",
        );
        const checkboxBackground = colorForToken(checkboxFill.token);
        const checkboxIndicator = colorForToken(checkboxText.token);
        const checkboxRatio = contrastRatio(
          checkboxIndicator,
          checkboxBackground,
        );
        if (checkboxRatio < 3) {
          failures.push(
            contrastLabel(
              `Checkbox checked ${theme}/${color}`,
              checkboxRatio,
              3,
            ),
          );
        }

        const radioClass = RADIO_THEME_CLASSES[theme].colors[color];
        const radioFill = tokenFromClass(
          radioClass.box,
          "bg",
          "peer-checked",
        );
        const radioDot = resolveColor(radioClass.dot, "bg", theme);
        const radioBackground = colorForToken(radioFill.token);
        const radioRatio = contrastRatio(radioDot, radioBackground);
        if (radioRatio < 3) {
          failures.push(
            contrastLabel(`Radio checked ${theme}/${color}`, radioRatio, 3),
          );
        }
        const hoveredRadioFill = tokenFromClass(
          radioClass.box,
          "bg",
          "peer-hover:peer-checked",
        );
        if (hoveredRadioFill) {
          const hoveredRatio = contrastRatio(
            radioDot,
            colorForToken(hoveredRadioFill.token),
          );
          if (hoveredRatio < 3) {
            failures.push(
              contrastLabel(
                `Radio checked hover ${theme}/${color}`,
                hoveredRatio,
                3,
              ),
            );
          }
        }
      }
    }

    expect(failures, failures.join("\n")).toEqual([]);
  });
});
