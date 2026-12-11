/* eslint-disable @typescript-eslint/no-explicit-any */
import styled from "styled-components";
import { FC, useContext } from "react";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";
import { TFieldDisplayBoxProps } from "./Config/Display_I&T";

export const FieldDisplayBox: FC<TFieldDisplayBoxProps> = ({
  children,
  ...props
}) => {

  const context = useContext(FieldContext);
  if (!context) return errorComponent;

  const { fieldStore } = context;
  if (!fieldStore) return null;

  return (

    <StyledBox
      // onMouseDown = {(e) => e.preventDefault()}
      {...props}
      className   = {[`${fieldStore.id}-display-box` , "display-box", props.className].filter(Boolean).join(" ")}>
        
        {children}
            
    </StyledBox>
      
  );

};

export const SelectDisplay  = FieldDisplayBox
export const FileDisplay    = FieldDisplayBox

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  width       : 100%;
  min-height  : 36px;
  border      : 1px solid #e5e5e5;
  display     : flex;
  align-items : center;
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = (
  <ComponentRenderingError
    messages={[
      "Componente renderizado fora do contexto esperado.",
      "Verifique os contextos necessários para renderizar o dropdown.",
    ]}
    componentName="FieldDropdownRoot"
  />
);