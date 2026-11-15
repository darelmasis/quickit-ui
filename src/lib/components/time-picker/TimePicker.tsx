import { forwardRef, useCallback, useId, useMemo, useState } from "react";
import Button from "@/lib/components/button/Button";
import Popover from "@/lib/components/popover/Popover";
import {
  getInputClassName,
  INPUT_ACTION_PADDING_CLASSES,
  INPUT_PRIMITIVES,
  useInputFieldState,
} from "@/lib/components/input/input.shared";
import { useInputGroup } from "@/lib/components/input/input-group.context";
import {
  ChevronDownIcon,
  ClearIcon,
  MinusIcon,
  PlusIcon,
} from "@/lib/assets/icons";
import { cn } from "@/lib/utils";
import {
  applyDisplayHour,
  applyPeriod,
  clampTimeValue,
  formatDisplayTime,
  getDisplayHour,
  getCurrentRoundedTime,
  getInitialDraftValue,
  getPeriod,
  getSafeDraftValue,
  isTimeOutsideRange,
  normalizeTimeValue,
  parseTimeValue,
  resolveMinuteStep,
} from "./time-utils";
import { useTXT } from "@/lib/i18n";

function stepHour(value, direction, hourCycle) {
  if (hourCycle === "24h") {
    return { ...value, hours: (value.hours + direction + 24) % 24 };
  }

  const nextDisplayHour = ((getDisplayHour(value) - 1 + direction + 12) % 12) + 1;
  return applyDisplayHour(value, nextDisplayHour, hourCycle);
}

function stepMinute(value, direction, minuteStep) {
  const nextTotal = (value.hours * 60 + value.minutes + direction * minuteStep + 1440) % 1440;
  return {
    hours: Math.floor(nextTotal / 60),
    minutes: nextTotal % 60,
  };
}

/**
 * Selector de hora con controles de incremento y decremento.
 * Devuelve el valor normalizado como `HH:mm`.
 */
export const TimePicker = forwardRef(function TimePicker(
  {
    className,
    clearButton = true,
    clearButtonLabel,
    color: colorProp,
    defaultValue,
    disabled = false,
    hourCycle = "12h",
    id,
    invalid = false,
    maxTime,
    minTime,
    minuteStep = 5,
    name,
    onChange,
    placeholder,
    required = false,
    size: sizeProp,
    value: controlledValue,
    dialogLabel,
    cancelLabel,
    applyLabel,
    "aria-describedby": ariaDescribedByProp,
    "aria-labelledby": ariaLabelledByProp,
    ...rest
  },
  ref,
) {

  const TXT = useTXT();
  const resolvedClearButtonLabel = clearButtonLabel ?? TXT.CLEAR_TIME;
  const resolvedPlaceholder = placeholder ?? TXT.SELECT_TIME;
  const resolvedDialogLabel = dialogLabel ?? TXT.TIME_DIALOG_LABEL;
  const resolvedCancelLabel = cancelLabel ?? TXT.CANCEL;
  const resolvedApplyLabel = applyLabel ?? TXT.APPLY;
  const group = useInputGroup();
  const generatedId = useId();
  const size = sizeProp ?? group?.size ?? "md";
  const color = colorProp ?? group?.color ?? "neutral";
  const isAttached = Boolean(group?.attached);
  const resolvedMinuteStep = resolveMinuteStep(minuteStep);
  const min = useMemo(() => parseTimeValue(minTime), [minTime]);
  const max = useMemo(() => parseTimeValue(maxTime), [maxTime]);
  const [open, setOpen] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    parseTimeValue(defaultValue),
  );
  const [draftValue, setDraftValue] = useState(() =>
    getInitialDraftValue(parseTimeValue(defaultValue), resolvedMinuteStep, min, max),
  );

  const {
    colorUi,
    describedBy,
    focusRingEnabled,
    labelledBy,
    resolvedDisabled,
    resolvedId,
    resolvedInvalid,
    resolvedRequired,
    theme,
    ui,
  } = useInputFieldState({
    ariaDescribedBy: ariaDescribedByProp,
    ariaLabelledBy: ariaLabelledByProp,
    color,
    disabled,
    id,
    invalid,
    required,
  });

  const inputId = resolvedId ?? generatedId;
  const popupId = `${inputId}-timepicker`;
  const selectedValue =
    controlledValue !== undefined
      ? parseTimeValue(controlledValue)
      : uncontrolledValue;
  const normalizedValue = normalizeTimeValue(selectedValue);
  const displayValue = formatDisplayTime(selectedValue, hourCycle);
  const hasValue = Boolean(selectedValue);

  const syncDraftWithSelected = useCallback(() => {
    setDraftValue(
      getInitialDraftValue(selectedValue, resolvedMinuteStep, min, max),
    );
  }, [max, min, resolvedMinuteStep, selectedValue]);

  const handleOpenChange = useCallback(
    (nextOpen) => {
      if (nextOpen) {
        syncDraftWithSelected();
      }

      setOpen(nextOpen);
    },
    [syncDraftWithSelected],
  );

  const commitValue = useCallback(
    (nextValue) => {
      const clamped = clampTimeValue(nextValue, min, max);

      if (controlledValue === undefined) {
        setUncontrolledValue(clamped);
      }

      onChange?.(clamped ? normalizeTimeValue(clamped) : null);
      setOpen(false);
    },
    [controlledValue, max, min, onChange],
  );

  const clearValue = useCallback(() => {
    if (controlledValue === undefined) {
      setUncontrolledValue(null);
    }

    setDraftValue(getInitialDraftValue(null, resolvedMinuteStep, min, max));
    onChange?.(null);
    setOpen(false);
  }, [controlledValue, max, min, onChange, resolvedMinuteStep]);

  const safeDraftValue = getSafeDraftValue(
    draftValue,
    selectedValue,
    resolvedMinuteStep,
    min,
    max,
  );
  const selectedDisplayHour = draftValue
    ? hourCycle === "24h"
      ? draftValue.hours
      : getDisplayHour(draftValue)
    : null;
  const selectedPeriod = draftValue ? getPeriod(draftValue) : "AM";
  const previousHour = stepHour(safeDraftValue, -1, hourCycle);
  const nextHour = stepHour(safeDraftValue, 1, hourCycle);
  const previousMinute = stepMinute(
    safeDraftValue,
    -1,
    resolvedMinuteStep,
  );
  const nextMinute = stepMinute(
    safeDraftValue,
    1,
    resolvedMinuteStep,
  );
  const draftDisabled = isTimeOutsideRange(draftValue, min, max);
  const applyButtonColor = color === "neutral" ? "primary" : color;
  const paddingEndClassName =
    clearButton && hasValue
      ? INPUT_ACTION_PADDING_CLASSES.elementWithAction[size]
      : INPUT_ACTION_PADDING_CLASSES.element[size];

  const content = (
    <div
      id={popupId}
      role="dialog"
      aria-label={resolvedDialogLabel}
      className="w-[calc(100vw-3.5rem)] max-w-[18.375rem] text-neutral-900 dark:text-neutral-100"
    >
      <p className="mb-3 text-sm font-semibold">{resolvedDialogLabel}</p>

      <div className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 dark:border-neutral-700 dark:bg-neutral-800/60">
        <div
          role="group"
          aria-label={TXT.HOUR}
          className="flex flex-col items-center gap-0.5"
        >
          <span className="text-[0.65rem] font-medium text-neutral-500 dark:text-neutral-400">
            {TXT.HOUR}
          </span>
          <Button
            type="button"
            variant="ghost"
            color="neutral"
            size="sm"
            shape="square"
            aria-label={TXT.INCREMENT_HOUR}
            disabled={isTimeOutsideRange(nextHour, min, max) || resolvedDisabled}
            className="size-7 min-h-7 rounded-md p-1"
            onClick={() => setDraftValue(nextHour)}
          >
            <PlusIcon className="size-3.5" />
          </Button>
          <output
            aria-live="polite"
            className="min-w-16 text-center font-mono text-4xl font-medium leading-none tabular-nums text-neutral-900 dark:text-neutral-50"
          >
            {String(selectedDisplayHour ?? 0).padStart(2, "0")}
          </output>
          <Button
            type="button"
            variant="ghost"
            color="neutral"
            size="sm"
            shape="square"
            aria-label={TXT.DECREMENT_HOUR}
            disabled={isTimeOutsideRange(previousHour, min, max) || resolvedDisabled}
            className="size-7 min-h-7 rounded-md p-1"
            onClick={() => setDraftValue(previousHour)}
          >
            <MinusIcon className="size-3.5" />
          </Button>
        </div>

        <span
          aria-hidden="true"
          className="mb-1 font-mono text-3xl text-neutral-400 dark:text-neutral-500"
        >
          :
        </span>

        <div
          role="group"
          aria-label={TXT.MINUTE}
          className="flex flex-col items-center gap-0.5"
        >
          <span className="text-[0.65rem] font-medium text-neutral-500 dark:text-neutral-400">
            {TXT.MINUTE}
          </span>
          <Button
            type="button"
            variant="ghost"
            color="neutral"
            size="sm"
            shape="square"
            aria-label={TXT.INCREMENT_MINUTE}
            disabled={isTimeOutsideRange(nextMinute, min, max) || resolvedDisabled}
            className="size-7 min-h-7 rounded-md p-1"
            onClick={() => setDraftValue(nextMinute)}
          >
            <PlusIcon className="size-3.5" />
          </Button>
          <output
            aria-live="polite"
            className="min-w-16 text-center font-mono text-4xl font-medium leading-none tabular-nums text-neutral-900 dark:text-neutral-50"
          >
            {String(safeDraftValue.minutes).padStart(2, "0")}
          </output>
          <Button
            type="button"
            variant="ghost"
            color="neutral"
            size="sm"
            shape="square"
            aria-label={TXT.DECREMENT_MINUTE}
            disabled={isTimeOutsideRange(previousMinute, min, max) || resolvedDisabled}
            className="size-7 min-h-7 rounded-md p-1"
            onClick={() => setDraftValue(previousMinute)}
          >
            <MinusIcon className="size-3.5" />
          </Button>
        </div>

      {hourCycle === "12h" ? (
        <div
          role="group"
          aria-label={TXT.PERIOD}
          className="ml-1 flex flex-col gap-1 rounded-lg bg-white p-1 dark:bg-neutral-900"
        >
          {["AM", "PM"].map((option) => {
            const periodValue = applyPeriod(safeDraftValue, option);
            const disabledOption =
              isTimeOutsideRange(periodValue, min, max) || resolvedDisabled;
            const active = selectedPeriod === option;

            return (
              <Button
                key={option}
                type="button"
                size="sm"
                color={active ? applyButtonColor : "neutral"}
                variant={active ? "solid" : "ghost"}
                disabled={disabledOption}
                aria-pressed={active}
                className="h-7 min-w-10 rounded-md px-2 text-xs font-semibold shadow-none"
                onClick={() => setDraftValue(periodValue)}
              >
                {option === "AM" ? TXT.AM : TXT.PM}
              </Button>
            );
          })}
        </div>
      ) : null}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-neutral-100 pt-2 dark:border-neutral-800">
        <Button
          type="button"
          variant="ghost"
          color="primary"
          size="sm"
          className="px-2 text-sm font-medium"
          disabled={resolvedDisabled}
          onClick={() => commitValue(getCurrentRoundedTime(resolvedMinuteStep))}
        >
          {TXT.NOW}
        </Button>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            color="neutral"
            size="sm"
            className="px-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            onClick={() => {
              syncDraftWithSelected();
              setOpen(false);
            }}
          >
            {resolvedCancelLabel}
          </Button>
          <Button
            type="button"
            color={applyButtonColor}
            size="sm"
            className="min-w-[4.5rem] rounded-lg px-3 text-sm font-semibold shadow-sm"
            disabled={draftDisabled || resolvedDisabled}
            onClick={() => commitValue(draftValue)}
          >
            {resolvedApplyLabel}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        INPUT_PRIMITIVES.shell,
        "w-full",
        isAttached && "h-full",
        group?.layout === "inline" && "flex-1",
      )}
    >
      {name ? (
        <input
          type="hidden"
          name={name}
          value={normalizedValue}
          disabled={resolvedDisabled}
        />
      ) : null}

      <Popover
        asChild
        trigger="click"
        placement="bottom-start"
        showArrow={false}
        open={open}
        onOpenChange={handleOpenChange}
        content={content}
      >
        <input
          ref={ref}
          {...rest}
          id={inputId}
          type="text"
          readOnly
          autoComplete="off"
          role="combobox"
          aria-controls={open ? popupId : undefined}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-invalid={resolvedInvalid || undefined}
          aria-required={resolvedRequired || undefined}
          aria-describedby={describedBy}
          aria-labelledby={labelledBy}
          placeholder={resolvedPlaceholder}
          value={displayValue}
          disabled={resolvedDisabled}
          onKeyDown={(event) => {
            rest.onKeyDown?.(event);

            if (event.defaultPrevented || resolvedDisabled) {
              return;
            }

            if (
              event.key === "Enter" ||
              event.key === " " ||
              event.key === "ArrowDown"
            ) {
              event.preventDefault();
              handleOpenChange(true);
              return;
            }

            if (event.key === "Escape" && open) {
              event.preventDefault();
              handleOpenChange(false);
            }
          }}
          className={getInputClassName({
            attached: isAttached,
            className: cn("w-full cursor-pointer", className),
            colorUi,
            focusRingEnabled: isAttached ? false : focusRingEnabled,
            resolvedDisabled,
            resolvedInvalid,
            size,
            ui,
            paddingEndClassName,
          })}
        />
      </Popover>

      <div className={INPUT_PRIMITIVES.rightCluster}>
        {clearButton && hasValue ? (
          <Button
            type="button"
            variant="soft"
            color="neutral"
            shape="circle"
            size="sm"
            aria-label={resolvedClearButtonLabel}
            title={resolvedClearButtonLabel}
            disabled={resolvedDisabled}
            className={cn(
              "pointer-events-auto",
              theme === "dark"
                ? "text-neutral-400 hover:text-neutral-100"
                : "text-neutral-500 hover:text-neutral-900",
            )}
            onClick={(event) => {
              event.preventDefault();
              clearValue();
            }}
          >
            <ClearIcon className="size-3.5 fill-current" />
          </Button>
        ) : null}

        <Button
          type="button"
          variant="soft"
          color="neutral"
          shape="square"
          size="sm"
          aria-label={open ? TXT.CLOSE_TIME_PICKER : TXT.OPEN_TIME_PICKER}
          title={open ? TXT.CLOSE_TIME_PICKER : TXT.OPEN_TIME_PICKER}
          aria-controls={open ? popupId : undefined}
          aria-haspopup="dialog"
          disabled={resolvedDisabled}
          className={cn(
            "pointer-events-auto",
            theme === "dark"
              ? "text-neutral-400 hover:text-neutral-100"
              : "text-neutral-500 hover:text-neutral-900",
          )}
          onClick={(event) => {
            event.preventDefault();
            if (!resolvedDisabled) {
              handleOpenChange(!open);
            }
          }}
        >
          <ChevronDownIcon
            className={cn("size-4 fill-current", open && "rotate-180")}
          />
        </Button>
      </div>
    </div>
  );
});

export default TimePicker;
