import { CheckerTool } from "../../Acesssories/Tools/FieldTool";
import { field } from "../../Field";
import { FieldTool } from "../../Acesssories/Tools/FieldTool";
import { CheckerCore } from "./CheckerCore";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

export const checker =  {
    Core                :   CheckerCore     ,
    tool                :   {...FieldTool, 
                            ...CheckerTool}     ,
    ...fieldRest,
}


