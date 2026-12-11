/* eslint-disable @typescript-eslint/no-unused-expressions */
import {  FC, useContext } from "react";
import styled, { css } from "styled-components";
import { TSelectDropdownOptionSummaryProps } from "./Configs/Dropdown_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import DropdownContext from "react-bootstrap/esm/DropdownContext";
import { TSelectFieldInnerProps } from "../../GlobalStates/FormField_I&T";
import { FieldContext } from "../../Configs/FieldContext";


export const SelectDropdownOptionSummary:FC<TSelectDropdownOptionSummaryProps> = ({manegerContentFn, ...props}) => {
    
    const context               = useContext(FieldContext)
    const dropdownRootContext   = useContext(DropdownContext)
    if (!dropdownRootContext)   return errorComponent
    const selectState           = context.state as TSelectFieldInnerProps

    if (!manegerContentFn)      return null

    return (

        <StyledBox {...props} className={['select-dropdown-option-summary', props.className].filter(Boolean).join(' ')}>
                
            {manegerContentFn(selectState)}

        </StyledBox>

    );

}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`

    ${() => css`
        padding         : 0 3px 0 3px   ;
        margin          : 3px 0 3px 0   ;
        text-align      : center        ;
        min-width       : 90%           ;
        display         : flex          ;  
        background      : #e5e5e5     ;
        color           : grey          ;   
        
        span {
            margin-left     :   5px;
        }
        
    `}
    
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente deve ser usado dentro do Dropdown de um campo Select."]}
                            componentName  =   "select.Dropdown.SearchResume"  />

