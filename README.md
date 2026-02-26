# 💬 Chatbot Flow Builder

[![React](https://img.shields.io/badge/React-18-blue)]()
[![Vite](https://img.shields.io/badge/Vite-Frontend-purple)]()
[![React Flow](https://img.shields.io/badge/ReactFlow-FlowBuilder-green)]()
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Styling-cyan)]()

A visual chatbot flow builder built using **React + React Flow**, allowing users to create, connect, and manage conversation flows using drag-and-drop nodes.

---


---

## 📌 Features

- 🧩 Drag and drop Message Nodes
- 🔗 Connect nodes visually
- 🔒 Restrict multiple outgoing edges per node
- 🧠 Flow validation before saving
- 🌙 Dark mode toggle
- ⚡ Snap-to-grid alignment
- 🗂 Extensible node system (Node Registry Pattern)
- 🎯 Clean modular component structure
- 🖱 Context menu support (delete node)
- 🛠 Scalable architecture for future node types

---

## 🏗 Architecture

This project follows a **Node Registry Pattern**.


---

## 📌 Features

- 🧩 Drag and drop Message Nodes
- 🔗 Connect nodes visually
- 🔒 Restrict multiple outgoing edges per node
- 🧠 Flow validation before saving
- 🌙 Dark mode toggle
- ⚡ Snap-to-grid alignment
- 🗂 Extensible node system (Node Registry Pattern)
- 🎯 Clean modular component structure
- 🖱 Context menu support (delete node)
- 🛠 Scalable architecture for future node types

---

## 🏗 Architecture

This project follows a **Node Registry Pattern**.


To add a new node type:

1. Create a new component (e.g., `ImageNode.jsx`)
2. Register it inside `nodeRegistry.js`
3. It automatically appears in the Nodes Panel
4. No modification in core logic required

This makes the system scalable and maintainable.

---

## 🛠 Tech Stack

- React (Vite)
- React Flow
- Tailwind CSS
- UUID
- JavaScript (ES6+)

---

## 📂 Project Structure



chatbot-flow-builder/
│
├── public/
├── src/
│ ├── components/
│ │ ├── TextNode.jsx
│ │ ├── NodesPanel.jsx
│ │ └── SettingsPanel.jsx
│ │
│ ├── nodeRegistry.js
│ ├── App.jsx
│ └── main.jsx
│
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
