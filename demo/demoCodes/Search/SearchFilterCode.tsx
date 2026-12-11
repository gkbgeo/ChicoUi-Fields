import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import source from "./SearchFilter.tsx?raw";

export default function SearchFilterCode() {
  return (
    <SandpackProvider template="react-ts" theme="dark"
      files={{ "/SearchFilter.tsx": { code: source, readOnly: true, active: true } }}
      options={{ activeFile: "/SearchFilter.tsx", visibleFiles: ["/SearchFilter.tsx"] }}
    >
      <SandpackLayout>
        <SandpackCodeEditor showTabs={false} showLineNumbers readOnly showReadOnly={false} style={{ height: "500px" }} />
      </SandpackLayout>
    </SandpackProvider>
  );
}
