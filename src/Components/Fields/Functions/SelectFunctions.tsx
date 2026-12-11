/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useRef  } from "react"
import { TOption } from "../GlobalStates/FormField_I&T";

// -------------------------------------------------------
//                          AGRUPA AS OPÇÕES
// -------------------------------------------------------
export const groupsOptions = (
  options: TOption[] = [], 
  groupOptions: boolean = false // Certifique-se de que isso é TRUE na chamada
): { [key: string]: TOption[] } => {

  const grouped: { [key: string]: TOption[] } = {};

  options.forEach((item) => {

    let clonableName = 'NoGroup'

    if (groupOptions && item.group !== undefined) {
      clonableName = item.group
    }

    const rest = { ...item };
    delete rest.group;

    if (!grouped[clonableName]) {
      grouped[clonableName] = [];
    }

    grouped[clonableName].push(rest); 
  });

  return grouped;
};

//-------------------------------------------------------
//      Expande/Colapsa o grupo de opções
//-------------------------------------------------------
export const toggleGroup = (
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    selSetFn    :   Function      ,
    group       :   string        ,
    allGroups   :   string[]  
  ) => {

    allGroups.includes(group) 
        ? selSetFn(allGroups.filter((g) => g !== group)) 
        : selSetFn([...allGroups, group]);
}

//-------------------------------------------------------
// Expande/Colapsa os grupos de opções ao mesmo tempo
//-------------------------------------------------------
export const toggleAllGroups = (
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    selSetFn    :   Function    ,
    allGroups   :   string[]    ,
    open        :   boolean | undefined = false
  ) => {
    selSetFn(open ? allGroups : [])
}

//-------------------------------------------------------
// Escolhe as opções que serão mostradas (correntes ou filtradas)
//-------------------------------------------------------
export function chooseOptions(
  optionsFiltered : TOption[] | undefined, 
  options         : TOption[] = [],
  ): TOption[] {
    return optionsFiltered && optionsFiltered.length > 0 ? optionsFiltered : options
}

//---------------------------------------------------------
// Verifica se opções estarão ou não agrupadas
//---------------------------------------------------------
export function checksOptionGrouping(options: TOption[]): boolean {
  if (!options[0]) return false
  return 'group' in options[0] && options[0].group !== "";
}

//---------------------------------------------------------
// Hook para criar uma função de callback com debounce
//---------------------------------------------------------
export function useDebounceCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
) {
  // Tipagem universal compatível com Browser e Node
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debouncedFn = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );

  const cancel = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  return { debouncedFn, cancel };
}

//---------------------------------------------------------
// Remove duplicatas de um array de objetos com base na propriedade 'value'
//---------------------------------------------------------
export function removeDuplicatesByValue<T extends { value: string | number }>(array: T[]): T[] {
  const seen = new Set();
  return array.filter((item) => {
    if (seen.has(item.value)) {
      return false;
    }
    seen.add(item.value);
    return true;
  });
}

//---------------------------------------------------------
// validação das opções
//---------------------------------------------------------
export function validateOptions (options: unknown): TOption[] | null  {
  const isTOption = (option: unknown): option is TOption =>
    typeof option === 'object' &&
    option !== null &&
    'value' in option &&
    typeof option.value === 'string' &&
    'description' in option &&
    typeof option.description === 'string' &&
    (!('group' in option) || option.group === undefined || typeof option.group === 'string') &&
    (!('bySearch' in option) || option.bySearch === undefined || typeof option.bySearch === 'string');

  if (!Array.isArray(options) || !options.every(isTOption)) {
    console.error(
      'As opções formatadas devem ser um array de TOption: value e description precisam ser strings; group e bySearch, se fornecidos, também.',
      options
    );
    return null;
  }

  return options;
};


