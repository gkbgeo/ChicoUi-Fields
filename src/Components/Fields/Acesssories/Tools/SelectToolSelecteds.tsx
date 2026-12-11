
import { FC, useContext } from "react";
import styled from "styled-components";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faList } from "@fortawesome/free-solid-svg-icons";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TSelectToolSelectedsProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";
import { TOption } from "../../GlobalStates/FormField_I&T";


export const SelectToolSelecteds:FC<TSelectToolSelectedsProps> = ({
    manegerContentFn, 
    position = 'top', 
    ...props}) => {

    const   context         = useContext(FieldContext);
    const { fieldStore}     = context
    const state             = fieldStore
    
    if (!state) return null

    const field             = state?.field.toUpperCase()  

    if (!context || field !== 'SELECT')  return errorComponent

    const options               = state.optionsConfig.options as TOption[]
    const value                 = (state.value || []) as string[]
    const descriptionOptions    = options?.filter(opt => value.includes(opt.value)).map(opt=>opt.description) || []
    const shouldRender          = value.length > 1
    const sanitizeTitleBody     = manegerContentFn 
                                    ?   manegerContentFn(descriptionOptions) 
                                    :   <ul>{descriptionOptions.map((item, index) => (
                                            <li key={index}>{item}</li>))}
                                        </ul>

    if (!shouldRender) return null;

    return (

        
        <StyledBox className    = "field-tool-selecteds field-tool" {...props}>

            {<FaIcon    icon        =   {faList} 
                        titleHeader =   {'Selecionados'}
                        position    =   {position}
                        titleBody   =   {sanitizeTitleBody}/>}
        
        </StyledBox>

    );
}

export const Selecteds = SelectToolSelecteds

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
                                messages        =   {["Componente renderizado fora do contexto esperado.", "Este componente precisa estar dentro de um contexto de campo Select."]}
                                componentName   =   "select.tool.Selecteds" />