import { defineStore } from 'pinia'
import type {User} from "@/models/user.ts";
import axios from "axios";

export  const useUserStore = defineStore('user',{
  state (){
    return {
      user : null as User | null,
      errorMessage : null as string | null,
      loading:false,
    }
  },

  actions:{
    async getCurrentUser():Promise<boolean>{
      this.loading=true
      if (localStorage.getItem('token')){
        try {
          const apiResponse = await axios.get('admins/me')
          this.user = apiResponse.data.data
          this.loading  = false
          return true;
        }catch (error) {
          this.loading=false;
          return false;
        }
      }
      return false;
    },

    async login(email: string, password: string): Promise<boolean>{
      this.loading=true;
      try{
        const query = {
          email: email,
          password: password
        }
        const apiResponse = await  axios.post('admins/login',query);
        const token = apiResponse.data.access_token;
        localStorage.setItem('token', token);
        return true
      }catch (error) {
        this.errorMessage = "Email or password incorrect, please try again";
        this.loading=false;
        return false;
      }
    },

    async logout():Promise<boolean>{
      this.loading=true;
      if (localStorage.getItem('token')){
        try {
          await  axios.post('admins/logout');
          localStorage.removeItem('token');
          return true
        }catch (error) {
          this.errorMessage = "Something went wrong, please try again";
          this.loading=false;
          return false;
        }
      }
      this.errorMessage = "Something went wrong, please try again";
      return false;
    }

  }
})
