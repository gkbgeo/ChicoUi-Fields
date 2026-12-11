import { StylesColumn } from "../styles/StylesColumn";
import { StyledCompositions } from "../styles/StyledCompositions";
import { FieldBox } from "../../../src/Components/Fields/FieldBox";
import { Clean } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolClean";
import { Copy } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolCopy";
import { Restore } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolRestore";
import { ReactNode } from "react";
import { TextareaCore } from "../../../src/Components/Fields/CoreFields/Textarea/TextareaCore";
import styled from "styled-components";
import { FaIcon } from "../../../src";
import { faFacebook, faGoogle, faInstagram, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { CheckerStorage, TextareaStorage } from "../../../src/Components/Fields/FieldStorage";
import { CheckerCore } from "../../../src/Components/Fields/CoreFields/Checker/CheckerCore";
import { form, TOption } from "../../../src";

function MyCustomTools({ restore = false }: {restore?: boolean}) {
  return (
    <FieldBox className="tools-box" style={{height: '22px'}}>
      <Clean />
      <Copy />
      {restore && <Restore />}
    </FieldBox>
  );
}

function Description({ id, label, value }: {id: string; label: ReactNode; value?: string;}) {
  return (
    <TextareaStorage>
      <TextareaCore id={id} value={value} label={label} rows={3}/>
      <MyCustomTools restore={Boolean(value && value.length > 0)} />
    </TextareaStorage>
  );
}

function DiscoveryChannel({ id, label, value }: {id: string; label: ReactNode; value?: string[];}) {

    const styleOptions = {display: 'flex' , alignItems: 'center'}

    const options = [   
        {value: '1', description: 'google' },
        {value: '2', description: 'instagram' },
        {value: '3', description: 'facebook' },
        {value: '4', description: 'linkedin' },
        {value: '5', description: 'youtube' }
    ]

    const formatDiscoveryChannel = (option: TOption): ReactNode => {
        let icon: typeof faGoogle | undefined;
        let label = option.description;

        switch (option.value) {
            case '1': icon = faGoogle; label = 'Google'; break;
            case '2': icon = faInstagram; label = 'Instagram'; break;
            case '3': icon = faFacebook; label = 'Facebook'; break;
            case '4': icon = faLinkedin; label = 'LinkedIn'; break;
            case '5': icon = faYoutube; label = 'YouTube'; break;
        }

        return (
            <div style={styleOptions}>
                {icon && <FaIcon icon={icon} />}
                <span>{label}</span>
            </div>
        );
    };

    return (
        <CheckerStorage>
            <MyCustomTools restore={Boolean(value && value.length > 0)} />
            <CheckerCore id={id} value={value} label={label} optionsColumns={2}
                formattOptionDescriptionFn={formatDiscoveryChannel} optionsConfig={{options}} />
        </CheckerStorage>
    );
}


export default function compositionsWithRFC() {

    return (

        <form.Core id="form-compositions-with-rfc" className="card card-body p-30">

            <FormStyles>

                <StyledCompositions className="row">

                    <StylesColumn  className="col-md-6 column column G">
                        <span className="column-span">G</span>
                        <Description id='description-rc' label="Descrição" value="Textarea feito em React" />
                    </StylesColumn> 

                    <StylesColumn  className="col-md-6 column column H">
                        <span className="column-span">H</span>
                        <DiscoveryChannel id='how-rc' label="Como soube do nosso produto?"/>
                    </StylesColumn>

                </StyledCompositions>

            </FormStyles>

        </form.Core>

    );

}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const FormStyles = styled.div`

    .field-storage {
        position    :   relative;
        &.focused  {
            .display-box {
                border-color    :   #64b0bef8;
                outline         :   0;
                box-shadow      :   0 0 0 0.25rem #64b0be6b;
            }            
        }
        .tools-box {
            position    :   absolute;
            top         :   2px;
            width       :   100%; 
            
            .field-tool {
                color:  #64b0bef8 !important;
            }
        }
        .form-check-input:checked {
            background  : white !important;
            border      : 5px solid #64b0bef8;
        }
    }
`;