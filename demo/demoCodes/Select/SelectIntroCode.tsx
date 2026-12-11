import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import SelectIntroSource from "./SelectIntro.tsx?raw";

export default function SelectIntroCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/SelectIntro.tsx": {
            code: SelectIntroSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/SelectIntro.tsx",
          visibleFiles: ["/SelectIntro.tsx"],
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
