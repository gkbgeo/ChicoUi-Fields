import { StylesColumn } from "../styles/StylesColumn";
import { faBook, faGamepad, faMusic, faPaintBrush, faPictureInPicture, faPlane, faSoccerBall, faThumbsUp, faUtensils } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { FaIcon, form, select, TOption } from "../../../src";
import { ReactNode } from "react";

const ACTIVITIES_OPTIONS = [ 
    { value: "1", description: "Esportes e Aventura" },
    { value: "2", description: "Leitura e Estudos"},
    { value: "3", description: "Cinema e Séries"},
    { value: "4", description: "Jogos Eletrônicos"},
    { value: "5", description: "Culinária e Gastronomia"},
    { value: "6", description: "Música e Dança"},
    { value: "7", description: "Viagens e Turismo"},
    { value: "8", description: "Artesanato e Manuais"}
]

const styles = {display:'flex', color: 'rgb(23, 51, 82)', gap: 10}

const ACTIVITY_ICONS: Partial<Record<string, typeof faSoccerBall>> = {
    "1": faSoccerBall,
    "2": faBook,
    "3": faPictureInPicture,
    "4": faGamepad,
    "5": faUtensils,
    "6": faMusic,
    "7": faPlane,
    "8": faPaintBrush,
};

function formatActivityDescription(option: TOption): ReactNode {
    const icon = ACTIVITY_ICONS[option.value];

    return (
        <div style={styles}>
            {icon && <FaIcon icon={icon} />}
            {option.description}
        </div>
    );
}

function formattDesc(item:TOption, selected: boolean = false):ReactNode {

    const styles        =   {display:'flex', justifyContent: 'center', width: '100%', padding: '4px', cursor:'pointer'}

    return <div style={styles}>
                <div>{item.description}</div>
                <div>{selected ? <FaIcon icon={faThumbsUp}/> : ''}</div>
            </div>
}

//No código global precisamos colocar o seguinte estilo para o dropdown que é renderizado no body
//      .activity-option .option-description > div {
//         background-color : #f0f1eb;
//         color            : black;
//         transition       : background-color 150ms ease, color 150ms ease;
//     }
//     .activity-option .option-description:hover > div {
//         background-color : #e0e1dd;
//     }
//     .activity-option .group-li.selected .option-description > div {
//         background-color : #778da9;
//         color            : white;
//     }
//     .activity-option .group-li.selected .option-description:hover > div {
//         background-color : tomato;
//     }

export default function SelectAssembly() {

    return (

        <form.Core id="form-select-assembly" className="card card-body p-30">

            <FormStyles>

                <div className="row">
                    <StylesColumn  className="col-md-6 column column B">
                        <span className="column-span">B</span>
                        <select.Storage style={{position:'relative'}}>
                            <select.Box>
                                <select.tool.Selecteds/>
                                <select.tool.Clean/>
                            </select.Box>
                            <select.Core 
                                    id              =   'select-assembly-activities-one' 
                                    placeholder     =   "Selecione quantas quiser"
                                    label           =   "Gosta de quais atividades de lazer?"
                                    max             =   {10}
                                    optionsConfig   =   {{options:ACTIVITIES_OPTIONS}}>
                                {/* Dentro do CORE está o Dropdown */}
                                <select.core.Dropdown>
                                    <select.core.dropdown.Search/>
                                    <select.core.dropdown.Toggle/>
                                    <select.core.dropdown.Options
                                        formattOptionDescriptionFn={formatActivityDescription}/>
                                </select.core.Dropdown>
                            </select.Core>
                        </select.Storage>
                    </StylesColumn>

                <StylesColumn  className="col-md-6 column column C">
                        <span className="column-span">C</span>
                        
                        <select.Storage style={{position:'relative'}}>
                            <select.Core 
                                    id              =   'select-assembly-activities-two' 
                                    label           =   "Atividades de lazer"
                                    max             =   {3}
                                    optionsConfig   =   {{options:ACTIVITIES_OPTIONS}}>

                                {/* Dentro do CORE estão Display o Dropdown */}
                                <select.core.Display>
                                    <select.core.display.Dynamic 
                                        placeholder = "Selecione até 3 opções"/>
                                </select.core.Display>
                                <select.core.Dropdown>
                                    <select.core.dropdown.Options 
                                        className                   =   "activity-option"
                                        formattOptionDescriptionFn  =   {formattDesc}/>
                                </select.core.Dropdown>

                            </select.Core>
                        </select.Storage>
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

  .display-box {
    border          : 2px solid  #a1afc4 !important;
    min-height      : 50px;
    border-radius   : 4px;
    display         : flex;
    align-items     : center;
  }

  .field-box {
    width           : 50px;
    position        : absolute;
    top             : 2px;
    right           : -4px;  
    display         : flex;
    color           : #86b7fe;
  }

  .field-storage.focused {
      .display-box {
        border-color  : #86b7fe !important;
        outline       : 0;
        box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
      }
    }

`