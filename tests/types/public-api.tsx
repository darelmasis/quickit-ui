import * as React from "react";
import "quickit-ui/styles.css";
import {
  AVATAR_RADIUS_BY_SIZE,
  Alert,
  Avatar,
  AvatarFallback,
  AvatarPresence,
  Badge,
  Button,
  ButtonGroup,
  ButtonGroupDivider,
  Card,
  Accordion,
  CHECKBOX_RADIUS_BY_SIZE,
  CONTROL_RADIUS_BY_SIZE,
  Checkbox,
  Container,
  DataTable,
  DEFAULT_CONTROL_RADIUS,
  Default,
  Dropdown,
  Drawer,
  For,
  getInitials,
  Input,
  InputGroup,
  InputGroupAction,
  InputGroupAddon,
  InputGroupItem,
  Initials,
  Link,
  Match,
  Modal,
  Pagination,
  Progress,
  QUICKIT_ACCENT_COLORS,
  QUICKIT_BUTTON_SHAPES,
  QUICKIT_BREAKPOINTS,
  QUICKIT_CONTROL_SIZES,
  QUICKIT_FOCUS_RING_COMPONENTS,
  QUICKIT_NEUTRAL_COLORS,
  QUICKIT_PRESS_EFFECTS,
  QUICKIT_RIPPLE_COMPONENTS,
  QUICKIT_SEMANTIC_COLORS,
  QUICKIT_STATUS_COLORS,
  QUICKIT_THEME_OPTIONS,
  QuickitProvider,
  QuickitLangContext,
  QuickitThemeContext,
  QuickitThemeProvider,
  isQuickitFocusRingEnabled,
  isQuickitRippleEnabled,
  normalizeQuickitCustomScrollbar,
  normalizeQuickitFocusRingConfig,
  normalizeQuickitPressEffect,
  normalizeQuickitRadius,
  normalizeQuickitRippleConfig,
  stripQuickitFocusRingClasses,
  useBreakpoint,
  useQuickitFocusRing,
  useQuickitPressEffect,
  useQuickitRipple,
  useQuickitThemeController,
  useMediaQuery,
  Radio,
  Range,
  RenderSwitch,
  Select,
  Stepper,
  Show,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TimePicker,
  UserChip,
  useDropdown,
  type ButtonProps,
  type ButtonGroupDividerProps,
  type LinkProps,
  type QuickitFormControlContextValue,
  type QuickitBreakpoint,
  type QuickitBreakpoints,
  type QuickitCheckedChangeEvent,
  type QuickitAccentColor,
  type QuickitNeutralColor,
  type QuickitPressEffect,
  type QuickitPresenceStatus,
  type QuickitRippleComponent,
  type QuickitSemanticColor,
  type QuickitStatusColor,
  type QuickitThemeControllerValue,
  type QuickitThemeOption,
} from "quickit-ui";

const color: QuickitSemanticColor = QUICKIT_SEMANTIC_COLORS[0];
const statusColor: QuickitStatusColor = QUICKIT_STATUS_COLORS[0];
const accentColor: QuickitAccentColor = QUICKIT_ACCENT_COLORS[0];
const neutralColor: QuickitNeutralColor = QUICKIT_NEUTRAL_COLORS[0];
const buttonProps: ButtonProps = {
  color,
  size: QUICKIT_CONTROL_SIZES[1],
  shape: QUICKIT_BUTTON_SHAPES[0],
};
const dividerProps: ButtonGroupDividerProps = {
  id: "named-divider",
  orientation: "vertical",
};
const staticDivider: typeof ButtonGroup.Divider = ButtonGroupDivider;
const namedDivider: typeof ButtonGroupDivider = ButtonGroup.Divider;
const linkProps: LinkProps = {
  href: "#",
  appearance: "button",
  color,
  shape: "pill",
};
const presence: QuickitPresenceStatus = "online";
const initials = getInitials("Elena Ruiz");
type DataTablePreviewRow = { id: number; name: string; summary: string };
const handleToggleChange = (event: QuickitCheckedChangeEvent) => {
  event.target.checked;
};
const desktopCutoff: number = QUICKIT_BREAKPOINTS.lg;
const customBreakpoints: Partial<QuickitBreakpoints> = { lg: desktopCutoff + 100 };
const pressEffect: QuickitPressEffect = QUICKIT_PRESS_EFFECTS[0];
const rippleComponent: QuickitRippleComponent = QUICKIT_RIPPLE_COMPONENTS[0];
const controllerValue: QuickitThemeControllerValue | null = null;
const themeOption: QuickitThemeOption = QUICKIT_THEME_OPTIONS[0];
const formControlValue: QuickitFormControlContextValue = {
  controlId: "field",
  descriptionId: null,
  disabled: false,
  invalid: false,
  labelId: null,
  messageId: null,
  required: false,
  setDescriptionId: () => {},
  setLabelId: () => {},
  setMessageId: () => {},
};
const focusRingConfig = normalizeQuickitFocusRingConfig(true);
const rippleConfig = normalizeQuickitRippleConfig(true);
void AVATAR_RADIUS_BY_SIZE;
void CHECKBOX_RADIUS_BY_SIZE;
void CONTROL_RADIUS_BY_SIZE;
void DEFAULT_CONTROL_RADIUS;
void QuickitLangContext;
void QuickitThemeContext;
void isQuickitFocusRingEnabled(focusRingConfig, "button");
void isQuickitRippleEnabled(rippleConfig, "button");
void normalizeQuickitCustomScrollbar(true);
void normalizeQuickitPressEffect("none");
void normalizeQuickitRadius("sharp");
void stripQuickitFocusRingClasses("focus-visible:ring-2");

function DropdownStatePreview() {
  const { open, close } = useDropdown();

  return (
    <Dropdown.Item as="div" closeOnClick={false} disabled={!open} onClick={close}>
      {open ? "Abierto" : "Cerrado"}
    </Dropdown.Item>
  );
}

function ConsumerPreviewInner() {
  const responsive = useBreakpoint({ breakpoints: customBreakpoints });
  const activeBreakpoint: QuickitBreakpoint | null = responsive.breakpoint;
  const prefersDesktop = useMediaQuery("(min-width: 1024px)");
  const buttonFocusRing = useQuickitFocusRing(QUICKIT_FOCUS_RING_COMPONENTS[0]);
  const resolvedPressEffect = useQuickitPressEffect();
  const buttonRipple = useQuickitRipple(rippleComponent);
  const themeController = useQuickitThemeController();
  const themeMode = controllerValue?.resolvedTheme ?? themeController.resolvedTheme;
  const themeSetting = controllerValue?.theme ?? themeController.theme;

  return (
    <QuickitProvider theme={themeMode}>
      <span>{activeBreakpoint}</span>
      <span>{String(prefersDesktop)}</span>
      <span>{String(buttonFocusRing)}</span>
      <span>{resolvedPressEffect}</span>
      <span>{String(buttonRipple)}</span>
      <span>{themeSetting}</span>
      <Button {...buttonProps} pressEffect="ripple">Guardar</Button>
      <ButtonGroup color="primary" variant="outline">
        <ButtonGroupDivider {...dividerProps} />
        <ButtonGroup.Divider orientation="horizontal" />
      </ButtonGroup>
      <Link {...linkProps} ripple={false}>Ir a docs</Link>
      <Badge color="success">Activo</Badge>
      <Alert
        color="warning"
        dismissible
        dismissButtonProps={{ title: "Cerrar aviso" }}
        autoDismiss={2500}
        title="Espacio casi lleno"
      />
      <Progress value={65} valueText="65 por ciento" color="success" />
      <Stepper
        color="primary"
        data-testid="stepper"
        steps={[{ title: "Datos" }, { title: "Confirmación" }]}
      />
      <Card color="secondary">
        <Card.Header color="primary">Título</Card.Header>
        <Card.Body>Contenido</Card.Body>
        <Card.Footer color="neutral">Acciones</Card.Footer>
      </Card>
      <Accordion data-testid="accordion">
        <Accordion.Item value="details">
          <Accordion.Trigger>Detalles</Accordion.Trigger>
          <Accordion.Content>Contenido</Accordion.Content>
        </Accordion.Item>
      </Accordion>
      <Pagination count={3} data-testid="pagination" />
      <DataTable<DataTablePreviewRow>
        color="primary"
        stickyHeader={false}
        columns={[
          {
            key: "name",
            header: "Nombre",
            sortable: true,
            headerClassName: "normal-case",
          },
          {
            key: "summary",
            header: "Resumen",
            cellClassName: "whitespace-normal",
            render: (row) => row.summary,
          },
        ]}
        data={[
          { id: 1, name: "Quickit UI", summary: "Documentación actualizada" },
        ]}
        rowKey={(row) => row.id}
      />
      <TimePicker
        defaultValue="09:30"
        minuteStep={15}
        hourCycle="24h"
        minTime="08:00"
        maxTime="18:00"
        clearButtonLabel="Limpiar hora"
        dialogLabel="Elegir hora"
        cancelLabel="Descartar"
        applyLabel="Confirmar"
        onChange={(value) => value}
      />
      <Input
        color="dark"
        type="search"
        defaultValue="Quickit"
        clearButton
        actionShape="circle"
        shape="pill"
        leftElement={<span>S</span>}
      />
      <Input
        color="primary"
        type="password"
        passwordToggle
        showPasswordLabel="Ver"
        rightElement={<span>!</span>}
      />
      <InputGroup attached layout="grid" columns={2} color="dark">
        <InputGroupItem span={2}>
          <Input placeholder="Card number" />
        </InputGroupItem>
        <InputGroupItem>
          <Input placeholder="MM / YY" />
        </InputGroupItem>
        <InputGroupItem>
          <Input placeholder="CVC" />
        </InputGroupItem>
      </InputGroup>
      <InputGroup attached shape="pill">
        <InputGroupAddon align="inline-start">https://</InputGroupAddon>
        <Input placeholder="quickit.dev" />
        <InputGroupAction variant="outline">Ir</InputGroupAction>
      </InputGroup>
      <Textarea color="light" minRows={3} />
      <Checkbox
        defaultChecked
        onCheckedChange={(checked, event) => {
          checked;
          event.target.checked;
        }}
      />
      <Radio
        name="privacy"
        defaultChecked
        onCheckedChange={(checked, event) => {
          checked;
          event.target.checked;
        }}
      />
      <Switch
        onChange={handleToggleChange}
        onCheckedChange={(checked, event) => {
          checked;
          event.target.checked;
        }}
      />
      <Range
        range
        name="priceMin"
        endName="priceMax"
        startLabel="Precio mínimo"
        endLabel="Precio máximo"
        defaultValue={[10, 90]}
      />
      <Select color="primary" defaultValue="docs">
        <option value="docs">Docs</option>
        <option value="tokens">Tokens</option>
      </Select>
      <Dropdown defaultOpen closeOnScroll={false} collisionPadding={12} offsetX={4}>
        <Dropdown.Trigger asChild>
          <Button color="neutral">Opciones</Button>
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item href="#docs">Docs</Dropdown.Item>
          <Dropdown.Separator />
          <Dropdown.Item variant="danger">Eliminar</Dropdown.Item>
          <DropdownStatePreview />
        </Dropdown.Content>
      </Dropdown>
      <Avatar size="lg" shape="rounded">
        <AvatarFallback>ER</AvatarFallback>
        <AvatarPresence status={presence} />
      </Avatar>
      <Initials name="Quickit UI" />
      <Show when={{ name: "Elena" }}>
        {(user) => <span>{user.name}</span>}
      </Show>
      <RenderSwitch value="review">
        <Match when="review">
          <span>En revisión</span>
        </Match>
        <Default>
          <span>Otro estado</span>
        </Default>
      </RenderSwitch>
      <For each={[{ id: 1, name: "Landing" }]}>
        {(item) => <span key={item.id}>{item.name}</span>}
      </For>
      <UserChip
        name="Elena Ruiz"
        description="Design lead"
        initials={initials}
        presence={presence}
      />
      <Tabs defaultValue="overview" color="neutral">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Contenido</TabsContent>
      </Tabs>
      <Modal defaultOpen={false}>
        <Modal.Trigger asChild>
          <Button color="neutral">Abrir</Button>
        </Modal.Trigger>
      </Modal>
      <Modal>
        <Modal.Trigger type="submit">Enviar</Modal.Trigger>
      </Modal>
      <Modal closeOnEscape outsideClick={false} showCloseButton />
      <Drawer closeOnEscape outsideClick={false} showCloseButton />
      <Container size="lg" padding="md" center />
      <span>{formControlValue.controlId}</span>
    </QuickitProvider>
  );
}

export function ConsumerPreview() {
  return (
    <QuickitThemeProvider
      defaultTheme={themeOption}
      focusRing={{ disabledComponents: ["input"] }}
      pressEffect={pressEffect}
      ripple={{ disabledComponents: ["link"] }}
      storageKey="consumer-preview-theme"
    >
      <ConsumerPreviewInner />
    </QuickitThemeProvider>
  );
}

void staticDivider;
void namedDivider;
void React.createElement(ConsumerPreview);
