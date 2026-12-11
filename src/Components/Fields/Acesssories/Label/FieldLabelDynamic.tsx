import { styled } from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { ReactNode, useContext, useEffect } from "react";
import { FieldContext } from "../../Configs/FieldContext";

export type TLabelModeStyle = Pick<
  React.CSSProperties,
  'top' | 'left' | 'background' | 'border' | 'color' | 'padding' | 'fontSize' | 'fontWeight' | 'width' 
>;

export type TFieldLabelDinamicProps = {
  emptyModeLabel  : {text: string, style: TLabelModeStyle};
  activeModeLabel : {text?: string, style: TLabelModeStyle};
} & React.HTMLAttributes<HTMLLabelElement>


export const FieldLabelDynamic: React.FC<TFieldLabelDinamicProps> = ({
  emptyModeLabel,
  activeModeLabel,
  className: customClassName,
  style: containerStyle,
  ...props
}) => {

  const context                 = useContext(FieldContext);

  // 1. Captura com fallback para evitar erros se o contexto não existir
  const updateFieldInternally   = context?.updateFieldInternally;
  const state                   = context?.fieldStore;

  // 2. Mover a atualização para o useEffect
  useEffect(() => {
    if (state?.id && updateFieldInternally && emptyModeLabel.text) {
      updateFieldInternally(state.id, { label: emptyModeLabel.text }, state.field);
    }
  }, [state?.id, state?.field, emptyModeLabel.text, updateFieldInternally]);

  function handleClick() {
    if (state.field === 'select') {
    // updateFieldInternally(state.id, {isDropdownOpen: true, clicked: true, focused: true }, state.field);
    } if (state.field === 'checker') {
     updateFieldInternally(state.id, {clicked: true, focused: true }, state.field);
    }
  }

  // 3. validação do contexto após os Hooks
  if (!context) return errorComponent;


  const isActiveMode = state?.focused || (state?.value && state?.value.length > 0) 

  console.log(isActiveMode)

  const label     = isActiveMode 
                    ? (activeModeLabel.text || emptyModeLabel.text) 
                    : (emptyModeLabel.text) 

  const modeStyle = isActiveMode 
                    ? activeModeLabel.style  
                    : emptyModeLabel.style

  const labelClassName = [
    "field-label-box",
    isActiveMode ? "active-mode" : "",
    customClassName
  ].filter(Boolean).join(" ");

      console.log(modeStyle)

  return (

    <LabelContainer  
      style   = {{...containerStyle}} 
      onClick = {handleClick}>
      <LabelBox
        className = {labelClassName}
        htmlFor   = {state?.id}
        {...props}
        style={{...modeStyle}}>
          {label}
      </LabelBox>
    </LabelContainer>

  );
};

export const LabelDynamic = FieldLabelDynamic;

//--------------------------------------------------------------------------------
//                            ESTILOS
//--------------------------------------------------------------------------------
const LabelContainer = styled.div`
  position      : relative;
`;

const LabelBox = styled.label`
  position      : absolute;
  z-index       : 9999;
  transition    : all 250ms ease-in-out;

  &.active-mode {
    width       : max-content;
    white-space : nowrap;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages       =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)"]}
                            componentName  =   "field.LabelRoot"  />