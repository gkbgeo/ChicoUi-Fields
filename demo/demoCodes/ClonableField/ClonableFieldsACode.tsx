import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import ClonableFieldsASource from "./ClonableFieldsA.tsx?raw";

export default function ClonableFieldsACode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/ClonableFieldsA.tsx": {
          code: ClonableFieldsASource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/ClonableFieldsA.tsx",
        visibleFiles: ["/ClonableFieldsA.tsx"],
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
