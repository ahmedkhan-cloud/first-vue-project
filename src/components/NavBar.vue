<script setup>
import { computed, ref } from "vue";
import { useStore } from "vuex";
import sun from "../assets/sun.png";
import moon from "../assets/full-moon.png";

const store = useStore();
const currentTheme = computed(() => store.getters.currentTheme);
const image = ref(localStorage.getItem('theme') === "light" ? sun : moon);

const toggleTheme = () => {
  store.dispatch("toggleTheme");
  image.value = localStorage.getItem('theme') === "light" ? sun : moon;
};
</script>

<template>
  <nav
    class="px-[80px] z-[9999] max-md:px-[40px] max-sm:px-[20px] py-[20px] z-[2] fixed w-full backdrop-blur-[20px] shadow-[0px_0px_10px_#00000033] flex justify-between items-center"
  >
    <h1 class="text-[32px] max-sm:text-[24px] italic font-bold">Logo</h1>
    <button
      class="border-[1px] w-[60px] cursor-pointer rounded-[50px] px-[3px] flex items-center h-[30px]"
      @click="toggleTheme"
    >
      <div :class="['rounded-[50%]', currentTheme]">
        <img :src="image" class="w-[24px]" alt="" />
      </div>
    </button>
  </nav>
</template>

<style scoped>
.light {
  transform: translateX(0px);
}
.dark {
  transform: translateX(27px);
}
.light,
.dark {
  transition: transform 0.3s ease;
}
</style>
