import { StylesColumn } from "../styles/StylesColumn";
import { SelectStorage } from "../../../src/Components/Fields/FieldStorage";
import styled from "styled-components";
import { form, TOption } from "../../../src";
import { SelectCore } from "../../../src/Components/Fields/CoreFields/Select/SelectCore";
import { LabelDynamic } from "../../../src/Components/Fields/Acesssories/Label/FieldLabelDynamic";

//A melhor prática é utilizar uma "hardcoded" através de uma constante global estática fora do componente por:
//(1) questão de performance: garante que a constante não será recriado novamente a cada nova renderização 
//      evitando assim renderização desnecessária dentro do Select já que no React, objetos e arrays são 
//      comparados por referência, e não por conteúdo.
//(2) clareza: permite ao dev distinguir claramente que não se trata de nenhuma variável com que precise
//      se preocupar
const COUNTRIES_OPTIONS: TOption[] = [
  { value: "br", description: "Brasil" },
  { value: "ca", description: "Canadá" },
  { value: "pt", description: "Portugal" },
];

export default function SelectStaticLoading() {

    return (

        <form.Core id="form-select-static-loading" className="card card-body p-30">

            <FieldStyles>

                <div className="row" style={{justifyContent:'center'}} >

                    <StylesColumn  className="col-md-6 column column D">
                        <span className="column-span">D</span>
                        <SelectStorage>
                            <LabelDynamic 
                                emptyModeLabel       =   {{text: 'País',  style: {top:  '14px', left:'20px', fontSize:'18px'}}} 
                                activeModeLabel      =   {{style: {top:  '-8px', left:'20px', fontSize:'13px' , background: 'white', padding: '0 5px'}}}/>
                            <SelectCore 
                                id              =   'select-static-loading' 
                                optionsConfig   =   {{options:COUNTRIES_OPTIONS}}>
                            </SelectCore>
                        </SelectStorage>
                    </StylesColumn>
                    
                </div>

            </FieldStyles>
            
        </form.Core>

    );

}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const FieldStyles = styled.div`

    .field-storage {
        .display-box {
            border          :   2px solid #7e38ad79;
            height          :   50px;
        }    

        &.ddopen {
            .display-box {
                border-bottom   : none !important;
            }
        }
    }
`;