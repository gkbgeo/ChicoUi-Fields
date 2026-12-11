import { useContext} from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { FormContext } from "../../Configs/FormContext";
import { TFormToolCleanProps } from "../../Configs/Form_I&T";

export const FormToolRestore:React.FC<TFormToolCleanProps> = ({
    children, 
    ...props 
}) => {

    const context           =   useContext(FormContext);
    
    const getFieldsByForm   =   useFormFieldStore(state => state.getFieldsByForm);
    const updInput          =   useFormFieldStore(state => state.updateInputInternally);
    const updTextarea       =   useFormFieldStore(state => state.updateTextareaInternally);
    const updSelect         =   useFormFieldStore(state => state.updateSelectInternally);
    const updChecker        =   useFormFieldStore(state => state.updateCheckerInternally);
    const updFile           =   useFormFieldStore(state => state.updateFileInternally);
    const updSearch         =   useFormFieldStore(state => state.updateSearchInternally);
    if (!context) return errorComponent;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        getFieldsByForm(context.formId).map(fld => {
            switch (fld.field) {
                case 'input'        : updInput      (fld.id, {value:fld.valueInitial as string})    ; break;
                case 'textarea'     : updTextarea   (fld.id, {value:fld.valueInitial as string})    ; break;
                case 'select'       : updSelect     (fld.id, {value:fld.valueInitial as string[]})  ; break;
                case 'checker'      : updChecker    (fld.id, {value:fld.valueInitial as string[]})  ; break;
                case 'file'         : updFile       (fld.id, {value:fld.valueInitial as File[]})    ; break;
                case 'search'       : updSearch     (fld.id, {value:fld.valueInitial as string})    ; break;
            }   
        })
        context.setSubmitAttempted(false);
        context.formRef.current?.classList.remove("invalid-form");
    };

    return (
        <StyledBox className="form-tool-restore form-tool" {...props} type="button" onClick={handleClick}>
            {children}
        </StyledBox>
    );

}

export const RestoreForm = FormToolRestore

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
