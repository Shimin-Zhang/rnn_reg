import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ModuleProgress {
  completed: boolean;
  lastVisited?: number;
  quizScore?: number;
}

interface ProgressState {
  modules: Record<number, ModuleProgress>;
  currentModule: number;
  selfAssessment: Record<string, number>;
  reflections: Record<string, string>;

  // Actions
  setCurrentModule: (module: number) => void;
  markModuleComplete: (module: number) => void;
  setQuizScore: (module: number, score: number) => void;
  setSelfAssessment: (topic: string, rating: number) => void;
  setReflection: (key: string, text: string) => void;
  getCompletionPercentage: () => number;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      modules: {},
      currentModule: 1,
      selfAssessment: {},
      reflections: {},

      setCurrentModule: (module) => {
        set((state) => ({
          currentModule: module,
          modules: {
            ...state.modules,
            [module]: {
              ...state.modules[module],
              lastVisited: Date.now(),
            },
          },
        }));
      },

      markModuleComplete: (module) => {
        set((state) => ({
          modules: {
            ...state.modules,
            [module]: {
              ...state.modules[module],
              completed: true,
            },
          },
        }));
      },

      setQuizScore: (module, score) => {
        set((state) => ({
          modules: {
            ...state.modules,
            [module]: {
              ...state.modules[module],
              quizScore: score,
            },
          },
        }));
      },

      setSelfAssessment: (topic, rating) => {
        set((state) => ({
          selfAssessment: {
            ...state.selfAssessment,
            [topic]: rating,
          },
        }));
      },

      setReflection: (key, text) => {
        set((state) => ({
          reflections: {
            ...state.reflections,
            [key]: text,
          },
        }));
      },

      getCompletionPercentage: () => {
        const state = get();
        const totalModules = 8;
        const completedModules = Object.values(state.modules).filter(
          (m) => m.completed
        ).length;
        return Math.round((completedModules / totalModules) * 100);
      },
    }),
    {
      name: 'rnn-reg-progress',
    }
  )
);
