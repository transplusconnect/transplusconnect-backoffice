import { defineStore } from 'pinia'
import type { AppUser } from '@/models/appUser.ts'
import axios from 'axios'
import type { Order } from '@/models/order.ts'
import type {User} from "@/models/user.ts";

export const useAppUserStore = defineStore('appUserStore', {
  state(){
    return {
      users: null as AppUser[]|null,
      drivers: null as AppUser[]|null,
      loading: true,
      errorMessage: null as string | null,
    }
},

  actions: {
    async getUsers():Promise<void> {
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await  axios.get('/clients');
        this.loading = false;
        if (apiResponse.status === 200) {
          this.users = apiResponse.data.data;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch(e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async getUser(id:string):Promise<AppUser>{
      this.loading=true;
      try {
        const apiResponse = await  axios.get(`/users/${id}`);
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch(e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },


    async getUserOrders(id:string):Promise<Order[]> {
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await  axios.get(`/user/${id}/orders`);
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else{
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch(e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async getDriverAccounts():Promise<void> {
      this.loading = true;
      this.errorMessage = null
      try {
        const query = {
          type:"Driver",
        }
        const apiResponse = await  axios.get(`/users/search`,{params:query});
        this.loading = false;
        if (apiResponse.status === 200) {
          this.drivers = apiResponse.data;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async searchUser(search?: string, type?:"Client"|"Driver"): Promise<AppUser[]> {
      this.loading = true;
      this.errorMessage = null
      try {
        const query:{[key:string]:string}={};
        if (search) query.search = search;
        if (type) query.type = type;
        const apiResponse = await  axios.get(`/users/search`,{params:query});
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async create(firstName:string,lastName:string,email:string,password:string,phone:string,role:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query = {
          first_name: firstName,
          last_name: lastName,
          email: email,
          password: password,
          phone_number: phone,
          role: role,
          verified: true,
        }

        const  apiResponse = await axios.post('/users',query);
        this.loading = false;
        if (apiResponse.status === 201) {
          return true;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return false;
        }
      }catch(e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return false;
      }
    },

    async getUser(id:string):Promise<User>{
      this.loading=true;
      this.errorMessage = null
      try {
        const apiResponse = await  axios.get(`/users/${id}`);
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch(e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async deleteUser(id:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const apiResponse = await  axios.delete(`/users/${id}`);
        this.loading = false;
        if (apiResponse.status === 204) {
          return true;
        }else {
          this.errorMessage = "Une erreur s'est produite";
          return false;
        }
      }catch(e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return false;
      }
    },

  }
})
