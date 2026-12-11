/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-expressions */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {  CSSProperties, memo, useContext, useEffect, useMemo, useRef, useState } from "react";
import {  compileGeneralInitialStates, organizesChildrenOfTheFields, useInteractionType} from "../../Functions/FieldFunctions";
import { FormContext } from "../../../Forms/Configs/FormContext";
import { useFormFieldStore } from "../../GlobalStates/FormFieldStore";
import { TInputFieldInnerProps, TInputFieldProps, TInputSuggestionsConfigState } from "../../GlobalStates/FormField_I&T";
import ReactDOM from "react-dom";
import { FieldContext } from "../../Configs/FieldContext";
import debounce from "lodash.debounce";
import { ClonableFieldsRowContext } from "../../../ClonableFields/Configs/ClonableFieldsContext";
import styled from "styled-components";
import { DropdownStyles } from "../../Styles/DropdownStyles";
import { DisplayContainerStyles } from "../../Styles/DisplayStyles";
import { FieldDisplayBox } from "../../Acesssories/Display/FieldDisplayBox";

const EMPTY_SUGGESTIONS: string[] = [];

export const InputCore = memo(function InputCore(props: TInputFieldProps) {

  const fieldRootDisplayContainerRef      =   useRef<HTMLDivElement>(null);
  const fieldRef                          =   useRef<HTMLInputElement>(null);
  const dropdownPortalRef                 =   useRef<HTMLDivElement>(null);
  const requestVersionRef                 =   useRef(0);
  const useClass                          =   [props.className, 'field' , 'input-field'].filter(Boolean).join(" ")
  const containerClass                    =   ["input-core-container", "field-core-container", props.classNameContainer].filter(Boolean).join(" ")
  const myChildrens                       =   useMemo(() => organizesChildrenOfTheFields(props.children), [props.children]);
  const FieldDropdownBox                  =   myChildrens.FieldDropdownBox

  //--------------------------------------------------------------------------
  //       OBTENDO DADOS DE GRUPO e FORMA (SE HOUVER) E DO 
  //      ESTADO GLOBAL ZUSTAND (arquivo FormFieldStore.tsx)
  //--------------------------------------------------------------------------
  const clonableFieldsRowContext          =   useContext(ClonableFieldsRowContext)
  const {formId}                          =   useContext(FormContext)
  const {fieldStore, 
        updateFieldInternally}            =   useContext(FieldContext)
  const registerInputField                =   useFormFieldStore(state => state.registerInputField);
   
  //-------------------------------------------------------------------------
  //  OBTENDO VALOR INICIAL E ID DO CAMPO (que pode estar agrupado)
  //-------------------------------------------------------------------------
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

  //--------------------------------------------------------------------------
  // Gerando o Estado Inicial
  //--------------------------------------------------------------------------
  const initStates = useMemo(() => {
    if (fieldStore) return null;

    return {  ...compileGeneralInitialStates(props, id, initialvalue, 'input', clonableFieldsRowContext, formId as string), 
              type        : props.type      || 'text',
              max         : props.max,
              min         : props.min       ?? (props.required ? 1 : 0),
              maxLength   : props.maxLength,
              minLength   : props.minLength ?? (props.required ? 1 : 0),
              hasDropDown : FieldDropdownBox.length > 0,
              suggestionsConfig : {
                loadFn          :   props.suggestionsConfig?.loadFn,
                minSearchLength :   props.suggestionsConfig?.minSearchLength ?? 3,
                suggestions     :   props.suggestionsConfig?.suggestions ?? [],
                loading         :   false
              },
              list        : props.list}
  }, [id, fieldStore]);


  //--------------------------------------------------------------------------
  // Prioridade total ao Estado Global
  // -------------------------------------------------------------------------
  const state = (fieldStore || initStates) as TInputFieldInnerProps;
  
  // Early return de segurança (evita ler propriedades de null)
  if (!state) return null;

  const renderCount       = useRef(0);
  renderCount.current     = renderCount.current + 1;
  const isDropdownOpen    = state.isDropdownOpen
  const suggestionsConfig: TInputSuggestionsConfigState = state.suggestionsConfig ?? {
    loadFn: props.suggestionsConfig?.loadFn,
    minSearchLength: props.suggestionsConfig?.minSearchLength ?? 3,
    suggestions: props.suggestionsConfig?.suggestions ?? EMPTY_SUGGESTIONS,
    loading: false,
  };
  const staticSuggestions = suggestionsConfig.loadFn
    ? null
    : suggestionsConfig.suggestions;
  const getSuggestionsForCurrentValue = () => {
    const { suggestions, loadFn, minSearchLength } = suggestionsConfig;
    const term = state.value ?? '';
    if (term.length === 0 || term.length < minSearchLength) return [];
    if (loadFn) return suggestions;

    const normalizedTerm = term.toLowerCase();
    return suggestions.filter((suggestion) =>
      suggestion.toLowerCase().includes(normalizedTerm)
    );
  };

  //--------------------------------------------------------------------------
  //Estados locais  
  //--------------------------------------------------------------------------
  //Posição no body
  const [ position, 
          setPosition]    =   useState({top:'', left:'', width:''})

  //--------------------------------------------------------------------------
  // Registro Inicial Otimizado
  //--------------------------------------------------------------------------
  useEffect(() => {
    if (fieldStore) return;

    let isMounted = true;

    const init = async () => {

      if (isMounted && initStates) {
        registerInputField({
          ...initStates,
          elementRef: fieldRef.current,
          suggestionsConfig: {
            loadFn          : props.suggestionsConfig?.loadFn,
            suggestions     : props.suggestionsConfig?.suggestions ?? [],
            minSearchLength : props.suggestionsConfig?.minSearchLength ?? 3,
            loading         : false
          }
        } as TInputFieldInnerProps);
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [fieldStore, id, initialvalue, initStates]);

  useEffect(() => {
    const inputElement = fieldRef.current;
    if (!fieldStore || !inputElement || fieldStore.elementRef === inputElement) return;

    updateFieldInternally(id, { elementRef: inputElement }, "input");
  }, [fieldStore?.elementRef, id, updateFieldInternally]);

  //----------------------------------------------------------------------
  // Requisições Sequenciais
  //----------------------------------------------------------------------
  const fetchDataSequentially = async (
    term: string,
    suggestionsConfig: TInputSuggestionsConfigState,
    requestVersion: number
  ) => {

    const fetchedData: string[] = [];

    if (suggestionsConfig.loadFn) {
      try {
        const response = await suggestionsConfig.loadFn(term);
        fetchedData.push(...response);
      } catch (error) {
        if (requestVersion === requestVersionRef.current) {
          console.error('Erro na requisição:', error);
        }
      }
    }

    if (requestVersion !== requestVersionRef.current) return;
    
    updateFieldInternally(
      state.id, 
      { 
        suggestionsConfig: {
          ...suggestionsConfig,
          suggestions: fetchedData,
          loading   : false 
        },
        isDropdownOpen: fetchedData.length > 0,
      }, 
      'input'
    );
  };

  const debouncedFetchData = useMemo(
    () => debounce((term: string, suggestionsConfig: TInputSuggestionsConfigState, requestVersion: number) => {
      fetchDataSequentially(term, suggestionsConfig, requestVersion);
    }, 250),
    []
  );

  useEffect(() => {
    if (state.skipNextSuggestionsSearch) {
      requestVersionRef.current += 1;
      debouncedFetchData.cancel();
      updateFieldInternally(state.id, {
        skipNextSuggestionsSearch: false,
        isDropdownOpen: false,
        suggestionsConfig: {
          ...suggestionsConfig,
          suggestions: suggestionsConfig.loadFn ? EMPTY_SUGGESTIONS : suggestionsConfig.suggestions,
          loading: false
        }
      }, 'input');
      return;
    }

    const loadFn            = suggestionsConfig.loadFn;
    const minLength         = suggestionsConfig.minSearchLength;
    const term              = state.value ?? '';

    if (term.length >= minLength && term.length > 0 && loadFn) {
      const requestVersion = ++requestVersionRef.current;
      debouncedFetchData(term, suggestionsConfig, requestVersion);
    } else if (term.length >= minLength && term.length > 0) {
      requestVersionRef.current += 1;
      debouncedFetchData.cancel();
      const normalizedTerm = term.toLowerCase();
      const suggestions = (staticSuggestions ?? []).filter((result) =>
        result.toLowerCase().includes(normalizedTerm)
      );
      updateFieldInternally(state.id, {
        suggestionsConfig: { ...suggestionsConfig, loading: false },
        isDropdownOpen: suggestions.length > 0
      }, 'input');
    } else {
      requestVersionRef.current += 1;
      debouncedFetchData.cancel();
      if (
        (loadFn && suggestionsConfig.suggestions.length > 0)
        || state.isDropdownOpen
        || suggestionsConfig.loading
      ) {
        updateFieldInternally(state.id, {
          suggestionsConfig: {
            ...suggestionsConfig,
            suggestions: loadFn ? [] : suggestionsConfig.suggestions,
            loading: false
          },
          isDropdownOpen: false
        }, 'input');
      }
    }
    return () => {
      debouncedFetchData.cancel();
    };
  }, [
    state.value,
    suggestionsConfig.loadFn,
    suggestionsConfig.minSearchLength,
    staticSuggestions,
    debouncedFetchData,
    updateFieldInternally,
    state.id
  ]);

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

  // Adicione isso no useEffect de montagem do seu componente:
  useEffect(() => {
    useInteractionType(lastInteractionType)
  }, []);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    const loading   = newValue.length >= suggestionsConfig.minSearchLength
    updateFieldInternally(state.id, {
      value: newValue,
      skipNextSuggestionsSearch: false,
      suggestionsConfig: {...suggestionsConfig, loading }
    }, 'input');
  }

  const handleBlur        = () => {
    setTimeout(() => {
      //Se o elemento clicado for algum elemento dentro do dropdown-box (renderizado direto no body)
      //O blur não segue adiante, pois isso deve ser considerado algo DENTRO do SELECT, embora, na árvore DOM este fora.
      const activeElement     = document.activeElement;

      if (fieldRef.current === activeElement) return;
      if (dropdownPortalRef && dropdownPortalRef.current?.contains(activeElement)) {return}

      if (state.functions?.onBlur) {
        updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'input');
      } else {
        state.focused && updateFieldInternally(state.id, {clicked: false, focused: false, blurred: true, isDropdownOpen: false}, 'input');
      }
    }, 100);
  };

  const handleFocus = () => {
    const origin = lastInteractionType.current;
    //Se o foco for dado pelo mouse, significa que é um CLICK, então
    //evita alterar o estado por aqui, apenas pelo handleClick para evitar
    //dupla alteração de estado.
    if (origin !== 'mouse') {
      const isDropdownOpen = getSuggestionsForCurrentValue().length > 0;
      if (state.functions?.onFocus) {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'input');
      } else {
        updateFieldInternally(state.id, {focused: true, isDropdownOpen }, 'input');
      }
    } 
  };

  const handleMouseLeave    = () => {
    if (state.functions?.onMouseLeave) {updateFieldInternally(state.id, {...state.functions.onMouseLeave(state)}, 'input');}
  }

  const handleMouseEnter    = () => {
    if (state.functions?.onMouseEnter) {updateFieldInternally(state.id, {...state.functions.onMouseEnter(state)}, 'input');}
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
        updateFieldInternally(state.id, callbackUpdate, 'input');
      }
      return;
    }

    const nextOpenState = !isDropdownOpen;
    if (nextOpenState) {calculateAndSetPosition();}
    let update = {clicked: true, focused: true} as Partial<TInputFieldInnerProps>
    if (state.hasDropDown) {
      const isDropdownOpen  = getSuggestionsForCurrentValue().length > 0
      update                = {...update, isDropdownOpen: isDropdownOpen}
    }

    updateFieldInternally(state.id, update, 'input');  

    if (state.functions?.onClick)  {
      updateFieldInternally(state.id, {...state.functions.onClick(state), ...update}, 'input');
    }
  } 

  //---------------------------------------------------------------------------
  // EXECUTA APÓS O A ALTERAÇÃO DE VALOR (afterChange)
  //---------------------------------------------------------------------------
  //Permite executar nova alteração no próprio campo ou até mesmo declarar
  //uma função de alteração de estado em outro campo. 
  useEffect(()=>{
    if (state.functions?.afterChange) {
      updateFieldInternally(state.id, {...state.functions.afterChange(state)}, 'input');
    }
  },[state.value])


  //---------------------------------------------------------------------------
  // Propriedades HTML do Input
  //---------------------------------------------------------------------------
  const pointerEvents: CSSProperties['pointerEvents'] = state.disabled ? 'none' : 'auto';
  const htmlProps = {                                                                            
    as              : 'input'                         ,
    ref             : fieldRef                        ,
    value           : (state.value ?? '')  as string  ,           
    className       : useClass                        ,
    type            : state.type || 'text'            ,                   
    name            : state.name                      ,
    id              : state.id                        ,
    disabled        : state.disabled                  ,
    required        : state.required                  ,
    autoFocus       : props.autoFocus                 ,
    autoComplete    : props.autoComplete ?? "off"     ,
    list            : props.list                      ,
    readOnly        : state.readOnly                  ,
    form            : state.form || undefined         ,
    placeholder     : props.placeholder ?? ''         ,
    'data-bs-toggle': "tooltip"                       ,
    title           : props.title ?? ''               ,
    maxLength       : state.maxLength                 ,
    minLength       : state.minLength                 ,
    min             : state.min                       ,
    max             : state.max                       ,
    style           : {cursor: 'text', pointerEvents} ,
    tabIndex        : 0                               ,
    //Funções
    onChange        : handleChange                    ,
    onBlur          : handleBlur                      ,
    onFocus         : handleFocus                     ,
    onKeyDown       : handleEnterPress                ,
    onMouseEnter    : handleMouseEnter                ,
    onMouseLeave    : handleMouseLeave         
  }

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

      <InputCoreContainer className  = {containerClass}>

        {/* ----------------------------------------------*/}
        {/*                      DISPLAY                  */}
        {/* ----------------------------------------------*/}
        {/* Utiliza os componentes padrão ou repassados na 
          montagem do componente.                        */}
          <DisplayContainerStyles
            onClick   =   {handleClick}
            ref       =   {fieldRootDisplayContainerRef}
            className =   {`display-container input-display-container ${state.id}-display-container`} >

              <FieldDisplayBox style={{display: 'flex', justifyContent: 'center', alignContent: 'center'}}>

                  <input {...htmlProps}/>

              </FieldDisplayBox>

          </DisplayContainerStyles>

        {/* ---------------------------------------------- */}
        {/*                      DROPDOWN                  */}
        {/* ---------------------------------------------- */}
        { FieldDropdownBox.length > 0 && isDropdownOpen &&
          ReactDOM.createPortal(

          <DropdownStyles 
            className = {`dropdown-container input-dropdown-container ${state.id}-dropdown-container`} 
            style     = {{...boxStyle}} 
            ref       = {dropdownPortalRef}>

            {FieldDropdownBox}

          </DropdownStyles>,

          document.body)}

      </InputCoreContainer>
      
    </>

  );

});

export const Core = InputCore;

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const InputCoreContainer = styled.div`

  input {
    width       : 100%;
    border      : none;
    padding     : 0 5px;
  }

`;