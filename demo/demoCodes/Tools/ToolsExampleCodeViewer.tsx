import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";

type TToolsExampleCodeViewerProps = {
  fileName: string;
  source: string;
};

export default function ToolsExampleCodeViewer({
  fileName,
  source,
}: TToolsExampleCodeViewerProps) {
  const filePath = `/${fileName}`;

  return (
    <>
      <p>Este é o código que gera este exemplo.</p>
      <SandpackProvider
        template="react-ts"
        theme="dark"
        files={{
          [filePath]: {
            code: source,
            readOnly: true,
            active: true,
          },
        }}
        options={{
          activeFile: filePath,
          visibleFiles: [filePath],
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
