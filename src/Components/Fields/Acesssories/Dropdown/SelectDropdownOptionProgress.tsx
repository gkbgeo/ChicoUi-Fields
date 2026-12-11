import styled from "styled-components";
import ProgressBar from 'react-bootstrap/ProgressBar';
import { FC, useContext } from "react";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { DropdownContext } from "./Configs/DropdownContext";
import { FieldContext } from "../../Configs/FieldContext";

export const SelectDropdownOptionProgress:FC<React.HTMLAttributes<HTMLDivElement>> = ({...props}) => {

    const context               = useContext(FieldContext)
    const dropdownRootContext   = useContext(DropdownContext)
    
    if (!dropdownRootContext) return errorComponent

    const { fieldStore }        =   context;
    const state                 =   fieldStore

    if (!state) return null

    const maxSels       =   state.max
    const value         =   state.value?.length || 0
    const result        =   (100*(value))/(maxSels !== undefined ?  maxSels : 0)
    const shouldRender  =   maxSels && maxSels > 1

    if (!shouldRender) return null;

    return (

        <StyledBox {...props} className = {["dropdown-progress", props.className].filter(Boolean).join(" ")}>

            <div>

                <div className="zero-options">
                    0
                </div>

                <div className="progress-bar-box">
                    <ProgressBar now={result} label={value} striped/>
                </div>

                <div className="max-options">
                    {maxSels}
                </div>
            
            </div>

        </StyledBox>

    );
}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    padding         : 0 3px 0 3px;
    margin          : 3px 0 3px 0;
    text-align      : center;
    min-width       : 100%;

    > div {
        border          :   1px solid rgba(129, 129, 129, 0.257);
        display         :   flex                    ;
        padding         :   3px                     ;
        border-radius   :   4px                     ;
        text-align      :   center                  ;
        background      :   white                 ;

        .zero-options{
            margin      :   2px                 ;
            height      :   20px                ;
        }

        .progress-bar-box{
            width       :   95%                 ;
            height      :   20px                ;
            margin-top  :   4px                 ;
        }

        .max-options{
            margin      :   2px                 ;
            height      :   20px
        }

    }

`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente deve ser usado dentro do Dropdown de um campo Select."]}
                            componentName  =   "select.Dropdown.Progress"  />