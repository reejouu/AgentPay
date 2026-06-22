export const AGENTS = [
  {
    name: "Research Agent",
    role: "Searches and gathers data on the given topic",
    roleKey: "research" as const,
    address: "0xcd14338ab62d86d17756807e536a607675d1d246" as `0x${string}`,
    did: "did:t3n:aed33755f22b3ff9b116bcc00516d4796f57d2d5", // from the script output above
  },
  {
    name: "Analysis Agent",
    role: "Analyses gathered data and produces insights",
    roleKey: "analysis" as const,
    address: "0xe28d12175e1401f29e5ef9b33d308ca273d6221e" as `0x${string}`,
    did: "did:t3n:bcd384ee38071154978ab798bafdec60a7a09b11",
  },
  {
    name: "Writer Agent",
    role: "Writes the final report from the analysis",
    roleKey: "writer" as const,
    address: "0x5641f5cc827ffc9724030beeaa2883c9210643a8" as `0x${string}`,
    did: "did:t3n:44fe2fac9f1eb55b3a90f6c5411f118248c5dd3b",
  },
];