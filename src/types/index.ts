export type ResourceType = 'YT' | 'CS' | 'BBG' | 'GCP';

export interface Resource {
  type: ResourceType;
  label: string;
  url: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  gap_filled?: boolean;
  resources: Resource[];
}

export interface Phase {
  phase: number;
  title: string;
  topics: Topic[];
}

export interface Roadmap {
  roadmap_id: string;
  title: string;
  subtitle: string;
  phases: Phase[];
}

export type TopicStatus = 'not_started' | 'in_progress' | 'done' | 'skipped';

export interface TopicProgress {
  status: TopicStatus;
  note?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  avatarColor: string;
  theme: 'dark' | 'light';
}

export interface PhaseTimerState {
  allocatedMinutes: number; // Allocated target time in minutes
  elapsedSeconds: number;   // Active study time recorded in seconds
  isRunning: boolean;       // Is timer currently counting
}

export interface AppState {
  profile: UserProfile;
  activeRoadmapId: string;
  progress: Record<string, TopicProgress>; // key: `${roadmapId}_${topicId}`
  watchedResources: Record<string, boolean>; // key: `${roadmapId}_${topicId}_${resourceUrl}`
  phaseTimers: Record<string, PhaseTimerState>; // key: `${roadmapId}_phase_${phaseNumber}`
  xp: number;
  
  // Actions
  updateProfile: (profile: Partial<UserProfile>) => void;
  setTopicStatus: (roadmapId: string, topicId: string, status: TopicStatus) => void;
  setTopicNote: (roadmapId: string, topicId: string, note: string) => void;
  toggleResourceWatched: (roadmapId: string, topicId: string, resourceUrl: string) => void;
  
  // Phase Timer Actions
  setPhaseAllocation: (roadmapId: string, phaseNumber: number, allocatedMinutes: number) => void;
  startPhaseTimer: (roadmapId: string, phaseNumber: number) => void;
  pausePhaseTimer: (roadmapId: string, phaseNumber: number) => void;
  resetPhaseTimer: (roadmapId: string, phaseNumber: number) => void;
  tickPhaseTimer: (roadmapId: string, phaseNumber: number) => void;
}
