import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import StyleFieldsTwoSource from "./StyleFieldsTwo.tsx?raw";

export default function StyleFieldsTwoCode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/StyleFieldsTwo.tsx": {
          code: StyleFieldsTwoSource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/StyleFieldsTwo.tsx",
        visibleFiles: ["/StyleFieldsTwo.tsx"],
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
