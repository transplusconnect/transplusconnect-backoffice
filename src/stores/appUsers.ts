import { defineStore } from 'pinia'
import type { AppUser } from '@/models/appUser.ts'
import axios from 'axios'
import type { Order } from '@/models/order.ts'
import type { CreateAppUser } from '@/models/CreateAppUser.ts'

export const useAppUserStore = defineStore('appUserStore', {
  state(){
    return {
      loading: true,
      errorMessage: null as string | null,
    }
},

  actions: {
    async getUsers():Promise<AppUser[]> {
      this.loading = true;
      try {
        const apiResponse = await  axios.get('/clients');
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

    async searchUser(search: string): Promise<AppUser[]> {
      this.loading = true;
      try {
        const query = {
          search:search,
          type:"Client"
        }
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

    async create(request:CreateAppUser):Promise<boolean>{
      this.loading = true;
      try {
        const apiResponse = await  axios.post(`/user`, request);
        this.loading = false;
        if (apiResponse.status === 200) {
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
    }
  }
})
