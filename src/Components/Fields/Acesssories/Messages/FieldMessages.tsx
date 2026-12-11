import styled from "styled-components";
import { TFieldMessagesProps } from "../Config/Acessories_I&T";
import { useContext } from "react";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";

export const FieldMessages:React.FC<TFieldMessagesProps> = ({contentManegeFn, ...props}) => {

    const context = useContext(FieldContext);
    
    if (!context) return errorComponent

    const {fieldStore} = context

    if (!contentManegeFn) return null


    return (

        <StyledBox {...props} className = {["field-messages", props.className].filter(Boolean).join(" ")}>

            {contentManegeFn(fieldStore)}
                
        </StyledBox>

    );
    
};

export const Message = FieldMessages
    
//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div``

 //--------------------------------------------------------------------------------
 //                                      COMPONENTE DE ERRO
 //--------------------------------------------------------------------------------
 const errorComponent = <ComponentRenderingError 
                             messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                     "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..) "]}
                             componentName  =   "field.MessageRoot"  />