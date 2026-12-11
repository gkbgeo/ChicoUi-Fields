import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import searchIntroSource from "./SearchIntro.tsx?raw";

export default function SearchIntroCode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{ "/SearchIntro.tsx": { code: searchIntroSource, readOnly: true, active: true } }}
      options={{ activeFile: "/SearchIntro.tsx", visibleFiles: ["/SearchIntro.tsx"] }}
    >
      <SandpackLayout>
        <SandpackCodeEditor showTabs={false} showLineNumbers readOnly showReadOnly={false} style={{ height: "500px" }} />
      </SandpackLayout>
    </SandpackProvider>
  );
}
