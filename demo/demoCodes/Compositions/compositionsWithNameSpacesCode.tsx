import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import compositionsWithNameSpacesSource from "./compositionsWithNameSpaces.tsx?raw";

export default function compositionsWithNameSpacesCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/compositionsWithNameSpaces.tsx": {
            code: compositionsWithNameSpacesSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/compositionsWithNameSpaces.tsx",
          visibleFiles: ["/compositionsWithNameSpaces.tsx"],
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
