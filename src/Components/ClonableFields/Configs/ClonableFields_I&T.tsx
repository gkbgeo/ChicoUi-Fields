import { HTMLAttributes, ReactNode } from "react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ClonableFieldsProps<T = any> = React.HTMLAttributes<HTMLDivElement> & {
  clonableName       : string;
  //renderFields    : (clonableRow: number, defaultValues?: T) => React.ReactNode;
  defaultGroups?  : T[];
  maxGroups?      : number;  // máximo de grupos permitidos
  minGroups?      : number;  // mínimo de grupos (padrão: 1)
};

export type ClonableFieldsRowProps = React.HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
};

export type TClonableFieldsContext = {
  clonableRow        : string
  clonableName?      : string
  dataField?      : {[key: string]: string | string[]};
}

export type ClonableFieldsBoxProps = React.HTMLAttributes<HTMLDivElement> & {
  children: ReactNode; // Declara o tipo da propriedade children
}

export type GroupRowProps = React.HTMLAttributes<HTMLDivElement> & {
  children: ReactNode; // Declara o tipo da propriedade children
}

export  type TClonableFieldsAddGroupProps  =  React.HTMLAttributes<HTMLButtonElement> &{
  children: ReactNode;
}


export type TClonableFieldsFilterProps = React.HTMLAttributes<HTMLDivElement>

export type TClonableFieldsResumeProps = TClonableFieldsFilterProps

export type TGroupRowToolCleanProps = 
      | { title?      : string;     
          icon?       : never }
      | { icon?       : ReactNode;
          title?      : never;}
      & Omit<HTMLAttributes<HTMLDivElement>, 'onClick'>
