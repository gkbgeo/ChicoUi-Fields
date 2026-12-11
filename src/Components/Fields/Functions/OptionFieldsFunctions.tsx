/* eslint-disable no-prototype-builtins */
import { TOption } from "../GlobalStates/FormField_I&T";
import { TUpdateFieldInternallyProps } from "../GlobalStates/FormField_I&T";

// ----------------------------------------------------------------------------
//           SELECIONA TODAS AS OPÇÕES (E COLOCA NO GLOBAL STORE)
// ----------------------------------------------------------------------------
export const selectAllOptions = (
  allValues           : string[],
  updateFormFieldFn   : TUpdateFieldInternallyProps,
  name                : string,
  ) => {
    updateFormFieldFn(name, {value : allValues}, 'select')
}

//---------------------------------------------------------------
//  TRANSFORMA OS VALORES SELECIONADOS EM UM VALOR STRING ÚNICO
//---------------------------------------------------------------
export function generateDescriptionValue(selecteds:string[], options: TOption[]):string{

  const optionSelected  = options.filter(opt =>  selecteds.includes(`${opt.value}`))
  const onlyDescription = optionSelected.map(opt=>opt.description)

  if (onlyDescription.length === 0) return '';
  if (onlyDescription.length === 1) return onlyDescription[0];

  const ultimo = onlyDescription.pop(); // Remove o último item
  return `${onlyDescription.join(', ')} e ${ultimo}`; 

}
