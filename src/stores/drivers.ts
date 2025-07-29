import { defineStore } from 'pinia'

import axios from 'axios'
import type { Driver } from '@/models/driver.ts'

export const useDriverStore = defineStore('drivers', {
  state() {
    return {
      pendingRequest:null as Driver[] | null,
      loading: false,
      errorMessage: null as string | null,
    }
  },

  actions: {
    async getDrivers():Promise<Driver[]>{
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get('/transporters');
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else{
          this.errorMessage = "Something went wrong";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Something went wrong";
        this.loading = false;
        return Promise.reject();
      }
    },

    async getValidationRequest():Promise<Driver[]>{
      this.loading = true;
      this.errorMessage = null
      const drivers=  await this.getDrivers();
      if (this.errorMessage) {
        return Promise.reject();
      }
      const validationRequests = drivers.filter(driver=>(driver.is_account_validated == 0));
      if (validationRequests.length == 0){
        return Promise.reject();
      }
      return validationRequests;
    },

    async getDriver(id:string):Promise<Driver>{
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get(`/transporters/${id}`);
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        }else {
          this.errorMessage = "Something went wrong";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Something went wrong";
        this.loading = false;
        return Promise.reject();
      }
    },

    async search(term:string):Promise<Driver[]>{
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get(`/transporters/search`,{params:{search:term}});
        this.loading = false;
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        } else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async getUserDriver(id:string):Promise<Driver>{
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.get(`/users/${id}/transporter`,);
        if (apiResponse.status === 200) {
          return apiResponse.data.data;
        } else {
          this.errorMessage = "Une erreur s'est produite";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur s'est produite";
        this.loading = false;
        return Promise.reject();
      }
    },

    async rejectSubmission(id:string,comment:string):Promise<boolean> {
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.patch(`/transporters/${id}/deactivate`, {reason:comment});
        this.loading = false;
        if (apiResponse.status === 200) {
          return true;
        }else {
          this.errorMessage = "Echec de l'opération, veuillez réessayer";
          return false
        }
      }catch (e){
        this.errorMessage = "Echec de l'opération, veuillez réessayer";
        this.loading = false;
        return false
      }
    },

    async acceptSubmission(id:string):Promise<boolean> {
      this.loading = true;
      this.errorMessage = null
      try {
        const apiResponse = await axios.post(`/transporters/${id}/validate`, {id:id});
        this.loading = false;
        if (apiResponse.status === 200) {
          return true;
        }else{
          this.errorMessage = "Echec de l'opération, veuillez réessayer";
          return false;
        }
      }catch (e){
        this.errorMessage = "Echec de l'opération, veuillez réessayer";
        this.loading = false;
        return false
      }
    },

  }
})
