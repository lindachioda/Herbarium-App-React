//context
import { createContext } from "react";
import type { AuthContextType } from "../types/Plant";

export const AuthContext = createContext<AuthContextType | undefined>( undefined)