import { defineStore } from 'pinia'
import type { Payment } from '@/models/payment.ts'
import axios from 'axios'
import type { Payout } from '@/models/payout.ts'

export const usePaymentStore = defineStore('payments', {
  state() {
    return {
      loading: false,
      errorMessage: null as string |null,
    }
  },

  actions: {
    async getPayments() : Promise<Payment[]> {
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/payments')
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data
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

    async getPayouts(): Promise<Payout[]> {
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/payments/payouts')
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data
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

    async searchPayouts(term:string, start?:string, end?:string): Promise<Payout[]> {
      this.loading = true;
      this.errorMessage = null
      try {
        const query:{search:string, start_date?:string, end_date?:string} = {
          search:term,
        }
        if (start) query.start_date = start;
        if (end) query.end_date = end;
        const apiResponse = await axios.get('/payments/payouts/search', {params: query});
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data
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

    async searchPayments(term:string, type?:'pending'|'paid'|'failed', start?:string, end?:string): Promise<Payment[]> {
      this.loading = true;
      this.errorMessage = null
      try {
        const query:{search:string,type?:'pending'|'paid'|'failed' ,start_date?:string, end_date?:string} = {
          search:term
        }
        if (start) query.start_date = start;
        if (end) query.end_date = end;
        if (type) query.type = type;
        const apiResponse = await axios.get('/payments/search', {params: query});
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data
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

    async payout(user_id:string, amount:number):Promise<boolean>{
      this.loading = true;
      try {
        const apiResponse = await axios.post(`/payments/payout`, {user_id:user_id, amount:amount});
        this.loading = false;
        if (apiResponse.status === 200) {
          return true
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

    async refund(id:string):Promise<boolean>{
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.post(`/payments/refund/${id}`);
        this.loading = false;
        if (apiResponse.status === 200) {
          return true
        }else {
          this.errorMessage = "Une erreur est survenue, veuillez réessayer "
          return false
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer"
        this.loading = false;
        return false
      }
    }
  }
})
