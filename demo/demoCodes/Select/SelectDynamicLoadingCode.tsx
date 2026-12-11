import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import SelectDynamicLoadingSource from "./SelectDynamicLoading.tsx?raw";

export default function compositionsWithNameSpacesCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/SelectDynamicLoading.tsx": {
            code: SelectDynamicLoadingSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectDynamicLoading.tsx",
          visibleFiles: ["/SelectDynamicLoading.tsx"],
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
