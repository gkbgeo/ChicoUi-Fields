import styled from "styled-components";
import { FC, useContext } from "react";
import { IFieldValidationFlagFreeProps } from "./Config/ValidationFlag_I&T";
import { FieldContext } from "../../../Configs/FieldContext";
import { ComponentRenderingError } from "../../../../RenderingError/ComponentRenderingError";


export const FieldToolValidationFlagFree:FC<IFieldValidationFlagFreeProps> = ({contentManagementFn , ...props}) => {

    const context = useContext(FieldContext);
    
    if (!context) return errorComponent

    const {fieldStore} = context

    const state = fieldStore

    if (!state) return null

    return (

        <StyledBox {...props} className={["field-tool-validation-flag-free", "field-tool-validation", "field-tool", props.className].filter(Boolean).join(" ")}>
            
            {contentManagementFn (state)}
    
        </StyledBox>
        
    ); 
 };

 export const ValFlagFree = FieldToolValidationFlagFree
    
//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div` 
    font-size   :   .7rem       ;
    width       :   auto        ;
    margin      :   0 3px 3 0   ;
    height      :   20px        ;
 `

 //--------------------------------------------------------------------------------
 //                                      COMPONENTE DE ERRO
 //--------------------------------------------------------------------------------
 const errorComponent = <ComponentRenderingError 
                             messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                     "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                             componentName  =   "field.validationFlag.Free"  />