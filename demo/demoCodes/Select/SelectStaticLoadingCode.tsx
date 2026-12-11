import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import SelectStaticLoadingSource from "./SelectStaticLoading.tsx?raw";

export default function compositionsWithNameSpacesCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/SelectStaticLoading.tsx": {
            code: SelectStaticLoadingSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectStaticLoading.tsx",
          visibleFiles: ["/SelectStaticLoading.tsx"],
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
