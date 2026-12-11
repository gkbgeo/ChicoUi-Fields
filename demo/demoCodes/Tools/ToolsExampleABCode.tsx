import exampleASource from "./ToolsExampleA.tsx?raw";
import exampleBSource from "./ToolsExampleB.tsx?raw";
import ToolsExampleCodeViewer from "./ToolsExampleCodeViewer";

export default function ToolsExampleABCode() {
  return (
    <>
      <ToolsExampleCodeViewer
        fileName="ToolsExampleA.tsx"
        source={exampleASource}
      />
      <ToolsExampleCodeViewer
        fileName="ToolsExampleB.tsx"
        source={exampleBSource}
      />
    </>
  );
}
