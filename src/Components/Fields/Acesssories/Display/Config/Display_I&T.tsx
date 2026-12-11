import { HTMLAttributes, ReactNode } from "react"
import { TFileFieldInnerProps } from "../../../GlobalStates/FormField_I&T";

export type TSelectDisplayDefaultProps = {
  icon?         : ReactNode;
  placeholder?  : string;
} & HTMLAttributes<HTMLDivElement>

export type TSelectDisplayDynamicProps = {
  placeholder?  : string
  baseLink?     : string
  icon?         : ReactNode
  onClick?      : (newValue:string[])=>void
} & React.HTMLAttributes<HTMLDivElement>

export type TFileDisplayDynamicProps = React.HTMLAttributes<HTMLDivElement> & {
  placeholder?      : ReactNode;
  displayManegeFn?  : (state: TFileFieldInnerProps) => ReactNode
  generateFileContentFn? : (file: File) => ReactNode
  children?         : ReactNode
}

export type TFieldDisplayBoxProps = {
  children          : ReactNode | ReactNode[]
} & React.HTMLAttributes<HTMLDivElement>