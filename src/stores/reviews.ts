import {defineStore} from "pinia";
import type {Review} from "@/models/review.ts";
import axios from "axios";

export const useReviewStore = defineStore('reviews', {
  state(){
    return {
      loading:true,
      errorMessage:null as string|null,
    }
  },

  actions:{
    async getReviews():Promise<Review[]>{
      this.loading=true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/reviews');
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

    async search(term?:string,stars?:number,start?:string, end?:string):Promise<Review[]>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query :{[key:string]:string|number} = {
          user_type:'Client'
        }
        if(term) query.search=term;
        if (stars)query.stars=stars;
        if(start) query.start_date=start;
        if(end) query.end_date=end;

        const apiResponse = await axios.get('/reviews/search',{params:query});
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
    }
  }
})
