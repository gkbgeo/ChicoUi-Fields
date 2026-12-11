import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import selectOptionsSource from "./SelectTOptionsCode.tsx?raw";

export default function SelectTOptionsCodeViewer() {
  return (
    <>

      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          "/SelectTOptionsCode.tsx": {
            code: selectOptionsSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectTOptionsCode.tsx",
          visibleFiles: ["/SelectTOptionsCode.tsx"],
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
