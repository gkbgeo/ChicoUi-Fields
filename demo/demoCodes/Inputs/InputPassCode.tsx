import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import InputPassSource from "./InputPass.tsx?raw";

export default function InputPassCode() {
  return (
    <>
      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          "/InputPass.tsx": {
            code: InputPassSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/InputPass.tsx",
          visibleFiles: ["/InputPass.tsx"],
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
