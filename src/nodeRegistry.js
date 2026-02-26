import TextNode from "./components/TextNode";

/*
  Central registry for all node types.
  Add future nodes here.
*/

export const nodeRegistry = {
  textNode: {
    type: "textNode",
    label: "Message Node",
    component: TextNode,
    defaultData: {
      label: "Text Message",
    },
  },

  /*
  Future example:

  imageNode: {
    type: "imageNode",
    label: "Image Node",
    component: ImageNode,
    defaultData: {
      url: "",
    },
  }
  */
};