/* eslint-disable @typescript-eslint/no-explicit-any */
import { HTMLInputAutoCompleteAttribute, ReactNode } from "react";

export type FormFieldsMap = Record<string, TFieldInnerProps>;
//----------------------------------------------------------------------
//                    Tipagem geral do Store
//----------------------------------------------------------------------
export type TFormFieldStore = {

  formFields            :   FormFieldsMap 

  //Altera/busca propriedades dos campos (funções internas utilizadas no Store)
  setFieldProperties    :   (newProps: Partial<TFieldInnerProps>, fieldId:string) => void
  
  //Adição/Remoção do campo do estado global do form
  removeField           :   (fieldId: string) => void

  //Registro dos campos no estado global do form (funções internas utilizadas no Store)
  registerSelectField   : (initProps: TSelectFieldInnerProps)   =>  void
  registerCheckerField  : (initProps: TCheckerFieldInnerProps)  =>  void
  registerInputField    : (initProps: TInputFieldInnerProps)    =>  void
  registerSearchField   : (initProps: TSearchFieldInnerProps)   =>  void
  registerTextAreaField : (initProps: TTextareaFieldInnerProps) =>  void 
  registerFileField     : (initProps: TFileFieldInnerProps)     =>  void 

  //Atualização interna (por dentro dos componentes)
  updateSelectInternally: (
    fieldId: string, 
    newProps: Partial<TSelectFieldInnerProps>
    ) => Promise<void>;

  updateSelectExternally: (
    fieldId: string, 
    newProps: Partial<TExternallyModifiableSelectProps>
    ) => Promise<void>;

  updateCheckerInternally: (
    fieldId: string, 
    newProps: Partial<TCheckerFieldInnerProps>
    ) => void;

  updateCheckerExternally: (
    fieldId: string, 
    newProps: Partial<TExternallyModifiableCheckerProps>
    ) => Promise<void>;

  updateInputInternally: (
    fieldId: string, 
    newProps: Partial<TInputFieldInnerProps>
    ) => void;

  updateInputExternally: (
    fieldId: string, 
    newProps: Partial<TInputFieldInnerProps>
    ) => void;

  updateTextareaInternally: (
    fieldId: string, 
    newProps: Partial<TTextareaFieldInnerProps>
    ) => void;
  
  updateTextareaExternally: (
    fieldId: string, 
    newProps: Partial<TExternallyModificableTextareaProps>
  ) => Promise<void>;

  updateSearchInternally: (
    fieldId: string, 
    newProps: Partial<TSearchFieldInnerProps>
  ) => void;
  
  updateSearchExternally: (
    fieldId: string, 
    newProps: Partial<TExternallyModifiableSearchProps>
    ) => void;

  updateFileInternally: (
    fieldId: string, 
    newProps: Partial<TFileFieldInnerProps>
    ) => void;

  updateFileExternally: (
    fieldId: string, 
    newProps: Partial<TExternallyModifiableFileProps>
    ) => void;


  updateFieldInternally: TUpdateFieldInternallyProps

  //Atualização externa (por fora dos componentes)
  setSelect             :   (fieldId: string, newProps : Partial<TExternallyModifiableSelectProps>)     => void
  setChecker            :   (fieldId: string, newProps : Partial<TExternallyModifiableCheckerProps>)    => void
  setInput              :   (fieldId: string, newProps : Partial<TExternallyModifiableInputProps>)      => void
  setPassword           :   (fieldId: string, newProps : Partial<TExternallyModifiableInputProps>)      => void
  setMail               :   (fieldId: string, newProps : Partial<TExternallyModifiableInputProps>)      => void
  setNumber             :   (fieldId: string, newProps : Partial<TExternallyModifiableInputProps>)      => void
  setTime               :   (fieldId: string, newProps : Partial<TExternallyModifiableInputProps>)      => void
  setTextarea           :   (fieldId: string, newProps : Partial<TExternallyModificableTextareaProps>)   => void
  setSearch             :   (fieldId: string, newProps : Partial<TExternallyModifiableSearchProps>)     => void
  setFile               :   (fieldId: string, newProps : Partial<TExternallyModifiableFileProps>)       => void


  getFieldsByClonableRow  : (clonableName: string, clonableRow: number, formId: string, onlyRendered?: boolean) => TFieldInnerProps[]
  getFieldsByClonable     : (clonableName: string, formId: string, onlyRendered?: boolean) => TFieldInnerProps[]

  getField                : (fieldId: string) => TFieldInnerProps
  getFieldsByForm         : (formId: string, onlyRendered?: boolean) => TFieldInnerProps[]
  markFieldsAsSaved       : (fields: TFieldInnerProps[]) => void
  removeClonableFields    : (clonableName:string, clonableRow: number) => void;
}

export type TUpdateFieldInternallyProps = <K extends keyof TFieldPropsMap>(
  fieldId       : string,
  newProps      : Partial<TFieldPropsMap[K]>,
  field         : K
) => void;

export type TFieldPropsMap = {
  select        : TSelectFieldInnerProps;
  checker       : TCheckerFieldInnerProps;
  input         : TInputFieldInnerProps;
  textarea      : TTextareaFieldInnerProps;
  search        : TSearchFieldInnerProps;
  file          : TFileFieldInnerProps;
};

export type TUpdateFieldInternallyParams = (  
  fieldId       : string,
  newProps      : Partial<TFieldInnerProps>,
  field         : TField,
) => void;

//Propriedades que identificam os campos
export type TFieldIdentificationProps = {
  field               : TField;
  label               : ReactNode;
  name                : string;
  className           : string;
  classNameContainer  : string;
  /** Identificador único do campo */
  id                  : string;
  form                : string;
  section             : string;
  dataClonable        : Pick<TDataClonableFields, 'clonableName' | 'clonableRow'>;
  type                : TFieldTypes;
}

//Propriedades de validação dos campos
export type TFieldValidationProps = {
  required            : boolean;                   
  disabled            : boolean; 
  readOnly            : boolean;                  
  ready             : boolean; 
} 

export type TFieldChangeFunctionProps = {
  onChange?            : ( state     : TFieldInnerProps, 
                          oldValue  : string | string[] | File[])     =>  Partial<TFieldInnerProps>;
  afterChange?         : (state: TFieldInnerProps)                     =>  Partial<TFieldInnerProps>;
}

export type TFieldEventFunctionProps = {
  onBlur?              : (state: TFieldInnerProps)           =>  Partial<TFieldInnerProps>;
  onFocus?             : (state: TFieldInnerProps)           =>  Partial<TFieldInnerProps>;
  onClick?             : (state: TFieldInnerProps)           =>  Partial<TFieldInnerProps>;
  onMouseEnter?        : (state: TFieldInnerProps)           =>  Partial<TFieldInnerProps>;
  onMouseLeave?        : (state: TFieldInnerProps)           =>  Partial<TFieldInnerProps>;
}

export type TOptionFieldsValueProps = {
  value               : string[]    
  valueInitial        : string[]       
  valueDescription    : string
};

export type TTextFieldsValueProps = {
  value?              : string;
  valueInitial?       : string;
  valueDescription?   : string; 
};

export type TFileFieldValueProps = {
  value?              : File[];
  valueInitial?       : File[];
  valueDescription?   : string; 
};

export type TField          = TOptionFields | TTextFields | TFileField
export type TOptionFields   = "select"  | "checker"
export type TTextFields     = "input"   | "textarea" | "search" 
export type TFileField      = "file" 
export type TFieldTypes     = "text" | "password" | "email" | "number" | "url" | "datetime-local" | "date" | "time" | "month" | "week"
export type TTimeFieldTypes = "datetime-local" | "date" | "time" | "month" | "week"


export type TFieldMessages = {messages: Record<string, string>[]}

// ==========================================
// 1. TIPOS BASE REUTILIZÁVEIS
// ==========================================

// Base para Props Declaráveis
export type TBaseDeclarableProps = {functions?: Partial<TFieldEventFunctionProps & TFieldChangeFunctionProps>} & 
  Pick<TFieldIdentificationProps, 'id'> & 
  Partial<Pick<TFieldIdentificationProps, 'className' | 'classNameContainer' | 'name' | 'label'>> & 
  Partial<Pick<TFieldValidationProps, 'required' | 'disabled'>> &
  { stateLogger?   : boolean
    shouldRender?  : boolean 
    messages?      : any}

export type TDropDownProps = {
  hasDropDown?    : boolean;
  isDropdownOpen? : boolean;
}

// Base para Props Internas (Contexto/Store)
export type TBaseInnerProps = {
  focused?        : boolean;
  blurred?        : boolean;
  clicked?        : boolean;
  shouldRender    : boolean;
  assessed?       : boolean
  functions?      : Partial<TFieldEventFunctionProps & TFieldChangeFunctionProps>;
  messages?       : any;
} & Pick<TFieldIdentificationProps, 'name' | 'field' | 'id'>
  & Partial<Pick<TFieldIdentificationProps, 'className' | 'classNameContainer' | 'form' | 'section' | 'type' | 'dataClonable' | 'label'>>
  & Pick<TFieldValidationProps, 'ready'>
  & Partial<Pick<TFieldValidationProps, 'required' | 'disabled' | 'readOnly'>>

export type TExternallyModifiableBaseProps = Pick<TBaseInnerProps, 'label' | 'shouldRender'>;

// ==========================================
// 2. TIPO DE CONFIGURAÇÃO DE OPÇÕES (REUTILIZÁVEL)
// ==========================================
export type TSelectOptionConfigProps = {
  searchBy        :   string[];
  searchTerm      :   string;
  options         :   TOption[];
  filtereds       :   TOption[];
  initials        :   TOption[];
  preSelecteds    :   TOption[];
  pagination      :   TSelectOptionPaginationState;
  loadFn          :   (props: TLoadFnProps)  => Promise<any> | Promise<TOption[]>;
}

export type TSelectOptionPaginationState = {
  page            :   number;
  hasMore         :   boolean;
  isLoading       :   boolean;
  pageSize        :   number;
};

export type TSelectOptionPaginationConfig = Pick<TSelectOptionPaginationState, 'pageSize'>;

export type TSearchSearchConfigProps = {
  filters         :   TSearchFiltersProps[]
  results         :   TSearchResults[]
  minSearchLength :   number
  loading         :   boolean
}

export type TSearchFiltersProps = {
  loadFn          :   TSearchLoadFnProps
  label           :   string;
  checked         :   boolean; 
}

export type TSearchLoadFnProps = (term: string)    => Promise<TSearchResults[]>;

export  type TSearchResults = {
  description     :   ReactNode,
  group?          :   string
}

export type TInputSuggestionsConfigProps = {
  loadFn?         : TInputSuggestionsLoadFnProps;
  minSearchLength?: number;
  suggestions?    : string[];
}

export type TInputSuggestionsLoadFnProps = (term: string)    => Promise<string[]>;

export type TInputSuggestionsConfigState = {
  loadFn          :   TInputSuggestionsLoadFnProps | undefined;
  minSearchLength :   number;
  suggestions     :   string[];
  loading         :   boolean;
}

export type TLoadFnProps = {
  fieldId?        :   string;
  initValue?      :   string[];
  optionsConfig   :   Partial<Omit<TSelectOptionConfigProps, "loadFn" | "pagination">> & {
    pagination?: Partial<TSelectOptionPaginationState>;
  };
};

export type TOption = {
  value           :   string;
  description     :   string;
  group?          :   string;
  bySearch?       :   string
}

// ==========================================
// 3. SELECT
// ==========================================
export type TSelectFieldProps = TBaseDeclarableProps &
  { optionsConfig?  :   Partial<Pick<TSelectOptionConfigProps, 'loadFn' | 'options' | 'searchBy'>> & {
      pagination?   :   TSelectOptionPaginationConfig;}
    max?            :   number;
    min?            :   number;
    children?       :   ReactNode;
    autoFocus?      :   boolean;
    placeholder?    :   string; } & 
  Partial<Pick<TOptionFieldsValueProps, 'value'>> 

export type TSelectFieldInnerProps = TBaseInnerProps &
  { elementRef      :   HTMLSelectElement | null
    optionsConfig   :   TSelectOptionConfigProps   
    max             :   number;
    min             :   number } & 
  Pick<TDropDownProps, 'isDropdownOpen'> &
  TOptionFieldsValueProps;

export type TExternallyModifiableSelectProps = Partial<
  TExternallyModifiableBaseProps &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled'> &
  Pick<TOptionFieldsValueProps, 'value'> &
  { optionsConfig   : Partial<TSelectOptionConfigProps>
    max             : number;
    min             : number;
    functions       : TFieldEventFunctionProps & TFieldChangeFunctionProps }
>;

// ==========================================
// 4. CHECKER
// ==========================================
export type TCheckerFieldProps = TBaseDeclarableProps &
  { optionsConfig?    :   Partial<Pick<TSelectOptionConfigProps, 'loadFn' | 'options' >>
    'data-add'?       :   string;
    optionAppearance? :   'default' | 'card' | 'switch';
    max?              :   number;
    min?              :   number;
    optionsColumns?   :   number;
    optionsMinWidth?  :   string;
    formattOptionDescriptionFn? : (option: TOption, selected: boolean) => ReactNode;
    autofocus?        :   boolean;} &    
  Partial<Pick<TOptionFieldsValueProps, 'value'>>              

export type TCheckerFieldInnerProps = Omit<TBaseInnerProps, 'hasDropDown' | 'isDropdownOpen'> &
  { elementRef      :   HTMLInputElement
    optionsConfig   :   Pick<TSelectOptionConfigProps, 'loadFn' | 'options' | 'initials' | 'preSelecteds'>
    max             :   number, 
    min             :   number
  } & TOptionFieldsValueProps;

export type TExternallyModifiableCheckerProps = Partial<
  TExternallyModifiableBaseProps &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' > &
  Pick<TOptionFieldsValueProps, 'value'> &
  { functions       :   TFieldEventFunctionProps & TFieldChangeFunctionProps
    optionsConfig   :   TSelectOptionConfigProps   
    isDropdownOpen  :   boolean;
    max             :   number;
    min             :   number 
  }
>;
// ==========================================
// 5. INPUT CORE / TEXT FIELDS
// ==========================================
export type TInputEspecificalProps = {
  min?          :   number;
  max?          :   number;
  list?         :   string;
};

// HERDA A BASE SEM OPTIONS CONFIG
export type TInputFieldProps = TBaseDeclarableProps & 
  { suggestionsConfig?  : TInputSuggestionsConfigProps,
    type?               : TFieldTypes
    children?           : ReactNode;} &
  TInputEspecificalProps & 
  TTextFieldsEspecificalProps &
  Partial<Pick<TTextFieldsValueProps, 'value'>>;

export type TInputFieldInnerProps = TBaseInnerProps &
  { elementRef                  :   HTMLInputElement,
    suggestionsConfig           :   TInputSuggestionsConfigState,
    skipNextSuggestionsSearch?  :   boolean} &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  TTextFieldsValueProps & 
  TInputEspecificalProps &
  TDropDownProps &
  Pick<TTextFieldsEspecificalProps, 'maxLength' | 'minLength'>;

export type TExternallyModifiableInputProps = Partial<
  TExternallyModifiableBaseProps &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  Pick<TTextFieldsValueProps, 'value'> &
  { functions         : TFieldEventFunctionProps & TFieldChangeFunctionProps,
    suggestionsConfig : TInputSuggestionsConfigProps} & 
  TInputEspecificalProps &
  Pick<TTextFieldsEspecificalProps, 'maxLength' | 'minLength'>
>;

// ==========================================
// 5. SEARCH
// ==========================================
export type TSearchFieldProps = TBaseDeclarableProps & 
  TInputEspecificalProps & 
  TTextFieldsEspecificalProps &
  Partial<Pick<TTextFieldsValueProps, 'value'>> & {
    children?         :   ReactNode;
    dropdownDefault?  :   boolean,
    searchConfig?     :   {
      filters?          :   Array<{loadFn: TSearchLoadFnProps} & Partial<Pick<TSearchFiltersProps, 'label' | 'checked'>>>,
      minSearchLength?  :   number
    }
  };
  
export type TSearchFieldInnerProps = TBaseInnerProps &
  { elementRef        :   HTMLInputElement,
    searchConfig      :   TSearchSearchConfigProps } & 
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  TTextFieldsValueProps  & 
  TInputEspecificalProps &
  TDropDownProps &
  Pick<TTextFieldsEspecificalProps, 'maxLength' | 'minLength'>;

export type TExternallyModifiableSearchProps = Partial<
  TExternallyModifiableBaseProps &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  Pick<TTextFieldsValueProps, 'value'> &
  { functions     : TFieldEventFunctionProps & TFieldChangeFunctionProps
    searchConfig  : Pick<TSearchSearchConfigProps, "filters" | 'minSearchLength'> } & 
  TInputEspecificalProps &
  TTextFieldsEspecificalProps
>;


// ==========================================
// 6. TEXTAREA
// ==========================================
export type TTextAreaFieldProps = TBaseDeclarableProps & 
  TTextAreaEspecificalProps &
  TTextFieldsEspecificalProps &
  Partial<Pick<TTextFieldsValueProps, 'value'>> &
  {resize?: 'both' | 'vertical' | 'horizontal' | 'none'}    

export type TTextareaFieldInnerProps = TBaseInnerProps &
  {elementRef      :   HTMLTextAreaElement} &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  TTextFieldsValueProps & 
  TTextAreaEspecificalProps &
  Pick<TTextFieldsEspecificalProps, 'maxLength' | 'minLength'>;

export type TExternallyModificableTextareaProps = Partial<
  TExternallyModifiableBaseProps &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  Pick<TTextFieldsValueProps, 'value'> &
  { functions     : TFieldEventFunctionProps & TFieldChangeFunctionProps;} & 
  TTextAreaEspecificalProps &
  Pick<TTextFieldsEspecificalProps, 'maxLength' | 'minLength'>
  >;

export type TTextAreaEspecificalProps = {
  rows?       : number;
  cols?       : number;
  wrap?       : 'soft' | 'hard' | 'off';
} & TTextFieldsEspecificalProps;

export type TTextFieldsEspecificalProps = {
  title?          : string;
  placeholder?    : string;
  minLength?      : number;
  maxLength?      : number;
  autoComplete?   : HTMLInputAutoCompleteAttribute | undefined;
  autoFocus?      : boolean;
  spellCheck?     : boolean;
}


// ==========================================
// 7. File
// ==========================================
export type TFileFieldProps = TBaseDeclarableProps  &
  Partial<Pick<TFileFieldValueProps, 'value'>> & 
  TFileEspecificalProps 
  & {children?: ReactNode, placeholder?: ReactNode}      

export type TFileFieldInnerProps = TBaseInnerProps &
  {elementRef: HTMLInputElement }  &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  TFileFieldValueProps & 
  TFileEspecificalProps &
  TDropDownProps &
  {fileValueMode?: 'merge' | 'replace'}

export type TExternallyModifiableFileProps = Partial<
  TExternallyModifiableBaseProps &
  Pick<TFieldValidationProps, 'ready' | 'required' | 'disabled' | 'readOnly'> &
  {functions: TFieldEventFunctionProps & TFieldChangeFunctionProps;
    value: File[]
    fileValueMode?: 'merge' | 'replace'
  } & 
  TFileEspecificalProps>;

export type TFileEspecificalProps = 
{ accept?     : string,
  maxFiles?   : number,
  minFiles?   : number,
  maxSize?    : number }  



export type TExternallyModifiableFieldProps = (
  | TExternallyModifiableSelectProps 
  | TExternallyModifiableInputProps 
  | TExternallyModifiableCheckerProps  
  | TExternallyModifiableSearchProps
  | TExternallyModificableTextareaProps
  | TExternallyModifiableFileProps  
)

export type TFieldInnerProps = (
  | TSelectFieldInnerProps 
  | TInputFieldInnerProps 
  | TCheckerFieldInnerProps  
  | TSearchFieldInnerProps
  | TTextareaFieldInnerProps
  | TFileFieldInnerProps
)

export type TDataClonableFields = {
  clonableName        : string
  clonableRow         : number
  rowData             : Record<string, any>
}

export type TFieldFieldStorage = {
  children            : ReactNode
  renderFieldFn?      : ()=>boolean
  styleGeneratorFn?   : (state:TFieldInnerProps) => string
} & React.HTMLAttributes<HTMLDivElement>


//Componente de Estilo dos campos
export type TFieldsStyles = {} & React.FC<React.HTMLProps<HTMLDivElement>> 
