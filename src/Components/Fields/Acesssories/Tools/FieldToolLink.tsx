import { faShare } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { FC, useContext } from "react";
import { TFieldToolLinkProps } from "./Configs/FieldTools_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";


export const FieldToolLink:FC<TFieldToolLinkProps> = ({children, url, ...props}) => {

    const context   =   useContext(FieldContext);
    
    if (!context) return errorComponent

    return (

        <StyledBox  className = "field-tool-link field-tool" {...props}>

            {children ?? 
            <FaIcon     icon      = {faShare} 
                        titleBody = {`Ir para ${url}`}
                        onClick   = {()=>window.open(`${url}`, '_blank')}/>}

        </StyledBox>
        
    );
    
};
    
export const Link = FieldToolLink

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    .faicon-box{
        cursor      :   pointer     ;
    }
`
//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                            componentName  =   "field.tool.Link"  />
