
import { ClonableFieldsToolAddRow } from "./Acessories/Tools/ClonableFieldsToolAddRow";
import { ClonableFieldsToolClean } from "./Acessories/Tools/ClonableFieldsToolClean";
import { ClonableFieldsToolFilter } from "./Acessories/Tools/ClonableFieldsToolFilter";
import { ClonableFieldsToolResume } from "./Acessories/Tools/ClonableFieldsToolResume";
import { ClonableFieldsToolCleanRow } from "./Acessories/Tools/ClonableFieldsToolCleanRow";
import { ClonableFieldsBox } from "./ClonableFieldsBox";
import { ClonableFieldsRow } from "./ClonableFieldsRow";
import { ClonableFieldsStorage } from "./ClonableFieldsStorage";

const clonableRowTool = {
  Clean       : ClonableFieldsToolCleanRow,
}

const clonableRow = {
  tool        : clonableRowTool 
}

const clonableFieldsTool = {
  Filter      : ClonableFieldsToolFilter,
  Resume      : ClonableFieldsToolResume,
  Add         : ClonableFieldsToolAddRow,
  Clean       : ClonableFieldsToolClean,

}

export const clonableFields = {
  tool        : clonableFieldsTool,
  Row         : ClonableFieldsRow,
  Storage     : ClonableFieldsStorage,
  Box         : ClonableFieldsBox,
  row         : clonableRow
}