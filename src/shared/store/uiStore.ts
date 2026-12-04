import { create } from 'zustand';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
  action?: ToastAction;
}

interface UiState {
  toasts: ToastItem[];
  /** Рецепт, для якого відкрито діалог «Додати до плану» (null — діалог закритий). */
  planDialogRecipeId: number | null;
  showToast: (message: string, variant?: ToastVariant, action?: ToastAction) => void;
  dismissToast: (id: number) => void;
  openPlanDialog: (recipeId: number) => void;
  closePlanDialog: () => void;
}

let nextToastId = 0;

/** Client/UI state, який не зберігається між сесіями. */
export const useUiStore = create<UiState>()((set) => ({
  toasts: [],
  planDialogRecipeId: null,

  showToast: (message, variant = 'success', action) => {
    nextToastId += 1;
    const toast: ToastItem = { id: nextToastId, message, variant, action };
    set((state) => ({ toasts: [...state.toasts, toast] }));
  },

  dismissToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),

  openPlanDialog: (recipeId) => set({ planDialogRecipeId: recipeId }),
  closePlanDialog: () => set({ planDialogRecipeId: null }),
}));
