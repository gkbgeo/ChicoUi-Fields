import styled from "styled-components";
import { faExclamationTriangle, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FC, useContext } from "react";
import { TFieldValidationFlagToggle } from "./Config/ValidationFlag_I&T";
import { FieldContext } from "../../../Configs/FieldContext";
import { ComponentRenderingError } from "../../../../RenderingError/ComponentRenderingError";
import { FaIcon } from "../../../../Utils/Icons/FaIcon";

export const FieldToolValidationFlagToggle: FC<TFieldValidationFlagToggle> = ({iconDanger, iconSuccess, ...props}) => {

    const context = useContext(FieldContext);
    
    if (!context) return errorComponent

    const {fieldStore} = context

    const state = fieldStore

    if (!state) return null

    const {readonly, disabled, ready, required} = state

    const shouldRender = (required || !readonly || !disabled) 
    if (!shouldRender) return null;
  
  return (

    <StyledBox {...props} className={["field-validation-flag-toggle", "field-tool-validation", "field-validation-flag", props.className].filter(Boolean).join(" ")}>

      <div>{ ready 
              ? (iconSuccess  || <FaIcon icon =  {faThumbsUp}            titleBody = "Campo está pronto!"        style= {{ color: 'rgb(111, 166, 160)' }}/>)
              : (iconDanger   || <FaIcon icon =  {faExclamationTriangle} titleBody = "Este campo é obrigatório!" style= {{ color: 'rgb(253, 115, 91)'  }}/>)}
      </div>

    </StyledBox>

  );

};

export const ValFlagToggle = FieldToolValidationFlagToggle

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div` 
  font-size   :   .7rem       ;
  width       :   auto        ;

  .faicon-box{
      width       :   15px        ;
      cursor      :   default     ;
  }
`

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)"]}
                            componentName  =   "field.requiredFlag.Toggle"  />