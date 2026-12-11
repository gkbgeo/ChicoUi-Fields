import { SearchDropdown } from "../../Acesssories/Dropdown/SearchDropdown";
import { SearchCore } from "./SearchCore";
import { FieldDropdownBox } from "../../Acesssories/Dropdown/FieldDropdownBox";
import { field } from "../../Field";
import { FieldTool, SearchTool } from "../../Acesssories/Tools/FieldTool";


const searchcore = {
    dropdown            :   SearchDropdown     ,
    Dropdown            :   FieldDropdownBox   ,
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

export const search =  {
    Core                :   SearchCore          , 
    core                :   searchcore          ,
    tool                :   {...FieldTool, 
                            ...SearchTool}      ,
    ...fieldRest
}
