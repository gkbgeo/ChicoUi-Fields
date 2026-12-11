import { FieldDropdownBox } from "../../Acesssories/Dropdown/FieldDropdownBox";
import { InputDropdownList } from "../../Acesssories/Dropdown/InputDropdownList";
import { FieldTool, InputTool } from "../../Acesssories/Tools/FieldTool";
import { field } from "../../Field";
import { InputCore } from "./InputCore";


const List = {
    List        :   InputDropdownList
}

const inputcore = {
    Dropdown    :  FieldDropdownBox     ,
    dropdown    :  List                 ,   
}


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

export const input =  {
    Core        :   InputCore           , 
    core        :   inputcore           ,
    tool        :   {...FieldTool, 
                    ...InputTool}       ,
    ...fieldRest
}
    



