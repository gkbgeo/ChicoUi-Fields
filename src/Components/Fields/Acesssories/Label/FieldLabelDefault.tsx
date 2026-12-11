import { styled } from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useContext, useEffect } from "react";
import { FieldContext } from "../../Configs/FieldContext";

export const FieldLabelDefault: React.FC<React.HTMLAttributes<HTMLLabelElement>> = ({
  children,
  ...props
}) => {
  const context = useContext(FieldContext);

  // 1. Captura com fallback para evitar erros se o contexto não existir
  const updateFieldInternally = context?.updateFieldInternally;
  const state                 = context?.fieldStore;
  const labelValue            = children;

  // 2. Mover a atualização para o useEffect
  useEffect(() => {
    if (state?.id && updateFieldInternally) {
      updateFieldInternally(state.id, { label: labelValue }, state.field);
    }
  }, [state?.id, state?.field, labelValue, updateFieldInternally]);

  function handleClick() {
    if (state.field === 'select') {
     updateFieldInternally(state.id, {isDropdownOpen: true, clicked: true, focused: true }, state.field);
    } if (state.field === 'checker') {
     updateFieldInternally(state.id, {clicked: true, focused: true }, state.field);
    }
  }

  // 3. validação do contexto após os Hooks
  if (!context) return errorComponent;

  return (
    <StyledBox onClick={handleClick} htmlFor={state?.id} {...props}
      className={["field-label-container", props.className].filter(Boolean).join(" ")}>
      {state?.label || labelValue}
    </StyledBox>
  );
};

export const LabelDefault = FieldLabelDefault;

//--------------------------------------------------------------------------------
//                            ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.label`
  display     :   flex        ;
  align-items :   center      ;
  height      :   25px        ;
`
//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)"]}
                            componentName  =   "field.LabelRoot"  />