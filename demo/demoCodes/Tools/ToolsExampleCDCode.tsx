import exampleCSource from "./ToolsExampleC.tsx?raw";
import exampleDSource from "./ToolsExampleD.tsx?raw";
import ToolsExampleCodeViewer from "./ToolsExampleCodeViewer";

export default function ToolsExampleCDCode() {
  return (
    <>
      <ToolsExampleCodeViewer
        fileName="ToolsExampleC.tsx"
        source={exampleCSource}
      />
      <ToolsExampleCodeViewer
        fileName="ToolsExampleD.tsx"
        source={exampleDSource}
      />
    </>
  );
}
