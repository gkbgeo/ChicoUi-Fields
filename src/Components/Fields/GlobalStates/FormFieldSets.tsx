/* eslint-disable @typescript-eslint/no-explicit-any */
import {  TOption } from "./FormField_I&T";
import {  
          TFieldIdentificationProps, 
          TFieldInnerProps} from "./FormField_I&T";


export  function getValueDescriptionInOptions(
    options : TOption[] = [], 
    value   : string[] | undefined
  ):string | undefined {

    if (!value) {return undefined}
    const selectedOptions = options.filter((opt: TOption) => value.includes(opt.value));

    return selectedOptions.map((opt: TOption)  => opt.description).join(', ');
}


export function setFieldIdentificationProps(
  initialProps: TFieldInnerProps,
  section: string | undefined
): Partial<TFieldIdentificationProps> {
  
  // Criamos o objeto base
  const idProps: Partial<TFieldIdentificationProps> = {
    field     : initialProps.field,
    name      : initialProps.name,
    label     : initialProps.label,
    id        : initialProps.id,
    form      : initialProps.form,
    section   : section,
    dataClonable : initialProps.dataClonable,
    type      : undefined
  };

  // 1. Normalizamos para minúsculo para bater com seu type TField
  const fieldType = initialProps.field.toLowerCase();

  // 2. Verificamos se NÃO é um dos campos que não possuem 'type'
  if (!['select', 'checker', 'file', 'textarea'].includes(fieldType)) {
    // Usamos um cast temporário ou verificação de 'in' para acessar o type com segurança
    if ('type' in initialProps) {
      idProps.type = (initialProps as any).type;
    }
  }

  return idProps;
}
