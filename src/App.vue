<script setup>
import MainTemplate from "./templates/MainTemplate.vue";
import { useStore } from "vuex";
import { computed } from "vue";

const store = useStore();
const theme = computed(() => store.getters.currentTheme);
</script>

<template>
  <div :class="[theme, 'transition-all']">
    <MainTemplate>
      <router-view />
    </MainTemplate>
  </div>
</template>

<style scoped>
.dark {
  color: #ececec;
  background-image: url("./assets/bg-2.jpg") !important;
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 100vh;
}
.light {
  color: black;
  background-image: url("./assets/bg.jpg") !important;
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 100vh;
}
</style>
