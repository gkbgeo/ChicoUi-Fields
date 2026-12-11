import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import InputsSource from "./Inputs.tsx?raw";

export default function InputsCode() {
  return (
    <>
      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          "/InputsCode.tsx": {
            code: InputsSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/InputsCode.tsx",
          visibleFiles: ["/InputsCode.tsx"],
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
