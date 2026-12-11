import { TextareaCore } from "./TextareaCore";
import { field } from "../../Field";
import { FieldTool, TextareaTool } from "../../Acesssories/Tools/FieldTool";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

export const textarea =  {
    Core                :   TextareaCore       ,     
    tool                :   {...FieldTool, 
                            ...TextareaTool}    ,
    ...fieldRest,
}




