
import { FC, ReactNode, useContext } from "react";
import styled from "styled-components";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faBoltLightning } from "@fortawesome/free-solid-svg-icons";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TSelectToolSelectedsProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";


export const FieldToolSelectAll:FC<Omit<TSelectToolSelectedsProps, 'manegerContentFn'> & {children?: ReactNode}> = (
    {children,  ...props}
    ) => {

    const   context                 = useContext(FieldContext);
    const { fieldStore, 
            updateFieldInternally}  = context
    const state                     = fieldStore
    const allowedFields             = ['SELECT', 'CHECKER']
    
    if (!state) return null
    const field                 = state?.field.toUpperCase()  
    
    if (!context || !allowedFields.includes(field)) return errorComponent

    const options = state.optionsConfig ? (state.optionsConfig.options || []) :  [] 
    
    const max = Math.max(0, Math.floor(state.max));
    const selectionLimit = Math.min(max, options.length);
    const isAtSelectionLimit = max > 0 && state.value.length >= max;
    const selectedValues = state.value;

    if (max === 0 || options.length === 0) return null;
    
    function handleClick() {
        if (isAtSelectionLimit) {
            updateFieldInternally(state.id, { value: [] }, state.field);
            return;
        }

        const valuesToSelect = options
            .slice(0, selectionLimit)
            .map((item) => item.value)
            .filter((value) => !selectedValues.includes(value))
            .slice(0, max - selectedValues.length);

        if (valuesToSelect.length > 0) {
            updateFieldInternally(state.id, { value: valuesToSelect }, state.field);
        }
    }

    return (
        
       <StyledBox className    = "field-tool-select-all field-tool" {...props} onClick = {handleClick}>

            {children ?? <FaIcon    icon        =   {faBoltLightning}
                                    titleBody   =   {isAtSelectionLimit ? "Desmarcar tudo" : "Selecionar tudo"}/>}
        
        </StyledBox>

    );
}

export const SelectAll = FieldToolSelectAll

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
                                messages        =   {["Componente renderizado fora do contexto esperado.", "Este componente precisa estar dentro de um contexto de campo Select ou Checker."]}
                                componentName   =   "select.tool.SelectAll (ou checker.tool.CheckerAll)" />