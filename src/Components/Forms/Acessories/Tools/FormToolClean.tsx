import { useContext} from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { eraserValueField } from "../../../Fields/Acesssories/Tools/Functions/Functions";
import { FormContext } from "../../Configs/FormContext";
import { TFormToolCleanProps } from "../../Configs/Form_I&T";

export const FormToolClean:React.FC<TFormToolCleanProps> = ({
    children, 
    ...props 
}) => {

    const context                       =   useContext(FormContext);
    
    const getFieldsByForm               =   useFormFieldStore(state => state.getFieldsByForm);
    const updateFieldInternally         =   useFormFieldStore(state => state.updateFieldInternally);
    
    if (!context) return errorComponent;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        getFieldsByForm(context.formId).map(field => {
            eraserValueField(updateFieldInternally, field.id || '', field.field);
        })  
        context.setSubmitAttempted(false);
        context.formRef.current?.classList.remove("invalid-form");
    };

    return (
        <StyledBox className="form-tool-clean form-tool" {...props} type="button" onClick={handleClick}>
            {children}
        </StyledBox>
    );

}

export const CleanForm = FormToolClean

//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.button`
    width           : auto;    
    margin          : 5px;
    padding         : 5px;
    border-radius   : 6px;
`;
 
//--------------------------------------------------------------------------------
//                          COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de formulário (Form)."]}
                            componentName  =   "form.tool.Clean"  />
