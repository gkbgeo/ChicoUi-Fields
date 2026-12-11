import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import StyleFieldsThreeSource from "./StyleFieldsThree.tsx?raw";

export default function StyleFieldsThreeCode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/StyleFieldsThree.tsx": {
          code: StyleFieldsThreeSource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/StyleFieldsThree.tsx",
        visibleFiles: ["/StyleFieldsThree.tsx"],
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
