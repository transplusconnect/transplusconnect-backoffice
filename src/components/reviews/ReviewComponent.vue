<script setup lang="ts">

import DashboardShell from '@/components/utils/DashboardShell.vue'
import PageHeader from '@/components/utils/PageHeader.vue'
import FilterBar from '@/components/utils/FilterBar.vue'
import DataTable from '@/components/utils/DataTable.vue'
import { computed, h, onMounted, ref, watch } from 'vue'
import RatingsComponent from '@/components/reviews/RatingsComponent.vue'
import CommentPreview from '@/components/reviews/CommentPreview.vue'
import { useReviewStore } from '@/stores/reviews.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import type { Review } from '@/models/review.ts'
import ReviewDetailDialog from '@/components/reviews/ReviewDetailDialog.vue'

const filter = [
  {
    label: "Note",
    options: [
      { value: "all", label: "Toutes les Notes" },
      { value: "5", label: "5 Étoiles" },
      { value: "4", label: "4 Étoiles" },
      { value: "3", label: "3 Étoiles" },
      { value: "2", label: "2 Étoiles" },
      { value: "1", label: "1 Étoile" },
    ],
    defaultValue: "all",
  },
]

const columns = [
  { key: "reviewer", label: "Évaluateur" },
  {
    key: "rating",
    label: "Note",
    component:({value})=>h(RatingsComponent,{rating:value})
  },
  {
    key: "comment",
    label: "Aperçu du Commentaire",
    component:({value})=>h(CommentPreview,{comment:value}),
  },
  {
    key: "order",
    label: "Commande",
  },
  { key: "date", label: "Date" },

  {
    key: "actions",
    label: "Actions",
    component:({value})=>h(ReviewDetailDialog,{review:value}),
  },
]

const reviewStore = useReviewStore();

const errorMessage = ref<string>('');
const showErrorMessage = ref(false);
const reviews = ref<Review[]>();
const searchQuery = ref<string>();
const starFilter = ref<number>();

const getReviews = async () =>{
showErrorMessage.value = false;
reviews.value = await reviewStore.getReviews();
}

const searchReviews = async () =>{
showErrorMessage.value = false;
reviews.value = await reviewStore.search(searchQuery.value,starFilter.value);
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

  return `${day}-${month}-${year}`;
}


const reviewData = computed(()=>{
if (reviews.value){
  let data = [];
  reviews.value.forEach(review=>{
    data.push({
      reviewer: review.user?`${review.user.first_name} ${review.user.last_name}`:'_',
      rating: review.rating,
      comment: review.content.length>46?review.content.slice(0,45)+'...':review.content,
      date: review.created_at?formatDate(review.created_at.toString()):'_',
      order:review.order?review.order.code:'_',
      actions:review,
    })
  });
  return data;
}
return [];
})

onMounted(async ()=>{
await getReviews();
})

watch(()=>reviewStore.errorMessage,(newMessage) => {
if (newMessage) {
  errorMessage.value = newMessage;
  showErrorMessage.value = true;
}
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <dashboard-shell>
    <PageHeader title="Commentaires & Évaluations" />

    <FilterBar
      searchPlaceholder="Rechercher des avis..."
      :filters="filter"
      :show-filter-button="true"
      :show-dates="false"
      @search="value =>searchQuery=value "
      @filter-change="value => starFilter=Number(value)"
      @reset="getReviews"
      @submit="searchReviews"
    />

    <DataTable :columns="columns" :data="reviewData" />
  </dashboard-shell>
</template>

<style scoped>

</style>
