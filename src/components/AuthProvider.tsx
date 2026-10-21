import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { Navigate, useLocation } from 'react-router-dom';
const AuthContext = createContext<{user: User | null; loading: boolean; isAdmin: boolean}>({user:null,loading:true,isAdmin:false});
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({children}: {children: ReactNode}) {
  const [user,setUser] = useState<User | null>(null);
  const [loading,setLoading] = useState(true);
  const [isAdmin,setAdmin] = useState(false);
  useEffect(() => {
    let active = true;
    let revision = 0;
    const validate = async () => {
      const current = ++revision;
      const {data} = await supabase.auth.getUser();
      if (!active || current !== revision) return;
      setUser(data.user); setAdmin(false);
      if(data.user) {
        const {data: role} = await supabase.rpc('has_role',{_user_id:data.user.id,_role:'admin'});
        if (!active || current !== revision) return;
        setAdmin(role === true);
      }
      if(active && current === revision) setLoading(false);
    };
    const {data:{subscription}} = supabase.auth.onAuthStateChange(() => { setLoading(true); queueMicrotask(validate); });
    void validate();
    return () => {active=false; subscription.unsubscribe();};
  },[]);
  return <AuthContext.Provider value={{user,loading,isAdmin}}>{children}</AuthContext.Provider>;
}
export function RequireAccount({children,admin=false}: {children: ReactNode; admin?:boolean}) {
  const {user,loading,isAdmin} = useAuth();
  const location = useLocation();
  if(loading) return <div className="container pt-28 text-muted-foreground" role="status">Checking account…</div>;
  if(!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname+location.search)}`} replace />;
  if(admin && !isAdmin) return <div className="container pt-28"><h1 className="text-3xl font-bold">Admin access required</h1><p className="mt-4 text-muted-foreground">This account does not have permission to manage InkSpire.</p></div>;
  return <>{children}</>;
}