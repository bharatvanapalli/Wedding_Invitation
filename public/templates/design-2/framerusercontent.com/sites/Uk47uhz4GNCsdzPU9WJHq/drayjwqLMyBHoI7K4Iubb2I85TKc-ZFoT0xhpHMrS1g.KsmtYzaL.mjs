export const snippetsSorting = {
  bodyEnd: [],
  bodyStart: [],
  headEnd: [],
  headStart: [],
};

export async function getSnippets() {
  return { bodyEnd: [], bodyStart: [], headEnd: [], headStart: [] };
}

export const __FramerMetadata__ = {
  exports: {
    snippetsSorting: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    getSnippets: {
      type: "function",
      annotations: { framerContractVersion: "1" },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
