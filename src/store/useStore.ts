import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, TopicStatus, UserProfile, PhaseTimerState } from '../types';

const DEFAULT_ALLOCATED_MINUTES = 120; // 2 hours default per phase

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      profile: {
        name: 'Developer',
        role: 'Backend Engineer @ FAANG',
        avatarColor: '#58A6FF',
        theme: 'dark'
      },
      activeRoadmapId: 'backend-v1',
      progress: {},
      watchedResources: {},
      phaseTimers: {},
      xp: 0,

      updateProfile: (profile: Partial<UserProfile>) => 
        set((state) => ({ profile: { ...state.profile, ...profile } })),

      setTopicStatus: (roadmapId: string, topicId: string, status: TopicStatus) => 
        set((state) => {
          const key = `${roadmapId}_${topicId}`;
          const current = state.progress[key] || { status: 'not_started' };
          
          let xpDelta = 0;
          if (status === 'done' && current.status !== 'done') {
            xpDelta = 10;
          } else if (status !== 'done' && current.status === 'done') {
            xpDelta = -10;
          }

          return {
            progress: {
              ...state.progress,
              [key]: { ...current, status }
            },
            xp: state.xp + xpDelta
          };
        }),

      setTopicNote: (roadmapId: string, topicId: string, note: string) =>
        set((state) => {
          const key = `${roadmapId}_${topicId}`;
          const current = state.progress[key] || { status: 'not_started' };
          return {
            progress: {
              ...state.progress,
              [key]: { ...current, note }
            }
          };
        }),

      toggleResourceWatched: (roadmapId: string, topicId: string, resourceUrl: string) =>
        set((state) => {
          const key = `${roadmapId}_${topicId}_${resourceUrl}`;
          const isWatched = state.watchedResources[key];
          
          return {
            watchedResources: {
              ...state.watchedResources,
              [key]: !isWatched
            },
            xp: state.xp + (isWatched ? -5 : 5)
          };
        }),

      setPhaseAllocation: (roadmapId: string, phaseNumber: number, allocatedMinutes: number) =>
        set((state) => {
          const key = `${roadmapId}_phase_${phaseNumber}`;
          const current = state.phaseTimers[key] || {
            allocatedMinutes: DEFAULT_ALLOCATED_MINUTES,
            elapsedSeconds: 0,
            isRunning: false,
          };
          return {
            phaseTimers: {
              ...state.phaseTimers,
              [key]: { ...current, allocatedMinutes }
            }
          };
        }),

      startPhaseTimer: (roadmapId: string, phaseNumber: number) =>
        set((state) => {
          const newTimers = { ...state.phaseTimers };
          
          // Pause any other running timers so only one active phase runs at a time
          Object.keys(newTimers).forEach((k) => {
            if (newTimers[k].isRunning) {
              newTimers[k] = { ...newTimers[k], isRunning: false };
            }
          });

          const key = `${roadmapId}_phase_${phaseNumber}`;
          const current = newTimers[key] || {
            allocatedMinutes: DEFAULT_ALLOCATED_MINUTES,
            elapsedSeconds: 0,
            isRunning: false,
          };

          newTimers[key] = { ...current, isRunning: true };

          return { phaseTimers: newTimers };
        }),

      pausePhaseTimer: (roadmapId: string, phaseNumber: number) =>
        set((state) => {
          const key = `${roadmapId}_phase_${phaseNumber}`;
          const current = state.phaseTimers[key];
          if (!current) return state;

          return {
            phaseTimers: {
              ...state.phaseTimers,
              [key]: { ...current, isRunning: false }
            }
          };
        }),

      resetPhaseTimer: (roadmapId: string, phaseNumber: number) =>
        set((state) => {
          const key = `${roadmapId}_phase_${phaseNumber}`;
          const current = state.phaseTimers[key] || {
            allocatedMinutes: DEFAULT_ALLOCATED_MINUTES,
            elapsedSeconds: 0,
            isRunning: false,
          };

          return {
            phaseTimers: {
              ...state.phaseTimers,
              [key]: { ...current, elapsedSeconds: 0, isRunning: false }
            }
          };
        }),

      tickPhaseTimer: (roadmapId: string, phaseNumber: number) =>
        set((state) => {
          const key = `${roadmapId}_phase_${phaseNumber}`;
          const current = state.phaseTimers[key];
          if (!current || !current.isRunning) return state;

          return {
            phaseTimers: {
              ...state.phaseTimers,
              [key]: { ...current, elapsedSeconds: current.elapsedSeconds + 1 }
            }
          };
        })
    }),
    {
      name: 'roadmap-os-storage',
    }
  )
);
