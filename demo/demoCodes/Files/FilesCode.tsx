import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import FilesSource from "./Files.tsx?raw";

export default function FilesCode() {
  return (
    <SandpackProvider
      template="react-ts"
      theme="dark"
      files={{
        "/Files.tsx": {
          code: FilesSource,
          readOnly: true,
          active: true,
        },
      }}
      options={{
        activeFile: "/Files.tsx",
        visibleFiles: ["/Files.tsx"],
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
