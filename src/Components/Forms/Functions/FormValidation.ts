import { TFieldInnerProps } from "../../Fields/GlobalStates/FormField_I&T";
import { useFormFieldStore } from "../../Fields/GlobalStates/FormFieldStore";

const getFieldElement = (field: TFieldInnerProps): HTMLElement | null => {
    const element = field.elementRef;

    if (element instanceof HTMLElement) {
        return element;
    }

    return document.getElementById(field.id);
};

const getFieldContainer = (field: TFieldInnerProps): HTMLElement | null => {
    const element = getFieldElement(field);

    return element?.closest<HTMLElement>(".field-storage")
        || document.getElementById(`${field.id}-field-storage`)
        || element;
};

export const focusField = (field: TFieldInnerProps): void => {
    if (typeof document === "undefined") return;

    const container = getFieldContainer(field);
    const element   = getFieldElement(field);

    container?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (element instanceof HTMLElement) {
        element.focus({ preventScroll: true });

        if (document.activeElement === element) {
            const store = useFormFieldStore.getState();
            const currentField = store.getField(field.id);

            if (currentField && !currentField.focused) {
                store.updateFieldInternally(field.id, { focused: true }, currentField.field);
            }
        }
    }
};

export const focusFirstInvalidField = (fields: TFieldInnerProps[]): void => {
    if (typeof document === "undefined") return;

    const orderedFields = [...fields].sort((first, second) => {
        const firstElement = getFieldContainer(first);
        const secondElement = getFieldContainer(second);

        if (!firstElement) return secondElement ? 1 : 0;
        if (!secondElement) return -1;

        const position = firstElement.compareDocumentPosition(secondElement);
        if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
        if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
        return 0;
    });

    if (orderedFields[0]) focusField(orderedFields[0]);
};
