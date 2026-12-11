import { FC, useContext } from "react";
import styled from "styled-components";
import { FieldContext } from "./Configs/FieldContext";
import { ComponentRenderingError } from "../RenderingError/ComponentRenderingError";



export const FieldBox: FC<React.HTMLAttributes<HTMLDivElement>> = ({ id, children, ...props }) => {

  const context = useContext(FieldContext);

  if (!context) return errorComponent;
  

  return (

    <StyledBox
      id={id ? `${id}-field-box` : undefined}
      {...props}
      className={['field-box', props.className].filter(Boolean).join(' ')}>

      {children}

    </StyledBox>

  );

};

export const InputBox     = FieldBox;
export const SearchBox    = FieldBox;
export const TextareaBox  = FieldBox;
export const SelectBox    = FieldBox;
export const FileBox      = FieldBox;
export const CheckerBox   = FieldBox;

//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`
  width: 100%;
  display:flex;
`

 //--------------------------------------------------------------------------------
 //                                      COMPONENTE DE ERRO
 //--------------------------------------------------------------------------------
 const errorComponent = <ComponentRenderingError 
                             messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                     "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                             componentName  =   "field.Box"  />
