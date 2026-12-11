import { SelectCore } from "./SelectCore";
import { FieldDropdownBox } from "../../Acesssories/Dropdown/FieldDropdownBox";
import { field } from "../../Field";
import { FieldTool, SelectTool } from "../../Acesssories/Tools/FieldTool";
import { SelDropdown } from "../../Acesssories/Dropdown/SelectDropdown";
import { SelDisplay } from "../../Acesssories/Display/SelectDisplay";
import { FieldDisplayBox } from "../../Acesssories/Display/FieldDisplayBox";


const selectcore = {
    display     :   SelDisplay            ,
    Display     :   FieldDisplayBox       ,
    dropdown    :   SelDropdown           ,
    Dropdown    :   FieldDropdownBox      ,
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

export const select = {
    Core      :   SelectCore            ,
    core      :   selectcore            , 
    tool      :   { ...FieldTool, 
                    ...SelectTool}      ,          
    ...fieldRest,
}




