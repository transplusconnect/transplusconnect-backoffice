import { defineStore } from 'pinia'
import type { User } from '@/models/user.ts'
import axios from "axios";

export  const useUserStore = defineStore('user',{
  state (){
    return {
      users : null as User[]| null,
      user : null as User | null,
      errorMessage : null as string | null,
      loading:false,
    }
  },

  actions:{
    async getCurrentUser():Promise<boolean>{
      this.loading=true
      this.errorMessage = null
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
      this.errorMessage = null
      try{
        const query = {
          email: email,
          password: password
        }
        const apiResponse = await  axios.post('admins/login',query);
        const token = apiResponse.data.access_token;
        localStorage.setItem('token', token);
        await this.getCurrentUser();
        return true
      }catch (error) {
        this.errorMessage = "Email ou mot de passe incorrect, veuillez réessayer";
        this.loading=false;
        return false;
      }
    },

    async getUsers(): Promise<void>{
      this.loading=true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/admins')
        if(apiResponse.status === 200){
          this.users = apiResponse.data
        }else {
          this.errorMessage = "Une erreur est survenue, veuillez réessayer "
          return Promise.reject()
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer"
        this.loading = false;
        return Promise.reject()
      }
    },

    async createAdmin(username:string, email:string, password:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query = {
          username: username,
          email: email,
          password: password
        }
        const apiResponse = await axios.post('admins',query);
        if(apiResponse.status === 200){
          return true;
        }else {
          this.errorMessage = "Une erreur est survenue, veuillez réessayer "
          return false
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer"
        this.loading = false;
        return false
      }
    },

    async createManager (username:string, email:string, password:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query = {
          username: username,
          email: email,
          password: password
        }
        const apiResponse = await axios.post('admins/managers',query);
        if(apiResponse.status === 200){
          return true;
        }else {
          this.errorMessage = "Une erreur est survenue, veuillez réessayer "
          return false
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer"
        this.loading = false;
        return false
      }
    },

    async logout():Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      if (localStorage.getItem('token')){
        try {
          await  axios.post('admins/logout');
          localStorage.removeItem('token');
          return true
        }catch (error) {
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          this.loading=false;
          return false;
        }
      }
      this.errorMessage = "Une erreur est survenue, veuillez réessayer";
      return false;
    },

    async downloadFile(url:string):Promise<void> {
      const response = await axios.get(url, {
        responseType: 'blob',
      });

      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));

      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', 'file.pdf'); // optional filename
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    },

    async changePassword(oldPassword:string, newPassword:string, newPasswordConfirmation:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null

      try {
        const query = {
          old_password: oldPassword,
          new_password: newPassword,
          new_password_confirmation: newPasswordConfirmation
        }
        const apiResponse = await axios.post('admins/password/change',query)
        this.loading=false;
        if(apiResponse.status === 200){
          return true;
        }else {
          this.errorMessage="Une erreur est survenue, veuillez réessayer";
          return false;
        }
      }catch (e){
        this.loading=false;
        this.errorMessage="Une erreur est survenue, veuillez réessayer";
        return false;
      }
    }

  }
})
