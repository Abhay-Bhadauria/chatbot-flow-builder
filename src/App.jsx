import { useCallback, useRef, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";
import { v4 as uuid } from "uuid";

import NodesPanel from "./components/NodesPanel";
import SettingsPanel from "./components/SettingsPanel";
import { nodeRegistry } from "./nodeRegistry";

import "reactflow/dist/style.css";

/* Dynamic nodeTypes from registry */
const nodeTypes = Object.fromEntries(
  Object.entries(nodeRegistry).map(([key, value]) => [
    key,
    value.component,
  ])
);

function App() {
  const reactFlowWrapper = useRef(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  /* CONNECT EDGES */
  const onConnect = useCallback(
    (params) => {
      const alreadyConnected = edges.some(
        (edge) => edge.source === params.source
      );
      if (alreadyConnected) return;

      setEdges((eds) =>
        addEdge(
          {
            ...params,
            style: { stroke: "#6366f1", strokeWidth: 2 },
          },
          eds
        )
      );
    },
    [edges]
  );

  /* DRAG */
  const onDragOver = (event) => {
    event.preventDefault();
  };

  const onDrop = (event) => {
    event.preventDefault();
    const type = event.dataTransfer.getData("type");
    if (!type) return;

    const bounds =
      reactFlowWrapper.current.getBoundingClientRect();

    const position = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };

    const nodeConfig = nodeRegistry[type];

    const newNode = {
      id: uuid(),
      type,
      position,
      data: nodeConfig.defaultData,
    };

    setNodes((nds) => nds.concat(newNode));
  };

  /* SAVE */
  const handleSave = () => {
    const nodesWithoutIncomingEdge = nodes.filter(
      (node) => !edges.some((edge) => edge.target === node.id)
    );

    if (nodesWithoutIncomingEdge.length > 1) {
      setMessage({
        type: "error",
        text: "Multiple starting nodes detected.",
      });
    } else {
      setMessage({
        type: "success",
        text: "Flow saved successfully!",
      });
    }

    setTimeout(() => setMessage(null), 3000);
  };

  const deleteNode = (id) => {
    setNodes((nds) =>
      nds.filter((node) => node.id !== id)
    );
    setEdges((eds) =>
      eds.filter(
        (edge) =>
          edge.source !== id && edge.target !== id
      )
    );
    setSelectedNodeId(null);
    setContextMenu(null);
  };

  return (
    <div
      className={`${darkMode ? "dark" : ""} 
      h-screen flex flex-col 
      bg-gradient-to-br from-gray-50 to-gray-100 
      dark:from-gray-900 dark:to-gray-800`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center px-8 py-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b shadow-sm">
        <h1 className="text-2xl font-bold text-indigo-600">
          Chatbot Flow Builder
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

          <button
            onClick={() => setPreviewMode(!previewMode)}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg"
          >
            {previewMode ? "Exit Preview" : "Preview"}
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg"
          >
            Save
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`text-center py-3 text-white ${
            message.type === "error"
              ? "bg-rose-500"
              : "bg-emerald-500"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {!previewMode && (
          <div className="w-80 bg-white dark:bg-gray-900 dark:text-white border-r shadow-xl p-6 transition-all duration-300">
            {selectedNodeId ? (
              <SettingsPanel
                selectedNodeId={selectedNodeId}
                nodes={nodes}
                setNodes={setNodes}
              />
            ) : (
              <NodesPanel />
            )}
          </div>
        )}

        <div
          className="flex-1 relative"
          ref={reactFlowWrapper}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={(_, node) =>
              setSelectedNodeId(node.id)
            }
            onPaneClick={() =>
              setSelectedNodeId(null)
            }
            fitView
          >
            <Background gap={20} size={1} />
            <Controls position="top-right" />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

export default App;