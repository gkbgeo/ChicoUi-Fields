import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import ExtModPropsCodeSource from "./ExtModProps.tsx?raw";

export default function ExtModPropsCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/ExtModProps.tsx": {
            code: ExtModPropsCodeSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/ExtModProps.tsx",
          visibleFiles: ["/ExtModProps.tsx"],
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
    </>
  );
}
