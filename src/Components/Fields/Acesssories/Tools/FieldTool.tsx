import { FieldToolClean } from "./FieldToolClean"
import { FieldToolCopy } from "./FieldToolCopy"
import { FieldToolInstructions } from "./FieldToolInstructions"
import { FieldToolLink } from "./FieldToolLink"
import { FieldToolRestore } from "./FieldToolRestore"
import { SelectToolReloadOptions } from "./SelectToolReloadOptions"
import { SelectToolOptionsCounter } from "./SelectToolOptionsCounter"
import { SelectToolSelecteds } from "./SelectToolSelecteds"
import { FieldToolSelectAll } from "./FieldToolSelectAll"
import { SearchToolFilter } from "./SearchToolFilter"
import { SearchToolLoaderDecor } from "./SearchToolLoaderDecor"
import { InputToolTogglePass } from "./InputToolTogglePass"
import { FieldToolCharacterCounter } from "./FieldToolCharacterCounter"
import { InputToolDelayShowPass } from "./InputToolDelayShowPass"
import { FieldToolAddFile } from "./FileToolAddFile"
import { TValidationFlag } from "./ValidationToolFlag/FieldValidationFlag"



export const FieldTool =  {
    Clean           :   FieldToolClean              ,
    Copy            :   FieldToolCopy               ,
    Restore         :   FieldToolRestore            ,
    Instructions    :   FieldToolInstructions       ,
    Link            :   FieldToolLink               ,
    validationFlag  :   TValidationFlag
}

export const SelectTool =  {
    Reload          :   SelectToolReloadOptions     ,
    OpCount         :   SelectToolOptionsCounter    ,
    Selecteds       :   SelectToolSelecteds         ,
    SelectAll       :   FieldToolSelectAll          ,
}

export const CheckerTool = {
    CheckerAll      :   FieldToolSelectAll          ,
}

export const SearchTool =  {
    Filter                  :   SearchToolFilter            ,
    LoadIcon                :   SearchToolLoaderDecor       ,
    LoaderDecor             :   SearchToolLoaderDecor       ,
    SearchToolFilter        :   SearchToolFilter            ,
    SearchToolLoaderDecor   :   SearchToolLoaderDecor
}

export const InputTool = {
    TogglePass      :   InputToolTogglePass         ,
    TooglePass      :   InputToolTogglePass         ,
    CharCount       :   FieldToolCharacterCounter   ,
    DelayShowPass   :   InputToolDelayShowPass      ,
}

export const TextareaTool = {
    CharCount       :   FieldToolCharacterCounter   ,
}

export const FileTool = {
    AddFile         :   FieldToolAddFile
}





