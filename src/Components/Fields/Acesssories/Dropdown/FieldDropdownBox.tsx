/* eslint-disable @typescript-eslint/no-explicit-any */
import styled from "styled-components";
import { FC, useContext } from "react";
import { TFieldDropdownBoxProps } from "./Configs/Dropdown_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";
import { DropdownContext } from "./Configs/DropdownContext";

export const FieldDropdownBox: FC<TFieldDropdownBoxProps> = ({
  children,
  ...props
}) => {


  const context = useContext(FieldContext);
  if (!context) return errorComponent;

  const { fieldStore } = context;
  if (!fieldStore) return null;

  return (

    <DropdownContext.Provider value={{ type: "dropdown" }}>

      <StyledBox
        onMouseDown = {(e) => e.preventDefault()}
        {...props}
        className   = {[`${fieldStore.id}-dropdown-box` , "dropdown-box", props.className].filter(Boolean).join(" ")}>
          
          {children}
              
      </StyledBox>
      
    </DropdownContext.Provider>

  );

};

export const SelectDropdown = FieldDropdownBox
export const SearchDropdown = FieldDropdownBox
export const InputDrodown   = FieldDropdownBox

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  background  : white;
  border      : 1px solid #e5e5e5;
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