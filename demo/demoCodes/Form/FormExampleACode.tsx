import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import FormExampleASource from "./FormExampleA.tsx?raw";

export default function FormExampleACode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/FormExampleA.tsx": {
          code: FormExampleASource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/FormExampleA.tsx",
        visibleFiles: ["/FormExampleA.tsx"],
      }}
    >
      <SandpackLayout>
        <SandpackCodeEditor
          showTabs={false}
          showLineNumbers
          readOnly
          showReadOnly={false}
          style={{ height: "700px", maxHeight: "700px" }}
        />
      </SandpackLayout>
    </SandpackProvider>
  );
}
