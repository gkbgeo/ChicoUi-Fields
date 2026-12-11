import { useEffect, useState } from "react";
import styled from "styled-components";
import logoImg from "../src/assets/images/Chico_fields_logo.png";
import logoChimpDevImg from "../src/assets/images/LogoChimpDev.png";
import { CheckerDemo } from "./fields/CheckerDemo";
import { FileDemo } from "./fields/FileDemo";
import { InputDemo } from "./fields/InputDemo";
import { SearchDemo } from "./fields/SearchDemo";
import { SelectDemo } from "./fields/SelectDemo";
import { TextareaDemo } from "./fields/TextareaDemo";
import { CompositionsDemo } from "./fields/CompositionsDemo";
import { PropsDemo } from "./fields/PropsDemo";
import { StylesFieldDemo } from "./fields/StylesFieldDemo";
import { ClonableFieldsDemo } from "./fields/ClonableFieldsDemo";
import { FormDemo } from "./fields/FormDemo";
import { ToolsDemo } from "./fields/ToolsDemo";

const demos = {
  composition       : { label: "Composições"    , Component: CompositionsDemo },
  callBackProps     : { label: "Props"          , Component: PropsDemo },
  input             : { label: "Input"          , Component: InputDemo },
  select            : { label: "Select"         , Component: SelectDemo },
  checker           : { label: "Checker"        , Component: CheckerDemo },
  search            : { label: "Search"         , Component: SearchDemo },
  file              : { label: "File"           , Component: FileDemo },
  textarea          : { label: "Textarea"       , Component: TextareaDemo },
  StylesFieldDemo   : { label: "Estilos"        , Component: StylesFieldDemo },
  clonableFields    : { label: "ClonableFields" , Component: ClonableFieldsDemo },
  form              : { label: "Form"           , Component: FormDemo },
  tools             : { label: "Tools"          , Component: ToolsDemo },

} as const;

type DemoTab = keyof typeof demos;

export function Demo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("composition");
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const ActiveDemo = demos[activeTab].Component;

  useEffect(() => {
    if (activeTab !== "StylesFieldDemo" || !pendingSection) return;

    document.getElementById(pendingSection)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setPendingSection(null);
  }, [activeTab, pendingSection]);

  const navigateToSelectSection = (sectionId: string) => {
    setPendingSection(sectionId);
    setActiveTab("StylesFieldDemo");
  };

  return (
    <Main>

      <Header>
        <div className="logo">
          <img src={logoImg} alt="Chico-Fields Logo" />
        </div>
        <div className="description">
          <h1>ChicoUi-Fields</h1>
          <p>
            Chimp Components for Fields, a biblioteca de componentes reativos e dinâmicos
            perfeitos para seus formulários em React. Monte e ajuste campos com
            ferramentas e acessórios beneficiando-se da flexibilidade de
            Compound Components, o rigor do TypeScript e a performance do
            Zustand.
          </p>
        </div>
      </Header>

      <Menu>
        <nav className="navbar navbar-expand bg-1">
          <div className="container-fluid">
            <ul className="nav navbar-nav" role="tablist" aria-label="Tipos de campo">
              {(Object.keys(demos) as DemoTab[]).map((tab) => (
                <li className="nav-item" role="presentation" key={tab}>
                  <button
                    className={`nav-link ${activeTab === tab ? "active" : ""}`}
                    id={`tab-${tab}`}
                    type="button"
                    role="tab"
                    aria-controls="demo-panel"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                  >
                    {demos[tab].label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </Menu>

      <Content
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {activeTab === "checker" ? (
          <CheckerDemo onNavigateToSelectSection={navigateToSelectSection} />
        ) : activeTab === "tools" ? (
          <ToolsDemo onNavigateToSearch={() => setActiveTab("search")} />
        ) : (
          <ActiveDemo />
        )}
      </Content>

      <Footer>
        <img src={logoChimpDevImg} alt="Chimp Dev" />
        <div className="footer-info">
          <span>Criado por Gabriel Kuhn Berlese</span>
          <span aria-hidden="true">·</span>
          <a href="mailto:gkbgeo@gmail.com">gkbgeo@gmail.com</a>
        </div>
      </Footer>
    </Main>
  );
}

const Main = styled.main`
  min-height: 100vh;
  background: linear-gradient(
    90deg,
    #4c12c883 0%,
    #792cff81 35%,
    #4c12c879 65%,
    #2e087f79 100%
  );

`;

const Header = styled.header`
  display         : flex;
  gap             : 10px;
  justify-content : center;
  padding         : 25px;
  height          : 250px;

  .logo {
    height        : 100%;
    display       : flex;
    align-items   : center;

    img {
      height      : 200px;
    }
  }

  .description {
    color     : white;
    width     : 550px;
    height    : 75%;
    flex-wrap : wrap;
    margin    : auto 0;

    h1 {
      font-family : "Poppins", sans-serif;
      font-size   : 45px;
      font-weight : 700;
      margin      : 0;
    }

    p {
      margin      : 0;
      font-size   : 15px;
    }
  }
`;

const Menu = styled.div`

  display: flex;
  justify-content: center;

  .nav-link {
    color: white;
  }

  .nav-link.active {
    color: #4c12c8;
  }
`;

const Content = styled.section`
  width   : 65%;
  margin  : 20px auto;

  @media (max-width: 768px) {
    width: 100%;
  }

`;

const Footer = styled.footer`
  display         : flex;
  flex-direction  : column;
  justify-content : center;
  align-items     : center;
  gap             : 8px;
  padding         : 0 16px 24px;
  color           : white;
  font-size       : 0.9rem;
  text-align      : center;

  img {
    width     : 140px;
    max-width : 40%;
  }

  .footer-info {
    display     : flex;
    align-items : center;
    flex-wrap   : wrap;
    justify-content : center;
    gap         : 8px;
  }

  a {
    color: inherit;
  }
`;
