/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { CSSProperties, memo, useContext, useEffect, useMemo, useRef, useState } from "react";
import { compileGeneralInitialStates, organizesChildrenOfTheFields } from "../../Functions/FieldFunctions";
import { FormContext } from "../../../Forms/Configs/FormContext";
import { styled } from "styled-components";
import { useFormFieldStore } from "../../GlobalStates/FormFieldStore";
import { TFileFieldInnerProps, TFileFieldProps } from "../../GlobalStates/FormField_I&T";
import { FieldContext } from "../../Configs/FieldContext";
import ReactDOM from "react-dom";
import { DropdownStyles } from "../../Styles/DropdownStyles";
import { FileDisplayDefault } from "../../Acesssories/Display/FileDisplayDefault";
import { ClonableFieldsRowContext } from "../../../ClonableFields/Configs/ClonableFieldsContext";
import { DisplayContainerStyles } from "../../Styles/DisplayStyles";
import { FieldDisplayBox } from "../../Acesssories/Display/FieldDisplayBox";

export const FileCore = memo(function FileCore(props: TFileFieldProps) {

  const fieldRootDisplayContainerRef  =   useRef<HTMLDivElement>(null);
  const fieldRef                      =   useRef<HTMLInputElement>(null);
  const dropdownPortalRef             =   useRef<HTMLDivElement>(null);
  const [,setDragOver]                =   useState(false)
  const useClass                      =   [props.className , 'field', 'file-field'].filter(Boolean).join(" ")
  const containerClass                =   ["file-core-container", "field-core-container", props.classNameContainer].filter(Boolean).join(" ")
  const myChildrens                   =   useMemo(() => organizesChildrenOfTheFields(props.children), [props.children]);
  const FieldDropdownBoxChildren      =   myChildrens.FieldDropdownBox
  const FieldDisplayBoxChildren       =   myChildrens.FieldDisplayBox
  //--------------------------------------------------------------------------
  //       OBTENDO DADOS DE GRUPO e FORMA (SE HOUVER) E DO 
  //      ESTADO GLOBAL ZUSTAND (arquivo FormFieldStore.tsx)
  //--------------------------------------------------------------------------
  const clonableFieldsRowContext      =   useContext(ClonableFieldsRowContext)
  const {formId}                      =   useContext(FormContext)
  const {fieldStore, 
        updateFieldInternally}        =   useContext(FieldContext)
  const registerFileField             =   useFormFieldStore(state => state.registerFileField);

  //-------------------------------------------------------------------------
  //  OBTENDO VALOR INICIAL E ID DO CAMPO (que pode estar agrupado)
  //-------------------------------------------------------------------------
  const id = clonableFieldsRowContext?.clonableRow !== undefined 
    ? `${props.id}_${clonableFieldsRowContext.clonableRow}` 
    : (props.id as string);

  //--------------------------------------------------------------------------
  // Gerando o Estado Inicial
  //--------------------------------------------------------------------------
  const initStates = useMemo(() => {
    if (fieldStore) return null;
    return {  ...compileGeneralInitialStates(props, id, props.value, 'file', clonableFieldsRowContext, formId as string), 
              accept      : props.accept,
              maxFiles    : props.maxFiles  || 1,
              minFiles    : props.minFiles  ?? (props.required ? 1 : 0),
              maxSize     : props.maxSize   || 10485760, //10Mb
              hasDropDown : true}
  }, [id, fieldStore]);

  //--------------------------------------------------------------------------
  // Prioridade total ao Estado Global
  // -------------------------------------------------------------------------
  const state = (fieldStore || initStates) as TFileFieldInnerProps;  
  const value = (state?.value || []) as File[];
  
  // Early return de segurança (evita ler propriedades de null)
  if (!state) return null;

  const isDropdownOpen  = state.isDropdownOpen

  useEffect(() => {
    if (!state.focused) return;

    const handleOutsideMouseDown = (event: MouseEvent) => {
      if (!(event.target instanceof Node)) return;

      const storage = fieldRootDisplayContainerRef.current?.closest(".field-storage");
      if (storage?.contains(event.target) || dropdownPortalRef.current?.contains(event.target)) return;

      if (state.functions?.onBlur) {
        updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'file');
      } else {
        updateFieldInternally(state.id, {clicked: false, focused: false, blurred: true}, 'file');
      }
    };

    document.addEventListener("mousedown", handleOutsideMouseDown);
    return () => document.removeEventListener("mousedown", handleOutsideMouseDown);
  }, [state.focused, state.functions?.onBlur, state.id, updateFieldInternally]);

  //--------------------------------------------------------------------------
  //Estados locais  
  //--------------------------------------------------------------------------
  //Posição no body
  const [ position, 
          setPosition]    =   useState({top:'', left:'', width:''})

  //---------------------------------------------------------------------------
  // EVENTOS DE Mouse 
  //---------------------------------------------------------------------------
  const handleClick = () => {
    if (state.disabled) {
      const callbackUpdate = state.functions?.onClick?.(state);
      if (callbackUpdate) {
        updateFieldInternally(state.id, callbackUpdate, 'file');
      }
      return;
    }

    if (state.functions?.onClick)  {
      updateFieldInternally(state.id, {...state.functions.onClick(state), clicked: true, focused: true}, 'file');
    } else {
      updateFieldInternally(state.id, {clicked: true, focused: true}, 'file');
    }
  } 

  const handleMouseLeave    = () => {
    updateFieldInternally(state.id, {isDropdownOpen: false}, 'file');
    if (state.functions?.onMouseLeave) {
      updateFieldInternally(state.id, {...state.functions.onMouseLeave(state)}, 'file');
    }
  }

  const handleMouseEnter    = () => {
    updateFieldInternally(state.id, {isDropdownOpen: true}, 'file');
    if (state.functions?.onMouseEnter) {
      updateFieldInternally(state.id, {...state.functions.onMouseEnter(state)}, 'file');
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const relatedTarget = event.relatedTarget;
    const storage = fieldRootDisplayContainerRef.current?.closest(".field-storage");
    if (!(relatedTarget instanceof Node) ||
        storage?.contains(relatedTarget) ||
        dropdownPortalRef.current?.contains(relatedTarget)) return;

    if (state.functions?.onBlur)  {
      updateFieldInternally(state.id, {...state.functions.onBlur(state), clicked: false, focused: false, blurred: true}, 'file');
    }
    else {
      updateFieldInternally(state.id, {clicked: false, focused: false, blurred: true}, 'file');
    }
  }
  
  const handleFocus = () => {
    if (state.functions?.onFocus)  {
      updateFieldInternally(state.id, {...state.functions.onFocus(state), focused: true}, 'file');
    } else {
      updateFieldInternally(state.id, {focused: true}, 'file');
    }
  }  

  //--------------------------------------------------------------------------
  //  REGISTRO DO CAMPO E SEUS ESTADOS INICIAIS NO STORE
  //--------------------------------------------------------------------------
   useEffect(() => {
 
     if (fieldStore) return;
 
     let isMounted = true;
 
     const init = async () => {
 
       if (isMounted && initStates) {
         registerFileField({
            elementRef: fieldRef.current, 
            ...initStates
          } as TFileFieldInnerProps)
       }
     };
 
     init();
 
     return () => {
       isMounted = false;
     };
   }, [fieldStore, id, value, initStates]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleClickAdd = (event: React.MouseEvent<HTMLDivElement>) => {
    if (state.disabled) {
      handleClick();
      return;
    }

    if (event.target === fieldRef.current) return;

    if (fieldRef.current) {
      fieldRef.current.value = '';
      fieldRef.current.click();
    }
  };

  //---------------------------------------------------------------------------
  // ALTERA ESTADO DO CAMPO NO STORE POR ALTERAÇÃO INTERNA / EXTERNA
  //  através da seleção padrão do input file
  //---------------------------------------------------------------------------
  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    //* A função eChange recebe state (1° arg) e value (2° arg) e retorna uma string como o valor final;
    //Isso permite realizar externamente uma validação dos valores  do campo
    const newFiles = (e.target.files || []) as File[]    
    updateFieldInternally(id, {value: newFiles? Array.from(newFiles) : [], fileValueMode: 'merge'}, 'file')
  };

  //---------------------------------------------------------------------------
  // ALTERA ESTADO DO CAMPO NO STORE POR ALTERAÇÃO INTERNA / EXTERNA
  //  através de arrastar e soltar o arquivo
  //---------------------------------------------------------------------------
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const newFiles = Array.from(e.dataTransfer.files) as File[]
    setDragOver(false)
    updateFieldInternally(id, { value: newFiles, fileValueMode: 'merge', focused: true }, 'file');
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragOver(true)
    if (!state.focused) {
      updateFieldInternally(state.id, {focused: true}, 'file');
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragOver(false)
  };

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
  // MESCLA AS PROPRIEDADES DO CAMPO
  //----------------------------------------------------------------------------
  const htmlProps = {                                                                 
    as            : 'input'                         ,         
    className     : 'field file-field-hidden'       ,
    ref           : fieldRef                        ,
    files         : state.value as (File | undefined)[],
    type          : 'file'                          ,                                        
    name          : state.name ?? state.id          ,
    id            : state.id                        ,      
    disabled      : state.disabled                  ,
    required      : state.required                  ,
    multiple      : true                            ,
    form          : state.form || ''                ,
    accept        : state.accept                    ,
    onChange      : handleFilePicked                ,
    onClick       : handleClick                     ,
    onBlur        : handleBlur                      ,
    onFocus       : handleFocus                     ,
    style         : { opacity   : 0, 
                      position  : 'absolute', 
                      height    : '0px', 
                      width     : '0px' } as React.CSSProperties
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

      {props.label && <label className="default-field-label field-label" htmlFor={id}>{props.label}  </label>}

      <FieldCoreContainer  
        className     = {containerClass} 
        onMouseLeave  = {handleMouseLeave}
        onMouseEnter  = {handleMouseEnter} 
        onClick       = {handleClickAdd}
        onDrop        = {handleDrop} 
        onDragLeave   = {handleDragLeave}
        onDragOver    = {handleDragOver}>

        {/* ----------------------------------------------*/}
        {/*                      DISPLAY                  */}
        {/* ----------------------------------------------*/}
        {/* Utiliza os componentes padrão ou repassados na 
          montagem do componente.                        */}
        <DisplayContainerStyles
          onClick   =   {handleClick}
          ref       =   {fieldRootDisplayContainerRef}
          className =   {`display-container file-display-container ${state.id}-display-container ${useClass}`} >

            {/* ---------------------------------------------- */}
            {/*                 CAMPO FILE INVISÍVEL           */}
            {/* ---------------------------------------------- */}
            <input {...htmlProps}/>

            {FieldDisplayBoxChildren.length > 0
              ? FieldDisplayBoxChildren
              : <FieldDisplayBox>
                  <FileDisplayDefault placeholder={props.placeholder}/>
                </FieldDisplayBox>}

        </DisplayContainerStyles>

      {/* ---------------------------------------------- */}
      {/*                      DROPDOWN                  */}
      {/* ---------------------------------------------- */}
      {/* Utiliza os componentes padrão ou repassados na 
          montagem do componente.                        */}
        {ReactDOM.createPortal(
        <DropdownStyles 
          className = {`dropdown-container 
                        file-dropdown-container 
                        ${state.id}-dropdown-container`} 

          style     = {{...boxStyle}} 
          ref       = {dropdownPortalRef}>

          {isDropdownOpen && (
            FieldDropdownBoxChildren.length > 0
            && FieldDropdownBoxChildren)}

        </DropdownStyles>,
        document.body)}
            
      </FieldCoreContainer>

    </>


  );

});

export const Core = FileCore;
//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
      
const FieldCoreContainer = styled.div`       
  .field-core-container {
    position  : relative;
  }
 `

