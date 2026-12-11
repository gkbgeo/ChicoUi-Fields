import { FC, useContext} from "react";
import { styled } from "styled-components";
import { FieldContext } from "../../Configs/FieldContext";
import { TFieldListProps } from "./Configs/Dropdown_I&T";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import { DropdownContext } from "./Configs/DropdownContext";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";


export const InputDropdownList: FC<TFieldListProps> = ({
  chooseFn,
  ...props
}) => {

  const { fieldStore, 
          updateFieldInternally }   =   useContext(FieldContext);
  const drpdwnContext               =   useContext(DropdownContext)
  const state                       =   fieldStore;

  if (!drpdwnContext || drpdwnContext.type !== "dropdown" || state.field !== 'input') {
    return errorComponent
  }

  // ---------------------------------------------
  // Selecionar Opção
  // ---------------------------------------------
  const choose = (value: string) => {
    const suggestionsConfig = state.suggestionsConfig;
    updateFieldInternally(state.id, { value           : chooseFn? chooseFn(state.value, value) : value, 
                                      isDropdownOpen  : false, 
                                      skipNextSuggestionsSearch: true,
                                      suggestionsConfig: {
                                        ...suggestionsConfig,
                                        suggestions: suggestionsConfig.loadFn
                                          ? []
                                          : suggestionsConfig.suggestions,
                                        loading: false
                                      }}, "input");};

  const handleClickCloseSuggestions = () => {
    const suggestionsConfig = state.suggestionsConfig;
    updateFieldInternally(fieldStore.id, {suggestionsConfig: {
                                           ...suggestionsConfig,
                                           suggestions: suggestionsConfig.loadFn
                                             ? []
                                             : suggestionsConfig.suggestions,
                                           loading: false
                                          },
                                          isDropdownOpen    : false,}, 'input');
  }

  
  // Se não houver results ou array vazio, podemos evitar renderizar a lista vazia
  const suggestionsConfig = state?.suggestionsConfig;
  const term = state?.value ?? '';
  const suggestions = suggestionsConfig?.loadFn
    ? suggestionsConfig.suggestions
    : suggestionsConfig?.suggestions.filter((suggestion) =>
        term.length > 0
        && term.length >= suggestionsConfig.minSearchLength
        && suggestion.toLowerCase().includes(term.toLowerCase())
      ) || [];
  const shouldRender  = suggestions.length > 0

  if (!shouldRender) return null

  return (

    <StyledBox  id          =   'list-results-container'
                {...props}
                className   =   {['list-results-container', props.className].filter(Boolean).join(' ')}>

        <ListResultsTitle className='list-results-title'>
            <div>
                Sugestões
            </div>
            <div className='button-close-results'>
                <FaIcon icon={faCircleXmark} onClick={handleClickCloseSuggestions}/>
            </div>
        </ListResultsTitle>

        <ListResultsContent className="list-results-content">

          {suggestions.map((li: string, i: number) => (

            <li 
              key             =   {i}
              onClick         =   {() => choose(li)}
              onMouseEnter    =   {e => e.currentTarget.style.background = "#f5f5f5"}
              onMouseLeave    =   {e => e.currentTarget.style.background = "white"}>
              
              {li}
            
            </li>

          ))}

        </ListResultsContent>

    </StyledBox>

  );

};



//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  width           : 100%;
  margin          : 0;
  padding         : 0;
  listStyle       : none;
  maxHeight       : 200px;
  overflowY       : auto;
  background      : white;
  border-radius   : 4px;
  width           : 100%;
  padding         : 5px;
`
const ListResultsTitle = styled.div`
    display         :   flex                ;
    padding         :   10px                ;
    background      :  rgb(224, 224, 224) ;          
    justify-content :   space-between       ;
    border-radius   :   4px 4px 0 0         ;
    font-weight     :   bold                ;
    color           :   white               ;
    
    .button-close-results{
        color            :   white           ;
        height           :   25px            ;
        width            :   20px            ;
        text-align       :   end             ;
        font-size        :   1rem            ;

        .faicon-box {
            padding     :   0               ;
        }

        :hover{
            color   :   #2e6599           ;
            cursor  :   pointer             ;
        }  
    }
`
const ListResultsContent = styled.ul`
  list-style    : none;
  padding       : 4px;
  display       : flex;
  gap           : 3px;
  flex-wrap     : wrap;
  margin-bottom : 0px !important;

  li {
    min-width     : 100px;
    border-radius : 4px;
    padding       : 5px;
  }
`

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages       =   {[ "Componente renderizado fora do contexto esperado.", 
                                                  "Este componente deve ser usado dentro do Dropdown de um campo Input."]}
                            componentName  =   "InputDropdownList"  />