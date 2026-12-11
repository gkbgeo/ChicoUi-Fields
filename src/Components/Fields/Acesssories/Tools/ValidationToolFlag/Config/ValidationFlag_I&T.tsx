/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react"
import { TFieldInnerProps } from "../../../../GlobalStates/FormField_I&T";

export type IFieldValidationFlagFreeProps = {
  contentManagementFn   : (state: TFieldInnerProps) => ReactNode 
} & React.HTMLAttributes<HTMLDivElement>



export type TFieldValidationFlagToggle = React.HTMLAttributes<HTMLDivElement> & {
  iconDanger? : ReactNode;
  iconSuccess?: ReactNode;
}


export type IFieldValidationFlagRoot = {
  children        :   ReactNode   ;
}

export type IFieldValidationFlagDefaultProps = {
  children?  : ReactNode 
} & React.HTMLAttributes<HTMLDivElement>
