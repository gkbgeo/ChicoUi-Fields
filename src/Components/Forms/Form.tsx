import { FormToolClean } from "./Acessories/Tools/FormToolClean";
import { FormToolRestore } from "./Acessories/Tools/FormToolRestore";
import { FormToolSubmit } from "./Acessories/Tools/FormToolSubmit";
import { FormToolValidationSummary } from "./Acessories/Tools/FormToolValidationSummary";
import { FormToolDirty } from "./Acessories/Tools/FormToolDirty";
import { FormToolSubmitStatus } from "./Acessories/Tools/FormToolSubmitStatus";
import { FormToolProgress } from "./Acessories/Tools/FormToolProgress";
import { FormBox } from "./FormBox";
import { Form } from "./FormCore";

export const form = {
    Core    :   Form,
    Box     :   FormBox,
    tool    :   {   Clean               :   FormToolClean,
                    Submit              :   FormToolSubmit,
                    Restore             :   FormToolRestore,
                    ValidationSummary   :   FormToolValidationSummary,
                    Dirty               :   FormToolDirty,
                    SubmitStatus        :   FormToolSubmitStatus,
                    Progress            :   FormToolProgress },
}

