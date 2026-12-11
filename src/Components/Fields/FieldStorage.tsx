/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, useContext, useRef } from "react";
import { TFieldFieldStorage, TFieldInnerProps } from "./GlobalStates/FormField_I&T";
import { useShallow } from "zustand/react/shallow";
import { useFormFieldStore } from "./GlobalStates/FormFieldStore";
import React from "react";
import  { useMemo } from 'react';
import { FieldContext } from "./Configs/FieldContext";
import { ClonableFieldsRowContext } from "../ClonableFields/Configs/ClonableFieldsContext";
import { contextStyleClass, InternalFieldStyles } from "./Styles/InternalFieldStyles";

const findCoreChildName = (nodes: React.ReactNode, clonableRow:number): {fieldId: string, fieldType: string} | null => {

  const childrenArray = React.Children.toArray(nodes);

  for (const child of childrenArray) {
    if (!React.isValidElement<{ id?: string; children?: React.ReactNode }>(child)) {
      continue;
    }

    const componentType = child.type as any;
    
    // Obtém o nome do componente tratando Sub-propriedades (ex: input.Root), memo, forwardRef, etc.
    const componentName =
      componentType?.displayName ||
      componentType?.name ||
      componentType?.type?.displayName ||
      componentType?.type?.name ||
      '';

    let fieldId:string | undefined
    let fieldType:string | undefined

    if (componentName.includes('Core')) {
      if (child.props.id) {
        fieldId = child.props.id;
      }
    }
    
    const inputs = ['INPUT', 'MAIL', 'PASSWORD', 'TIME', 'NUMBER']

    const exists = inputs.find(item => componentName.toUpperCase().includes(item))
    if (exists) {
      if (child.props.id) {
        fieldType = 'input';
       }
    }

    if (componentName.toUpperCase().includes('TEXTAREA')) {
      if (child.props.id) { 
        fieldType = 'textarea';
      }
    }
    if (componentName.toUpperCase().includes('SEARCH')) {
      if (child.props.id) { 
        fieldType = 'search';
      }
    }
    if (componentName.toUpperCase().includes('SELECT')) {
      if (child.props.id) {
        fieldType = 'select';
      }
    }
    if (componentName.toUpperCase().includes('CHECKER')) {
      if (child.props.id) {
        fieldType = 'checker';
      }
    }
    if (componentName.toUpperCase().includes('FILE')) {
      if (child.props.id) {
        fieldType = 'file';
      }
    }

    if (fieldId && fieldType) {
      fieldId = clonableRow !== undefined ? fieldId+`_${clonableRow}` : fieldId
      return { fieldId, fieldType };
    }


    // 2. Se o filho possuir sub-elementos (ex: input.Box contendo input.Root), busca recursivamente dentro dele
    if (child.props.children) {
      const foundInChildren = findCoreChildName(child.props.children, clonableRow);
      if (foundInChildren !== null) {
        return foundInChildren; // Só retorna se REALMENTE encontrou o nome dentro do nó
      }
    }
  }

  return null; // Retorna null apenas após iterar por TODOS os irmãos do nível atual
};





export const FieldStorage: FC<TFieldFieldStorage> = ({ styleGeneratorFn, ...props }) => {
  const { children, 
          className,
          renderFieldFn, 
          style,
          ...htmlProps 
        } = props;
      
  const containerRef = useRef<HTMLDivElement>(null);

  //Pegando o contexto do linha do grupo para obter o número da linha do campo.
  //O numero da linha deve ser acrescentado ao final do id original assim:
  //idoriginal_0 (id válido do campo em grupamentos)
  const clonableFieldsRowContext  =   useContext(ClonableFieldsRowContext)
    
  // 1. Obtém o identificador do campo filho de forma segura
  const { fieldId } = useMemo(() => {
    //pegando o número da linha se estiver em um agrupamento.
    const result = findCoreChildName(children, clonableFieldsRowContext?.clonableRow);
    return result || { fieldId: '', fieldType: '' };
  }, [children, clonableFieldsRowContext?.clonableRow]);


  // 2. Estado Global do Campo (Zustand) com seletor seguro
  const fieldStore            = useFormFieldStore(useShallow((state) => (fieldId ? state.formFields[fieldId] : undefined))) as TFieldInnerProps | undefined;
  
  // 3. Funções e computed states
  const updateFieldInternally = useFormFieldStore((state) => state.updateFieldInternally);


  // Usa useMemo para recalcular a classe sempre que o estado global mudar
  const addClass = useMemo(() => {
    return fieldStore ? (styleGeneratorFn ? styleGeneratorFn(fieldStore) : contextStyleClass(fieldStore)) : '';
  }, [fieldStore, styleGeneratorFn]);

  const storageClassName = [
    'field-storage',
    fieldStore?.field ? `${fieldStore.field}-field-storage` : '',
    addClass,
    className,
  ].filter(Boolean).join(' ');

  const shouldRender = fieldStore?.shouldRender ?? true

  if (!shouldRender) return null
  
  return (
    
    <InternalFieldStyles 
      {...htmlProps}
      id        = {`${fieldId}-field-storage`} 
      style     = {style}
      className = {storageClassName}
      ref       = {containerRef}>

      <FieldContext.Provider value={{ fieldStore, updateFieldInternally }} >

        {children}

      </FieldContext.Provider>

    </InternalFieldStyles>

  );
    
};

export const Input              = FieldStorage;
export const Search             = FieldStorage;
export const Select             = FieldStorage;
export const File               = FieldStorage;
export const Textarea           = FieldStorage;
export const Checker            = FieldStorage;

export const InputStorage       = FieldStorage;
export const SearchStorage      = FieldStorage;
export const SelectStorage      = FieldStorage;
export const FileStorage        = FieldStorage;
export const TextareaStorage    = FieldStorage;
export const CheckerStorage     = FieldStorage;
