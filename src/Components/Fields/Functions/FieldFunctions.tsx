/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-prototype-builtins */
import    React, {  ReactNode } from "react"
import { TDataClonableFields, TSearchFieldProps, TSearchSearchConfigProps, TSearchFiltersProps, TField, TOption } from "../GlobalStates/FormField_I&T";


//-------------------------------------------------------
//   FUNÇÕES DE COMPILAÇÃO DE ESTADOS INICIAIS
//-------------------------------------------------------
export function compileGeneralInitialStates(
  props         : any,
  id            : string,
  value         : string | string[] | File[] | undefined,
  typeField     : TField,
  groupRowData? : TDataClonableFields,
  form?         : string
) {

  return {
    form,
    field     : typeField,
    name      : (props.name ?? props.id) as string,
    id,
    dataClonable : groupRowData ? 
                  { clonableRow  : groupRowData?.clonableRow,
                    clonableName : groupRowData?.clonableName} 
                  : undefined,
    section       : undefined,
    value         : value,
    ready         : false,
    label         : props.label,
    required      : Boolean(props.required),
    disabled      : Boolean(props.disabled),
    readOnly      : Boolean(props.readOnly),
    shouldRender  : props.shouldRender ?? true,
    isVisible     : props.isVisible,
    focused       : Boolean(props.readOnly) || false,
    clicked       : false,
    messages      : props.messages,
    functions : {
      onChange    : props.functions?.onChange,
      afterChange : props.functions?.afterChange,
      onBlur      : props.functions?.onBlur,
      onFocus     : props.functions?.onFocus,
      onClick     : props.functions?.onClick,
      onMouseEnter: props.functions?.onMouseEnter,
      onMouseLeave: props.functions?.onMouseLeave
    }
  };
}

const normalizePageSize = (value?: number): number => {
  const normalized = Number(value ?? 20);
  return Number.isFinite(normalized) ? Math.max(10, normalized) : 20;
};

//-------------------------------------------------------
// FUNÇÕES DE COMPILAÇÃO DE ESTADOS INICIAIS DE OPÇÕES
//-------------------------------------------------------
export function compileInitialConfigurationOfSelectOptions(props : any, preSelecteds: TOption[]) {

  return  {
    optionsConfig: {
      options       : props.optionsConfig?.options,
      initials      : [],
      preSelecteds  : preSelecteds,
      filtereds     : [],
      loadFn        : props.optionsConfig?.loadFn,
      searchBy      : props.optionsConfig?.searchBy,
      searchTerm    : '',
      pagination  : {
        pageSize  : normalizePageSize(props.optionsConfig?.pagination?.pageSize ?? 20),
        hasMore   : false, 
        isLoading : false, 
        page      : 1
      }
    }
  }
}

export function compileInitialConfigurationOfCheckerOptions(props : any, preSelecteds: TOption[]) {
  return  {
    optionsConfig: {
      options       : preSelecteds,
      initials      : preSelecteds,
      preSelecteds  : preSelecteds,
      loadFn        : props.optionsConfig?.loadFn,
    }
  }
}




//-------------------------------------------------------
// FUNÇÕES DE COMPILAÇÃO DE ESTADOS INICIAIS DE OPÇÕES
//-------------------------------------------------------
export function compileSearchConfig(props: TSearchFieldProps): TSearchSearchConfigProps {
  const filters = props.searchConfig?.filters ?? [];
  const minSearchLength = props.searchConfig?.minSearchLength ?? 3;

  return {
    results         : [],
    loading         : false,
    minSearchLength,
    filters: filters.map((item) => ({
      loadFn    : item.loadFn,
      label     : item.label ?? "",
      checked   : item.checked ?? true
    }))
  };
}

//-----------------------------------------------------------------
//         ORGANIZA OS COMPONENTES FILHOS DO CAMPO
//          (organiza conforme o tipo de fillho)
//------------------------------------------------------------------
export type TOrganizedChildren = {
  FieldDropdownBox  : ReactNode[];
  FieldDisplayBox   : ReactNode[];
}

export const organizesChildrenOfTheFields = (
  childrensProp : ReactNode, 
):TOrganizedChildren =>  {

  const FieldDropdownBox  : ReactNode[] = []
  const FieldDisplayBox   : ReactNode[] = []
    
  React.Children.map(childrensProp, (child) => {

    if (React.isValidElement(child)) {

      const componentName = ((child.type as any).name as string)

      if (componentName.includes('FieldDropdownBox')) {
        FieldDropdownBox.push(child)
      }
      if (componentName.includes('FieldDisplayBox')) {
        FieldDisplayBox.push(child)
      }

    }

  })

  return {
    FieldDropdownBox  ,
    FieldDisplayBox   ,
  }

} 

//-----------------------------------------------------------------
//     ORGANIZA OS COMPONENTES FILHOS DO GRUPO DE CAMPOS
//          (organiza conforme o tipo de fillho)
//------------------------------------------------------------------
export const groupOrganizesChildrenOfTheFields = (childrensProp:ReactNode) =>{

  const bottom    : ReactNode[] = []
  const top       : ReactNode[] = []

  React.Children.map(childrensProp, (child) => {

    if (React.isValidElement(child)) {

        if ((child.type as any).name) {
          const componentName = ((child.type as any).name as string).toUpperCase()
          if (componentName.includes('BOTTOM'))         bottom.push(child)
          if (componentName.includes('TOP'))            top.push(child)
      }
    }
  }) 

  return {
    bottom,
    top,
  }

}

export function useInteractionType(lastInteractionType:React.MutableRefObject<"mouse" | "keyboard">) {
    const handleMouseDown = () => {
      lastInteractionType.current = 'mouse';
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        lastInteractionType.current = 'keyboard';
      }
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
}
