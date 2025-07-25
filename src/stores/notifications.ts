import { defineStore } from 'pinia'
import axios from 'axios'
import type {Notification} from '@/models/notification.ts'

export const useNotificationStore = defineStore('notifications', {
  state(){
    return {
      notifications: null as Notification[]| null,
      loading: false,
      errorMessage: null as string | null,
    }
  },
  actions: {
    async createNotification(title:string,message:string,userType?:string):Promise<boolean>{
      this.loading=true;
      this.errorMessage = null;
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
    },

    async fetchNotifications():Promise<void>{
      this.loading=true;
      this.errorMessage = null;
      try {
        const  apiResponse = await axios.get('notifications/all' )
        if (apiResponse.status === 200){
          this.notifications = apiResponse.data.data
        }else{
          this.errorMessage = "Une erreur est survenue, veuillez réessayer";
          return Promise.reject();
        }
      }catch (e){
        this.errorMessage = "Une erreur est survenue, veuillez réessayer";
        this.loading = false;
        return Promise.reject();
      }
    }
  }
})
