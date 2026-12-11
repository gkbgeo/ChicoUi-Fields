import styled from "styled-components";
import {FaIcon } from "../../../Utils/Icons/FaIcon";
import {FC, useContext          } from "react";
import {ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import {TSelectToolOptionsCountProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";


export const SelectToolOptionsCounter:FC<TSelectToolOptionsCountProps> = ({icon, title ='Número de opções', ...props}) => {

    const context               = useContext(FieldContext);
    const { fieldStore}         = context;
    const state                 = fieldStore
    
    if (!state) return null

    const field                 = fieldStore.field

    if (!context || field !== 'select') return errorComponent;

    const numOptions        = state.optionsConfig?.options?.length
    const shouldRender      = numOptions > 0 && !state.readOnly && !state.disabled

    if (!shouldRender) return null;

    return (

        <StyledBox  className   =   "field-tool-options-counter field-tool" {...props}>

            {icon ?? 
            <FaIcon icon        =   {numOptions} 
                    titleBody   =   {title}
                    className   =   "top-field-icons faicon-box"/>}

        </StyledBox>
        
    );
}

export const OptionsCounter = SelectToolOptionsCounter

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
                                                    "Este componente precisa estar dentro de um contexto de campo Select."]}
                            componentName  =   "select.tool.OptionsCount"  />
