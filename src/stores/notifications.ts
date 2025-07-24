import { defineStore } from 'pinia'
import axios from 'axios'

export const useNotificationStore = defineStore('notifications', {
  state(){
    return {
      loading: false,
      errorMessage: null as string | null,
    }
  },
  actions: {
    async createNotification(title:string,message:string,userType?:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null
      try {
        const query:{[key:string]:string} = {
          title:title,
          message:message,
        }
        if (userType)query.user_type=userType;
        const apiResponse = await axios.post('notifications/batch',query);
        if (apiResponse.status === 200){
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
