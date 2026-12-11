import { faRotateRight } from "@fortawesome/free-solid-svg-icons";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { FC, useContext } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TSelectToolReloadProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";


export const SelectToolReloadOptions:FC<TSelectToolReloadProps> = ({children, ...props}) => {

    const context                   = useContext(FieldContext);
    const { fieldStore,
            updateFieldInternally}  = context;
    const state                     = fieldStore
    
    if (!state) return null

    const field                 = fieldStore.field

    if (!context || field !== 'select') return errorComponent;

    const shouldRender =  state.optionsConfig?.options?.length > state.optionsConfig?.pagination.pageSize
    
    if (!shouldRender) return null;

    const handleClick = () => {
        const initialOptions = state.optionsConfig.initials || [];
        const pageSize = state.optionsConfig.pagination.pageSize || 10;

        updateFieldInternally(state.id, {
            optionsConfig: {
                ...state.optionsConfig,
                options: initialOptions,
                pagination: {
                    ...state.optionsConfig.pagination,
                    page: 2, // Se as iniciais correspondem à página 1, a próxima busca será a página 2
                    hasMore: initialOptions.length >= pageSize, // Restaura o hasMore de acordo com a quantidade
                    isLoading: false
                }
            }
        }, 'select');
    };

    return (

        <StyledBox className   =   "field-reload-options-tool field-tool" {...props} onClick = {handleClick}>

            {children ?? <FaIcon     
                icon            =   {faRotateRight}
                titleBody       =   {"Recarregar opções iniciais"} 
                position        =   "top"/>}
    
        </StyledBox>

    );
}

export const ReloadOptions = SelectToolReloadOptions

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
                            componentName  =   "select.tool.Reload"  />
    