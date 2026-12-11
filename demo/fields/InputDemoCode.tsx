import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import inputDemoSource from "./InputDemo.tsx?raw";

export default function InputDemoCode() {
  return (
    <>
      <p>Este é o código que gera a demonstração renderizada acima.</p>
      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          "/InputDemo.tsx": {
            code: inputDemoSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/InputDemo.tsx",
          visibleFiles: ["/InputDemo.tsx"],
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
