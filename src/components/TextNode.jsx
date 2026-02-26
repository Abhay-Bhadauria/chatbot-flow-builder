import { Handle, Position } from "reactflow";

function TextNode({ data }) {
  return (
    <div className="w-48 p-4 rounded-xl shadow-md bg-white border border-gray-200 hover:shadow-lg transition">

      {/* Message Content Only */}
      <div className="text-gray-700 text-sm break-words">
        {data.label}
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default TextNode;