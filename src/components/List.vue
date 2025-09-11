<script setup>
import IndividualList from "./micro-components/IndividualList.vue";
import useTask from "../composables/useTask";

const { task, createItem } = useTask();

const length = Object.keys(task).length + 5;
const handleAddClick = () => {
  createItem();
};
</script>

<template>
  <div class="flex flex-wrap items-start gap-[32px]">
    <IndividualList
      v-for="(value, id) in task"
      :key="id"
      :id="id"
      :title="value.listTitle"
      :desc="value.description"
      :listItems="value.items"
      :zIndexValue="length--"
    />
    <div
      @click="handleAddClick"
      class="cursor-pointer max-sm:w-full relative z-[1] flex gap-[8px] bg-[#ffffff66] cursor-pointer items-center pl-[20px] w-[280px] h-[50px] backdrop-blur-[5px] rounded-[13px]"
    >
      <p class="text-[28px] leading-[18px] h-[24px]">+</p>
      <p class="text-[16px] font-semibold">Add another list</p>
    </div>
  </div>
</template>

<style scoped></style>
