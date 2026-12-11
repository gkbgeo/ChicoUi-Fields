import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import CallBackPropsSource from "./CallBackProps.tsx?raw";

export default function compositionsWithDirectInstanciationCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/CallBackProps.tsx": {
            code: CallBackPropsSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/CallBackProps.tsx",
          visibleFiles: ["/CallBackProps.tsx"],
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
