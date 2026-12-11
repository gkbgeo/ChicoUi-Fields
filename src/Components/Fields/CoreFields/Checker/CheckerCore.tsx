/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import 'bootstrap/dist/css/bootstrap.css';
import React, { memo, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { compileGeneralInitialStates, compileInitialConfigurationOfCheckerOptions, useInteractionType} from '../../Functions/FieldFunctions';
import { useFormFieldStore } from '../../GlobalStates/FormFieldStore';
import { FormContext } from '../../../Forms/Configs/FormContext';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import { TCheckerFieldInnerProps, TCheckerFieldProps, TOption } from '../../GlobalStates/FormField_I&T';
import { FieldContext } from '../../Configs/FieldContext';
import { ClonableFieldsRowContext } from '../../../ClonableFields/Configs/ClonableFieldsContext';
import styled, { css } from 'styled-components';
import { DisplayContainerStyles } from '../../Styles/DisplayStyles';
import { FieldDisplayBox } from '../../Acesssories/Display/FieldDisplayBox';

export const CheckerCore = memo(function CheckerCore(props: TCheckerFieldProps) {

  const fieldRootDisplayContainerRef    =   useRef<HTMLDivElement>(null);
  const fieldRef                        =   useRef<HTMLInputElement>(null);
  const useClass                        =   [props.className , 'field', 'checker-field'].filter(Boolean).join(" ")
  const containerClass                  =   ["checker-core-container", "field-core-container", props.classNameContainer].filter(Boolean).join(" ")
  const isSwitch                        =   props.optionAppearance === 'switch'

  //--------------------------------------------------------------------------
  // OBTENDO DADOS DE GRUPO e Formulário (SE HOUVER)
  //--------------------------------------------------------------------------
  const clonableFieldsRowContext        =   useContext(ClonableFieldsRowContext)
  const {formId}                        =   useContext(FormContext)
  const {fieldStore, 
        updateFieldInternally}          =   useContext(FieldContext) 
  const registerCheckerField            =   useFormFieldStore(state => state.registerCheckerField);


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

  //--------------------------------------------------------------------------
  // Gerando o Estado Inicial
  //--------------------------------------------------------------------------
  const initStates = useMemo(() => {
    if (fieldStore) return null;
    return {...compileGeneralInitialStates(props, id, initialValue, 'checker', clonableFieldsRowContext, formId as string), 
              max               : props.max || 1,
              min               : props.min ?? (props.required ? 1 : 0),
              valueDescription  : '',
              valueInitial      : [],
    };
  }, [id, fieldStore]);

  //--------------------------------------------------------------------------
  // Prioridade total ao Estado Global
  // -------------------------------------------------------------------------
  const state = (fieldStore || initStates) as TCheckerFieldInnerProps;
  
  // Early return de segurança (evita ler propriedades de null)
  if (!state) return null;

  //--------------------------------------------------------------------------
  // Registro Inicial Otimizado
  //--------------------------------------------------------------------------
  useEffect(() => {
    if (fieldStore) return;

    let isMounted = true;

    const init = async () => {

        //Existindo valores pré-selecionados, ele irá buscá-los através de uma
        //função callback (props.loadPreSelOptions)
        const preSelectedsOptions = [] as TOption[]
        const initValue           = propsValue as string[]
        const loadPreSelFn        = props.optionsConfig?.loadFn

        if (props.optionsConfig) {
          
          if (loadPreSelFn) {
            const formattedOptions  = await loadPreSelFn({initValue, optionsConfig: props.optionsConfig})
            preSelectedsOptions.push(...formattedOptions)
          } else {
            preSelectedsOptions.push(...props.optionsConfig.options || [])
          }

        }

        const initiOptionConfig = compileInitialConfigurationOfCheckerOptions(props, preSelectedsOptions)

      if (isMounted && initStates) {
        registerCheckerField({
          elementRef: fieldRef.current,
          ...initStates,
          ...initiOptionConfig
        } as TCheckerFieldInnerProps);
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [fieldStore, id, initialValue, initStates, registerCheckerField]);

  useEffect(() => {
    const inputElement = fieldRef.current;
    if (!fieldStore || !inputElement || fieldStore.elementRef === inputElement) return;

    updateFieldInternally(id, { elementRef: inputElement }, "checker");
  }, [fieldStore?.elementRef, id, updateFieldInternally]);

  //---------------------------------------------------------------------------
  //   Manipuladores de Eventos (Change, Focus, Blur, Mouse)
  //---------------------------------------------------------------------------
  const lastInteractionType = useRef<'mouse' | 'keyboard'>('mouse');

  // Adicione isso no useEffect de montagem do seu componente:
  useEffect(() => {useInteractionType(lastInteractionType)}, []);

  function clickedOption (newValue: string) {

    let forUpdate: any = {};

    if (!state.focused) {
      forUpdate['focused']  = true
    }

    forUpdate = { ...forUpdate, value: [newValue] };
    // Ação única no Store: 
    // Se for múltiplo, mantemos o drop aberto. Se não, fechamos.
    updateFieldInternally(state.id, {...forUpdate}, 'checker');

  }

  const handleClick = () => {
    if (!state.disabled) return;

    const callbackUpdate = state.functions?.onClick?.(state);
    if (callbackUpdate) {
      updateFieldInternally(state.id, callbackUpdate, 'checker');
    }
  };

  const handleBlur        = (e: React.FocusEvent<HTMLDivElement> ) => {
    if (!(e.relatedTarget instanceof Node) || e.currentTarget.contains(e.relatedTarget)) return;

    if (state.functions?.onBlur) {
      updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'checker');
    } else {
      state.focused && updateFieldInternally(state.id, {focused: false, blurred: true}, 'checker');
    }
  }

  const handleFocus  = () => {
    if (state.focused) {return null}
    const origin = lastInteractionType.current;
    //Se o foco for dado pelo mouse, significa que é um CLICK, então
    //evita não altera o estado por aqui, apenas pelo handleClick para evitar
    //dupla alteração de estado.
    if (origin !== 'mouse') {
      updateFieldInternally(state.id, {focused: true}, 'checker');
      if (state.functions?.onFocus) {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'checker');
      }
    } 
    else {
      if (state.functions?.onFocus)  {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'checker');
      } else {
        updateFieldInternally(state.id, {focused: true}, 'checker');
      }
    } 
  }
  
  const handleMouseLeave  = () => {
    if (state.functions?.onMouseLeave) {updateFieldInternally(state.id, {...state.functions.onMouseLeave(state)}, 'checker');}
  }

  const handleMouseEnter  = () => {
    if (state.functions?.onMouseEnter) {updateFieldInternally(state.id, {...state.functions.onMouseEnter(state)}, 'checker');}
  };

  const handleKeyPress  = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const forOpenDD = ['Enter', ' ']
    if (forOpenDD.includes(e.key)) {
      e.preventDefault();
      clickedOption(e.currentTarget.value.toString())
    } 
  };

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    clickedOption(e.currentTarget.value.toString())
  }, [state.optionsConfig?.options, state.value, state.name, updateFieldInternally, state.focused]);
  
  //---------------------------------------------------------------------------
  // EXECUTA APÓS O A ALTERAÇÃO DE VALOR (afterChange)
  //---------------------------------------------------------------------------
  //Permite executar nova alteração no próprio campo ou até mesmo declarar
  //uma função de alteração de estado em outro campo. 
  useEffect(()=>{
    if (state.functions?.afterChange) {updateFieldInternally(state.id, {...state.functions.afterChange(state)}, 'checker');}
  },[state.value])

  //---------------------------------------------------------------------------
  // Propriedades HTML do Input
  //---------------------------------------------------------------------------
  const pointerEvents: React.CSSProperties['pointerEvents'] = state.disabled ? 'none' : 'auto';
  const inputType = isSwitch || state.max > 1 ? 'checkbox' : 'radio';
  const inputName = inputType === 'radio' && clonableFieldsRowContext?.clonableRow !== undefined
    ? `${state.name || ''}_${clonableFieldsRowContext.clonableName}_${clonableFieldsRowContext.clonableRow}`
    : state.name || '';
  const htmlProps = {     
    as        :   'input'                                                       ,
    ref       :   fieldRef                                                      ,
    name      :   inputName                                                     ,
    type      :   inputType                                                     ,
    className :   useClass                                                      ,
    disabled  :   state.disabled                                                ,
    required  :   state.required                                                ,
    style     :   {pointerEvents}                                               ,
    form      :   state.form || undefined                                       ,
    role      :   (isSwitch ? 'switch' : undefined)                             ,
    onChange  :   (e: React.ChangeEvent<HTMLInputElement>)=>handleChange(e)     ,
    'data-add':   props['data-add']
  }

  //---------------------------------------------------------------------------
  // Função de Debug - Permite verificar o estado
  //---------------------------------------------------------------------------
  useEffect(() => { props.stateLogger &&  console.log(state)}, [state, props.stateLogger]);  

  return (
    <>
            
      {props.label && <label className="default-field-label field-label">{props.label} </label>}

      <ClickAwayListener
        mouseEvent  = "onMouseDown" 
        onClickAway = {(event) => {
          if (event.target instanceof Node && fieldRootDisplayContainerRef.current?.contains(event.target)) return;

          if (state.focused) {
            updateFieldInternally(state.id, {focused: false, clicked: false, blurred: true}, 'checker');
          }
        }}>
        
        <CheckerCoreContainer  
              className         =   {containerClass} 
              $optionsColumns   =   {props.optionsColumns}
              $optionsMinWidth  =   {props.optionsMinWidth}
              $optionAppearance =   {props.optionAppearance}
              onClick           =   {handleClick}>

          {/* ----------------------------------------------*/}
          {/*                      DISPLAY                  */}
          {/* ----------------------------------------------*/}
          {/* Utiliza os componentes padrão ou repassados na 
            montagem do componente.                        */}

          <DisplayContainerStyles  
              className     =   {`checker-core-display-container field-core-display-container ${state.id}-display-container`}
              ref           =   {fieldRootDisplayContainerRef}
              onMouseLeave  =   {handleMouseLeave}
              onMouseEnter  =   {handleMouseEnter}
              onBlur        =   {handleBlur}
              onFocus       =   {handleFocus}>

            <FieldDisplayBox>

              {state.optionsConfig?.options?.map((option: TOption, index: number) => {
                const isChecked = Array.isArray(state.value) && state.value.includes(option.value.toString());

                return (
                <div  className = {`form-check ${isSwitch ? 'form-switch' : ''} ${isChecked ? 'checked' : ''}`} 
                      key       = {option.value}>

                  <label  className = {`form-check-label ${isChecked ? 'checked' : ''}`} 
                          htmlFor   = {`${state.id}-${index}`}> 
                    
                    <input
                      {...htmlProps} 
                      id            = {`${state.id}-${index}`}
                      className     = {`${htmlProps.className} form-check-input`}
                      value         = {option.value}
                      ref           = {index === 0 ? fieldRef : undefined}
                      checked       = {isChecked}
                      onChange      = {handleChange}
                      onKeyDown     = {handleKeyPress}/>

                      <span className="form-check-description">
                        {props.formattOptionDescriptionFn ? 
                          props.formattOptionDescriptionFn(option, isChecked) :
                          option.description}
                      </span>
                    
                  </label>  

                </div>
                );
              })}

            </FieldDisplayBox>

          </DisplayContainerStyles>

        </CheckerCoreContainer>
        
      </ClickAwayListener> 
        
    </>

  )

});

export const Core = CheckerCore;

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
type TCheckerStylesProps = {
  $optionsColumns?  : number;
  $optionsMinWidth? : string;
  $optionAppearance?: TCheckerFieldProps['optionAppearance'];
}

export const CheckerCoreContainer = styled.div<TCheckerStylesProps>`

    ${({$optionsColumns, $optionsMinWidth = '160px', $optionAppearance}) => {
      const optionsColumns = Number.isFinite($optionsColumns)
        ? Math.max(1, Math.floor($optionsColumns ?? 1))
        : 1;
      const responsiveColumnRules = Array.from(
        { length: optionsColumns - 1 },
        (_, index) => {
          const columnsBeforeWrap = optionsColumns - index;
          const gaps = columnsBeforeWrap - 1;

          return css`
            @container checker-options (max-width: calc(${columnsBeforeWrap} * ${$optionsMinWidth} + ${gaps * 4}px - 1px)) {
              &&& .field-core-display-container .display-box {
                grid-template-columns: repeat(${columnsBeforeWrap - 1}, minmax(0, 1fr));
              }
            }
          `;
        }
      );

      return css`

    container-name: checker-options;
    container-type: inline-size;

    .form-switch {
      input {
        width: 35px !important
      }
    }

      &&& .field-core-display-container .display-box {
        display               : grid    ;
        grid-template-columns : repeat(${optionsColumns}, minmax(0, 1fr));
        gap                   : 4px     ;
        padding               : 2px     ;
        width                 : 100%    ;

        .form-check {
          box-sizing    : border-box;
          width         : 100%;
          min-width     : 0;
          padding       : 2px 15px 2px 3px;
          border-radius : 6px;
          cursor        : pointer;

          &:hover {
            background  : #e0e1dd;
          }

          .form-check-label {
            display     : flex;
            width       : 100%;
            min-width   : 0;
            cursor      : pointer;
          }

          .form-check-description {
            flex          : 1 1 0;
            min-width     : 0;
            overflow-wrap : anywhere;
            max-width     : 100%;

            > * {
              max-width: 100%;
            }
          }

            .form-check-input {
              margin      : 5px; 
              flex-shrink : 0;
            }

            .field {
              width   : ${$optionAppearance === 'switch' ? '35px' : '15px'};
              height  : 15px;
            }

          }

        }

        ${$optionAppearance === 'card' && css`
          &&& .field-core-display-container .display-box .form-check {
            padding   : 0;
            background: transparent;

            &:hover {
              background: transparent;
            }
          }

          &&& .field-core-display-container .display-box .form-check-input {
            position      : absolute;
            width         : 1px;
            height        : 1px;
            padding       : 0;
            margin        : -1px;
            overflow      : hidden;
            clip          : rect(0, 0, 0, 0);
            white-space   : nowrap;
            border        : 0;
          }

          &&& .field-core-display-container .display-box .form-check-label {
            box-sizing    : border-box;
            min-height    : 40px;
            padding       : 8px 12px;
            border        : 1px solid #dee2e6;
            border-radius : 6px;
            background    : #f1f3f5;
            color         : #a3aeb8;
            transition    : background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
          }

          &&& .field-core-display-container .display-box .form-check.checked .form-check-label {
            border-color  : #6c9ac3;
            background    : #dce8f2;
            color         : #212529;
            font-weight   : 600;
          }

          &&& .field-core-display-container .display-box .form-check:focus-within .form-check-label {
            outline-offset  : 2px;
          }
        `}

        ${responsiveColumnRules}
        
      

      }
    
    }

`}}
    
`