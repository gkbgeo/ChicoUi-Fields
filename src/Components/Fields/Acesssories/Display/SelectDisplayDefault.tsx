import { useContext } from "react";
import styled from "styled-components";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { TSelectDisplayDefaultProps } from "./Config/Display_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";


export const SelectDisplayDefault:React.FC<TSelectDisplayDefaultProps> = ({icon, placeholder, ...props})=> {

  const context = useContext(FieldContext);
    
  if (!context) return errorComponent

  const state           = context.fieldStore;

  if (!state) return null

  const displayContent  = (state?.valueDescription ?? '') as string;
  const value           = (state?.value ?? []) as string[];
  
  let useDisplayContent: string | null;

  if (displayContent.length > 0) {
    const extraCount  = value.length > 1 ? (value.length - 1) : 0;
    const separator   = displayContent.includes(',') ? ',' : ' e '
    useDisplayContent = displayContent.split(separator)[0] + (extraCount > 0 ? `${" + " + extraCount}` : ''); 
  } 
  else {
    useDisplayContent = null;
  }

  return (
      
    <StyledBox  className = { [props.className , 
                              'display-default-container', 
                              'select-display-default-container'].filter(Boolean).join(" ")} 
                {...props}>

      <div className= {`display-content ${!displayContent ? 'empty-color' : ''}`}>
        {useDisplayContent || placeholder} 
      </div>

      {!state 
          ? <div></div>
          : !state.readOnly 
              && !state.disabled
              &&  <div className  = {`box-icon-toggle-dropdown ${state.isDropdownOpen ? 'dropdown-open' : 'dropdown-close'}`}>
                    <div>{icon || <FaIcon icon={faAngleDown} />}</div>
                  </div>}
      
    </StyledBox> 
        
  );

};

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
// Definindo o componente Container com o tipo de propriedades
const StyledBox = styled.div`
  width       : 100%    ;
  font-size   : 16px    ;
  display     : flex    ;
  align-items : center  ;
  cursor      : pointer ;
  overflow    : hidden  ;
  padding     : 5px 10px;
  background  : transparent;

  .display-content {
    width     : 100%;
    background: transparent;
  }

  .empty-color {
    color: #adb5bd;
  }

  .box-icon-toggle-dropdown {
    div {
      transition: transform 0.3s ease 0.2s;
      display: inline-block;
    }

    &.dropdown-open div {
      transform: rotate(180deg);
    }

    &.dropdown-close div {
      transform: rotate(0deg);
    }
  }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo Select"]}
                            componentName  =   "SelectDisplayDefault"  />

