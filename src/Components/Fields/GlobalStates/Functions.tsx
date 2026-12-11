/* eslint-disable @typescript-eslint/no-unused-vars */

import { TField, TFieldInnerProps, TSelectFieldInnerProps } from "./FormField_I&T"


//------------------------------------------------------
// validação Básica de e-mail
//------------------------------------------------------

export function isValidEmail(email:string):boolean {

  if (!email || typeof email !== 'string') return false;

  // 1. Verificar a existência e unicidade exata do '@'
  const parts = email.split('@');
  if (parts.length !== 2) return false;

  const [localPart, domain] = parts;
  
  // Garante que ambas as partes existem e não estão vazias
  if (!localPart || !domain) return false;

  // 2. validações da Parte Local (antes do @)
  // - Não começa nem termina com ponto
  if (localPart.startsWith('.') || localPart.endsWith('.')) return false;
  
  // - Não possui pontos consecutivos (..)
  if (localPart.includes('..')) return false;
  
  // - Caracteres permitidos na parte local
  const localRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
  if (!localRegex.test(localPart)) return false;


  // 3. validações do Domínio (depois do @)
  // - Não pode começar ou terminar com ponto ou hífen
  if (
    domain.startsWith('.') || domain.endsWith('.') || 
    domain.startsWith('-') || domain.endsWith('-')
  ) {
    return false;
  }

  // - Não possui pontos consecutivos no domínio
  if (domain.includes('..')) return false;

  // - Contém apenas letras, números, hífens e pontos
  const domainRegex = /^[a-zA-Z0-9.-]+$/;
  if (!domainRegex.test(domain)) return false;

  // 4. Regras Estruturais do Domínio
  const domainParts = domain.split('.');
  
  // - Precisa ter pelo menos um ponto separando o nome e a extensão (ex: dominio.com)
  if (domainParts.length < 2) return false;

  // - Cada bloco do domínio não pode estar vazio, nem começar ou terminar com hífen
  for (const part of domainParts) {
    if (!part || part.startsWith('-') || part.endsWith('-')) return false;
  }

  return true;
}





//-----------------------------------------------------------------------
//          FUNÇÃO PADRÃO DE ALTERAÇÃO DE VALOR DO SELECT        
//-----------------------------------------------------------------------
//É Acionada quando a prop onChange (callback) não é utilizada
export function selectChangeDefault(
  currentProps            : TSelectFieldInnerProps, 
  newProps                : Partial<TSelectFieldInnerProps> = {},
  isRegisterOrExternall   : boolean = false
): Partial<TSelectFieldInnerProps> {

  const value           = newProps.value     || []
  const max             = currentProps.max
  const min             = currentProps.min
  const required        = currentProps.required
  const filled          = value.length > 0
  const selectedsNumber = value.length
  let _isDropDownOpen:boolean

  //Se vier [] (excluído por botões de limpeza)
  //Segue vazio e deixa o dropdown como está
  if (selectedsNumber === 0) {
    _isDropDownOpen    = currentProps.isDropdownOpen || false
  } 
  
  else {
    _isDropDownOpen  = selectedsNumber < max
  }

  return {
    ready           : required ? (value.length >= min) : (filled ? value.length >= min : true),
    isDropdownOpen  : isRegisterOrExternall ? false: _isDropDownOpen
  };
  
}


//-----------------------------------------------------------------------
//              SANITIZAÇÃO DO TAMANHO DE VALORES
//-----------------------------------------------------------------------
export function sanitizeSelectValueLength(value: string[], max: number, isRegister: boolean = false): string[] {

  //Se o máximo de opções permitidas (prop max) for padrão (1),
  //Deve selecionar sempre o último valor, exceto se for o
  //registro do campo no Estado Global
  if (max === 1 && !isRegister) {
    const lastSelected = value.at(-1)
    return lastSelected ? [lastSelected] : []
  }

  //Do contrário, permite selecionar opções até o 'max'. Se passar do limite,
  //vai eliminando o excedente sempre pela última opção selecionada.
  return value.length <= max 
          ? value 
          : value.slice(0, max);
}


export function updateValidation(
  newProps      : Partial<TFieldInnerProps>, 
  currentProps  : TFieldInnerProps | undefined, 
  fieldId       : string, 
  fieldType     : TField){

    if (Object.keys(newProps).length === 0) {
      return false
    }

    if (!currentProps) {
      console.warn(`${fieldType.toUpperCase()} com ID  ${fieldId} não encontrado!`);
      return false
    }

    if (currentProps.field !== fieldType) {
      alert(`Erro: O campo "${fieldId}" é um ${currentProps.field} e não um ${fieldType.toUpperCase()}!`);
      return false
    }

    return true
    
  }


  export function setUpdateFunctions(newProps: Partial<TFieldInnerProps>, currentProps: TFieldInnerProps | undefined){
    return {
      onBlur        : newProps.functions?.onBlur        || currentProps?.functions?.onBlur,
      onFocus       : newProps.functions?.onFocus       || currentProps?.functions?.onFocus,
      onClick       : newProps.functions?.onClick       || currentProps?.functions?.onClick, 
      onMouseEnter  : newProps.functions?.onMouseEnter  || currentProps?.functions?.onMouseEnter,
      onMouseLeave  : newProps.functions?.onMouseLeave  || currentProps?.functions?.onMouseLeave,
      onChange      : newProps.functions?.onChange      || currentProps?.functions?.onChange,
      afterChange   : newProps.functions?.afterChange   || currentProps?.functions?.afterChange,
    }
  }