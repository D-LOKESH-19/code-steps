import GlassCard from "./GlassCard.jsx";
import CodeBlock from "./CodeBlock.jsx";
import Md from "../lib/md.jsx";

export default function ToolCard({ tool, number }) {
  return (
    <GlassCard as="article" className="toolcard">
      <h3>
        <span className="num">{number}</span> {tool.name}
      </h3>
      <p>
        <strong>What: </strong>
        <Md text={tool.what} />
      </p>
      <p>
        <strong>Why: </strong>
        <Md text={tool.why} />
      </p>
      <CodeBlock code={{ python: tool.python, java: tool.java }} lineNumbers={false} copy={false} label={`${tool.name} code`} />
    </GlassCard>
  );
}
