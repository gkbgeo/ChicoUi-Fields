import { createContext, Dispatch, RefObject, SetStateAction } from "react";
import { TFormSubmitStatus } from "./Form_I&T";

type TFieldsetContext = {
    sectionId : string
}

type TFormContext = {
    formId                  : string;
    formRef                 : RefObject<HTMLFormElement | null>;
    endpoint?               : string;
    submitAttempted         : boolean;
    setSubmitAttempted      : Dispatch<SetStateAction<boolean>>;
    submitAttemptCount      : number;
    setSubmitAttemptCount   : Dispatch<SetStateAction<number>>;
    submitStatus            : TFormSubmitStatus;
    setSubmitStatus         : Dispatch<SetStateAction<TFormSubmitStatus>>;
    submitMessage           : string;
    setSubmitMessage        : Dispatch<SetStateAction<string>>;
}

export const FormContext = createContext<TFormContext | null>(null);

export const FieldsetContext = createContext<TFieldsetContext>({ sectionId: ''})

