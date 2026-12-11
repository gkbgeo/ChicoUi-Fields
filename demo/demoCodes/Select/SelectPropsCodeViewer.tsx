import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import selectPropsSource from "./SelectPropsCode.tsx?raw";

export default function SelectPropsCodeViewer() {
  return (
    <>
      <p>Preste atenção na estrutura de <i>optionsConfig</i>.</p>
      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          "/SelectPropsCode.tsx": {
            code: selectPropsSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectPropsCode.tsx",
          visibleFiles: ["/SelectPropsCode.tsx"],
        }}
      >
        <SandpackLayout>
          <SandpackCodeEditor
            showTabs={false}
            showLineNumbers
            readOnly
            showReadOnly={false}
            style={{ height: "auto", maxHeight: "400px" }}
          />
        </SandpackLayout>
      </SandpackProvider>
    </>
  );
}
