import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import ClonableFieldsBSource from "./ClonableFieldsB.tsx?raw";

export default function ClonableFieldsBCode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/ClonableFieldsB.tsx": {
          code: ClonableFieldsBSource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/ClonableFieldsB.tsx",
        visibleFiles: ["/ClonableFieldsB.tsx"],
      }}
    >
      <SandpackLayout>
        <SandpackCodeEditor
          showTabs={false}
          showLineNumbers
          readOnly
          showReadOnly={false}
          style={{ height: "500px", maxHeight: "400px" }}
        />
      </SandpackLayout>
    </SandpackProvider>
  );
}
