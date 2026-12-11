import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import compositionsWithRFCSource from "./compositionsWithRFC.tsx?raw";

export default function compositionsWithNameSpacesCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/compositionsWithRFC.tsx": {
            code: compositionsWithRFCSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/compositionsWithRFC.tsx",
          visibleFiles: ["/compositionsWithRFC.tsx"],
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
