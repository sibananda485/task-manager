import { create } from "zustand";

export interface User {
  email: string;
  password: string;
  name: string;
}

type Store = {
  user: User | null;
  setUser: (user: User) => void;
};

export const useStore = create<Store>()((set) => ({
  user: null,
  setUser: (user: User) => {
    set(() => ({ user }));
  },
}));
