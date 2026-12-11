/* eslint-disable @typescript-eslint/no-explicit-any */
import { useContext, useRef } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { TFieldInnerProps } from "../../../Fields/GlobalStates/FormField_I&T";
import { FormContext } from "../../Configs/FormContext";
import { TFormToolSubmitProps } from "../../Configs/Form_I&T";
import { focusFirstInvalidField } from "../../Functions/FormValidation";

const MINIMUM_SUBMIT_LOADING_MS = 1000;

const createDefaultFormData = (fields: TFieldInnerProps[]): FormData => {
    const formData = new FormData();

    fields.forEach((field) => {
        if (Array.isArray(field.value)) {
            if (field.value.length > 0) {
                field.value.forEach((item) => formData.append(field.name, item));
            } else {
                formData.append(field.name, "");
            }
        } else {
            formData.append(field.name, field.value as string);
        }
    });

    return formData;
};

export const FormToolSubmit:React.FC<TFormToolSubmitProps> = ({
    children,
    customSubmit,
    responseManager,
    buildFormData,
    method = "POST",
    ...props 
}) => {

    const context               =   useContext(FormContext);
    const getFieldsByForm       =   useFormFieldStore(state => state.getFieldsByForm);
    const markFieldsAsSaved     =   useFormFieldStore(state => state.markFieldsAsSaved);
    const isSubmitting          =   useRef(false);
    
    if (!context) return errorComponent;

    const {
        formId,
        endpoint,
        formRef,
        setSubmitAttempted,
        setSubmitAttemptCount,
        submitStatus,
        setSubmitStatus,
        setSubmitMessage,
    } = context;

    const handleClick = async(e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        // Evita múltiplos envios simultâneos
        if (isSubmitting.current || submitStatus === "loading") return;

        isSubmitting.current    = true;
        let loadingStartedAt    : number | undefined;
        let finalStatus         : "success" | "error" | undefined;
        let finalMessage        = "";

        try {
            // Incrementa o contador de tentativas de envio
            setSubmitAttemptCount((count) => count + 1);
            const fields        = getFieldsByForm(formId);
            const invalidFields = fields.filter((field) => !field.ready);

            // Indica que o usuário tentou enviar o formulário, mesmo que haja campos inválidos;
            setSubmitAttempted(true);

            //Quando houver campos inválidos, o envio é interrompido, o formulário é marcado como 
            // inválido e o foco é direcionado para o primeiro campo inválido.
            if (invalidFields.length > 0) {
                console.warn("Campos inválidos para envio:", invalidFields.map((field) => field.id).join(", "));
                formRef.current?.classList.add("invalid-form");
                setSubmitMessage("Revise os campos destacados antes de enviar.");
                setSubmitStatus("error");
                focusFirstInvalidField(invalidFields);
                return;
            }

            //Se não houver campos inválidos, o envio é iniciado, o formulário é marcado como válido e a mensagem 
            // de retorno é limpa.
            formRef.current?.classList.remove("invalid-form");
            setSubmitMessage("");
            setSubmitStatus("loading");
            loadingStartedAt = Date.now();

            // Se a prop customSubmit for fornecida, ela será usada para o envio do formulário.
            if (customSubmit) {
                await customSubmit(fields);
                markFieldsAsSaved(fields);
                finalStatus = "success";
                return;
            }

            if (!endpoint) {
                const message   = "A prop endpoint (do componente form.Core) é necessária para o envio padrão do formulário.";
                console.error(message);
                finalStatus     = "error";
                finalMessage    = message;
                return;
            }

            const formData = buildFormData
                ? buildFormData(fields)
                : createDefaultFormData(fields);

            const response = await fetch(endpoint, {
                method,
                body    : formData
            });

            if (!response.ok) {
                const message = `Erro na resposta do servidor: ${response.status} ${response.statusText}`;
                console.error(message);
                finalStatus = "error";
                finalMessage = message;
                return;
            }

            if (responseManager) {
                await responseManager(response);
            } else if (response.status !== 204) {
                try {
                    const result = await response.json();
                    console.log("Sucesso:", result);
                } catch (error) {
                    console.error("Não foi possível interpretar a resposta do envio:", error);
                }
            }
            markFieldsAsSaved(fields);
            finalStatus = "success";
        } catch (error) {
            finalMessage = error instanceof Error
                ? error.message
                : "Ocorreu um erro inesperado durante o envio.";
            console.error("Erro ao enviar o formulário:", error);
            finalStatus = "error";
        } finally {
            if (loadingStartedAt !== undefined) {
                const remainingDelay = MINIMUM_SUBMIT_LOADING_MS - (Date.now() - loadingStartedAt);
                if (remainingDelay > 0) {
                    await new Promise<void>((resolve) => setTimeout(resolve, remainingDelay));
                }
            }

            if (finalStatus) {
                setSubmitMessage(finalMessage);
                setSubmitStatus(finalStatus);
            }
            isSubmitting.current = false;
        }
    };

    return (

        <StyledBox
            className="form-tool-submit form-tool"
            {...props}
            type        =   "button"
            disabled    =   {props.disabled || submitStatus === "loading"}
            aria-busy   =   {submitStatus === "loading"}
            onClick     =   {handleClick}>

            {children}

        </StyledBox>
    );

}

export const SubmitForm = FormToolSubmit 
//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.button`
    width           : auto;    
    margin          : 5px;
    padding         : 5px;
    border-radius   : 6px;

    &:disabled {
        cursor  : not-allowed;
        opacity : 0.65;
    }
`;
 
//--------------------------------------------------------------------------------
//                          COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de formulário (Form)."]}
                            componentName  =   "form.tool.Submit"  />
