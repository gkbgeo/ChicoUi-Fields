import { FieldTool, InputTool } from "../../Acesssories/Tools/FieldTool";
import { field } from "../../Field";
import { MailCore, NumberCore, PasswordCore, TimeCore } from "./SpecificalInputsRoot";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

// 1. Objeto base com todas as sub-partes padrão dos campos
const baseFieldComponents = {
  ...fieldRest,
  tool          : FieldTool            
};

// 2. Exportações simplificadas usando spread
export const time     = {...baseFieldComponents, Core: TimeCore};
export const mail     = {...baseFieldComponents, Core: MailCore};
export const number   = {...baseFieldComponents, Core: NumberCore};


export const password = {
  ...fieldRest,
  Core: PasswordCore,
  tool: {
    ...FieldTool,
    ...InputTool,
  },
};



