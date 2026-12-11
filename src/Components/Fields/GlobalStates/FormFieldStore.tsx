/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-debugger */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-prototype-builtins */
import {  create } from "zustand";
import {  TFormFieldStore,
          TFieldInnerProps,
          TSelectFieldInnerProps,
          FormFieldsMap,
          TCheckerFieldInnerProps,
          TInputFieldInnerProps, 
          TExternallyModifiableSelectProps,
          TExternallyModifiableCheckerProps,
          TExternallyModifiableInputProps,
          TTextareaFieldInnerProps,
          TSearchFieldInnerProps, 
          TFileFieldInnerProps,
          TExternallyModifiableFileProps,
          TExternallyModifiableSearchProps,
          TOption,
          TExternallyModificableTextareaProps} from "./FormField_I&T";
import {  getValueDescriptionInOptions,
          setFieldIdentificationProps } from "./FormFieldSets";
import { isValidEmail, sanitizeSelectValueLength, 
          selectChangeDefault, 
          setUpdateFunctions, 
          updateValidation} from "./Functions";


export const useFormFieldStore = create<TFormFieldStore>((set, get) => ({

  // Estados
  formFields: {} as FormFieldsMap,

  //------------------------------------------------------------------------
  // Obtendo os campos (agora via Object.values do map)
  //------------------------------------------------------------------------
  getFieldsByClonable: (clonableName: string, formId: string, onlyRendered = true) => {
    return Object.values(get().formFields).filter((field) =>
      field.dataClonable?.clonableName === clonableName &&
      field.form === formId &&
      (!onlyRendered || field.shouldRender === true)
    );
  },

  getFieldsByClonableRow: (clonableName: string, clonableRow: number, formId: string, onlyRendered = true) => {
    return Object.values(get().formFields).filter((field) => {
      if (field.dataClonable) {
        const getGroupName = field.dataClonable.clonableName;
        const getGroupRow  = field.dataClonable.clonableRow;
        const form         = field.form;

        // Retorna estritamente true ou false para o .filter funcionar corretamente
        return getGroupName === clonableName &&
          getGroupRow === clonableRow &&
          form === formId &&
          (!onlyRendered || field.shouldRender === true);
      }
      return false; // Retorna false se não tiver dataClonable
    });
  },

  removeClonableFields: (clonableName, clonableRow) => set((state) => {
    const newFields = { ...state.formFields };
    let changed = false;
    for (const key in newFields) {
      const f = newFields[key];
      if (f.dataClonable?.clonableName === clonableName && f.dataClonable?.clonableRow === clonableRow) {
        delete newFields[key];
        changed = true;
      }
    }
    return changed ? { formFields: newFields } : state;
  }),

  //------------------------------------------------------------------------
  //       CAMPOS --- OBTENÇÃO DE CAMPOS (INDIVIDUAIS E POR FORMULÁRIO) 
  //------------------------------------------------------------------------  
  getField: (fieldId: string): TFieldInnerProps => {
    return get().formFields[fieldId];
  },

  getFieldsByForm: (formId: string, onlyRendered = true): TFieldInnerProps[] => {
    const formFields = Object.values(get().formFields).filter((field) => field.form === formId);

    // Se nenhum campo foi adicionado ao formulário
    if (formFields.length === 0) {
      console.warn(`Nenhum campo encontrado para o formulário de ID ${formId}`);
    }

    return onlyRendered
      ? formFields.filter((field) => field.shouldRender === true)
      : formFields;
  },

  //Esta função é chamada após o envio do formulário para marcar os campos como salvos, atualizando o valor inicial 
  //com o valor atual do campo, garantindo que o estado do campo reflita que ele foi salvo com sucesso.
  markFieldsAsSaved: (fields: TFieldInnerProps[]) => {
    set((state) => {
      const nextFields = { ...state.formFields };
      let changed = false;

      for (const savedField of fields) {
        const currentField = state.formFields[savedField.id];
        if (!currentField) continue;

        nextFields[savedField.id] = {
          ...currentField,
          valueInitial: savedField.value,
        } as TFieldInnerProps;
        changed = true;
      }

      return changed ? { formFields: nextFields } : state;
    });
  },

  //------------------------------------------------------------------------
  //              CAMPOS --- REMOÇÃO 
  //------------------------------------------------------------------------  
  removeField: (fieldId: string) => {
    set((state) => {
      const copy = { ...state.formFields };
      delete copy[fieldId];
      return {
        ...state,
        formFields: copy,
      };
    });
  },

  //------------------------------------------------------------------------
  //              CAMPOS --- ALTERAÇÃO 
  //------------------------------------------------------------------------  
  updateFieldInternally: (fieldId, newProps, field) => {
    switch (field) {
      case 'select':
        get().updateSelectInternally(fieldId, newProps as Partial<TSelectFieldInnerProps>);
        break;
      case 'checker':
        get().updateCheckerInternally(fieldId, newProps as Partial<TCheckerFieldInnerProps>);
        break;
      case 'input':
        get().updateInputInternally(fieldId, newProps as Partial<TInputFieldInnerProps>);
        break;
      case 'textarea':
        get().updateTextareaInternally(fieldId, newProps as Partial<TTextareaFieldInnerProps>);
        break;
      case 'search':
        get().updateSearchInternally(fieldId, newProps as Partial<TSearchFieldInnerProps>);
        break;
      case 'file':
        get().updateFileInternally(fieldId, newProps as Partial<TFileFieldInnerProps>);
        break;
    }
  },

  //------------------------------------------------------------------------
  //              SELECT --- REGISTRO E ALTERAÇÃO 
  //------------------------------------------------------------------------
  registerSelectField: (initProps:TSelectFieldInnerProps):void => { 

    set((state) => {

      const id        = initProps.id;
      const inP       = initProps
      const optCfg    = inP.optionsConfig

      const fields    = document.querySelectorAll(`#${id}`)
      if (fields.length > 1) {
        console.error(`Existe mais de um campo com o id ${id}`)
      }

      let fieldProps: any = {
        //Props de identificação
        ...setFieldIdentificationProps(inP, undefined),
        //ref
        elementRef        : inP.elementRef,
        //Props de callBack
        functions         : inP.functions,
        //Props de validação e outros
        disabled          : !!inP.disabled,
        required          : !!inP.required,
        ready           : false,
        clicked         : false,
        focused         : inP.focused,
        assessed          : inP.focused,
        //Props de valor
        value             : inP.value || [],
        valueInitial      : inP.value || [],
        valueDescription  : '',
        //props de opções
        optionsConfig: {
          filtereds     : optCfg?.filtereds,
          preSelecteds  : optCfg?.preSelecteds,
          initials      : optCfg?.preSelecteds,
          options       : optCfg?.options,
          loadFn        : optCfg?.loadFn,
          pagination    : optCfg?.pagination,
          searchBy      : optCfg?.searchBy,
          searchTerm    : optCfg?.searchTerm
        },
        isDropdownOpen  : false,
        max             : inP.max,
        min             : inP.min,
        shouldRender          : inP.shouldRender
      };


      //Sanitiza os valores inciais
      //(1) elimina duplicações
      let sanitizedValue = [...new Set(fieldProps.value)] as string[]
      //(2) Impede selecionar mais opções do que o máximo permitido
      sanitizedValue = sanitizeSelectValueLength(sanitizedValue, fieldProps.max)

      
      fieldProps = {
        ...fieldProps,
        valueDescription  : getValueDescriptionInOptions(optCfg?.preSelecteds, sanitizedValue),
        value             : sanitizedValue,
        assessed          : true,
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (fieldProps.functions?.onChange) {
        const preSelectedOptions  = optCfg?.preSelecteds
        const onChange            = fieldProps.functions.onChange
        const onChRes             = onChange({...fieldProps as TSelectFieldInnerProps, value: sanitizedValue}, []) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : getValueDescriptionInOptions(preSelectedOptions, value as string[])
        }
        fieldProps = {
          ...fieldProps,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {
        fieldProps = { ...fieldProps, 
                        ...selectChangeDefault({...fieldProps as TSelectFieldInnerProps, value: sanitizedValue}, {value: sanitizedValue}, true)}
      }

      return {
        ...state,
        formFields: {
          ...state.formFields,
          [id]: fieldProps as TSelectFieldInnerProps,
        },
      };


    })
  },
  
  updateSelectInternally: async (
    fieldId     : string,
    newProps    : Partial<TSelectFieldInnerProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId)as TSelectFieldInnerProps | undefined;

    //Irá verificar de novas props foram repassadas para alteração ou então se
    //as props correntes do campo e o próprio campo realmente existem.
    if (!updateValidation(newProps, currentProps, fieldId, 'select')) return

    let toUpdate: any = { ...newProps };

    // Tratamento e Merge do optionsConfig
    if ('optionsConfig' in newProps && newProps.optionsConfig) {
      toUpdate.optionsConfig = {
        ...currentProps?.optionsConfig,
        ...newProps.optionsConfig,
      };
    }

    // Tratamento de Value
    if ('value' in toUpdate) {
      const value           = currentProps?.value as string[]
      const newValue        = (toUpdate.value ? toUpdate.value : []) as string[]
      const set1            = new Set(value);
      const exists          = newValue.some(item => set1.has(item));
      let sanitizedValue:string[]

      // Obtém as opções atuais considerando a atualização parcial
      const activeOptions = toUpdate.optionsConfig?.options 
        || currentProps?.optionsConfig?.options 
        || currentProps?.optionsConfig?.preSelecteds
        || []

      //SANITIZAÇÃO DOS VALORES
      //(1) Se apagar as opções 
      if (newValue.length === 0) {
        sanitizedValue = []
      } 
      else {
        //(2) Se clicar em opção já marcada, desmarca. Do contrário, acrescenta.
        sanitizedValue = exists 
            ? value.filter((item: string) => !newValue.includes(item))
            : [...value, ...newValue];
        
        //(3) Se for um multiple, mantém todos as opções. Do contrário retira a última.
        sanitizedValue = sanitizeSelectValueLength(sanitizedValue, currentProps?.max as number)
      
        //Verifica se a opção selecionada consta nas opções ativas,
        //OBS: Pode ser um valor setado externamente.
        const optionsExists = activeOptions.find((item: {value : string}) => newValue.includes(item.value))
        //Se o valor não existir entre as opções existentes, vai buscar a opção.
        if (!optionsExists) {
          const loadFn        = currentProps?.optionsConfig?.loadFn || toUpdate.optionsConfig?.loadFn
          const settedOptions = await loadFn({initValue: newValue, optionsConfig: currentProps?.optionsConfig, fieldId:currentProps.id })
          toUpdate = {
            ...toUpdate,
            optionsConfig: {
              ...currentProps?.optionsConfig,
              loadFn          : loadFn,
              preSelecteds    : settedOptions,
              initials        : settedOptions
            }
          }
        }

      }

      toUpdate = {
        ...toUpdate,
        valueDescription  : getValueDescriptionInOptions(activeOptions, sanitizedValue),
        value             : sanitizedValue
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const preSelectedOptions  = currentProps?.optionsConfig?.preSelecteds
        const onChange            = currentProps?.functions.onChange
        const onChRes             = onChange({...currentProps as TSelectFieldInnerProps, value: sanitizedValue}, currentProps?.value) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : getValueDescriptionInOptions(preSelectedOptions, value as string[])
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {
        toUpdate = { ...toUpdate, 
                        ...selectChangeDefault({...currentProps as TSelectFieldInnerProps, value: sanitizedValue}, toUpdate)}
      }

    }

    if ('focused' in newProps || 'clicked' in newProps) {
      toUpdate = {...toUpdate, assessed: true}
    }
    if ('blurred' in newProps) {
      toUpdate = {...toUpdate, blurred: true}
    }
    if ('isDropdownOpen' in newProps) {
      toUpdate = {...toUpdate, isDropdownOpen: newProps.isDropdownOpen}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  setSelect   : (fieldId: string, newProps: Partial<TExternallyModifiableSelectProps>) => {
    const fieldProperties = get().formFields[fieldId] as TSelectFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setSelect] SELECT com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateSelectExternally(fieldId, newProps as Partial<TExternallyModifiableSelectProps>);

  },

  updateSelectExternally: async (
    fieldId     : string,
    newProps    : Partial<TSelectFieldInnerProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId)as TSelectFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'select')) return

    let toUpdate: any = {
      ...currentProps,
      label             : newProps.label    ?? currentProps?.label,
      disabled          : newProps.disabled ?? currentProps?.disabled,
      required          : newProps.required ?? currentProps?.required,
      ready             : newProps.ready    ?? currentProps?.ready,
      value             : newProps.optionsConfig ? [] : currentProps?.value,
      valueInitial      : newProps.optionsConfig ? [] : currentProps?.value,
      valueDescription  : "",
      isDropdownOpen    : false,
      max               : newProps.max || currentProps?.max,
      min               : newProps.min || currentProps?.min,
      assessed          : newProps.optionsConfig ? false : true,
      optionsConfig     : currentProps?.optionsConfig,
      shouldRender      : newProps.shouldRender ?? currentProps?.shouldRender ?? true
    };

    if ('optionsConfig' in newProps && newProps.optionsConfig) {
      toUpdate = {
        ...toUpdate,
        optionsConfig: {
          filtereds     : [],
          preSelecteds  : [],
          initials      : [],
          options       : newProps.optionsConfig?.options,
          loadFn        : newProps.optionsConfig?.loadFn,
          pagination    : newProps.optionsConfig?.pagination || currentProps?.optionsConfig?.pagination,
          searchBy      : newProps.optionsConfig?.searchBy,
          searchTerm    : ''
        }
      }
    }

    //Tratamento de Value
    if ('value' in newProps) {
      let settedOptions:any;
      const newValue        = newProps.value as string[]
      const sanitizedValue  = sanitizeSelectValueLength(newValue, toUpdate?.max as number)
      const loadFn          = toUpdate?.optionsConfig?.loadFn

      if (typeof loadFn === 'function') {
        settedOptions = await loadFn({ initValue: newValue, optionsConfig: toUpdate?.optionsConfig })
      } else {
        console.warn(`[updateSelectExternally] loadFn não encontrado para o campo: ${fieldId}`)
      }

      const valueDescription    =   getValueDescriptionInOptions(settedOptions, sanitizedValue)
      const settedValues        =   settedOptions?.map((opt: TOption) => opt.value)
      
      const finalSanitizedValue =   sanitizedValue.filter(val => {
        const exists = settedValues.includes(val)
        if (!exists) console.warn(`Valor ${val} não encontrado no campo ${fieldId}`)
        return exists
      })

      toUpdate = {
        ...toUpdate,
        optionsConfig: {
          ...toUpdate?.optionsConfig,
          loadFn          : loadFn,
          preSelecteds    : settedOptions,
          initials        : settedOptions
        },
        valueDescription  : valueDescription,
        value             : finalSanitizedValue
      }
      
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const preSelectedOptions  = currentProps?.optionsConfig?.preSelecteds
        const onChange            = currentProps?.functions.onChange
        const onChRes             = onChange({...currentProps as TSelectFieldInnerProps, value: toUpdate.value}, currentProps?.value) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : getValueDescriptionInOptions(preSelectedOptions, value as string[])
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {
        toUpdate = {  ...toUpdate, 
                      ...selectChangeDefault({...currentProps as TSelectFieldInnerProps, value: toUpdate.value},  newProps, true)}
      }

    }

    if ('functions' in newProps && newProps.functions) {
      toUpdate = {...toUpdate, functions: {...setUpdateFunctions(newProps, currentProps)}}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  //------------------------------------------------------------------------
  //              CHECKER --- REGISTRO E ALTERAÇÃO 
  //------------------------------------------------------------------------
  registerCheckerField: (initProps:TCheckerFieldInnerProps):void => {

    set((state) => {

      const id        = initProps.id;
      const inP       = initProps
      const optCfg    = inP.optionsConfig

      const fields    = document.querySelectorAll(`#${id}`)
      if (fields.length > 1) {
        console.error(`Existe mais de um campo com o id ${id}`)
      }


      let fieldProps: any = {
        //Props de identificação
        ...setFieldIdentificationProps(inP, undefined),
        //ref
        elementRef        : inP.elementRef,
        //Props de callBack
        functions         : inP.functions,
        //Props de validação e outros
        disabled          : !!inP.disabled,
        required          : !!inP.required,
        ready           : false,
        clicked         : false,
        focused         : inP.focused,
        assessed          : inP.focused,
        //Props de valor
        value             : inP.value,
        valueInitial      : inP.value,
        valueDescription  : '',
        //props de opções
        optionsConfig: {
          preSelecteds : optCfg?.preSelecteds,
          initials     : optCfg?.preSelecteds,
          options      : optCfg?.options,
          loadFn       : optCfg?.loadFn,
        },
        hasDropDown     : false,
        max             : inP.max,
        min             : inP.min,
        shouldRender    : inP.shouldRender,
      };

      //Sanitiza os valores inciais
      //(1) elimina duplicações
      let sanitizedValue = [...new Set(fieldProps.value)] as string[]
      //(2) Impede selecionar mais opções do que o máximo permitido
      sanitizedValue = sanitizeSelectValueLength(sanitizedValue, fieldProps.max, true)
      
      fieldProps = {
        ...fieldProps,
        valueDescription  : getValueDescriptionInOptions(optCfg?.preSelecteds, sanitizedValue),
        value             : sanitizedValue,
        assessed          : true
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (fieldProps.functions?.onChange) {
        const preSelectedOptions  = optCfg?.preSelecteds
        const onChange            = fieldProps.functions.onChange
        const onChRes             = onChange({...fieldProps as TSelectFieldInnerProps, value: sanitizedValue}, []) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : getValueDescriptionInOptions(preSelectedOptions, value as string[])
        }
        fieldProps = {
          ...fieldProps,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {
        const required  = fieldProps.required
        const filled    = fieldProps.value.length > 0
        const value     = fieldProps.value
        const min       = fieldProps.min ?? 1

        fieldProps      = { ...fieldProps, 
                              ready: required 
                                      ? (value.length >= min) 
                                      : (filled ? value.length >= min : true)}

      }

    
      return {
        ...state,
        formFields: {
          ...state.formFields,
           [id]:  fieldProps as TCheckerFieldInnerProps,
        },
      };


    })
  },

  updateCheckerInternally: (
    fieldId     : string,
    newProps    : Partial<TCheckerFieldInnerProps>,
  ): void => {

    const currentProps    = get().getField(fieldId)as TCheckerFieldInnerProps | undefined;

    //Irá verificar de novas props foram repassadas para alteração ou então se
    //as props correntes do campo e o próprio campo realmente existem.
    if (!updateValidation(newProps, currentProps, fieldId, 'checker')) return

    let toUpdate: any = { ...newProps };

    // Tratamento e Merge do optionsConfig
    if ('optionsConfig' in newProps && newProps.optionsConfig) {
      toUpdate.optionsConfig = {
        ...currentProps?.optionsConfig,
        ...newProps.optionsConfig,
      };
    }

    // Tratamento de Value
    if ('value' in toUpdate) {
      const value           = currentProps?.value || [] as string[]
      const newValue        = (toUpdate.value ? toUpdate.value : []) as string[]
      const set1            = new Set(value);
      const exists          = newValue.some(item => set1.has(item));
      let sanitizedValue:string[]

      //SANITIZAÇÃO DOS VALORES
      //(1) Se apagar as opções 
      if (newValue.length === 0) {
        sanitizedValue = []
      } 
      else {
        //(2) Se clicar em opção já marcada, desmarca. Do contrário, acrescenta.
        sanitizedValue = exists 
            ? value.filter((item: string) => !newValue.includes(item))
            : [...value, ...newValue];
        
        //(3) Se for um multiple, mantém todos as opções. Do contrário mantém apenas a última.
        sanitizedValue = sanitizeSelectValueLength(sanitizedValue, currentProps?.max as number)
      }

      // Obtém as opções atuais considerando a atualização parcial
      const activeOptions = toUpdate.optionsConfig?.options 
        || currentProps?.optionsConfig?.options 
        || currentProps?.optionsConfig?.preSelecteds
        || []
        
      toUpdate = {
        ...toUpdate,
        valueDescription  : getValueDescriptionInOptions(activeOptions, sanitizedValue),
        value             : sanitizedValue
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue            = newProps.value as string[]
        const preSelectedOptions  = currentProps.optionsConfig?.preSelecteds
        const onChange            = currentProps.functions.onChange
        const onChRes             = onChange({...currentProps as TCheckerFieldInnerProps, value: newValue}, currentProps.value) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : getValueDescriptionInOptions(preSelectedOptions, value as string[])
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {
        const required  = currentProps.required
        const filled    = toUpdate.value.length > 0
        const value     = toUpdate.value
        const min       = currentProps.min ?? 1
        toUpdate        = { ...toUpdate, 
                              ready: required 
                                      ? (value.length >= min) 
                                      : (filled ? value.length >= min : true)}
      }

    }

    if ('focused' in toUpdate || 'clicked' in toUpdate) {
      toUpdate = {...toUpdate, assessed: true}
    }
    if ('blurred' in newProps) {
      toUpdate = {...toUpdate, blurred: true}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  setChecker   : (fieldId: string, newProps: Partial<TExternallyModifiableCheckerProps>) => {
    const fieldProperties = get().formFields[fieldId] as TCheckerFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setChecker] CHECKER com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateCheckerExternally(fieldId, newProps as Partial<TExternallyModifiableCheckerProps>);

  },

  updateCheckerExternally: async (
    fieldId     : string,
    newProps    : Partial<TCheckerFieldInnerProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId)as TCheckerFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'checker')) return

    let toUpdate: any = {
      ...currentProps,
      label             : newProps.label    ?? currentProps?.label,
      disabled          : newProps.disabled ?? currentProps?.disabled,
      required          : newProps.required ?? currentProps?.required,
      ready             : newProps.ready    ?? currentProps?.ready,
      value             : newProps.optionsConfig ? [] : currentProps?.value,
      valueInitial      : newProps.optionsConfig ? [] : currentProps?.value,
      valueDescription  : "",
      max               : newProps.max || currentProps?.max,
      min               : newProps.min || currentProps?.min,
      assessed          : newProps.optionsConfig ? false : true,
      optionsConfig     : currentProps?.optionsConfig,
      shouldRender      : newProps.shouldRender ?? currentProps?.shouldRender ?? true
    };

    if ('optionsConfig' in newProps && newProps.optionsConfig) {
      toUpdate = {
        ...toUpdate,
        optionsConfig: {
          preSelecteds  : [],
          initials      : [],
          options       : newProps.optionsConfig?.options,
          loadFn        : newProps.optionsConfig?.loadFn,
        }
      }
    }

    //Tratamento de Value
    if ('value' in newProps) {
      let settedOptions:any;
      const newValue        = newProps.value as string[]
      const sanitizedValue  = sanitizeSelectValueLength(newValue, toUpdate?.max as number)
      const loadFn          = toUpdate?.optionsConfig?.loadFn

      if (typeof loadFn === 'function') {
        settedOptions = await loadFn({ initValue: newValue, optionsConfig: toUpdate?.optionsConfig })
      } else {
        console.warn(`[updateSelectExternally] loadFn não encontrado para o campo: ${fieldId}`)
      }

      const valueDescription    =   getValueDescriptionInOptions(settedOptions, sanitizedValue)
      const settedValues        =   settedOptions?.map((opt: TOption) => opt.value)
      const finalSanitizedValue =   sanitizedValue.filter(val => {
        const exists = settedValues.includes(val)
        if (!exists) console.warn(`Valor ${val} não encontrado no campo ${fieldId}`)
        return exists
      })

      toUpdate = {
        ...toUpdate,
        optionsConfig: {
          ...toUpdate?.optionsConfig,
          loadFn          : loadFn,
          options         : settedOptions,
          preSelecteds    : settedOptions,
          initials        : settedOptions
        },
        valueDescription  : valueDescription,
        value             : finalSanitizedValue
      }
      
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const preSelectedOptions  = currentProps?.optionsConfig?.preSelecteds
        const onChange            = currentProps?.functions.onChange
        const onChRes             = onChange({...currentProps as TCheckerFieldInnerProps, value: toUpdate.value}, currentProps?.value) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : getValueDescriptionInOptions(preSelectedOptions, value as string[])
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {
        const min = currentProps?.min || 1
        toUpdate = { ...toUpdate, 
                        ready: newProps.ready ?? (toUpdate.value.length >= min)  }
      }

    }

    if ('functions' in newProps && newProps.functions) {
      toUpdate = {...toUpdate, functions: {...setUpdateFunctions(newProps, currentProps)}}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  //------------------------------------------------------------------------
  //              SEARCH --- REGISTRO E ALTERAÇÃO 
  //------------------------------------------------------------------------
  registerSearchField: (initProps:TSearchFieldInnerProps):void => {
    
    set((state) => {

      const id        = initProps.id;
      const inP       = initProps;

      const fields    = document.querySelectorAll(`#${id}`)
      if (fields.length > 1) {
        console.error(`Existe mais de um campo com o id ${id}`)
      }

      let fieldProps: any = {
        //Props de identificação
        ...setFieldIdentificationProps(inP, undefined),
        //ref
        elementRef        : inP.elementRef,
        //Props de callBack
        functions         : inP.functions,
        //Props de validação e outros
        disabled          : !!inP.disabled,
        required          : !!inP.required,
        ready           : false,
        clicked         : false,
        focused         : inP.focused,
        assessed          : inP.focused,
        readOnly          : !!inP.readOnly, 
        //Props de valor
        value             : inP.value,
        valueInitial      : inP.value,
        valueDescription  : '',
        maxLength         : inP.maxLength,
        minLength         : inP.minLength,
        list              : inP.list, 
        searchConfig      : inP.searchConfig,
        hasDropDown       : inP.hasDropDown,
        isDropdownOpen    : inP.isDropdownOpen,
        shouldRender      : inP.shouldRender
      };

      const sanitizedValue = fieldProps.value
      
      fieldProps = {
        ...fieldProps,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue,
        assessed          : true
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (fieldProps.functions?.onChange) {          
        const onChange            = fieldProps.functions.onChange
        const onChRes             = onChange({...fieldProps as TSearchFieldInnerProps, value: sanitizedValue}, []) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : value
        }
        fieldProps = {
          ...fieldProps,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const required  = fieldProps.required
        const filled    = fieldProps.value.length > 0
        const value     = fieldProps.value
        const minLength = fieldProps.minLength ?? 1

        fieldProps      = { ...fieldProps, 
                              ready: required 
                                      ? (value.length >= minLength) 
                                      : (filled ? value.length >= minLength : true)}

      }

      return {
        ...state,
        formFields: {
          ...state.formFields,
          [id]: fieldProps as TSearchFieldInnerProps,
        },
      };

    })
  },

  updateSearchInternally: (
    fieldId     : string,
    newProps    : Partial<TSearchFieldInnerProps>,
  ): void => {

    const currentProps    = get().getField(fieldId)as TSearchFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'search')) return

    let toUpdate: any = { ...newProps };

    // Tratamento de Value
    if ('value' in toUpdate) {
      const sanitizedValue  = toUpdate.value

      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue   = newProps.value as string
        const onChange   = currentProps.functions.onChange
        const onChRes    = onChange({...currentProps as TSearchFieldInnerProps, value: newValue}, currentProps.value || '') 
        const value      = (onChRes.value || '') as string
        const useValues  = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const required  = currentProps.required
        const filled    = toUpdate.value.length > 0
        const value     = toUpdate.value
        const minLength = currentProps.minLength ?? 1
        toUpdate        = { ...toUpdate, 
                                ready: required 
                                      ? (value.length >= minLength) 
                                      : (filled ? value.length >= minLength : true)}
      }

    }

    if ('focused' in toUpdate || 'clicked' in toUpdate) {
      toUpdate = {...toUpdate, assessed: true}
    }
    if ('blurred' in newProps) {
      toUpdate = {...toUpdate, blurred: true}
    }

    if ('searchConfig' in toUpdate) {
      toUpdate = {
        ...toUpdate,
        searchConfig: toUpdate.searchConfig
      }      
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  setSearch: (fieldId: string, newProps: Partial<TExternallyModifiableSearchProps>) => {
    const fieldProperties = get().formFields[fieldId] as TSearchFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setSearch] SEARCH com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateSearchExternally(fieldId, newProps as Partial<TExternallyModifiableSearchProps>);

  },

  updateSearchExternally: async (
    fieldId     : string,
    newProps    : Partial<TExternallyModifiableSearchProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId) as TSearchFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'search')) return

    let toUpdate: any = {
      ...currentProps,
      label             : newProps.label    ?? currentProps?.label,
      disabled          : newProps.disabled ?? currentProps?.disabled,
      required          : newProps.required ?? currentProps?.required,
      ready             : newProps.ready    ?? currentProps?.ready,
      value             : currentProps?.searchConfig ? "" : currentProps?.value,
      valueInitial      : currentProps?.searchConfig ? "" : currentProps?.value,
      valueDescription  : "",
      max               : newProps.max || currentProps?.max,
      min               : newProps.min || currentProps?.min,
      assessed          : newProps.searchConfig ? false : true,
      searchConfig      : currentProps?.searchConfig,
      shouldRender      : newProps.shouldRender ?? currentProps?.shouldRender ?? true
    };

    if ('searchConfig' in newProps && newProps.searchConfig) {
      toUpdate = {
        ...toUpdate,
        searchConfig: {
          ...currentProps?.searchConfig,
          filters           : newProps?.searchConfig.filters          ||  currentProps?.searchConfig.filters,
          minSearchLength   : newProps?.searchConfig.minSearchLength  ||  currentProps?.searchConfig.minSearchLength,
          results           : newProps?.searchConfig.filters? [] : currentProps?.searchConfig.results
        }
      }
    }

    //Tratamento de Value
    if ('value' in newProps) {
      const rawValue        = (newProps.value || []) as File[]
      const maxFiles        = toUpdate.maxFiles || 1
      const maxSize         = toUpdate.maxSize || 10485760
      const sanitizedValue  = rawValue
        .filter(file => file.size <= maxSize)
        .slice(0, maxFiles)
      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue.map(file => file.name),
        value             : sanitizedValue
      }
      
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue   = newProps.value as string
        const onChange   = currentProps.functions.onChange
        const onChRes    = onChange({...currentProps as TSearchFieldInnerProps, value: newValue}, currentProps.value || '') 
        const value      = (onChRes.value || '') as string
        const useValues  = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const minLength = currentProps?.minLength || 1
        toUpdate = { ...toUpdate, 
                        ready: newProps.ready ?? (sanitizedValue.length >= minLength)     }
      }

    }

    if ('functions' in newProps && newProps.functions) {
      toUpdate = {...toUpdate, functions: {...setUpdateFunctions(newProps, currentProps)}}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  //------------------------------------------------------------------------
  //              INPUT --- REGISTRO E ALTERAÇÃO 
  //------------------------------------------------------------------------
  registerInputField: (initProps:TInputFieldInnerProps):void => {

    set((state) => {

      const id        = initProps.id;
      const inP       = initProps;

      const fields    = document.querySelectorAll(`#${id}`)
      if (fields.length > 1) {
        console.error(`Existe mais de um campo com o id ${id}`)
      }
      
      let fieldProps: any = {
        //Props de identificação
        ...setFieldIdentificationProps(inP, undefined),
        //ref
        elementRef        : inP.elementRef,
        //Props de callBack
        functions         : inP.functions,
        //Props de validação e outros
        disabled          : !!inP.disabled,
        required          : !!inP.required,
        ready             : false,
        focused           : inP.focused,
        clicked           : false,
        assessed          : inP.focused,
        readOnly          : !!inP.readOnly, 
        //Props de valor
        value             : inP.value,
        valueInitial      : inP.value,
        valueDescription  : '',
        maxLength         : inP.maxLength,
        minLength         : inP.minLength ?? 1,
        min               : inP.min ?? 1,
        max               : inP.max,
        list              : inP.list, 
        hasDropDown       : inP.hasDropDown,
        isDropdownOpen    : inP.isDropdownOpen,
        suggestionsConfig : inP.suggestionsConfig,
        shouldRender      : inP.shouldRender
      };

      const sanitizedValue  = fieldProps.value
      const filled          = fieldProps.value?.length > 0
      
      fieldProps = {
        ...fieldProps,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue,
        assessed          : filled,
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (fieldProps.functions?.onChange) {          
        const onChange   = fieldProps.functions.onChange
        const onChRes    = onChange({...fieldProps as TInputFieldInnerProps, value: sanitizedValue}, []) 
        const value      = onChRes.value || [] as string[]
        const useValues  = {
          value             : value,
          valueDescription  : value
        }
        fieldProps = {
          ...fieldProps,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      //validação padrão
      else {
        const inputType = (fieldProps?.type ?? "TEXT").toUpperCase()
        const required  = fieldProps.required
        const filled    = fieldProps.value.length > 0
        const value     = fieldProps.value
        
        if (['PASSWORD', 'TEXT'].includes(inputType)) {
          const minLength = fieldProps.minLength ?? 1
          fieldProps = { ...fieldProps, 
                          ready: required 
                                  ? (value.length >= minLength) 
                                  : (filled ? value.length >= minLength : true)
                                }}

        else if (['EMAIL'].includes(inputType)) {
          const valid = isValidEmail(fieldProps.value)
          fieldProps = { ...fieldProps, 
                            ready: required 
                                  ? (valid) 
                                  : (filled ? valid : true)
                                }
        }

        else if (['NUMBER'].includes(inputType)) {
          fieldProps = { ...fieldProps, 
                          ready: required ? filled : true}
        }

      }

      return {
        ...state,
        formFields: {
          ...state.formFields,
          [id]: fieldProps as TInputFieldInnerProps,
        },
      };


    })
  },

  updateInputInternally: (
    fieldId     : string,
    newProps    : Partial<TInputFieldInnerProps>,
  ): void => {

    const currentProps    = get().getField(fieldId) as TInputFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'input')) return

    let toUpdate: any = { ...newProps };

    // Tratamento de Value
    if ('value' in toUpdate) {
      const sanitizedValue  = toUpdate.value

      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue,
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue            = newProps.value as string
        const onChange            = currentProps?.functions.onChange
        const onChRes             = onChange({...currentProps as TInputFieldInnerProps, value: newValue}, currentProps.value || '') 
        const value               = (onChRes.value || '') as string
        const useValues           = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      //validação padrão
      else {
          const inputType   = (currentProps?.type ?? "TEXT").toUpperCase()
          const required    = currentProps.required
          const filled      = toUpdate.value.length > 0
          const value       = toUpdate.value

        if (['PASSWORD', 'TEXT'].includes(inputType)) {
          const minLength = currentProps?.minLength ?? 1
          toUpdate        = { ...toUpdate, 
                              ready: required 
                                      ? value?.length >= minLength
                                      : filled ? value?.length >= minLength : true }
        }

        else if (['EMAIL'].includes(inputType)) {
          const valid = isValidEmail(value)
          toUpdate    = { ...toUpdate, 
                          ready: required 
                                  ? (valid) 
                                  : (filled ? valid : true)}
        }

        else if (['NUMBER'].includes(inputType)) {
          const min = currentProps?.min ?? 1
          toUpdate  = { ...toUpdate, 
                          ready: Number(toUpdate.value) >= min}
        }

        //* TIME TEM VÁRIOS TIPOS DE PREENCHIMENTO POSSÍVEIS.
        //fICA PARA O USUÁRIO DEFINIR
      }

    }

    if (('focused' in toUpdate || 'clicked' in toUpdate) && !currentProps?.assessed) {
      toUpdate = {...toUpdate, assessed: true}
    }
    if ('blurred' in newProps) {
      toUpdate = {...toUpdate, blurred: true}
    }
    if ('suggestionsConfig' in toUpdate) {
      toUpdate = {...toUpdate, suggestionsConfig: {...toUpdate.suggestionsConfig }}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  setInput: (fieldId: string, newProps: Partial<TExternallyModifiableInputProps>) => {
    const fieldProperties = get().formFields[fieldId] as TInputFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setInput] INPUT com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateInputExternally(fieldId, newProps as Partial<TInputFieldInnerProps>);

  },

  setPassword: (fieldId: string, newProps: Partial<TExternallyModifiableInputProps>) => {
    const fieldProperties = get().formFields[fieldId] as TInputFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setPassword] PASSWORD com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateInputExternally(fieldId, newProps as Partial<TInputFieldInnerProps>);

  },

  setMail: (fieldId: string, newProps: Partial<TExternallyModifiableInputProps>) => {
    const fieldProperties = get().formFields[fieldId] as TInputFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setMail] MAIL com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateInputExternally(fieldId, newProps as Partial<TInputFieldInnerProps>);

  },
    
  setNumber: (fieldId: string, newProps: Partial<TExternallyModifiableInputProps>) => {
    const fieldProperties = get().formFields[fieldId] as TInputFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setNumber] NUMBER com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateInputExternally(fieldId, newProps as Partial<TInputFieldInnerProps>);

  },

  setTime: (fieldId: string, newProps: Partial<TExternallyModifiableInputProps>) => {
    const fieldProperties = get().formFields[fieldId] as TInputFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setTime] TIME com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateInputExternally(fieldId, newProps as Partial<TInputFieldInnerProps>);

  },

  updateInputExternally: async (
    fieldId     : string,
    newProps    : Partial<TExternallyModifiableInputProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId) as TInputFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'input')) return

    const nextValue =
      newProps.value ??
      (currentProps?.isDropdownOpen ? "" : currentProps?.value ?? "");

    let toUpdate: any = {
      ...currentProps,
      label             : newProps.label    ?? currentProps?.label,
      disabled          : newProps.disabled ?? currentProps?.disabled,
      required          : newProps.required ?? currentProps?.required,
      ready             : newProps.ready    ?? currentProps?.ready,   
      value             : nextValue,
      valueInitial      : nextValue,
      valueDescription  : "",
      max               : newProps.max || currentProps?.max,
      min               : newProps.min ?? currentProps?.min ?? 1,
      maxLength         : newProps.maxLength ?? currentProps?.maxLength,
      minLength         : newProps.minLength ?? currentProps?.minLength ?? 1,
      assessed          : newProps.suggestionsConfig ? false : true,
      suggestionsConfig : currentProps?.suggestionsConfig,
      shouldRender      : newProps.shouldRender ?? currentProps?.shouldRender ?? true
    };

    if ('suggestionsConfig' in newProps && newProps.suggestionsConfig) {
      toUpdate = {
        ...toUpdate,
        suggestionsConfig: {
          ...currentProps?.suggestionsConfig,
          loadFn            : newProps.suggestionsConfig.loadFn ?? currentProps?.suggestionsConfig.loadFn,
          minSearchLength   : newProps.suggestionsConfig.minSearchLength ?? currentProps?.suggestionsConfig.minSearchLength,
          suggestions       : newProps.suggestionsConfig.suggestions
            ?? (newProps.suggestionsConfig.loadFn !== undefined
              ? []
              : currentProps?.suggestionsConfig.suggestions ?? [])
        }
      }
    }

    //Tratamento de Value
    if ('value' in newProps) {
      const sanitizedValue  = newProps.value ?? ""
      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue
      }
      
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue   = sanitizedValue
        const onChange   = currentProps.functions.onChange
        const onChRes    = onChange({...currentProps as TInputFieldInnerProps, value: newValue}, currentProps.value || '') 
        const value      = (onChRes.value || '') as string
        const useValues  = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const minLength = currentProps?.minLength ?? 1
        toUpdate = { ...toUpdate, 
                        ready: newProps.ready ?? (sanitizedValue.length >= minLength)   }
      }

    }

    if ('functions' in newProps && newProps.functions) {
      toUpdate = {...toUpdate, functions: {...setUpdateFunctions(newProps, currentProps)}}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  //------------------------------------------------------------------------
  //              TEXTAREA --- REGISTRO E ALTERAÇÃO 
  //------------------------------------------------------------------------
  registerTextAreaField: (initProps:TTextareaFieldInnerProps):void => {
    
    set((state) => {

      const id        = initProps.id;
      const inP       = initProps;

      const fields    = document.querySelectorAll(`#${id}`)
      if (fields.length > 1) {
        console.error(`Existe mais de um campo com o id ${id}`)
      }

      let fieldProps: any = {
        //Props de identificação
        ...setFieldIdentificationProps(inP, undefined),
        //ref
        elementRef        : inP.elementRef,
        //Props de callBack
        functions         : inP.functions,
        //Props de validação e outros
        disabled          : !!inP.disabled,
        required          : !!inP.required,
        ready           : false,
        focused         : inP.focused,
        clicked         : false,
        assessed          : inP.focused,
        readOnly          : !!inP.readOnly, 
        //Props de valor
        value             : inP.value,
        valueInitial      : inP.value,
        valueDescription  : '',
        maxLength         : inP.maxLength,
        minLength         : inP.minLength ?? 1,
        cols              : inP.cols,
        rows              : inP.rows,  
        wrap              : inP.wrap || 'soft',
        shouldRender      : inP.shouldRender,
      };

      const sanitizedValue = fieldProps.value
      
      fieldProps = {
        ...fieldProps,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue,
        assessed          : true
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (fieldProps.functions?.onChange) {          
        const onChange            = fieldProps.functions.onChange
        const onChRes             = onChange({...fieldProps as TTextareaFieldInnerProps, value: sanitizedValue}, []) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : value
        }
        fieldProps = {
          ...fieldProps,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const required  = fieldProps.required
        const filled    = fieldProps.value.length > 0
        const value     = fieldProps.value
        const minLength = fieldProps.minLength ?? 1
        fieldProps = { ...fieldProps, 
                        ready: required 
                                ? (value.length >= minLength) 
                                : (filled ? value.length >= minLength : true)
                              }
      }

      return {
        ...state,
        formFields: {
          ...state.formFields,
          [id]: fieldProps as TTextareaFieldInnerProps,
        },
      };


    })
  },

  updateTextareaInternally: (
    fieldId     : string,
    newProps    : Partial<TTextareaFieldInnerProps>,
  ): void => {

    const currentProps    = get().getField(fieldId) as TTextareaFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'textarea')) return

    let toUpdate: any = { ...newProps };

    // Tratamento de Value
    if ('value' in toUpdate) {
      const sanitizedValue = toUpdate.value

      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue,
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue            = newProps.value as string
        const onChange            = currentProps?.functions.onChange
        const onChRes             = onChange({...currentProps as TTextareaFieldInnerProps, value: newValue}, currentProps.value || '') 
        const value               = (onChRes.value || '') as string
        const useValues           = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
          const required  = currentProps.required
          const filled    = toUpdate.value.length > 0
          const value     = toUpdate.value
          const minLength = currentProps?.minLength ?? 1
          toUpdate        = { ...toUpdate, 
                              ready: required 
                                      ? value?.length >= minLength
                                      : filled ? value?.length >= minLength : true }
      }

    }

    if (('focused' in toUpdate || 'clicked' in toUpdate) && !currentProps?.assessed) {
      toUpdate = {...toUpdate, assessed: true}
    }
    if ('blurred' in newProps) {
      toUpdate = {...toUpdate, blurred: true}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  setTextarea: (fieldId: string, newProps: Partial<TExternallyModificableTextareaProps>) => {
    const fieldProperties = get().formFields[fieldId] as TTextareaFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setTextarea] TEXTAREA   com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateTextareaExternally(fieldId, newProps as Partial<TExternallyModificableTextareaProps>);

  },

  updateTextareaExternally: async (
    fieldId     : string,
    newProps    : Partial<TExternallyModificableTextareaProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId) as TTextareaFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'textarea')) return

    let toUpdate: any = {
      ...currentProps,
      ...newProps,
      label             : newProps.label    ?? currentProps?.label,
      disabled          : newProps.disabled ?? currentProps?.disabled,
      required          : newProps.required ?? currentProps?.required,
      ready             : newProps.ready    ?? currentProps?.ready,
      value             : newProps.value    ?? currentProps?.value,
      valueInitial      : currentProps?.valueInitial,
      valueDescription  : 'value' in newProps ? newProps.value ?? '' : currentProps?.valueDescription ?? '',
      maxLength         : newProps.maxLength ?? currentProps?.maxLength,
      minLength         : newProps.minLength ?? currentProps?.minLength ?? 1,
      assessed          : 'value' in newProps ? true : currentProps?.assessed ?? true,
      functions         : currentProps?.functions,
      shouldRender      : newProps.shouldRender ?? currentProps?.shouldRender ?? true
    };

    //Tratamento de Value
    if ('value' in newProps) {
      const sanitizedValue  = toUpdate.value
      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue
      }
      
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue   = newProps.value as string
        const onChange   = currentProps.functions.onChange
        const onChRes    = onChange({...currentProps as TTextareaFieldInnerProps, value: newValue}, currentProps.value || '') 
        const value      = (onChRes.value || '') as string
        const useValues  = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const minLength = currentProps?.minLength ?? 1
        toUpdate = { ...toUpdate, 
                        ready: newProps.ready ?? (sanitizedValue.length >= minLength)   }
      }

    }

    if ('functions' in newProps && newProps.functions) {
      toUpdate = {...toUpdate, functions: {...setUpdateFunctions(newProps, currentProps)}}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  //------------------------------------------------------------------------
  //              FILE --- REGISTRO E ALTERAÇÃO 
  //------------------------------------------------------------------------
  registerFileField: (initProps:TFileFieldInnerProps):void => {
    
    set((state) => {

      const id        = initProps.id;
      const inP       = initProps;

      const fields    = document.querySelectorAll(`#${id}`)
      if (fields.length > 1) {
        console.error(`Existe mais de um campo com o id ${id}`)
      }

      let fieldProps: any = {
        //Props de identificação
        ...setFieldIdentificationProps(inP, undefined),
        //ref
        elementRef        : inP.elementRef,
        //Props de callBack
        functions         : inP.functions,
        //Props de validação e outros
        disabled          : !!inP.disabled,
        required          : !!inP.required,
        ready           : false,
        focused         : inP.focused,
        clicked         : false,
        assessed          : inP.focused,
        readOnly          : !!inP.readOnly, 
        //Props de valor
        value             : inP.value,
        valueInitial      : inP.value,
        valueDescription  : '',
        //Outras props
        accept            : inP.accept,
        maxFiles          : inP.maxFiles,
        maxSize           : inP.maxSize,
        minFiles          : inP.minFiles ?? 1,
        shouldRender      : inP.shouldRender,
      };

      const sanitizedValue = fieldProps.value
      
      fieldProps = {
        ...fieldProps,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue,
        assessed          : true
      }
    
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (fieldProps.functions?.onChange) {          
        const onChange            = fieldProps.functions.onChange
        const onChRes             = onChange({...fieldProps as TFileFieldInnerProps, value: sanitizedValue}, []) 
        const value               = onChRes.value || [] as string[]
        const useValues           = {
          value             : value,
          valueDescription  : value
        }
        fieldProps = {
          ...fieldProps,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const required  = fieldProps.required
        const filled    = fieldProps.value?.length > 0
        const value     = fieldProps.value
        const minFiles  = fieldProps.minFiles || 1
        fieldProps = { ...fieldProps, 
                        ready: required 
                                ? value?.length >= minFiles
                                : filled ? value?.length >= minFiles : true   }
      }

      return {
        ...state,
        formFields: {
          ...state.formFields,
          [id]: fieldProps as TFileFieldInnerProps,
        },
      };


    })
  },

  updateFileInternally: (
    fieldId     : string,
    newProps    : Partial<TFileFieldInnerProps>,
  ): void => {

    const currentProps    = get().getField(fieldId) as TFileFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'file')) return

    let toUpdate: any = { ...newProps };

    // Tratamento de Value
    if ('value' in toUpdate) {
      const currentFiles  = (currentProps?.value || []) as File[]
      const rawNewValue   = (toUpdate.value ? toUpdate.value : []) as File[]
      const fileValueMode = toUpdate.fileValueMode ?? 'merge'
      const maxFiles      = currentProps?.maxFiles || 1
      const maxSize       = currentProps?.maxSize || 10485760 // 10MB padrão

      // Regra de duplicata: altere aqui se quiser só por nome (ex.: file.name)
      const getSignature = (file: File) =>
        `${file.name}::${file.size}::${file.lastModified}`

      let sanitizedValue: File[] = []

      if (rawNewValue.length > 0) {
        // 1. Remove duplicatas internas no lote que acabou de chegar
        const uniqueIncoming = Array.from(
          new Map(rawNewValue.map(file => [getSignature(file), file])).values()
        )

        // 2. Filtra tamanho máximo apenas nos arquivos únicos
        const validIncoming = uniqueIncoming.filter(file => file.size <= maxSize)

        if (fileValueMode === 'replace') {
          sanitizedValue = validIncoming.slice(0, maxFiles)
        } else {
          // 3. Busca O(1) contra arquivos já presentes
          const seenSignatures = new Set(currentFiles.map(getSignature))
          sanitizedValue = [...currentFiles]

          for (const file of validIncoming) {
            if (sanitizedValue.length >= maxFiles) break

            const signature = getSignature(file)
            if (!seenSignatures.has(signature)) {
              seenSignatures.add(signature)
              sanitizedValue.push(file)
            }
          }
        }
      }

      toUpdate = {
        ...toUpdate,
        value: sanitizedValue,
      }
      delete toUpdate.fileValueMode

      if (currentProps?.functions?.onChange) {
        const onChange = currentProps.functions.onChange
        const onChRes  = onChange({ ...currentProps, value: sanitizedValue }, currentFiles)
        toUpdate = { ...toUpdate, ...onChRes }
      } else {
        const required = currentProps?.required
        const filled   = toUpdate.value.length > 0
        const value    = toUpdate.value as File[]
        const minFiles = currentProps?.minFiles || 1

        toUpdate = {
          ...toUpdate,
          ready: required
            ? value.length >= minFiles
            : filled
              ? value.length >= minFiles
              : true,
        }
      }

      // Garante que valueDescription reflita sempre o value final (mesmo se onChange mexer nele)
      const finalFiles = (toUpdate.value || []) as File[]
      toUpdate.valueDescription = finalFiles.map(file => file.name)
    }

    if (('focused' in toUpdate || 'clicked' in toUpdate) && !currentProps?.assessed) {
      toUpdate = {...toUpdate, assessed: true}
    }
    if ('blurred' in newProps) {
      toUpdate = {...toUpdate, blurred: true}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  setFile: (fieldId: string, newProps: Partial<TExternallyModifiableFileProps>) => {
    const fieldProperties = get().formFields[fieldId] as TFileFieldInnerProps | undefined;
    
    if (!fieldProperties) {
      console.warn(`[setFile] FILE com ID ${fieldId} não encontrado.`);
      return;
    }

    get().updateFileExternally(fieldId, newProps as Partial<TFileFieldInnerProps>);

  },

  updateFileExternally: async (
    fieldId     : string,
    newProps    : Partial<TExternallyModifiableFileProps>,
  ): Promise<void> => {

    const currentProps    = get().getField(fieldId) as TFileFieldInnerProps | undefined;

    if (!updateValidation(newProps, currentProps, fieldId, 'file')) return

    let toUpdate: any = {
      ...currentProps,
      label             : newProps.label    ?? currentProps?.label,
      disabled          : newProps.disabled ?? currentProps?.disabled,
      required          : newProps.required ?? currentProps?.required,
      ready             : newProps.ready    ?? currentProps?.ready,
      value             : currentProps?.value,
      valueInitial      : currentProps?.value,
      valueDescription  : "",
      accept            : newProps.accept ?? currentProps.accept,
      maxFiles          : newProps.maxFiles ?? currentProps.maxFiles,
      minFiles          : newProps.minFiles ?? currentProps.minFiles,
      maxSize           : newProps.maxSize ?? currentProps.maxSize,
      shouldRender      : newProps.shouldRender ?? currentProps?.shouldRender ?? true
    };

    //Tratamento de Value
    if ('value' in newProps) {
      const sanitizedValue  = toUpdate.value
      toUpdate = {
        ...toUpdate,
        valueDescription  : sanitizedValue,
        value             : sanitizedValue
      }
      
      //Tratamento final de estado
      //(1) Por função callback onChange (quando o valor é alterado)
      if (currentProps?.functions?.onChange) {
        const newValue   = newProps.value as File[]
        const onChange   = currentProps.functions.onChange
        const onChRes    = onChange({...currentProps as TFileFieldInnerProps, value: newValue}, currentProps.value || []) 
        const value      = (onChRes.value || '') as string
        const useValues  = {
          value             : value,
          valueDescription  : value
        }
        toUpdate = {
          ...toUpdate,
          ...onChRes, 
          ...useValues
        }
      } 

      //(2) Sem função callback
      else {    
        const minFiles = currentProps?.minFiles || 1
        toUpdate = { ...toUpdate, 
                        ready: newProps.ready ?? (toUpdate.value.length >= minFiles)   }
      }

    }

    if ('functions' in newProps && newProps.functions) {
      toUpdate = {...toUpdate, functions: {...setUpdateFunctions(newProps, currentProps)}}
    }

    get().setFieldProperties(toUpdate, fieldId);
    
  },

  //------------------------------------------------
  // COMUM A TODOS OS TIPOS DE CAMPOS, realiza a 
  // atualização parcial das propriedades do campo no estado global
  //------------------------------------------------
  setFieldProperties: (newProps: Partial<TFieldInnerProps>, fieldId: string) => {
    set((state) => {
      const field = state.formFields[fieldId];
      if (!field) return state;

      const nextField = {
        ...field,
        ...newProps,
        ...(newProps as any).optionsPagination && {
          optionsPagination: {
            ...((field as any).optionsPagination || {}),
            ...((newProps as any).optionsPagination || {}),
          },
        },
      } as TFieldInnerProps;


      return {
        ...state,
        formFields: {
          ...state.formFields,
          [fieldId]: nextField,
        },
      };
    });
  },

}));



  