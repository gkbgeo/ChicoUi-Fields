import { TField, TUpdateFieldInternallyParams } from "../../../GlobalStates/FormField_I&T";


export const eraserValueField = (
    updateFormFieldFn       :   TUpdateFieldInternallyParams,
    fieldId                 :   string                      ,
    fieldType               :   TField
    )   => {

    switch (fieldType.toUpperCase()) {
        case "INPUT"        :   updateFormFieldFn(fieldId, {value:''}, 'input')        ; break
        case "TEXTAREA"     :   updateFormFieldFn(fieldId, {value:''}, 'textarea')     ; break
        case "SEARCH"       :   updateFormFieldFn(fieldId, {value:''}, 'search')       ; break
        case "SELECT"       :   updateFormFieldFn(fieldId, {value:[]}, 'select')       ; break
        case "CHECKER"      :   updateFormFieldFn(fieldId, {value:[]}, 'checker')      ; break
        case "FILE"         :   updateFormFieldFn(fieldId, {value:[]}, 'file')         ; break
    }  
}


export const handleClickFieldCopy = (
    value       : string | string[],
    ) => {

    const useValue = value as string

    try {
        navigator.clipboard.writeText(useValue);
        return 'Copiado'
    } catch (error) {
        console.error("Falha ao copiar o texto:", error);
        return 'Falha ao copiar'
    }


};