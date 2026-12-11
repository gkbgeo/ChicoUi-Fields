import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import source from "./SearchResultsCode.tsx?raw";

export default function SearchResultsCodeView() {
  return (
    <SandpackProvider template="react-ts" theme="dark"
      files={{ "/SearchResultsCode.tsx": { code: source, readOnly: true, active: true } }}
      options={{ activeFile: "/SearchResultsCode.tsx", visibleFiles: ["/SearchResultsCode.tsx"] }}
    >
      <SandpackLayout>
        <SandpackCodeEditor showTabs={false} showLineNumbers readOnly showReadOnly={false} style={{ height: "500px" }} />
      </SandpackLayout>
    </SandpackProvider>
  );
}
