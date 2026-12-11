import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import SelectAssemblySource from "./SelectAssembly.tsx?raw";

export default function compositionsWithNameSpacesCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/SelectAssembly.tsx": {
            code: SelectAssemblySource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectAssembly.tsx",
          visibleFiles: ["/SelectAssembly.tsx"],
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
