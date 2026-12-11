/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
import { ReactNode } from "react"
import { TSelectFieldInnerProps } from "../../../GlobalStates/FormField_I&T"

   

export type TSelectDropdownOptionSummaryProps    = React.HTMLAttributes<HTMLDivElement> 
                                                  & { initiContent?     : string, 
                                                      manegerContentFn? : (state: TSelectFieldInnerProps) => ReactNode  }

export type TSelectDropdownOptionSearchProps    = React.HTMLAttributes<HTMLDivElement> 
                                                  & {   placeholder?       : string,   
                                                        searchOptionsBy?   : {value:string, label:string}[]}
   
export type TFieldDropdownBoxProps = {
  fatherIsTheBody?  : boolean
  children          : ReactNode | ReactNode[]
  width?            : string
} & React.HTMLAttributes<HTMLDivElement>
   
export type TFieldListProps = {chooseFn?: (value: string, newValue: string) => string} & React.HTMLAttributes<HTMLDivElement>




