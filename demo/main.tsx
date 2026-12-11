import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { Demo } from "./Demo";
import { GlobalStyles } from "../demo/demoCodes/styles/GlobalStyles";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
      <GlobalStyles/>
      <Demo />
  </React.StrictMode>
);
