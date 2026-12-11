/* eslint-disable @typescript-eslint/no-unused-expressions */
import { FC, useContext } from "react"
import { TFieldToolRestoreProps } from "./Configs/FieldTools_I&T"
import { FaIcon } from "../../../Utils/Icons/FaIcon"
import styled from "styled-components";
import { faTrashArrowUp } from "@fortawesome/free-solid-svg-icons/faTrashArrowUp";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";


export const FieldToolRestore:FC<TFieldToolRestoreProps> = ({onClick, children, ...props}) => {

    const context               = useContext(FieldContext);
    const { fieldStore,
        updateFieldInternally}  = context;
    const state                 = fieldStore

    if (!state) return null

    if (!context) return errorComponent;

    const initialValue      = state.valueInitial
    const value             = state.value
    const field             = state.field   

    const handleClick = () => {
        onClick 
            ? onClick(initialValue) 
            : updateFieldInternally(state.id, {value: initialValue}, field) 
    }

    const shouldRender =  initialValue && initialValue.length > 0 && 
                    (JSON.stringify(value) != JSON.stringify(initialValue)) &&
                    !state.readOnly && !state.disabled

    if (!shouldRender) return null;

    return (

        <StyledBox  className   =   "field-tool-restore field-tool" {...props} onClick = {handleClick}>

            {children ??
            <FaIcon icon        =   {faTrashArrowUp} 
                    titleBody   =   {'Restaurar valor inicial do campo'}/>}

        </StyledBox>

    );
    
}

export const Restore = FieldToolRestore

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    .faicon-box{
        cursor      :   pointer     ;
    }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                            componentName  =   "field.tool.Restore"  />
