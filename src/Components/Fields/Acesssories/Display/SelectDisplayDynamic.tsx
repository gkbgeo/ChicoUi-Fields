/* eslint-disable @typescript-eslint/no-unused-expressions */
import { FC, useContext  } from "react";
import styled from "styled-components";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faAngleDown, faLink, faXmark } from "@fortawesome/free-solid-svg-icons";
import { TSelectDisplayDynamicProps } from "./Config/Display_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";
import { TOption } from "../../GlobalStates/FormField_I&T";


export const SelectDisplayDynamic:FC<TSelectDisplayDynamicProps> = ({
  baseLink, 
  placeholder = "Nada Selecionado", 
  icon, 
  onClick,
  ...props}) => {

  const context         = useContext(FieldContext);
  
  if (!context) return errorComponent

  const state           = context.fieldStore;

  if (!state) return null

  const options         = state && state.optionsConfig 
                            ? (state.optionsConfig.options?.length > 0 ? state.optionsConfig.options : state.optionsConfig.preSelecteds) as TOption[]
                            : [] as TOption[]
                            
  const value           = (state.value || [])  as string[] 

  function handleClickRemove(option: TOption) {
    const optionToRemove  = option.value.toString()
    const useValue        = value?.filter(value => value !== optionToRemove)

    onClick ? 
      onClick(useValue) : 
      context.updateFieldInternally(state.id, {value : [optionToRemove]}, 'select')
  }

  function handleClickOpenLink(item:TOption) {
    const url = baseLink+'/'+item.value
    window.open(url, '_blank');
  }

  const selectedOptions   = options?.filter((opt: TOption) => value.includes(`${opt.value}`)) 
  const displayContent    = selectedOptions && selectedOptions.length > 0
  const dropDownOpen      = state?.isDropdownOpen



  return (

    <StyledBox  className = { [props.className , 
                              'select-display-dynamic-container'].filter(Boolean).join(" ")} 
                {...props}>

      <div className  = {`display-content ${!displayContent ? 'empty-color' : ''}`}>

        {displayContent
        
        ? selectedOptions.map((item: TOption, index: number) => (

          <div className='select-display' key ={index}>

            <button 
              className         = "display-option-description"
              type              = "button"
              title             = {baseLink ? "Ir para..." : undefined}
              onClick           = {(event: { stopPropagation: () => void; }) => { event.stopPropagation();
                                                                                  if (baseLink) {handleClickOpenLink(item)} }}>
                                                                                    
                {baseLink && <FaIcon icon={faLink}  style={{color: '#0096c7', margin: '0 3px 0 0'}}/>}
                {item.description}

            </button>

            <button 
              className         = "display-option-remove"
              type              = "button"
              title             = "Desmarcar opção"
              onClick           = {(event: { stopPropagation: () => void; }) => {  event.stopPropagation(); 
                                                                                    handleClickRemove(item);  }}>
              <FaIcon icon={faXmark}/>

            </button>
            
          </div>

        )) 

        : (placeholder)} 

      </div>

      <div className  = {`box-icon-toggle-dropdown ${dropDownOpen ? 'dropdown-open' : 'dropdown-close'}`}>
        {icon || <FaIcon icon={faAngleDown} />}
      </div>

    </StyledBox>

  );
  
};

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`
  height      : auto;
  width       : 100%;
  font-size   : .8rem;
  display     : flex;
  cursor      : pointer;
  padding     : 5px;
  align-items : center;
  gap         : 5px;

  .display-content {
    width         : 100%;
    display       : flex;
    flex-wrap     : wrap;
    gap           : 4px;
    align-items   : center;
  }

  .empty-color {
    color       : #888;
    font-size   : 16px;
  }

  .box-icon-toggle-dropdown {
    transition: transform 0.3s ease 0.2s;
    display   : inline-block;
    width     : 20px;
    heigth    : 20px;
    
    path {
      color: #e5e5e5;
    }

    &.dropdown-open {
      transform: rotate(180deg);
    }

    &.dropdown-close {
      transform: rotate(0deg);
    }
  }

  .select-display {
    display   : flex;
    width     : fit-content;
    height    : auto;
    margin    : 0;
    z-index   : 10;
  }

  .display-option-description {
    display         : inline-flex;
    justify-content : center;
    align-items     : center;
    height          : auto;
    border          : 1px solid #adb5bdbc;
    border-radius   : 6px 0 0 6px;
    padding         : 2px 5px;
    white-space     : nowrap;
  }

  .display-option-remove {
    height          : auto;
    border          : 1px solid #adb5bdbc;
    border-radius   : 0 6px 6px 0;
    display         : inline-flex;
    justify-content : center;
    align-items     : center;

    margin          : 0 0 0 -1px
  }

  .display-option-remove:hover {
    background    : tomato;
    border        : 1px solid tomato;
    color         : white;
  }

  .display-option-remove .icon {
    transition: color 0.3s ease;
  }

  .display-option-remove:hover .icon {
    color: white;
  }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo Select"]}
                            componentName  =   "select.DinamicDisplay"  />