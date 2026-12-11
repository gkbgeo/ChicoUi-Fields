import  styled from "styled-components";
import { faEye, faEyeSlash }   from "@fortawesome/free-solid-svg-icons";
import { FC, useContext } from "react";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { TInputToolTogglePassProps } from "./Configs/FieldTools_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";


export const InputToolTogglePass:FC<TInputToolTogglePassProps> = ({
  onClick                               , 
  titleHidden   = 'Visualizar senha'    , 
  titleShow     = 'Esconder senha'      ,
  iconDefHidden = faEyeSlash            ,
  iconDefShow   = faEye                 ,
  ...props}) => {

  const context               = useContext(FieldContext);
  const { fieldStore,
      updateFieldInternally}  = context;
  const state                 = fieldStore

  if (!state) return null

  if (!context || (state.type !== 'password' && state.type !== 'text') ) return errorComponent;
  
  let useTitleBody  =   titleShow
  let useIcon       =   iconDefShow

  if (state.type === 'text') {
    useTitleBody    =  titleHidden
    useIcon         =  iconDefHidden
  }

  const handleClick = () => {
    if (onClick)  { onClick(state.type);} 
    else          { updateFieldInternally(state.name, { type: state.type === 'password' ? 'text' : 'password' }, state.field);}
  };


  return (

    <StyledBox className = {"field-tool-toggle-pass field-tool"} {...props}>

      <FaIcon icon        =   {useIcon} 
              titleBody   =   {useTitleBody}
              onClick     =   {handleClick}/>

    </StyledBox>

  );

}

export const TogglePass = InputToolTogglePass

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`
  .faicon-box{
    cursor      :   pointer    ;
  }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo Input type='password'."]}
                            componentName  =   "input.tool.TooglePass"  />