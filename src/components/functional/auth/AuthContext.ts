import { User as DbUser } from "@core/supabase/database.types";
import { User } from "@supabase/supabase-js";
import { createContext } from "react";

export type RegisterData = {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    nickname?: string;
    birthDate?: string;
};

export type AuthContextType = {
    isInitialized: boolean;
    isLoggedIn: boolean;
    user: User | null;
    profile: DbUser | null;
    login: (email: string, password: string) => Promise<{ error: Error | null }>;
    register: (data: RegisterData) => Promise<{ error: Error | null; user: User | null }>;
    logout: () => Promise<void>;
    updateProfile: (data: Partial<DbUser>) => Promise<{ error: Error | null }>;
};

const AuthContext = createContext<AuthContextType>({
    isInitialized: false,
    isLoggedIn: false,
    user: null,
    profile: null,
    login: async () => ({ error: null }),
    register: async () => ({ error: null, user: null }),
    logout: async () => { },
    updateProfile: async () => ({ error: null }),
});

export default AuthContext;
