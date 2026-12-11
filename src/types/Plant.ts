import type { User } from "@supabase/supabase-js";
import type { ReactNode } from "react";

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  family: string;
  description: string;
  habitat: string;
  floweringPeriod: string;
  properties: string;
  image: string;
  user_id: string | null;
  imagePath?: string;
}

export interface PlantSpreadProps {
  plant: Plant;
  pageNumber: number;
}

export interface PlantImagePageProps {
  plant: Plant;
  pageNumber: number;
}

export interface PlantDescriptionPageProps {
  plant: Plant;
  pageNumber: number;
  onDelete?: () => void;
}

export interface PlantIndexPageProps {
  plants: Plant[];
  pageNumber: number;
  startIndex: number;
  plantsPerPage: number;
  totalIndexPages: number;
}

export type AuthContextType = {
  user: User | null;
  loading: boolean;
  signUp: ( email: string, password: string, username: string ) => Promise<void>;
  signIn: ( email: string, password: string ) => Promise<void>;
  signOut: () => Promise<void>;
}

export type AuthProviderProps = {
  children: ReactNode;
}