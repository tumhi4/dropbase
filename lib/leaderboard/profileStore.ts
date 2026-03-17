"use client";

import { create } from "zustand";

type ProfileState = {
  username: string;
  setUsername: (username: string) => void;
};

export const useProfileStore = create<ProfileState>((set) => ({
  username: "Guest",
  setUsername: (username) => set({ username })
}));
