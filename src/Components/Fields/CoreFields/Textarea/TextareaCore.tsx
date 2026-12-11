/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/*  eslint-disable-next-line @typescript-eslint/no-unused-vars */
import { CSSProperties, memo, useContext, useEffect, useMemo, useRef } from "react";
import {  compileGeneralInitialStates, useInteractionType} from "../../Functions/FieldFunctions";
import { FormContext } from "../../../Forms/Configs/FormContext";
import { TTextareaFieldInnerProps, TTextAreaFieldProps } from "../../GlobalStates/FormField_I&T";
import { useFormFieldStore } from "../../GlobalStates/FormFieldStore";
import { FieldContext } from "../../Configs/FieldContext";
import { ClonableFieldsRowContext } from "../../../ClonableFields/Configs/ClonableFieldsContext";
import styled from "styled-components";
import { DisplayContainerStyles } from "../../Styles/DisplayStyles";
import { FieldDisplayBox } from "../../Acesssories/Display/FieldDisplayBox";

export const TextareaCore = memo(function TextareaCore(props: TTextAreaFieldProps) {

  const fieldRootDisplayContainerRef  =   useRef<HTMLDivElement>(null);
  const fieldRef                      =   useRef<HTMLTextAreaElement>(null);
  const useClass                      =   [props.className,'field','textarea-field'].filter(Boolean).join(" ")
  const containerClass                =   ["textarea-core-container", "field-core-container", props.classNameContainer].filter(Boolean).join(" ")

  //--------------------------------------------------------------------------
  //       OBTENDO DADOS DE GRUPO e FORMA (SE HOUVER) E DO 
  //      ESTADO GLOBAL ZUSTAND (arquivo FormFieldStore.tsx)
  //--------------------------------------------------------------------------
  const clonableFieldsRowContext      =   useContext(ClonableFieldsRowContext)
  const {formId}                      =   useContext(FormContext)
  const {fieldStore, 
        updateFieldInternally}        =   useContext(FieldContext)
  const registerTextAreaField         =   useFormFieldStore(state => state.registerTextAreaField);
  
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
  //--------------------------------------------------------------------------
  // Simplificando o initStates
  //--------------------------------------------------------------------------
  const initStates = useMemo(() => {
    if (fieldStore) return null;
    return {  ...compileGeneralInitialStates(props, id, initialvalue, 'textarea', clonableFieldsRowContext, formId as string), 
              maxLength   : props.maxLength,
              minLength   : props.minLength ?? (props.required ? 1 : 0),
              rows        : props.rows,
              cols        : props.cols,
              wrap        : props.wrap }

  }, [id, fieldStore]);

  //--------------------------------------------------------------------------
  // Prioridade total ao Estado Global
  // -------------------------------------------------------------------------  
  const state = (fieldStore || initStates) as TTextareaFieldInnerProps;
  
  // Early return de segurança (evita ler propriedades de null)
  if (!state) return null;

  //--------------------------------------------------------------------------
  // Registro Inicial Otimizado
  //--------------------------------------------------------------------------
  useEffect(() => {

    if (fieldStore) return;

    let isMounted = true;

    const init = async () => {

      if (isMounted && initStates) {
        registerTextAreaField({
          elementRef: fieldRef.current,
          ...initStates,
        } as TTextareaFieldInnerProps);
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [fieldStore, id, initialvalue, initStates]);

  useEffect(() => {
    const textareaElement = fieldRef.current;
    if (!fieldStore || !textareaElement || fieldStore.elementRef === textareaElement) return;

    updateFieldInternally(id, { elementRef: textareaElement }, "textarea");
  }, [fieldStore?.elementRef, id, updateFieldInternally]);
  
  //---------------------------------------------------------------------------
  // Manipuladores de Eventos (Change, Focus, Blur, Mouse)
  //---------------------------------------------------------------------------
  const lastInteractionType = useRef<'mouse' | 'keyboard'>('mouse');

  // Adicione isso no useEffect de montagem do seu componente:
  useEffect(() => {
    useInteractionType(lastInteractionType)
  }, []);
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    updateFieldInternally(state.id, { value: newValue }, 'textarea');
  }

  const handleBlur        = () => {
    if (state.functions?.onBlur) {
      updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'textarea');
    } else {
      state.focused && updateFieldInternally(state.id, {clicked: false, focused: false, blurred: true}, 'textarea');
    }
  };

  const handleFocus = () => {
    const origin = lastInteractionType.current;
    //Se o foco for dado pelo mouse, significa que é um CLICK, então
    //evita alterar o estado por aqui, apenas pelo handleClick para evitar
    //dupla alteração de estado.
    if (origin !== 'mouse') {
      if (state.functions?.onFocus) {
        updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'textarea');
      } else {
        updateFieldInternally(state.id, {focused: true }, 'textarea');
      }
    } 
  };

  const handleMouseLeave    = () => {
    if (state.functions?.onMouseLeave) {updateFieldInternally(state.id, {...state.functions.onMouseLeave(state)}, 'textarea');}
  }

  const handleMouseEnter    = () => {
    if (state.functions?.onMouseEnter) {updateFieldInternally(state.id, {...state.functions.onMouseEnter(state)}, 'textarea');}
  };

  const handleEnterPress    = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter') {
      updateFieldInternally(state.id, {focused: true}, 'textarea');
    }
  };

  const handleClick = () => {
    if (state.disabled) {
      const callbackUpdate = state.functions?.onClick?.(state);
      if (callbackUpdate) {
        updateFieldInternally(state.id, callbackUpdate, 'textarea');
      }
      return;
    }

    const update = {clicked: true, focused: true} as Partial<TTextareaFieldInnerProps>
    updateFieldInternally(state.id, update, 'textarea');  

    if (state.functions?.onClick)  {
      updateFieldInternally(state.id, {...state.functions.onClick(state), ...update}, 'textarea');
    }
  } 

  //---------------------------------------------------------------------------
  // EXECUTA APÓS O A ALTERAÇÃO DE VALOR (afterChange)
  //---------------------------------------------------------------------------
  //Permite executar nova alteração no próprio campo ou até mesmo declarar
  //uma função de alteração de estado em outro campo. 
  useEffect(()=>{
    if (state.functions?.afterChange) {
      updateFieldInternally(state.id, {...state.functions.afterChange(state)}, 'textarea');
    }
  },[state.value])
  
  //---------------------------------------------------------------------------
  // Propriedades HTML do Input
  //---------------------------------------------------------------------------
  //---------------------------------------------------------------------------
  // Propriedades HTML do Input
  //----------------------------------------------------------------------------
  const pointerEvents: CSSProperties['pointerEvents'] = state.disabled ? 'none' : 'auto';
  const hasFixedCols = Boolean(props.cols);
  const isResizableBoth = props.resize === 'both';

  // Quando há `cols` ou `resize: 'both'`, evita forçar 100% fixo e deixa encolher/crescer,
  // sempre limitado por `maxWidth: '100%'` para não estourar o `.col-md-6`.
  const fitWidth: CSSProperties['width'] = hasFixedCols
    ? 'fit-content'
    : isResizableBoth
      ? 'auto'
      : '100%';

  const textareaWidth: CSSProperties['width'] = hasFixedCols ? 'auto' : '100%';

  const htmlProps = {
    as              : 'textarea'                      ,
    ref             : fieldRef                        ,
    value           : (state.value ?? '')  as string  ,
    className       : useClass                        ,
    name            : state.name                      ,
    id              : state.id                        ,
    disabled        : state.disabled                  ,
    required        : state.required                  ,
    readOnly        : state.readOnly                  ,
    style           : {
      pointerEvents,
      width         : textareaWidth,
      maxWidth      : '100%',
      resize        : props.resize ?? 'vertical',
    },
    form            : state.form || undefined         ,
    placeholder     : props.placeholder ?? ''         ,
    autoFocus       : props.autoFocus                 ,
    autoComplete    : props.autoComplete ?? "off"     ,
    'data-bs-toggle': "tooltip"                       ,
    title           : props.title ?? ''               ,
    maxLength       : state.maxLength                 ,
    cols            : props.cols                      ,
    rows            : props.rows                      ,
    wrap            : props.wrap                      ,
    tabIndex        : 0                               ,
    //Funções
    onChange        : handleChange                    ,
    onBlur          : handleBlur                      ,
    onFocus         : handleFocus                     ,
    onKeyDown       : handleEnterPress                ,
    onMouseEnter    : handleMouseEnter                ,
    onMouseLeave    : handleMouseLeave,
  };

  //---------------------------------------------------------------------------
  // Função de Debug - Permite verificar o estado
  //---------------------------------------------------------------------------
  useEffect(() => { props.stateLogger &&  console.log(state)}, [state, props.stateLogger]);  

  const width = props.cols || props.resize === 'both' ? 'auto': '100%'

  
  return (

    <>
    
        {props.label && <label className="default-field-label field-label" htmlFor={id}>{props.label} </label>}

        <TextareaCoreContainer
          className={containerClass}
          style={{
            width     : fitWidth,
            maxWidth  : '100%',
            flex      : hasFixedCols ? '0 0 auto'   : undefined,
            alignSelf : hasFixedCols ? 'flex-start' : undefined,
          }}>

          {/* ----------------------------------------------*/}
          {/*                      DISPLAY                  */}
          {/* ----------------------------------------------*/}
          {/* Utiliza os componentes padrão ou repassados na 
            montagem do componente.                        */}
            <DisplayContainerStyles
                className = {`display-container textarea-display-container ${state.id}-display-container`}
                onClick   = {handleClick}
                ref       = {fieldRootDisplayContainerRef}
                style ={{
                  width     : fitWidth,
                  maxWidth  : '100%',
                  //overflow  : 'hidden',
                  flex      : hasFixedCols ? '0 0 auto' : undefined}}>

              <FieldDisplayBox
                style={{
                  display         : hasFixedCols ? 'inline-flex' : 'flex',
                  width           : fitWidth,
                  maxWidth        : '100%',
                  overflow        : 'auto',
                  flex            : hasFixedCols ? '0 0 auto' : undefined,
                  justifyContent  : 'center',
                  alignItems      : 'center' }}>

                <textarea {...htmlProps} />

              </FieldDisplayBox>

        </DisplayContainerStyles>
        </TextareaCoreContainer>

    </>

  );

});

export const Core = TextareaCore;


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const TextareaCoreContainer = styled.div`

  textarea {
    border      : none;
    padding     : 5px;
  }

`;
