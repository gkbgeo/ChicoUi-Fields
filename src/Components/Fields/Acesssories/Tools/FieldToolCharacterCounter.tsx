import { FC, useContext } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TFieldToolCharCountProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";

export const FieldToolCharacterCounter:FC<TFieldToolCharCountProps> = ({contentManagementFn , ...props}) => {

    const context               = useContext(FieldContext);
    const { fieldStore }        = useContext(FieldContext);
    const state                 = fieldStore

    if (!state) return null

    const shouldRender = !state.readOnly && !state.disabled
    if (!shouldRender) return null;

    const field                 = state?.field.toUpperCase()  
    const allowedFields         = ['INPUT', 'TEXTAREA']

    if (!context || !allowedFields.includes(field)) return errorComponent;

    const value     =   state.value
    const maxLen    =   state.maxLength
    const content   =   contentManagementFn  
                            ? contentManagementFn (state) 
                            : (maxLen 
                                ? String(value.length) + '/' + maxLen 
                                : value.length)


    return (
        
        <StyledBox className='field-tool-character-counter field-tool' {...props}>

            {content}

        </StyledBox>

    );
}

export const ChartCounter = FieldToolCharacterCounter

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------

const StyledBox= styled.div`
    font-size       :   .7rem               ;
    color           :   #2e6599           ;
    height          :   auto                ;
    padding         :   2px 4px 2px 4px     ;
    border-radius   :   3px                 ;
    margin          :   3px 1px 1px 1px     ;   
`

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo Input ou Textarea."]}
                            componentName  =   "field.tool.CharCount"  />
