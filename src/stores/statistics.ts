import { defineStore } from 'pinia'
import axios from 'axios'
import type { FrequencyStats, PercentageStats, Statistics } from '@/models/statistics.ts'

export const useStatsStore = defineStore('stats', {
  state(){
    return {
      loading:false,
      errorMessage:null as string | null,
    }
  },

  actions:{
    async getStats() :Promise<Statistics>{
      this.loading  = true;
      this.errorMessage = null
      try {
        const apiResponse = await  axios.get('stats');
        this.loading  = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else {
          this.errorMessage = "Une erreur est survenue.";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue.";
        this.loading = false;
        return Promise.reject();
      }
    },

    async getOrderFrequency(frequency?:'monthly'|'weekly'|'today'):Promise<FrequencyStats[]>{
      this.loading  = true;
      this.errorMessage = null
      try {
        const query = {
          period:frequency ?? 'monthly',
        };
        const apiResponse = await  axios.get('stats/order-frequency',{params:query});
        this.loading  = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else {
          this.errorMessage = "Une erreur est survenue.";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue.";
        this.loading = false;
        return Promise.reject();
      }
    },

    async getInsuranceUsagePercentage(frequency?:'monthly'|'weekly'|'today'):Promise<PercentageStats>{
      this.loading  = true;
      this.errorMessage = null
      try {
        const query = {
          period:frequency ?? 'monthly'
        };
        const apiResponse = await  axios.get('stats/insurance-usage-percentage',{params:query});
        this.loading  = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else {
          this.errorMessage = "Une erreur est survenue.";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue.";
        this.loading = false;
        return Promise.reject();
      }
    }
  }
})
