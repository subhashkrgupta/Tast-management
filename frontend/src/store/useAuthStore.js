import { create } from "zustand";
import api from "../api/axios.js";


const useAuthStore = create((set)=>({

    // 1.state variable

    user:null,
    accessToken:null,
    isAuthenticated:false,
    isLoading:false,
    error:null,

    // register Action
    register: async (userData)=>{
        set({isLoading:true ,error:null});
        try {
            const response = await api.post('/auth/register',userData);
            set({
                user:response.data.user,
                accessToken:response.data.accessToken,
                isAuthenticated:true,
                isLoading:false,

            })
            return true ;
        } catch (error) {
            set({
                error:error.response?.data?.message || "Registration failed",
                isLoading:false,
            })
            return false ;
        }
    },

    //login action
    login:async(credentials)=>{
        set({
            isLoading:true ,error:null
        });
        try {
            const response = await api.post("/auth/login",credentials);

            set({
                user:response.data.user,
                accessToken:response.data.accessToken,
                isAuthenticated:true,
                isLoading:false,
            })
            return true ;
        } catch (error) {
            set({
                error:error.response?.data?.message || "Invalid email or password",
                isLoading:false,

            })
            return false ;
        }
    },
    logout:async()=>{
        try {
            await api.post("/auth/logout");

        }finally {
            set({
                user:null ,accessToken:null,isAuthenticated:false, error:null
            })
        }
    },
    clearError:()=> set({error:null}),
}))


export default useAuthStore