/* eslint-disable @typescript-eslint/no-explicit-any */
import { ButtonHTMLAttributes, HTMLAttributes, HTMLProps, ReactNode } from "react"
import { TFieldInnerProps } from "../../Fields/GlobalStates/FormField_I&T"


export type TFormProps = {
    children    :   ReactNode
    id          :   string
    endpoint?   :   string
} & HTMLProps<HTMLFormElement>

export type TFormSaveButton = {
    children?   :   ReactNode
    onClick     :   (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
} & React.HTMLAttributes<HTMLButtonElement>

export type TFormToolCleanProps = 
    {children?   :   ReactNode}
    & Omit<HTMLAttributes<HTMLButtonElement>, 'onClick'> 

export type TFormBoxPosition =
    | "top-left"
    | "top-center"
    | "top-right"
    | "center-left"
    | "center"
    | "center-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right";

export type TFormToolValidationSummaryPosition = TFormBoxPosition;

export type TFormBoxProps = HTMLAttributes<HTMLDivElement> & {
    position?: TFormBoxPosition;
};

export type TFormToolValidationSummaryProps =
    Omit<HTMLAttributes<HTMLDivElement>, "children">;

export type TFormToolDirtyProps = TFormToolValidationSummaryProps;
export type TFormToolSubmitStatusProps = TFormToolValidationSummaryProps;
export type TFormToolProgressProps = TFormToolValidationSummaryProps;

export type TFormSubmitStatus = "idle" | "loading" | "success" | "error";

export type TFormToolSubmitProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & {
    buildFormData?: (fields: TFieldInnerProps[]) => FormData;
    method?: "POST" | "PUT" | "PATCH";
} & (
    | {
        customSubmit?: (fields: TFieldInnerProps[]) => void | Promise<void>;
        responseManager?: never;
    }
    | {
        customSubmit?: never;
        responseManager?: (response: any) => void | Promise<void>;
    }
);