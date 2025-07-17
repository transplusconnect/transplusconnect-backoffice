<script setup lang="ts">

import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import {ref, watch} from 'vue'
import * as z from 'zod'
import DefaultFormInput from "@/components/utils/DefaultFormInput.vue";
import DefaultButton from "@/components/utils/DefaultButton.vue";
import {useUserStore} from "@/stores/user.ts";
import {useRouter} from "vue-router";
import ErrorMessageToast from "@/components/utils/ErrorMessageToast.vue";
import { Eye, EyeOff, Mail } from 'lucide-vue-next'

const userStore = useUserStore();
const router = useRouter();
const errorMessage = ref<string>("");
const showErrorMessage = ref<boolean>(false);
const title = ref<string>();
const loading = ref<boolean>()

const formSchema = toTypedSchema(z.object({
  email: z.string().email("Veuillez entre une  addresse mail valide"),
  password: z.string().min(6,"Le mot de passe doit contenir au moins 6 charatères"),
}))

const { handleSubmit } = useForm({
  validationSchema: formSchema,
})

const login = handleSubmit(async (values) => {
  errorMessage.value = "";
  showErrorMessage.value = false;
  if(await userStore.login(values.email,values.password)){
    await router.push('/');
  }else{
    if(userStore.errorMessage){
      showErrorMessage.value = true;
      errorMessage.value = userStore.errorMessage;
    }
  }
})

watch(()=>userStore.errorMessage,(newMessage)=>{
  if(newMessage){
    errorMessage.value=newMessage;
  }
})

watch(()=>userStore.loading,(newLoading)=>{
  loading.value=newLoading;
})

</script>

<template>
  <error-message-toast :title="title" :message="errorMessage" :show-toast="showErrorMessage"/>
  <div class="bg-neutral-900 h-screen w-full flex items-center justify-center">
    <div class="relative flex justify-center items-center rounded-full border-none h-[555px] w-[555px] bg-[radial-gradient(at_50%_50%,_#FF7300,_rgba(255,48,87,0)_60%,_#18181B)]"></div>
    <div class=" absolute w-full flex flex-col items-center" >
      <div class="font-heading font-extrabold italic text-main text-heading3 mb-6">TransplusConnect</div>
      <div class="font-heading self-center font-600 text-heading6 mb-10">Dashboard</div>
      <form class=" bg-neutral-800 w-2/5 p-6 rounded-lg flex flex-col items-center space-y-6" @submit="login">

        <DefaultFormInput
          name="email"
          label="Email"
          placeholder="johnDoa@mail.com"
          type="text"
          :icon="{
            name:Mail
          }"
        />

        <default-form-input
          name="password"
          label="Mot de passe"
          placeholder="••••••••••••••••"
          :icon="{
            name:Eye
          }"
          :password="{
            hiddenPasswordIcon:{
              name:EyeOff
            }
          }"
        />

        <default-button state="double" text="Se connecter" type="submit" :loading="loading"/>
      </form>
    </div>
  </div>
</template>

<style scoped>

</style>
