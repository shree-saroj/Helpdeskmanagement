import { create } from "zustand";

type TicketUIState = {
  showFilters: boolean;
  sidebarOpen: boolean;
  ticketAccordionOpen: boolean;
  toggleTicketsAccordion: () => void;
  openTicketsAccordion: () => void;
  toggleFilters: () => void;
  toggleSidebar: () => void;
  closeSidebar: () => void;
};

export const useTicketUIStore = create<TicketUIState>((set) => ({
  showFilters: true,
  sidebarOpen: false,
  ticketAccordionOpen: false,

  toggleTicketsAccordion: () =>
    set((state) => ({ ticketAccordionOpen: !state.ticketAccordionOpen })),

  openTicketsAccordion: () => set({ ticketAccordionOpen: true }),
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
