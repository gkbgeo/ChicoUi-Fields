import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import IntroPropsSource from "./IntroProps.tsx?raw";

export default function IntroPropsCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/IntroProps.tsx": {
            code: IntroPropsSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/IntroProps.tsx",
          visibleFiles: ["/IntroProps.tsx"],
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
