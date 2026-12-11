import { ReactNode } from "react";
import { TFieldInnerProps } from "../../GlobalStates/FormField_I&T";


export type TFieldPopoverRootProps = {
    children        : ReactNode | ReactNode[];
    icon            : ReactNode;
    popoverWidth?   : string
} & React.HTMLAttributes<HTMLDivElement>

export type TFieldMessagesProps = {
    contentManegeFn? : (state: TFieldInnerProps) => ReactNode
} & React.HTMLAttributes<HTMLDivElement>