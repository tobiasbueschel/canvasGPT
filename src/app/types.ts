type Form = {
  startupIdea: string;
  problem: string;
  solution: string;
  uniqueValueProposition: string;
  unfairAdvantage: string;
  customerSegments: string;
  existingAlternatives: string;
  keyMetrics: string;
  highLevelConcept: string;
  channels: string;
  earlyAdopters: string;
  costStructure: string;
  revenueStreams: string;
  error: string;
};

type CanvasElement = {
  id: keyof Form;
  label: string;
  placeholder: string;
  row: number;
};
