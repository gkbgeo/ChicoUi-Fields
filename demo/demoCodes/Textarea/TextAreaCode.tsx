import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import TextareaSource from "./Textarea.tsx?raw";

export default function TextareaCode() {
  return (
    <>
      <SandpackProvider
        template    ="react-ts"
        theme="dark"
        files={{
          "/Textarea.tsx": {
            code: TextareaSource,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: "/Textarea.tsx",
          visibleFiles: ["/Textarea.tsx"],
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
