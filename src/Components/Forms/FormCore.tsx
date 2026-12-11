import { FC, memo, useRef, useState } from "react";
import { FormContext } from "./Configs/FormContext";
import { TFormProps } from "./Configs/Form_I&T";


const FormCore: FC<TFormProps>  = ({ children, endpoint, ...props }) => {

    const formRef = useRef<HTMLFormElement>(null);
    //Estados que indica se o usuário tentou enviar o formulário, quantas vezes tentou, o status do 
    // envio e a mensagem de retorno. Torna-se true antes da validação dos campos. Permite que 
    //o resume de campos inválidos seja exibido apenas após a primeira tentativa de envio.
    const [submitAttempted, setSubmitAttempted] = useState(false);

    //Estados que indicam o número de tentativas de envio;  
    const [submitAttemptCount, setSubmitAttemptCount] = useState(0);

    //Estados que indicam o status do envio e a mensagem de retorno;
    const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    //Estado que armazena a mensagem de retorno do envio do formulário. Pode ser definida pelo usuário ou pelo sistema.
    const [submitMessage, setSubmitMessage] = useState("");

    return (

        <FormContext.Provider value={{
            formId: props.id || 'form-id',
            formRef,
            endpoint,
            submitAttempted,
            setSubmitAttempted,
            submitAttemptCount,
            setSubmitAttemptCount,
            submitStatus,
            setSubmitStatus,
            submitMessage,
            setSubmitMessage
        }}>

            <form {...props} ref={formRef}>

                {children}
            
            </form>

        </FormContext.Provider >

  );

}

export const Form = memo(FormCore)