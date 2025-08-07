import { defineStore } from 'pinia'
import axios from 'axios'
import type { Order } from '@/models/order.ts'

export const  useOrderStore = defineStore('orders', {
  state(){
    return {
      loading: false,
      errorMessage:null as string | null,
    }
  },

  actions:{
    async getOrders(): Promise<Order[]>{
      this.loading = true
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/orders');
        this.loading = false
        if(apiResponse.status === 200){
          return apiResponse.data.data;
        }else {
          this.errorMessage = "Une erreur est survenue, veuillez réessayer ";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer ";
        return Promise.reject();
      }
    },

    async searchOrder(term?:string,status?:string, start?:string, end?:string):Promise<Order[]>{
      this.loading = true;
      this.errorMessage = null
      try {
        const query : {[key:string]:string} = {};
        if (term) query.search = term;
        if (status) query.status = status;
        if (end) query.end_date = end;
        if (start) query.start_date = start;
        const apiResponse = await axios.get('/orders/search',{params:query});
        if(apiResponse.status === 200){
          return apiResponse.data.data;
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillz réessayer ";
        return Promise.reject();
      }
    },

    async getOrder(id:string):Promise<Order>{
      this.loading = true;
      this.errorMessage = null
      console.log(id)
      try {
        const apiResponse = await axios.get(`/orders/${id}`);
        this.loading = false
        if(apiResponse.status === 200){
          return apiResponse.data.data;
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillz réessayer ";
        return Promise.reject();
      }
    }
  }
})
