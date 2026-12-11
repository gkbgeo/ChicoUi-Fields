import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import SelectDynLoadbySearchSource from "./SelectDynLoadbySearch.tsx?raw";

export default function SelectDynLoadbySearchCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/SelectDynLoadbySearch.tsx": {
            code: SelectDynLoadbySearchSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectDynLoadbySearch.tsx",
          visibleFiles: ["/SelectDynLoadbySearch.tsx"],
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
