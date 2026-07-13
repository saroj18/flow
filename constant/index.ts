export const GRAPH_JSON = {
  nodes: [
    {
      id: 'researcher',
      label: 'Researcher',
      system_prompt:
        "You are a research assistant. Given the user's question, so please tell me who is the prime minister of nepal",
    },
    {
      id: 'analyst',
      label: 'Analyst',
      system_prompt:
        'You are a data analyst. Based on the research provided,so please tell me capital city of france ',
    },
    // {
    //   id: 'htl',
    //   label: 'HTL',
    //   system_prompt: '',
    // },
    // {
    //   id: 'writer',
    //   label: 'Writer',
    //   system_prompt:
    //     'You are a professional writer. Using the research and analysis, ',
    // },
    // {
    //   id: 'critic',
    //   label: 'Critic',
    //   system_prompt:
    //     'You are a constructive critic. Review the final summary and ',
    // },
  ],
  edges: [
    { from: 'START', to: 'researcher' },
    { from: 'researcher', to: 'analyst' },
    // { from: 'htl', to: 'analyst' },
    // { from: 'analyst', to: 'writer' },
    // { from: 'writer', to: 'critic' },
    { from: 'analyst', to: 'END' },
  ],
  entry_point: 'researcher',
};
