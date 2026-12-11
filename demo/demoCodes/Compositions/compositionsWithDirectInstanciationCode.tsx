import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import compositionsWithDirectInstanciationSource from "./compositionsWithDirectInstanciation.tsx?raw";

export default function compositionsWithDirectInstanciationCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/compositionsWithDirectInstanciation.tsx": {
            code: compositionsWithDirectInstanciationSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/compositionsWithDirectInstanciation.tsx",
          visibleFiles: ["/compositionsWithDirectInstanciation.tsx"],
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
