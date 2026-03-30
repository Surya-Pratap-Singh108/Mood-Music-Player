import { useContext, useEffect } from "react"
import { AuthContext } from "../auth.context"
import { getme, login, logout, register } from "../services/auth.api";

export const useAuth=()=>{
    const context=useContext(AuthContext);
    const {user,setuser,loading,setloading}=context;
    

    async function handleRegister({email,username,password}){
        setloading(true);
        const data=await register({email,username,password});
        setuser(data.user);
        setloading(false);

    }
    async function handleLogin({email,username,password}){
        setloading(true);
        const data=await login({email,username,password});
        setuser(data.user);
        setloading(false);

    }
    async function handleGetMe(){
        setloading(true);
        const data=await getme();
        setuser(data.user);
        setloading(false);

    }
    async function handleLogout(){
        setloading(true);
        const data=await logout();
        setuser(null);
        setloading(false);

    }
    useEffect(()=>{
        handleGetMe();
    },[])
    return ({user,loading,handleRegister,handleLogin,handleGetMe,handleLogout})
}