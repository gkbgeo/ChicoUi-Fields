import { StylesColumn } from "../styles/StylesColumn";
import { faBook, faGamepad, faMusic, faPaintBrush, faPictureInPicture, faPlane, faSoccerBall, faUtensils } from "@fortawesome/free-solid-svg-icons";
import styled, { CSSProperties } from "styled-components";
import { ReactNode } from "react";
import { checker, FaIcon, form, select } from "../../../src";
import { Checker, CheckerStorage, FieldStorage } from "../../../src/Components/Fields/FieldStorage";
import { CheckerCore } from "../../../src/Components/Fields/CoreFields/Checker/CheckerCore";
import { FieldBox } from "../../../src/Components/Fields/FieldBox";
import { Clean } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolClean";
import { Copy } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolCopy";
import { TOption } from "../Select/SelectTOptionsCode";


const styles = {display:'flex', color: 'inherit', gap: 10}

const OPTIONS = [
    { value: "1", description: "Esportes e Aventura" },
    { value: "2", description: "Leitura e Estudos" },
    { value: "3", description: "Cinema e Séries" },
    { value: "4", description: "Jogos Eletrônicos" },
    { value: "5", description: "Culinária e Gastronomia" },
    { value: "6", description: "Música e Dança" },
    { value: "7", description: "Viagens e Turismo" },
    { value: "8", description: "Artesanato e Manuais" },
] as TOption[];

function formatCheckerOption(option: TOption, _selected: boolean = false): ReactNode {
    let icon: typeof faSoccerBall | undefined;

    switch (option.value) {
        case "1": icon = faSoccerBall; break;
        case "2": icon = faBook; break;
        case "3": icon = faPictureInPicture; break;
        case "4": icon = faGamepad; break;
        case "5": icon = faUtensils; break;
        case "6": icon = faMusic; break;
        case "7": icon = faPlane; break;
        case "8": icon = faPaintBrush; break;
    }

    return (
        <div style={styles}>
            {icon && <FaIcon icon={icon} />}
            {option.description}
        </div>
    ); 


}

function MyCustomTools() {

    const style = {height: '22px', color: '#d9d9d9',display:'flex', justifyContent: 'end', position: 'absolute', top: '3px'} as CSSProperties
    
    return (
        <FieldBox className =   "tools-box" 
                    style   =   {style}>
            <Clean />
            <Copy />
        </FieldBox>
    );
}


export default function CheckerTypes() {

    return (

        <form.Core id="form-checker-types" className="card card-body p-30">

        <FormStyles>

            <div className="row">

                <StylesColumn  className="col-md-6 column column A">
                    <span className="column-span">A</span>
                    <CheckerStorage style={{position:'relative'}}>
                        <MyCustomTools />
                        <CheckerCore 
                            id              =   {"checker-activities-one"} 
                            label           =   {"Escolha uma atividades que gosta de fazer."} 
                            optionsColumns  =   {2} 
                            formattOptionDescriptionFn={formatCheckerOption}
                            optionsConfig   =   {{options:OPTIONS}} />
                    </CheckerStorage>
                </StylesColumn>

                <StylesColumn  className="col-md-6 column column B">
                    <span className="column-span">B</span>
                    
                    <Checker style={{position:'relative'}}>
                        <MyCustomTools />
                        <checker.Core 
                            id              =   {"checker-activities-two"} 
                            max             =   {3}
                            label           =   {"Marque até 3 atividades que gosta de fazer."} 
                            optionsColumns  =   {2} 
                            formattOptionDescriptionFn={formatCheckerOption}
                            optionsConfig   =   {{options:OPTIONS}} />
                    </Checker>
                    
                </StylesColumn>
            </div>

            <br></br>

            <div className="row">

                <StylesColumn  className="col-md-6 column column C">
                    <span className="column-span">C</span>
                    <FieldStorage style={{position:'relative'}}>
                        <MyCustomTools />
                        <CheckerCore 
                            id              =   {"checker-activities-three"} 
                            label           =   {"Escolha uma atividades que gosta de fazer."} 
                            optionAppearance=   "switch"
                            optionsColumns  =   {2} 
                            formattOptionDescriptionFn={formatCheckerOption}
                            optionsConfig   =   {{options:OPTIONS}} />
                    </FieldStorage>
                </StylesColumn>

               <StylesColumn  className="col-md-6 column column D">
                    <span className="column-span">D</span>
                    
                    <checker.Storage style={{position:'relative'}}>
                        <MyCustomTools />
                        <checker.Core 
                            id              =   {"checker-activities-four"} 
                            max             =   {3}
                            optionAppearance=   "card"
                            label           =   {"Marque até 3 atividades que gosta de fazer."} 
                            optionsColumns  =   {2} 
                            formattOptionDescriptionFn={formatCheckerOption}
                            optionsConfig   =   {{options:OPTIONS}} />
                    </checker.Storage>
                    
                </StylesColumn>
            </div>

        </FormStyles>
        </form.Core>

    );

}


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const FormStyles = styled.div`

    .field-storage {
    
    &.focused  {
      .display-box {
          border-color    :   #a886bef8;
          outline         :   0;
          box-shadow      :   0 0 0 0.25rem #7e38ad1e;
      }            
    }
    
    }


    .select-core-display-container {
        min-height  : 56px !important;
    }


    .select-dropdown-options {
    
        .group-li.selected {
            background: yellow !important;
        }
    }

`;