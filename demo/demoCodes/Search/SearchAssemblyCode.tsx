import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import source from "./SearchAssembly.tsx?raw";

export default function SearchAssemblyCode() {
  return (
    <SandpackProvider template="react-ts" theme="dark"
      files={{ "/SearchAssembly.tsx": { code: source, readOnly: true, active: true } }}
      options={{ activeFile: "/SearchAssembly.tsx", visibleFiles: ["/SearchAssembly.tsx"] }}
    >
      <SandpackLayout>
        <SandpackCodeEditor showTabs={false} showLineNumbers readOnly showReadOnly={false} style={{ height: "500px" }} />
      </SandpackLayout>
    </SandpackProvider>
  );
}
