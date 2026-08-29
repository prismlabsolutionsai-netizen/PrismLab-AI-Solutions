export interface NavItem {
  label: string;
  href: string;
}

export interface Benefit {
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  accent: string;
}

export interface CapabilityCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentGradient: string;
  glowColor: string;
  examples: string[];
  metricsText: string;
}

export interface WorkflowStage {
  id: number;
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
  sampleInput: string;
  sampleProcess: string;
  sampleOutput: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tags: string[];
  businessImpact: string;
  deliverable: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  deliverable: string;
}

export interface Differentiator {
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface ComparisonScenario {
  id: string;
  title: string;
  domain: string;
  manual: {
    title: string;
    points: string[];
    timeRequired: string;
    errorRate: string;
    friction: string;
  };
  automated: {
    title: string;
    points: string[];
    timeRequired: string;
    errorRate: string;
    friction: string;
  };
}

export interface StackLayer {
  level: number;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  accentColor: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  timeline: string;
  message: string;
}
