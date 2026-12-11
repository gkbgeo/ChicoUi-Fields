import { ReactNode } from "react";
import { TDataClonableFields, TFieldInnerProps, TLoadFnProps, TOption, TSelectOptionPaginationConfig } from "../../../src";

//---------------------------------------------------
// DECLARABLE PROPS
//---------------------------------------------------
export type TSelectFieldProps = {
    //Props identificadoras
    id                      : string;
    label?                  : ReactNode;
    name?                   : string;
    className?              : string;
    classNameContainer?     : string;
    //Prop do valor
    value?                  : string[];
    //Props de restrições, regras e validação
    max?                    : number;
    min?                    : number;
    required?               : boolean;
    disabled?               : boolean;
    //Prop para visualização de estado no console
    stateLogger?            : boolean;
    //Props de funções callback
    functions?: {
        //Funções de formulário
        onBlur?             : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onFocus?            : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        //Funções de mouse
        onClick?            : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onMouseEnter?       : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onMouseLeave?       : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        //Funções de alteração de estado
        onChange?           : (state: TFieldInnerProps, oldValue: string | string[] | File[]) => Partial<TFieldInnerProps>;
        afterChange?        : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
    },
    //Props de configuração das opções
    optionsConfig?:{
        searchBy            : string[];
        options             : TOption[];
        pagination          : TSelectOptionPaginationConfig;
        loadFn              : (props: TLoadFnProps) => Promise<any>;
    }
    //Demais props
    children?               :   ReactNode;
    autoFocus?              :   boolean;
    placeholder?            :   string; 
} 

//---------------------------------------------------
// INNER PROPS
//---------------------------------------------------
export type TSelectFieldInnerProps = {
    //Props base do campo no Store
    id                      : string;
    field                   : "select";
    name                    : string;
    label?                  : ReactNode;
    className?              : string;
    classNameContainer?     : string;
    form?                   : string;
    section?                : string;
    type?                   : undefined;
    dataClonable?           : Pick<TDataClonableFields, "clonableName" | "clonableRow">;
    //Estados e validação
    focused               : boolean;
    clicked?              : boolean;
    shouldRender            : boolean;
    assessed?               : boolean;
    ready                 : boolean;
    required?               : boolean;
    disabled?               : boolean;
    readOnly?               : boolean;
    messages?               : any;
    //Referência e configuração das opções
    elementRef              : HTMLSelectElement | null;
    optionsConfig           : {
        searchBy            : string[];
        searchTerm          : string;
        options             : TOption[];
        filtereds           : TOption[];
        initials            : TOption[];
        preSelecteds        : TOption[];
        pagination          : {
            page            : number;
            hasMore         : boolean;
            isLoading       : boolean;
            pageSize        : number;
        };
        loadFn              : (props: TLoadFnProps) => Promise<any>;
    };
    max                     : number;
    min                     : number;
    isDropdownOpen?         : boolean;
    //Valores
    value                   : string[];
    valueInitial            : string[];
    valueDescription        : string;
    //Funções
    functions?              : {
        onBlur?             : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onFocus?            : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onClick?            : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onMouseEnter?       : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onMouseLeave?       : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onChange?           : (state: TFieldInnerProps, oldValue: string | string[] | File[]) => Partial<TFieldInnerProps>;
        afterChange?        : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
    };
};

//---------------------------------------------------
// EXTERNALLY MODIFIABLE PROPS
//---------------------------------------------------
export type TExternallyModifiableSelectProps = {
    //Props alteráveis via setSelect
    label?                  : ReactNode;
    shouldRender?           : boolean;
    ready?                : boolean;
    required?               : boolean;
    disabled?               : boolean;
    value?                  : string[];
    max?                    : number;
    min?                    : number;
    optionsConfig?          : {
        searchBy?           : string[];
        searchTerm?         : string;
        options?            : TOption[];
        filtereds?          : TOption[];
        initials?           : TOption[];
        preSelecteds?       : TOption[];
        pagination?         : {
            page            : number;
            hasMore         : boolean;
            isLoading       : boolean;
            pageSize        : number;
        };
        loadFn?             : (props: TLoadFnProps) => Promise<TOption[]>;
    };
    functions?              : {
        onBlur?             : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onFocus?            : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onClick?            : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onMouseEnter?       : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onMouseLeave?       : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
        onChange?           : (state: TFieldInnerProps, oldValue: string | string[] | File[]) => Partial<TFieldInnerProps>;
        afterChange?        : (state: TFieldInnerProps) => Partial<TFieldInnerProps>;
    };
};