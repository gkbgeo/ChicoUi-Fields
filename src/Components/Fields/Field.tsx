import { FieldLabelDefault } from "./Acesssories/Label/FieldLabelDefault";
import { FieldLabelDynamic } from "./Acesssories/Label/FieldLabelDynamic";
import { FieldMessages } from "./Acesssories/Messages/FieldMessages";
import { FieldPopoverRoot } from "./Acesssories/Popover/FieldPopover";
import { FieldBox } from "./FieldBox";
import { CheckerTool, FieldTool, FileTool, InputTool, SearchTool, SelectTool, TextareaTool } from "./Acesssories/Tools/FieldTool";
import { FieldStorage } from "./FieldStorage";



export const field = {
    Storage             :   FieldStorage                ,   
    Box                 :   FieldBox                    ,
    Popover             :   FieldPopoverRoot            ,
    label               :   {   Default  :   FieldLabelDefault  ,
                                Dynamic  :   FieldLabelDynamic   },
    tool                :   {   ...FieldTool    , 
                                ...SelectTool   , 
                                ...SearchTool   , 
                                ...InputTool    ,
                                ...FileTool     ,
                                ...CheckerTool  ,
                                ...TextareaTool
                            },          
    Label               :   FieldLabelDefault           ,
    Message             :   FieldMessages            
}


