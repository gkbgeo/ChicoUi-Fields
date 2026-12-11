import React, { FC, useMemo } from "react";
import styled from "styled-components";

export type FieldVisualTokens = {
  border?    : string;
  boxShadow? : string;
  outline?   : string;
  background?: string;
  labelColor?: string;
  toolColor? : string;
};

export type FieldStateKey =
  // 1 e 2) Estados bloqueados
  | "disabled"
  | "readOnly"

  // Foco genérico (.focused) via theme.focus
  | "focus"

  // 3) Ainda não acessado (:not(.assessed))
  | "pristineRequiredReady"       // 3.1) :not(.assessed).required.ready
  | "pristineRequiredInvalid"     // 3.2) :not(.assessed).required:not(.ready)
  | "pristineOptionalReady"       // 3.3) :not(.assessed):not(.required).ready
  | "pristineOptionalInvalid"     // 3.4) :not(.assessed):not(.required):not(.ready)

  // 4.1) Acessado + Com foco + Nunca desfocado (.assessed.focused:not(.blurred))
  | "firstFocusRequiredReady"     // 4.1.1) .assessed.focused:not(.blurred).required.ready
  | "firstFocusRequiredInvalid"   // 4.1.2) .assessed.focused:not(.blurred).required:not(.ready)
  | "firstFocusOptionalReady"     // 4.1.3) .assessed.focused:not(.blurred):not(.required).ready
  | "firstFocusOptionalInvalid"   // 4.1.4) .assessed.focused:not(.blurred):not(.required):not(.ready)

  // 4.2) Acessado + Com foco + Já desfocado antes (.assessed.focused.blurred)
  | "refocusRequiredReady"        // 4.2.1) .assessed.focused.blurred.required.ready
  | "refocusRequiredInvalid"      // 4.2.2) .assessed.focused.blurred.required:not(.ready)
  | "refocusOptionalReady"        // 4.2.3) .assessed.focused.blurred:not(.required).ready
  | "refocusOptionalInvalid"      // 4.2.4) .assessed.focused.blurred:not(.required):not(.ready)

  // 4.3) Acessado + Sem foco + Já desfocado (.assessed:not(.focused).blurred)
  | "blurredRequiredReady"        // 4.3.1) .assessed:not(.focused).blurred.required.ready
  | "blurredRequiredInvalid"      // 4.3.2) .assessed:not(.focused).blurred.required:not(.ready)
  | "blurredOptionalReady"        // 4.3.3) .assessed:not(.focused).blurred:not(.required).ready
  | "blurredOptionalInvalid"      // 4.3.4) .assessed:not(.focused).blurred:not(.required):not(.ready)

  // 5) Form submetido com pendências (.invalid-form) e campo não pronto (:not(.ready))
  | "submittedRequiredInvalid"    // 5.1) .invalid-form ...required:not(.ready)
  | "submittedOptionalInvalid";   // 5.2) .invalid-form ...:not(.required):not(.ready)

export type FieldThemeConfig = Partial<Record<FieldStateKey, FieldVisualTokens>>;

export const BASE_TOKENS: Required<FieldVisualTokens> = {
  border    : "1px solid #c1cbd6",
  boxShadow : "none",
  outline   : "none",
  background: "white",
  labelColor: "#0c1014",
  toolColor : "#458be2",
};

const TOKEN_TO_CSS_VAR: Record<keyof FieldVisualTokens, string> = {
  border    : "--active-border",
  boxShadow : "--active-box-shadow",
  outline   : "--active-outline",
  background: "--active-background",
  labelColor: "--active-label-color",
  toolColor : "--active-tool-color",
};

const ACTIVE_GUARD = ":not(.disabled):not(.readOnly):not(.read-only)";

const STATE_SELECTORS: Record<FieldStateKey, string> = {
  // 3) Não acessado
  pristineRequiredReady:   `.field-storage${ACTIVE_GUARD}:not(.assessed).required.ready`,
  pristineRequiredInvalid: `.field-storage${ACTIVE_GUARD}:not(.assessed).required:not(.ready)`,
  pristineOptionalReady:   `.field-storage${ACTIVE_GUARD}:not(.assessed):not(.required).ready`,
  pristineOptionalInvalid: `.field-storage${ACTIVE_GUARD}:not(.assessed):not(.required):not(.ready)`,

  // 4.1) Acessado + Foco + Sem .blurred
  firstFocusRequiredReady:   `.field-storage${ACTIVE_GUARD}.assessed.focused:not(.blurred).required.ready`,
  firstFocusRequiredInvalid: `.field-storage${ACTIVE_GUARD}.assessed.focused:not(.blurred).required:not(.ready)`,
  firstFocusOptionalReady:   `.field-storage${ACTIVE_GUARD}.assessed.focused:not(.blurred):not(.required).ready`,
  firstFocusOptionalInvalid: `.field-storage${ACTIVE_GUARD}.assessed.focused:not(.blurred):not(.required):not(.ready)`,

  // 4.2) Acessado + Foco + Com .blurred
  refocusRequiredReady:   `.field-storage${ACTIVE_GUARD}.assessed.focused.blurred.required.ready`,
  refocusRequiredInvalid: `.field-storage${ACTIVE_GUARD}.assessed.focused.blurred.required:not(.ready)`,
  refocusOptionalReady:   `.field-storage${ACTIVE_GUARD}.assessed.focused.blurred:not(.required).ready`,
  refocusOptionalInvalid: `.field-storage${ACTIVE_GUARD}.assessed.focused.blurred:not(.required):not(.ready)`,

  // 4.3) Acessado + Já desfocado; o estilo permanece ativo durante refoco
  blurredRequiredReady:   `.field-storage${ACTIVE_GUARD}.assessed.blurred.required.ready`,
  blurredRequiredInvalid: `.field-storage${ACTIVE_GUARD}.assessed.blurred.required:not(.ready)`,
  blurredOptionalReady:   `.field-storage${ACTIVE_GUARD}.assessed.blurred:not(.required).ready`,
  blurredOptionalInvalid: `.field-storage${ACTIVE_GUARD}.assessed.blurred:not(.required):not(.ready)`,

// 5) Form inválido após submit + não pronto (.invalid-form é ancestral do StyledBox)
  submittedRequiredInvalid: `.invalid-form & .field-storage${ACTIVE_GUARD}.required:not(.ready)`,
  submittedOptionalInvalid: `.invalid-form & .field-storage${ACTIVE_GUARD}:not(.required):not(.ready)`,

  // Foco genérico (.focused) - superado por estados específicos com foco ou submit
  focus: `.field-storage.focused`,

  // 2) Somente Leitura
  readOnly: `.field-storage:not(.disabled).readOnly, .field-storage:not(.disabled).read-only`,

  // 1) Desabilitado
  disabled: `.field-storage.disabled`,
};

const getDefinedTokenEntries = (tokens?: FieldVisualTokens) =>
  tokens
    ? (Object.entries(tokens) as [keyof FieldVisualTokens, string | undefined][]).filter(
        ([, value]) => value !== undefined
      )
    : [];

const buildConfiguredStateRule = (key: FieldStateKey, tokens?: FieldVisualTokens): string => {
  const entries = getDefinedTokenEntries(tokens);
  if (entries.length === 0) return "";

  const declarations = entries
    .map(([prop]) => `${TOKEN_TO_CSS_VAR[prop]} : var(--fs-${key}-${prop});`)
    .join("\n        ");

  return `
      ${STATE_SELECTORS[key]} {
        ${declarations}
      }
    `;
};

const isSpecificFocusOrSubmitKey = (key: FieldStateKey) =>
  key !== "focus" && (key.toLowerCase().includes("focus") || key.startsWith("submitted"));

export type FieldLifecycleStylesProps = React.HTMLAttributes<HTMLDivElement> & {
  theme?: FieldThemeConfig;
};

export const FieldLifecycleStyles: FC<FieldLifecycleStylesProps> = ({
  id,
  theme,
  style,
  className,
  children,
  ...props
}) => {
  const cssVariables = useMemo(() => {
    const vars: Record<string, string> = {};
    if (!theme) return vars as React.CSSProperties;

    (Object.keys(theme) as FieldStateKey[]).forEach((stateKey) => {
      getDefinedTokenEntries(theme[stateKey]).forEach(([prop, value]) => {
        if (value !== undefined) {
          vars[`--fs-${stateKey}-${prop}`] = value;
        }
      });
    });

    return vars as React.CSSProperties;
  }, [theme]);

  const { nonFocusRules, focusRule, specificFocusAndSubmitRules } = useMemo(() => {
    if (!theme) {
      return {
        nonFocusRules: "",
        focusRule: "",
        specificFocusAndSubmitRules: "",
      };
    }

    const keys = Object.keys(theme) as FieldStateKey[];

    const nonFocus = keys
      .filter((key) => key !== "focus" && !isSpecificFocusOrSubmitKey(key))
      .map((key) => buildConfiguredStateRule(key, theme[key]))
      .filter(Boolean)
      .join("\n");

    const focus = buildConfiguredStateRule("focus", theme.focus);

    const specificAfterFocus = keys
      .filter(isSpecificFocusOrSubmitKey)
      .map((key) => buildConfiguredStateRule(key, theme[key]))
      .filter(Boolean)
      .join("\n");

    return {
      nonFocusRules: nonFocus,
      focusRule: focus,
      specificFocusAndSubmitRules: specificAfterFocus,
    };
  }, [theme]);

  return (
    <StyledBox
      {...props}
      id={id ? `${id}-field-styles` : undefined}
      style={{ ...cssVariables, ...style }}
      className={["field-styles", className].filter(Boolean).join(" ")}
      $nonFocusRules={nonFocusRules}
      $focusRule={focusRule}
      $specificFocusAndSubmitRules={specificFocusAndSubmitRules}
    >
      {children}
    </StyledBox>
  );
};

type StyledBoxProps = {
  $nonFocusRules: string;
  $focusRule: string;
  $specificFocusAndSubmitRules: string;
};

const StyledBox = styled.div<StyledBoxProps>`
  .field-storage {
    --active-border      : ${BASE_TOKENS.border};
    --active-box-shadow  : ${BASE_TOKENS.boxShadow};
    --active-outline     : ${BASE_TOKENS.outline};
    --active-background  : ${BASE_TOKENS.background};
    --active-label-color : ${BASE_TOKENS.labelColor};
    --active-tool-color  : ${BASE_TOKENS.toolColor};
  }

  .field-storage .display-box {
    border        : var(--active-border) !important;
    box-shadow    : var(--active-box-shadow) !important;
    outline       : var(--active-outline) !important;
    background    : var(--active-background) !important;
    transition    : border-color 0.15s ease, box-shadow 0.15s ease, outline 0.15s ease;
    border-radius : 4px;
  }

  .field-storage:not(.focused) .display-box {
    box-shadow: none !important;
  }

  .field-storage .field-label {
    color: var(--active-label-color) !important;
  }

  .field-storage .field-tool {
    color   : var(--active-tool-color) !important;
    opacity : 0;
  }

  .field-storage:hover .field-tool {
    opacity : 1;
  }

  ${(p) => p.$focusRule}
  ${(p) => p.$nonFocusRules}
  ${(p) => p.$specificFocusAndSubmitRules}
`;