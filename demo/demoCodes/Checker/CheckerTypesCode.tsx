import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import CheckerTypesSource from "./CheckerTypes.tsx?raw";

export default function CheckerTypesCode() {
  return (
    <>
      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          "/CheckerTypes.tsx": {
            code: CheckerTypesSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/CheckerTypes.tsx",
          visibleFiles: ["/CheckerTypes.tsx"],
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
