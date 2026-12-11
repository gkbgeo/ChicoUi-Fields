/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import 'bootstrap/dist/css/bootstrap.css';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import {CSSProperties, memo, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import { compileGeneralInitialStates, compileInitialConfigurationOfSelectOptions, organizesChildrenOfTheFields, useInteractionType} from '../../Functions/FieldFunctions';
import { validateOptions } from '../../Functions/SelectFunctions';
import { FormContext } from '../../../Forms/Configs/FormContext';
import { SelectDisplayDefault } from '../../Acesssories/Display/SelectDisplayDefault';
import { TFieldInnerProps, TOption, TSelectFieldInnerProps, TSelectFieldProps } from '../../GlobalStates/FormField_I&T';
import { useFormFieldStore } from '../../GlobalStates/FormFieldStore';
import { FieldContext } from '../../Configs/FieldContext';
import ReactDOM from 'react-dom';
import { DropdownStyles } from '../../Styles/DropdownStyles';
import styled from 'styled-components';
import { ClonableFieldsRowContext } from '../../../ClonableFields/Configs/ClonableFieldsContext';
import { FieldDropdownBox } from '../../Acesssories/Dropdown/FieldDropdownBox';
import { SelectOptions } from '../../Acesssories/Dropdown/SelectDropdownOptions';
import { FieldDisplayBox } from '../../Acesssories/Display/FieldDisplayBox';
import { DisplayContainerStyles } from '../../Styles/DisplayStyles';


export const SelectCore = memo(function SelectCore(props: TSelectFieldProps) {

  const fieldRootDisplayContainerRef    =   useRef<HTMLDivElement>(null);
  const fieldRef                        =   useRef<HTMLSelectElement>(null);
  const dropdownPortalRef               =   useRef<HTMLDivElement>(null);
  const containerClass                  =   ["select-core-container", "field-core-container", props.classNameContainer].filter(Boolean).join(" ")
  const useClass                        =   [props.className, 'field select-field'].filter(Boolean).join(" ")
  const myChildrens                     =   useMemo(() => organizesChildrenOfTheFields(props.children), [props.children]);
  const FieldDropdownBoxChildren        =   myChildrens.FieldDropdownBox
  const FieldDisplayBoxChildren         =   myChildrens.FieldDisplayBox

  //--------------------------------------------------------------------------
  //       OBTENDO DADOS DE GRUPO e FORMA (SE HOUVER) E DO 
  //      ESTADO GLOBAL ZUSTAND (arquivo FormFieldStore.tsx)
  //--------------------------------------------------------------------------
  const clonableFieldsRowContext        =   useContext(ClonableFieldsRowContext)
  const {formId}                        =   useContext(FormContext)
  const {fieldStore, 
        updateFieldInternally}          =   useContext(FieldContext)
  const registerSelectField             =   useFormFieldStore((state) => state.registerSelectField);
  const updateSelectInternally          =   useFormFieldStore((state) => state.updateSelectInternally);
  const getField                        =   useFormFieldStore((state) => state.getField);

  //-------------------------------------------------------------------------
  //  OBTENDO VALOR INICIAL E ID DO CAMPO (que pode estar agrupado)
  //-------------------------------------------------------------------------
  const propsValue = clonableFieldsRowContext?.rowData[`${props.id}`] || props.value
  const initialValue = useMemo(() => {
    const value = propsValue
    if (value === undefined || value === null || value.length === 0) {
      return [] as string[];
    }

    const rawValues = Array.isArray(value)? value: [value];

    return rawValues
      .flatMap((item) => Array.isArray(item) ? item : [item])
      .filter((item): item is string => item !== undefined && item !== null && item !== '')
      .map(String);
  }, [propsValue]);

  const id = clonableFieldsRowContext?.clonableRow !== undefined 
    ? `${props.id}_${clonableFieldsRowContext.clonableRow}` 
    : (props.id as string);

  const setSelectElementRef = useCallback((element: HTMLSelectElement | null) => {
    if (getField(id)) {
      void updateSelectInternally(id, {elementRef: element});
    }
  }, [getField, id, updateSelectInternally]);

  //--------------------------------------------------------------------------
  // Gerando o Estado Inicial
  //--------------------------------------------------------------------------
  const initStates = useMemo(() => {
    if (fieldStore) return null;
    return {  ...compileGeneralInitialStates(props, id, initialValue, 'select', clonableFieldsRowContext, formId as string), 
              isDropdownOpen    : false,
              valueDescription  : '',
              valueInitial      : [],
              min               : props.min ?? (props.required ? 1 : 0),
              max               : props.max ?? 1}
  }, [id, fieldStore]);

  //--------------------------------------------------------------------------
  // Prioridade total ao Estado Global
  // -------------------------------------------------------------------------
  const state = (fieldStore || initStates) as TSelectFieldInnerProps;

  // Early return de segurança (evita ler propriedades de null)
  if (!state) return null;

  const options         = state.optionsConfig?.options || [];
  const isDropdownOpen  = state.isDropdownOpen

  //--------------------------------------------------------------------------
  //Estados locais  
  //--------------------------------------------------------------------------
  //Posição no body
  const [ position, 
          setPosition]  = useState({top:'', left:'', width:''})

  //--------------------------------------------------------------------------
  // Registro Inicial Otimizado
  //--------------------------------------------------------------------------
  useEffect(() => {

      if (fieldStore) return;

      let isMounted = true;

      const init = async () => {

        //Existindo valores pré-selecionados, ele irá utilizar
        //props.optionsConfig.loadFn para buscar apenas estas opções.
        const preSelectedsOptions = [] as TOption[]
        const initValue           = propsValue as string[]
        const loadPreSelFn        = props.optionsConfig?.loadFn

        if (propsValue && props.optionsConfig) {

          if (loadPreSelFn) {
            const loadedOptions = await loadPreSelFn({fieldId: props.id, initValue, optionsConfig: props.optionsConfig});
            const formattedOptions = validateOptions(loadedOptions);

            if (formattedOptions) {
              preSelectedsOptions.push(...formattedOptions);
            }
          } else {
            preSelectedsOptions.push(...props.optionsConfig.options.filter(opt => propsValue.includes(opt.value)))
          }

        }

        const initiOptionConfig = compileInitialConfigurationOfSelectOptions(props, preSelectedsOptions)

        if (isMounted && initStates) {
          registerSelectField({
            elementRef: fieldRef.current,
            ...initStates,
            ...initiOptionConfig
          } as TSelectFieldInnerProps);
        }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [initStates, fieldStore, id, initialValue]);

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

  useEffect(() => {
    useInteractionType(lastInteractionType)
  }, []);
  
  const handleBlur        = () => {  

    setTimeout(() => {
      //Se o elemento clicado for algum elemento dentro do dropdown-box (renderizado direto no body)
      //O blur não segue adiante, pois isso deve ser considerado algo DENTRO do SELECT, embora, na árvore DOM este fora.
      const activeElement     = document.activeElement;

      if (fieldRef.current === activeElement || fieldRootDisplayContainerRef.current?.contains(activeElement)) return;
      if (dropdownPortalRef && dropdownPortalRef.current?.contains(activeElement)) {return}

      if (state.functions?.onBlur) {
        updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'select');
      } else {
        state.focused && updateFieldInternally(state.id, {focused: false, blurred: true}, 'select');
      }
    }, 100);
  };

  const handleFocus       = () => {
    const origin = lastInteractionType.current;
    //Se o foco for dado pelo mouse, significa que é um CLICK, então
    //evita não altera o estado por aqui, apenas pelo handleClick para evitar
    //dupla alteração de estado.
    if (origin !== 'mouse') {
      updateFieldInternally(state.id, {focused: true}, 'select');
      if (state.functions?.onFocus) {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'select');
      }
    } 
    else {
      if (state.functions?.onFocus)  {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'select');
      } else {
        updateFieldInternally(state.id, {focused: true}, 'select');
      }
    } 
  }

  const handleMouseLeave  = () => {
    if (state.functions?.onMouseLeave) {updateFieldInternally(state.id, {...state.functions.onMouseLeave(state)}, 'select');}
  }

  const handleMouseEnter  = () => {
    if (state.functions?.onMouseEnter) {updateFieldInternally(state.id, {...state.functions.onMouseEnter(state)}, 'select');}
  };

  const handleKeyPress  = (e: React.KeyboardEvent<HTMLSelectElement>) => {
    const forOpenDD = ['Enter', ' ']
    if (forOpenDD.includes(e.key)) {
      e.preventDefault();
      const nextOpenState = !isDropdownOpen;
      if (nextOpenState) {
        calculateAndSetPosition();
      }
      updateFieldInternally(state.id, {isDropdownOpen: !isDropdownOpen}, 'select');  
    } 
  };

  const handleClick = () => {
    if (state.disabled) {
      const callbackUpdate = state.functions?.onClick?.(state);
      if (callbackUpdate) {
        updateFieldInternally(state.id, callbackUpdate, 'select');
      }
      return;
    }

    const nextOpenState = !isDropdownOpen;

    if (nextOpenState) {
      calculateAndSetPosition();
    }
    const update: Partial<TSelectFieldInnerProps> = {
      clicked: true,
      focused: true,
      isDropdownOpen: !isDropdownOpen,
    }

    updateFieldInternally(state.id, update, 'select');  

    if (state.functions?.onClick)  {
      updateFieldInternally(state.id, {...state.functions.onClick(state), ...update}, 'select');
    }
  } 

  //---------------------------------------------------------------------------
  // EXECUTA APÓS O A ALTERAÇÃO DE VALOR (afterChange)
  //---------------------------------------------------------------------------
  //Permite executar nova alteração no próprio campo ou até mesmo declarar
  //uma função de alteração de estado em outro campo. 
  useEffect(()=>{
    if (state.functions?.afterChange) {updateFieldInternally(state.id, {...state.functions.afterChange(state)}, 'select');}
  },[state.value])

  //---------------------------------------------------------------------------
  // MESCLA AS PROPRIEDADES DO CAMPO
  //---------------------------------------------------------------------------
  const pointerEvents: CSSProperties['pointerEvents'] = state.disabled ? 'none' : 'auto';
  const htmlProps = {
    as            : 'select'                        ,
    ref           : setSelectElementRef             ,
    name          : state.name                      ,
    value         : (state.value as string[]) || [] ,
    className     : 'field select-field-hidden'     ,
    style         : { display       : 'block'       , 
                      width         : '100%'        ,
                      height        : '10px'        , 
                      position      : "absolute" as CSSProperties['position'], 
                      opacity       : '0'           , 
                      pointerEvents : pointerEvents ,
                      cursor        : 'pointer'}    ,
    multiple      : true                      ,
    id            : state.id                  ,
    disabled      : state.disabled            ,
    required      : state.required            ,
    form          : state.form || undefined   ,
    tabIndex      : 0                         ,
    //Funções
    onChange      : () => {}          ,
    onBlur        : handleBlur        ,
    onFocus       : handleFocus       ,
    onKeyDown     : handleKeyPress    ,
    onMouseEnter  : handleMouseEnter  ,
    onMouseLeave  : handleMouseLeave  ,

  };

  const boxStyle: CSSProperties  = {};
  
  boxStyle.width  =   `${position.width}px`;
  boxStyle.top    =   `${parseFloat(position.top) + 3}px`;
  boxStyle.left   =   `${position.left}px`;
  
  //---------------------------------------------------------------------------
  // Função de Debug - Permite verificar o estado
  //---------------------------------------------------------------------------
  useEffect(() => { props.stateLogger &&  console.log(state)}, [state, props.stateLogger]);  

  return (

  <>  

    {props.label && <label className="default-field-label field-label" htmlFor={id}>{props.label} </label>}

    <ClickAwayListener
      mouseEvent  = "onMouseDown" 
      onClickAway = {(event) => {
        const target        = event.target as Node;
        const dropdownNode  = dropdownPortalRef.current;
        
        if (!dropdownNode || !dropdownNode.contains(target)) {
          let update = {} as Partial<TFieldInnerProps>
          if (state.focused)        {update = {...update, focused: false}
                                    update = {...update, blurred: true}}
          if (state.clicked)        update = {...update, clicked: false}
          if (state.isDropdownOpen) update = {...update, isDropdownOpen: false}

          Object.keys(update).length > 0 && updateFieldInternally(state.id,{ ...update},'select');
        
        }
      }}>

        <SelectCoreContainer  
          className       =   {containerClass}>

          {/* ----------------------------------------------*/}
          {/*                      DISPLAY                  */}
          {/* ----------------------------------------------*/}
          {/* Utiliza os componentes padrão ou repassados na 
            montagem do componente.                        */}
            <DisplayContainerStyles
              onClick   =   {handleClick}
              ref       =   {fieldRootDisplayContainerRef}
              className =   {`display-container select-display-container ${state.id}-display-container ${useClass}`} >

              {/* ---------------------------------------------- */}
              {/*                CAMPO SELECT INVISÍVEL          */}
              {/* ---------------------------------------------- */}
              <select {...htmlProps}>
                {options?.map((option: TOption, index: number) => (
                  <option key   = {index} 
                          value = {option.value}>
                            {option.description}
                  </option>))}
              </select>

              {FieldDisplayBoxChildren.length > 0
                ? FieldDisplayBoxChildren
                : <FieldDisplayBox>
                    <SelectDisplayDefault placeholder={props.placeholder}/>
                  </FieldDisplayBox>}

            </DisplayContainerStyles>
            
          {/* ---------------------------------------------- */}
          {/*                      DROPDOWN                  */}
          {/* ---------------------------------------------- */}
          {/* Utiliza os componentes padrão ou repassados na 
              montagem do componente.                        */}
          { ReactDOM.createPortal(
            <DropdownStyles 
              className = {`dropdown-container 
                            select-dropdown-container 
                            ${state.id}-dropdown-container`} 

              style     = {{...boxStyle}} 
              ref       = {dropdownPortalRef}>

              {isDropdownOpen && (
                FieldDropdownBoxChildren.length > 0
                ? FieldDropdownBoxChildren
                : ( <FieldDropdownBox>
                      <SelectOptions/>
                    </FieldDropdownBox>))}

            </DropdownStyles>,
            document.body)}
            
        </SelectCoreContainer>

    </ClickAwayListener>
    
    </>

  )

});

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const SelectCoreContainer = styled.div`
  position    :   relative;
  width       :   100%;
`;

