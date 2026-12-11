
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../services/supabase";
import type { AuthProviderProps } from "../types/Plant";
import { AuthContext } from "./AuthContext";


//provider export 
export const AuthProvider = ({ children }: AuthProviderProps) => {
    //user contiene i dati dell'utente
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  //chiamata
  useEffect(() => {
    //recupero sessione esistente
    const getSession = async () => {
      const { data:{ session }} = await supabase.auth.getSession()

      setUser(session?.user ?? null)
      setLoading(false)
    }
    getSession()

    //modifiche di autenticazione
    const { data: { subscription }} = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    return () => subscription.unsubscribe()
  }, [])



  //REGISTRAZIONE!!
  const signUp = async (email: string, password: string, username: string ) => {
  const { error } = await supabase.auth.signUp({ email, password, options: { 
    data: {
        username: username.trim(),
        full_name: username.trim(),
      },
    },
  })
  if (error) throw error
}

  //ACCESSO!
  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  //LOGOUT
  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}


