import { nodeRegistry } from "../nodeRegistry";

function NodesPanel() {
  const onDragStart = (event, type) => {
    event.dataTransfer.setData("type", type);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Add Nodes
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Drag and drop components into the canvas
        </p>
      </div>

      {Object.values(nodeRegistry).map((node) => (
        <div
          key={node.type}
          draggable
          onDragStart={(e) =>
            onDragStart(e, node.type)
          }
          className="cursor-grab bg-indigo-50 border border-indigo-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
        >
          <p className="font-medium text-indigo-600">
            {node.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default NodesPanel;