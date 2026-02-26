function SettingsPanel({ selectedNodeId, nodes, setNodes }) {
  const selectedNode = nodes.find(
    (node) => node.id === selectedNodeId
  );

  const handleChange = (event) => {
    const newValue = event.target.value;

    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { label: newValue } }
          : node
      )
    );
  };

  return (
    <div className="flex flex-col gap-6">

      {/* Header Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Node Settings
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Customize your message content
        </p>
      </div>

      {/* Card Container */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 flex flex-col gap-4">

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Message Text
          </label>

          <textarea
            value={selectedNode?.data?.label || ""}
            onChange={handleChange}
            rows="5"
            placeholder="Type your chatbot message..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition-all duration-200 resize-none"
          />
        </div>

        {/* Info Box */}
        <div className="bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs rounded-lg p-3">
          This message will be displayed when this node executes in the flow.
        </div>

      </div>

    </div>
  );
}

export default SettingsPanel;