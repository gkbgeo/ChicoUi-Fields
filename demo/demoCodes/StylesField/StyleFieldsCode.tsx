import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import StyleFieldsSource from "./StyleFields.tsx?raw";

export default function StyleFieldsCode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/StyleFields.tsx": {
          code: StyleFieldsSource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/StyleFields.tsx",
        visibleFiles: ["/StyleFields.tsx"],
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
