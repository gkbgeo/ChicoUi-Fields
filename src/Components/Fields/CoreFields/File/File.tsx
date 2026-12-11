import { FileDisplay } from "../../Acesssories/Display/FileDisplay";
import { FieldDropdownBox } from "../../Acesssories/Dropdown/FieldDropdownBox";
import { FileDropdownTray } from "../../Acesssories/Dropdown/FileDropdownTray";
import { FileCore } from "./FileCore";
import { field } from "../../Field";
import { FieldTool, FileTool } from "../../Acesssories/Tools/FieldTool";
import { FieldDisplayBox } from "../../Acesssories/Display/FieldDisplayBox";


const FileList = {
    Tray                :   FileDropdownTray
}

const filecore = {
    display             :   FileDisplay         ,
    Display             :   FieldDisplayBox     ,
    Dropdown            :   FieldDropdownBox    ,
    dropdown            :   FileList            ,  
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { tool, ...fieldRest } = field;

export const file =  {
    Core                :   FileCore            ,
    core                :   filecore            ,
    tool                :   {   ...FieldTool,
                                ...FileTool}    ,
    ...fieldRest

}
