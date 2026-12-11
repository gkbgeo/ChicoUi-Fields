/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-expressions */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {  CSSProperties, memo, useContext, useEffect, useMemo, useRef, useState } from "react";
import { compileSearchConfig, compileGeneralInitialStates, organizesChildrenOfTheFields, useInteractionType} from "../../Functions/FieldFunctions";
import debounce from "lodash.debounce";
import { FormContext } from "../../../Forms/Configs/FormContext";
import ReactDOM from "react-dom";
import { TSearchFieldInnerProps, TSearchFieldProps, TSearchSearchConfigProps, TSearchResults } from "../../GlobalStates/FormField_I&T";
import { useFormFieldStore } from "../../GlobalStates/FormFieldStore";
import { FieldContext } from "../../Configs/FieldContext";
import { DropdownStyles } from "../../Styles/DropdownStyles";
import { ClonableFieldsRowContext } from "../../../ClonableFields/Configs/ClonableFieldsContext";
import styled from "styled-components";
import { DisplayContainerStyles } from "../../Styles/DisplayStyles";
import { FieldDisplayBox } from "../../Acesssories/Display/FieldDisplayBox";
import { FieldDropdownBox } from "../../Acesssories/Dropdown/FieldDropdownBox";
import { SearchResults } from "../../Acesssories/Dropdown/SearchDropdownResults";


export const SearchCore = memo(function SearchCore(props: TSearchFieldProps) {

  const fieldRootDisplayContainerRef      =   useRef<HTMLDivElement>(null);
  const fieldRef                          =   useRef<HTMLInputElement>(null);
  const dropdownPortalRef                 =   useRef<HTMLDivElement>(null);
  const useClass                          =   [props.className, 'field', 'search-field'].filter(Boolean).join(" ")
  const containerClass                    =   ["search-core-container", "field-core-container", props.classNameContainer].filter(Boolean).join(" ")
  const myChildrens                       =   useMemo(() => organizesChildrenOfTheFields(props.children), [props.children]);
  const FieldDropdownBoxChildren          =   myChildrens.FieldDropdownBox
  const dropdownDefault                   =   props.dropdownDefault ?? true;

  //--------------------------------------------------------------------------
  //       OBTENDO DADOS DE GRUPO e FORMA (SE HOUVER) E DO 
  //      ESTADO GLOBAL ZUSTAND (arquivo FormFieldStore.tsx)
  //--------------------------------------------------------------------------
  const clonableFieldsRowContext          =   useContext(ClonableFieldsRowContext)
  const { formId }                        =   useContext(FormContext);
  const { fieldStore, 
    updateFieldInternally }               =   useContext(FieldContext);
  const registerSearchField               =   useFormFieldStore(state => state.registerSearchField);
  
  //-------------------------------------------------------------------------
  //  OBTENDO VALOR INICIAL E ID DO CAMPO (que pode estar agrupado)
  //--------------------------------------------------------------------------
  const propsValue = clonableFieldsRowContext?.rowData[`${props.id}`] || props.value
  const initialvalue = useMemo(() => {
    if (propsValue === undefined || propsValue === null || propsValue.length === 0) {
      return '' as string;
    } 
    return propsValue
  }, [propsValue]);


  const id = clonableFieldsRowContext?.clonableRow !== undefined 
    ? `${props.id}_${clonableFieldsRowContext.clonableRow}` 
    : (props.id as string);

  //-------------------------------------------------------------------------
  //  OBTENDO VALOR INICIAL E ID DO CAMPO (que pode estar agrupado)
  //--------------------------------------------------------------------------
  const initStates = useMemo(() => {
    if (fieldStore) return null;
    return {  ...compileGeneralInitialStates(props, id, initialvalue, 'search', clonableFieldsRowContext, formId as string), 
              type        : 'search',
              maxLength   : props.maxLength,
              minLength   : props.minLength ?? (props.required ? 1 : 0),
              hasDropDown : FieldDropdownBoxChildren.length > 0,
              searchConfig  : {
                minSearchLength : props.searchConfig?.minSearchLength ?? 3,
                results         : [],
                loading         : false,
                filters         : props.searchConfig?.filters?.map((item) => ({
                  ...item,
                  label   : item.label ?? "",
                  checked : item.checked ?? true
                })) ?? []
              },
              list        : props.list}
  }, [id, fieldStore]);

  //--------------------------------------------------------------------------
  // Prioridade total ao Estado Global
  // -------------------------------------------------------------------------
  const state = (fieldStore || initStates) as TSearchFieldInnerProps;
  
  // Early return de segurança (evita ler propriedades de null)
  if (!state) return null;

  const isDropdownOpen  = state.isDropdownOpen

  //--------------------------------------------------------------------------
  //Estados locais  
  //--------------------------------------------------------------------------
  //Posição no body
  const [ position, 
          setPosition]              =   useState({top:'', left:'', width:''})

  //--------------------------------------------------------------------------
  // Registro Inicial Otimizado
  //--------------------------------------------------------------------------
  useEffect(() => {
    if (fieldStore) return;

    const initsearchConfig = compileSearchConfig(props);

    registerSearchField({
      ...initStates,
      elementRef: fieldRef.current,
      searchConfig: initsearchConfig
    } as TSearchFieldInnerProps);

  }, [fieldStore, id, initStates, registerSearchField]);

  useEffect(() => {
    const inputElement = fieldRef.current;
    if (!fieldStore || !inputElement || fieldStore.elementRef === inputElement) return;

    updateFieldInternally(id, { elementRef: inputElement }, "search");
  }, [fieldStore?.elementRef, id, updateFieldInternally]);

  //----------------------------------------------------------------------
  // Requisições Sequenciais
  //----------------------------------------------------------------------
  const fetchDataSequentially = async (term: string, searchConfig: TSearchSearchConfigProps) => {

    const fetchedData: TSearchResults[] = [];
    const filters = searchConfig.filters.filter((item) => item.checked);

    if (filters.length === 0) {
      console.warn("Search: não há filtros ativos para realizar a busca.");
      updateFieldInternally(
        state.id,
        {
          searchConfig: {
            ...searchConfig,
            results: [],
            loading: false
          },
          isDropdownOpen: false
        },
        "search"
      );
      return;
    }

    for (const item of filters) {
      if (item.checked) {
        try {
          const response = await item.loadFn(term);
          fetchedData.push(...response);
        } catch (error) {
          console.error('Erro na requisição:', error);
        }
      }
    }
    
    updateFieldInternally(
      state.id, 
      { 
        searchConfig: { 
          ...searchConfig,
          results   : fetchedData, 
          loading   : false 
        }, 
        isDropdownOpen: true, 
      }, 
      'search'
    );
  };

  const debouncedFetchData = useMemo(
    () => debounce((term: string, searchConfig: TSearchSearchConfigProps) => {
      fetchDataSequentially(term, searchConfig);
    }, 1500),
    []
  );

  useEffect(() => {
    const filters = state.searchConfig?.filters
    const minL    = state.searchConfig?.minSearchLength
    if (state.value && state.value.length >= minL && filters) {
      debouncedFetchData(state.value, state.searchConfig);
    }
    return () => {
      debouncedFetchData.cancel();
    };
  }, [state.value, state.searchConfig?.filters, debouncedFetchData]);

  //-----------------------------------------------------------------------------
  // Cálculo da posição do select para o ajuste automático da posição do dropdown
  //-----------------------------------------------------------------------------
  const calculateAndSetPosition = () => {
    const rect = fieldRootDisplayContainerRef?.current?.getBoundingClientRect();
    if (rect) {
      const newPos = {
        top   : (rect.top + rect.height + window.scrollY).toString(),
        left  : (rect.left + window.scrollX).toString(),
        width : rect.width.toString(),
      };

      // Só chama o set se for diferente do que já está lá
      setPosition(prev => {
        if (prev.top === newPos.top && prev.left === newPos.left && prev.width === newPos.width) {
          return prev; 
        }
        return newPos;
      });
    }
  };

  useEffect(() => {
    const targetElement = fieldRootDisplayContainerRef.current;
    if (!targetElement) return;

    // Atualiza a posição inicialmente caso já esteja aberto
    if (isDropdownOpen) {
      calculateAndSetPosition();
    }

    // Observa mudanças de tamanho específicas no próprio elemento select
    const resizeObserver = new ResizeObserver(() => {
      if (isDropdownOpen) {
        calculateAndSetPosition();
      }
    });

    resizeObserver.observe(targetElement);

    // Ouve redimensionamentos da janela e scroll da página para reposicionar o portal
    window.addEventListener('resize', calculateAndSetPosition);
    window.addEventListener('scroll', calculateAndSetPosition, true);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', calculateAndSetPosition);
      window.removeEventListener('scroll', calculateAndSetPosition, true);
    };
  }, [isDropdownOpen]);

  //---------------------------------------------------------------------------
  // Manipuladores de Eventos (Change, Focus, Blur, Mouse)
  //---------------------------------------------------------------------------
  const lastInteractionType = useRef<'mouse' | 'keyboard'>('mouse');

  useEffect(() => {useInteractionType(lastInteractionType)}, []);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue  = e.target.value;
    const loading   = newValue.length >= state?.searchConfig?.minSearchLength
    updateFieldInternally(state.id, { value: newValue, searchConfig: {...state?.searchConfig, loading }}, 'search');
  }

  const handleBlur        = () => {
    setTimeout(() => {
      //Se o elemento clicado for algum elemento dentro do dropdown-box (renderizado direto no body)
      //O blur não segue adiante, pois isso deve ser considerado algo DENTRO do SELECT, embora, na árvore DOM este fora.
      const activeElement     = document.activeElement;

      if (dropdownPortalRef && dropdownPortalRef.current?.contains(activeElement)) {return}

      if (state.functions?.onBlur) {
        updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'search');
      } else {
        state.focused && updateFieldInternally(state.id, {clicked: false, focused: false, blurred: true, isDropdownOpen: false}, 'search');
      }
    }, 100);
  };

  const handleFocus = () => {
    const origin = lastInteractionType.current;
    //Se o foco for dado pelo mouse, significa que é um CLICK, então
    //evita alterar o estado por aqui, apenas pelo handleClick para evitar
    //dupla alteração de estado.
    if (origin !== 'mouse') {
      const isDropdownOpen = state.searchConfig.results?.length > 0 || false;
      if (state.functions?.onFocus) {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'search');
      } else {
        updateFieldInternally(state.id, {focused: true, isDropdownOpen }, 'search');
      }
    } 
  };


  const handleMouseLeave    = () => {
    if (state.functions?.onMouseLeave) {updateFieldInternally(state.id, {...state.functions.onMouseLeave(state)}, 'search');}
  }

  const handleMouseEnter    = () => {
    if (state.functions?.onMouseEnter) {updateFieldInternally(state.id, {...state.functions.onMouseEnter(state)}, 'search');}
  };

  const handleEnterPress    = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      updateFieldInternally(state.id, {isDropdownOpen: !state.isDropdownOpen}, 'select');
    }
  };

  const handleClick = () => {
    if (state.disabled) {
      const callbackUpdate = state.functions?.onClick?.(state);
      if (callbackUpdate) {
        updateFieldInternally(state.id, callbackUpdate, 'search');
      }
      return;
    }

    const nextOpenState = !isDropdownOpen;
    if (nextOpenState) {calculateAndSetPosition();}
    let update = {clicked: true, focused: true} as Partial<TSearchFieldInnerProps>
    if (state.hasDropDown) {
      const isDropdownOpen  = state.searchConfig.results?.length > 0
      update                = {...update, isDropdownOpen: isDropdownOpen}
    }

    updateFieldInternally(state.id, update, 'search');  

    if (state.functions?.onClick)  {
      updateFieldInternally(state.id, {...state.functions.onClick(state), ...update}, 'search');
    }
  } 

  //---------------------------------------------------------------------------
  // Propriedades HTML do Input
  //---------------------------------------------------------------------------
  const pointerEvents: CSSProperties['pointerEvents'] = state.disabled ? 'none' : 'auto';
  const htmlProps = {                                                                                         
    as              : 'input'                       ,
    ref             : fieldRef                      ,
    value           : (state.value) as string ?? '' ,           
    className       : useClass                      ,
    type            : 'search'                      ,                                       
    name            : state.name                    ,
    id              : state.id                      ,
    autoFocus       : props.autoFocus               ,
    autoComplete    : props.autoComplete ?? "off"   ,    
    list            : props.list                    ,
    disabled        : state.disabled || undefined   ,
    required        : state.required                ,
    readOnly        : state.readOnly || undefined   ,           
    style           : {pointerEvents}               ,
    placeholder     : props.placeholder ?? ''       ,
    title           : props.title ?? ''             ,
    form            : state.form || undefined       ,
    maxLength       : props.maxLength               ,
    minLength       : props.minLength               ,
    tabIndex        : 0                             ,
    //Funções
    onChange        : handleChange                  ,
    onBlur          : handleBlur                    ,
    onFocus         : handleFocus                   ,
    onKeyDown       : handleEnterPress              ,
    onMouseEnter    : handleMouseEnter              ,
    onMouseLeave    : handleMouseLeave         
  };

  //---------------------------------------------------------------------------
  // Função de Debug - Permite verificar o estado
  //---------------------------------------------------------------------------
  useEffect(() => { props.stateLogger &&  console.log(state)}, [state, props.stateLogger]);  
 
  const boxStyle: CSSProperties  = {};
  boxStyle.width  =   `${position.width}px`;
  boxStyle.top    =   `${parseFloat(position.top) + 3}px`;
  boxStyle.left   =   `${position.left}px`;



  return (    

    <>

      {props.label && <label className="default-field-label field-label" htmlFor={id}>{props.label} </label>}

      <SearchCoreContainer className  = {containerClass}>


        {/* ----------------------------------------------*/}
        {/*                      DISPLAY                  */}
        {/* ----------------------------------------------*/}
        {/* Utiliza os componentes padrão ou repassados na 
          montagem do componente.                        */}
          <DisplayContainerStyles
            onClick   =   {handleClick}
            ref       =   {fieldRootDisplayContainerRef}
            className =   {`display-container search-display-container ${state.id}-display-container`} >

              <FieldDisplayBox style={{display: 'flex', justifyContent: 'center', alignContent: 'center'}}>

                  <input {...htmlProps}/>

              </FieldDisplayBox>

          </DisplayContainerStyles>

          {/* ---------------------------------------------- */}
          {/*                      DROPDOWN                  */}
          {/* ---------------------------------------------- */}
          {/* Utiliza os componentes padrão ou repassados na 
              montagem do componente.                        */}
          { ReactDOM.createPortal(
            <DropdownStyles 
              className = {`dropdown-container 
                            search-dropdown-container 
                            ${state.id}-dropdown-container`} 

              style     = {{...boxStyle}} 
              ref       = {dropdownPortalRef}>

              {isDropdownOpen && 
              dropdownDefault &&
              ( FieldDropdownBoxChildren.length > 0
                ? FieldDropdownBoxChildren
                : ( <FieldDropdownBox>
                      <SearchResults/>
                    </FieldDropdownBox>))}

            </DropdownStyles>,
            document.body)}

      </SearchCoreContainer>

    </> 

  );

});

export const Core = SearchCore;


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const SearchCoreContainer = styled.div`
  input {
    width       : 100%;
    border      : none;
    padding     : 0 5px;
  }
`;