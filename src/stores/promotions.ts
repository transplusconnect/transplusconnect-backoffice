import { defineStore } from 'pinia'
import type {Promotion} from "@/models/promotion.ts";
import axios from "axios";

export const usePromotionStore = defineStore('promotions',{
  state(){
    return {
      promotions: null as Promotion[]|null,
      loading:false,
      errorMessage:null as string|null,
    }
  },

  actions:{
    async getPromotions():Promise<void>{
      this.loading = true;
      this.errorMessage = null
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/promotions');
        this.loading = false;
        if(apiResponse.status === 200){
          this.promotions = apiResponse.data.data;
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer";
        this.loading = false;
        return Promise.reject();
      }
    },

    async createPromotion(code:string,discount:number,available_usage?:number,start?:string,end?:string,):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query:{[key:string]:string|number} = {
          code:code,
          discount:discount,
        }
        if (available_usage)query.available_usage=available_usage;
        if (start)query.start_date=start;
        if (end)query.end_date=end;

        const apiResponse = await axios.post('/promotions',query);
        this.loading=false;
        if(apiResponse.status === 201){
          return true;
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return false;
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer";
        this.loading = false;
        return false;
      }
    },

    async checkAvailablePromotionCode(code:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get(`/promotions/check/${code}`);
        this.loading=false;
        if(apiResponse.status === 200){
          return true
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return false;
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer";
        this.loading = false;
        return false;
      }
    },

    async updatePromotion(id:number,code:string,discount:number,status:string,available_usage?:number,start?:string,end?:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query:{[key:string]:string|number} = {
          code:code,
          discount:discount,
          status:status,
        }
        if (available_usage)query.available_usage=available_usage;
        if (start)query.start_date=start;
        if (end)query.end_date=end;
        const apiResponse = await axios.put(`/promotions/${id}`,query);
        this.loading=false;
        if(apiResponse.status === 200){
          return true
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return false;
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer";
        this.loading = false;
        return false;
      }
    },

    async delete(id:number):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.delete(`/promotions/${id}`);
        if(apiResponse.status === 204){
          return true
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return false;
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer";
        this.loading = false;
        return false;
      }
    }
  }
})
