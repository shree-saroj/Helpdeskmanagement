import { create } from "zustand";

type TicketUIState = {
  showFilters: boolean;
  sidebarOpen: boolean;
  toggleFilters: () => void;
  toggleSidebar: () => void;
  closeSidebar: () => void;
};

export const useTicketUIStore = create<TicketUIState>((set) => ({
  showFilters: true,
  sidebarOpen: false,

  toggleFilters: () =>
    set((state) => ({
      showFilters: !state.showFilters,
    })),

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  closeSidebar: () => set({ sidebarOpen: false }),
}));