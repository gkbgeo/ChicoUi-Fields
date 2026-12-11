import { IconDefinition } from "@fortawesome/free-solid-svg-icons"
import { HTMLAttributes, ReactNode } from "react"
import { TFieldInnerProps, TSearchFiltersProps } from "../../../GlobalStates/FormField_I&T"


export interface IFieldLeft {
    children    :   ReactNode
    size?       :   number
}

export interface IFieldToolLink {
    url             :   string
    title           :   string
}

export interface IFieldToolsContext {
    valueCopied     :   boolean      
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    setValCopFn     :   Function                 
}

export interface IContainerFieldToolsBox{
    mouseovereffect :   boolean
}

export type TFieldToolRoot = {
    children: ReactNode
}




export type TFieldToolInstructions = 
    | { content     : ReactNode;    
        children?   : never }
    | { children    : ReactNode;    
        content?    : never }
  & React.HTMLAttributes<HTMLDivElement>;

export type IFieldToolCleanProps = 
    { onClick?    : (state: TFieldInnerProps) => void;    
      children?   : ReactNode;}
    & Omit<HTMLAttributes<HTMLDivElement>, 'onClick'>

export type TFieldToolCopyProps = 
    IFieldToolCleanProps

export type TFieldToolCharCountProps = 
    React.HTMLAttributes<HTMLDivElement> & 
    {contentManagementFn ? : (state: TFieldInnerProps)=>ReactNode}

export type TFieldToolLinkProps = (
    | { 
        url?: string;    
        children?: never;
      }
    | { 
        children: ReactNode;
        url?: never; 
      }
) & React.HTMLAttributes<HTMLDivElement>;

export type TFieldToolRestoreProps = TFieldToolCopyProps

export type TInputToolTogglePassProps = 
    Omit<TFieldToolCopyProps, 'icon'> 
    & {titleHidden?: string, titleShow?: string, iconDefHidden?: IconDefinition, iconDefShow?: IconDefinition}

export type TFieldDelayShowPassProps  = 
    React.HTMLAttributes<HTMLDivElement> & {delay?: number}

export type TSelectToolReloadProps = 
    | { url?        : string;    
        title?      : string;     
        children?   : never }
    | { children    : ReactNode;
        title?      : never;      
        url?        : never } 
    & React.HTMLAttributes<HTMLDivElement>




export type TSearchToolLoadIconProps = {
    animation?  : "grow" | "border"
} & React.HTMLAttributes<HTMLDivElement>

export type TSelectToolOptionsCountProps = {
    icon?        :    ReactNode
} & React.HTMLAttributes<HTMLDivElement>




export type TSelectToolSelectedsProps = TSelectToolReloadProps & {
    manegerContentFn?   : (desc: string[]) => ReactNode
    position?           :  "top" | "left" | "bottom" | "right"  
}



export type TSearchToolFilterProps = {
    searchConfig   :   {filters:  TSearchFiltersProps[]},
    label           :   string
}  & React.HTMLAttributes<HTMLDivElement>
 
