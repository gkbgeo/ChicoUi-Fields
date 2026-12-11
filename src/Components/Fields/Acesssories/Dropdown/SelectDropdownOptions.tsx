/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, memo, ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { ButtonGroup } from "react-bootstrap";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { checksOptionGrouping, chooseOptions, groupsOptions, removeDuplicatesByValue, toggleAllGroups, toggleGroup, validateOptions } from "../../Functions/SelectFunctions";
import { TOption, TSelectOptionPaginationState } from "../../GlobalStates/FormField_I&T";
import { FieldContext } from "../../Configs/FieldContext";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { DropdownContext } from "./Configs/DropdownContext";


// Fallbacks estáticos para evitar criar novas referências em cada render
const EMPTY_ARRAY: TOption[] = [];
const DEFAULT_PAGINATION: TSelectOptionPaginationState = {
  page      : 1,
  pageSize  : 10,
  isLoading : false,
  hasMore   : true,
};

type TSelectDropdownOptionsProps = React.HTMLAttributes<HTMLDivElement> & {
  formattOptionsFn?           : (options: any[]) => TOption[];
  formattOptionDescriptionFn? : (option: TOption, selected: boolean) => ReactNode;
  formattGroupNameFn?         : (group: string, open: boolean) => ReactNode;
};

export const SelectDropdownOptions: FC<TSelectDropdownOptionsProps> = ({
  formattOptionsFn,
  formattOptionDescriptionFn,
  formattGroupNameFn,
  ...props
}) => {
  
  const scrollRef                 = useRef<HTMLDivElement>(null);
  const isFetchingRef             = useRef(false);
  const [ openGroups, 
          setToggleGroups]        = useState<string[] | undefined>(undefined);
  
  //Contexto e estado do campo
  const drpDwnContext             = useContext(DropdownContext) 
  const { fieldStore ,
          updateFieldInternally } = useContext(FieldContext);
  
  const state                     = fieldStore;
  const optionsConfig             = state?.optionsConfig;
  const id                        = state?.id || '';
  const isDropdownOpen            = Boolean(fieldStore?.isDropdownOpen);
  const loadFn                    = optionsConfig?.loadFn;
  const options                   = optionsConfig?.options    || optionsConfig?.filtereds || optionsConfig?.preSelecteds || EMPTY_ARRAY
  const pagination                = optionsConfig?.pagination || DEFAULT_PAGINATION;

  // ---------------------------------------------------------------------------
  // Para resetar o scroll para o topo SEMPRE que o dropdown for ABERTO
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (isDropdownOpen && scrollRef.current) {
      // Usamos um pequeno timeout ou requestAnimationFrame para garantir 
      // que o DOM já pintou o elemento e calculou a altura da barra
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = 0;
        }
      });
    }
  }, [isDropdownOpen]);

  // ---------------------------------------------------------------------------
  // Carga Inicial de opções (Ao abrir o dropdown pela primeira vez)
  // ---------------------------------------------------------------------------
  useEffect(() => {

    if (!id || !loadFn || !isDropdownOpen || !updateFieldInternally) return;
    if (!state) return

    let isMounted = true;
    
    const syncInitialOptions = async () => {

      try {

        //Se a options ainda não está preenchida, vai buscar as opções (primeira página)
        if (!optionsConfig.options || optionsConfig.options.length === 0) {

          const loadedOptions      = await loadFn({ fieldId: id, optionsConfig });
          const formattedOptions   = formattOptionsFn ? formattOptionsFn(loadedOptions) : loadedOptions;

          if (!isMounted) return;

          //Mesma opções recém obtidas com as opções pré-selecionadas
          const mergedOptions     = [...formattedOptions, ...optionsConfig.preSelecteds || []]

          //Opções únicas com remoção de duplicatas
          const uniqueOptions     = removeDuplicatesByValue(mergedOptions);


          //Atualiza o campo select no store global (Zustand)
          updateFieldInternally(id, { optionsConfig : { ...optionsConfig, 
                                                        initials    : uniqueOptions, 
                                                        options     : uniqueOptions,
                                                        pagination  : { ...pagination, 
                                                                        page      : 2, 
                                                                        hasMore   : formattedOptions.length >= (pagination.pageSize || 10)}}}, 'select');
        }
      } catch (error) {
        console.error('Erro ao carregar opções iniciais do dropdown:', error);
      }
    };


    if (isDropdownOpen) {
      syncInitialOptions();
    }

    return () => {
      isMounted = false;
    };
  }, [id, isDropdownOpen, loadFn, updateFieldInternally, formattOptionsFn]);

  // ---------------------------------------------------------------------------
  // Função de Busca e Paginação
  // ---------------------------------------------------------------------------
  const fetchData = useCallback(

    async (isFirstLoad: boolean = false) => {

      if (!loadFn || !updateFieldInternally || pagination.isLoading || isFetchingRef.current) return;
      if (!isFirstLoad && !pagination.hasMore) return;
      if (!state) return

      isFetchingRef.current = true;
      const pageToFetch   = isFirstLoad ? 1 : pagination.page;
      const pageSize      = pagination.pageSize;

      updateFieldInternally(id, {optionsConfig: { ...optionsConfig, pagination: { ...pagination, isLoading: true }}},'select');

      try {

        const newOptions            = await loadFn({ optionsConfig });
        const formattedNewOptions   = formattOptionsFn ? formattOptionsFn(newOptions) : newOptions
        const validNewOptions       = validateOptions(formattedNewOptions);

        if (!validNewOptions) {
          updateFieldInternally(
            id,
            { optionsConfig: { ...optionsConfig, pagination: { ...pagination, isLoading: false } } },
            'select'
          );
          return null;
        }

        // 1. Obtém as opções atuais
        const currentOptions  = isFirstLoad ? [] : (optionsConfig?.options || []);
        const previousCount   = currentOptions.length;

        // 2. Une e remove duplicatas por ID/Value
        const mergedOptions   = [...currentOptions, ...validNewOptions];
        const uniqueOptions   = removeDuplicatesByValue(mergedOptions);
        
        // 3. Ordena os itens (opcional)
        const sortedOptions   = uniqueOptions.sort((a, b) => Number(a.value) - Number(b.value));

        // --- REGRA UNIVERSAL DE PAGINAÇÃO ---
        const receivedCount   = validNewOptions.length;
        const addedCount      = uniqueOptions.length - previousCount;

        const hasMore = 
          receivedCount > 0 &&             // Recebeu ao menos 1 item da API
          receivedCount >= pageSize &&     // Veio a quantidade completa solicitada
          (isFirstLoad || addedCount > 0); // De fato adicionou itens inéditos no array

        updateFieldInternally(
          id, {optionsConfig: {...optionsConfig,...(isFirstLoad && { initials: sortedOptions }),
          options: sortedOptions,
          pagination: { page: pageToFetch + 1, isLoading: false,hasMore,pageSize}}},'select');

      } catch (error) {
        console.error('Erro na busca de opções:', error);
      
        updateFieldInternally(id,{optionsConfig: {...optionsConfig,pagination: {...pagination, isLoading: false}}},'select');

      } finally {
        isFetchingRef.current = false;
      }
    },
    [id, optionsConfig, loadFn, updateFieldInternally, state, pagination, formattOptionsFn]
  );

  // ---------------------------------------------------------------------------
  // Verificação de renderização do contexto (após a declaração de TODOS os Hooks)
  // ---------------------------------------------------------------------------
  if (!drpDwnContext || drpDwnContext.type !== "dropdown" || state.field !== 'select') return errorComponent
  if (!state) return null

  // ---------------------------------------------------------------------------
  // Organização das opções
  // ---------------------------------------------------------------------------  
  //Escole as opções a serem utilizadas (filtradas ou opções padrão?)
  const choosenOptions      = chooseOptions(optionsConfig?.filtereds, options);
  //Verifica se as opções estão agrupadas ou não (pela key group na primeira opção)
  const groupingExists      = checksOptionGrouping(options)
  //Agrupa as opções em grupos ou em um único grupo noGroup
  const groupOptions        = groupsOptions(choosenOptions, groupingExists);
  //Busca os nomes de todos os grupos
  const allGroups           = Object.keys(groupOptions);
  const useOpenGroups       = openGroups ? openGroups : allGroups;

  // ---------------------------------------------------------------------------
  // Efeitos de quando o scroll é rolado para baixo
  // ---------------------------------------------------------------------------
  //Irá buscar mais opções se houver carga paginada de opções;  
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, 
      scrollHeight, 
      clientHeight }            = e.currentTarget;
    const hasScrollableContent  = scrollHeight > clientHeight + 1;
    const nearBottom            = scrollHeight - scrollTop <= clientHeight + 24;
    const canLoadMore           = Boolean(loadFn && !isFetchingRef.current && pagination.hasMore && !pagination.isLoading);

    if (canLoadMore && ((hasScrollableContent && nearBottom) || (!hasScrollableContent && options.length > 0))) {
      fetchData();
    }
  };

  // ---------------------------------------------------------------------------
  // Quando alguma opção é escolhida (click ou ENTER)
  // --------------------------------------------------------------------------- 
  const handleOptionClick = (option: TOption, group: string) => {

    const newValue      = option.value.toString()
    const selectedOption: TOption = {
      value                 : newValue,
      description           : option.description,
      group,
    };

    const hasOptionInList = options.some((item: TOption) => item.value === newValue);
    const updatedOptions  = hasOptionInList ? options : [...options, selectedOption];

    let forUpdate: any = {};
    forUpdate.optionsConfig = {...optionsConfig,options: updatedOptions}

    forUpdate = { ...forUpdate, value: [option.value.toString()] };

    if (!state.focused) {forUpdate.focused = true}

    updateFieldInternally(id, {...forUpdate}, 'select')

  };

  const handleEnterPress = (e: React.KeyboardEvent<HTMLLIElement>, item: TOption, group: string) => {
    if (e.key === 'Enter') handleOptionClick(item, group);
  };

  // ---------------------------------------------------------------------------
  // Alterna abertura/fechamento de grupo de opções
  // --------------------------------------------------------------------------- 
  const showToogleGroups = optionsConfig?.searchBy 
                            ? (optionsConfig?.filtereds && optionsConfig?.filtereds.length > 0  ? true : false) 
                            : true 

  return (

    <StyledBox
      {...props}
      ref                   = {scrollRef}
      className             = {['select-dropdown-options', props.className].filter(Boolean).join(' ')}
      onScroll              = {handleScroll}
      style                 = {{ overflowY: 'auto', ...props.style}}
      data-select-dropdown  = "true">

      {showToogleGroups &&
      allGroups[0] !== 'NoGroup' &&
      chooseOptions?.length > 0 &&
       (<ToggleGroups className="toggle-groups-container" tabIndex={-1}>
         <ButtonGroup size="sm">
           <button type       = "button"
                   aria-label = "Fechar todos os grupos"
                   className  = "btn btn-outline-secondary btn-options-toggle-groups"
                   onClick    = {() => toggleAllGroups(setToggleGroups, allGroups)}>
             <FaIcon icon={faMinus} />
           </button>
           <button type       = "button"
                   aria-label = "Abrir todos os grupos"
                   className  = "btn btn-outline-secondary btn-options-toggle"
                   onClick    = {() => toggleAllGroups(setToggleGroups, allGroups, true)}>
             <FaIcon icon={faPlus} />
           </button>
         </ButtonGroup>
        </ToggleGroups>)}

      {Object.entries(groupOptions).map(([group, items]) => (
        <GroupOptions key={group} className="group" tabIndex={-1}>
          {group !== 'NoGroup' && (
            <h2 className="group-head" onClick={() => toggleGroup(setToggleGroups, group, useOpenGroups)}>
              {formattGroupNameFn ? 
                formattGroupNameFn(group, useOpenGroups.includes(group)) :
                <GroupNameDefault>
                  <span className ="group-head-name">{group}</span>
                  <span className ="group-head-icon">
                    <FaIcon icon={useOpenGroups.includes(group) ? faMinus : faPlus} />
                  </span>
                </GroupNameDefault>
                }
            </h2>)}

          {useOpenGroups.includes(group) && (
            <Options className="group-ul">
              
              {items.map((item, index) => {
                const value       = item.value as string
                const stateValue  = state.value as string[]
                const isSelected  = stateValue.includes(value);

                return (
                  <Option
                    key       = {`${group}-${item.value}-${index}`}
                    className = {`group-li ${isSelected ? 'selected' : ''}`}
                    tabIndex  = {0}
                    onKeyDown = {(e) => handleEnterPress(e, item, group)}
                    onClick   = {() => handleOptionClick(item, group)}>

                    <div className="option-description">
                      {formattOptionDescriptionFn ? 
                        formattOptionDescriptionFn (item, isSelected) : 
                        <OptionDescriptionDefault>{item.description}</OptionDescriptionDefault>}
                    </div>


                  </Option>
                );
              })}
            </Options>
          )}
        </GroupOptions>
      ))}

    </StyledBox>
  );
};

export const SelectOptions = memo(SelectDropdownOptions) 
  
//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  display           :   block;
  height            :   auto;
  max-height        :   200px;
  overflow-y        :   auto;
  overflow-x        :   hidden;
  scrollbar-gutter  :   stable;
`
const ToggleGroups = styled.div`
  display           :   flex;
  justify-content   :   flex-end;
  padding           :   0 1px;
  margin            :   5px 0 3px;
  text-align        :   center;
  font-size         :   1em;
`
const GroupOptions = styled.div`
  .group-head {
    display     : flex; 
    font-size   : 15px;
    background  : #d8e2dc;
    width       : 100%;
  }
`
      
const GroupNameDefault = styled.div`
  width         : 100%;
  display       : flex;
  padding       : 3px;
  .group-head-name {
    width   : 95%;
    padding : 5px;
  }
`

const Options = styled.ul `
  list-style-type : none;
  margin          : 2px;
  padding         : 0px
`
const Option = styled.li `
  display       : flex;
  border-radius : 2px;

  &:hover {
    background: #e5e5e5;
  }

  &.selected {
    background-color  : #3067a1;
    color             : #ffffff;

    &:hover {
      background-color: tomato; 
    }
  }

  .option-description {
    width: 100%;
  }

`
const OptionDescriptionDefault = styled.div`
  padding: 4px;
  cursor: pointer;
`
//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages       =   {[ "Componente renderizado fora do contexto esperado.", 
                                                  "Este componente deve ser usado dentro do Dropdown de um campo Select."]}
                            componentName  =   "SelectDropdownOptions"  />