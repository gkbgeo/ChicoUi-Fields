import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import SelectConditionLoadingSource from "./SelectConditionLoading.tsx?raw";

export default function SelectConditionLoadingCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/SelectConditionLoading.tsx": {
            code: SelectConditionLoadingSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectConditionLoading.tsx",
          visibleFiles: ["/SelectConditionLoading.tsx"],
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
