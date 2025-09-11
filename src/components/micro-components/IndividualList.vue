<script setup>
import { ref } from "vue";
import useTask from "../../composables/useTask";
import More from "../../assets/more.svg";
import DetailedTask from "./DetailedTask.vue";

const props = defineProps({
  title: String,
  id: String,
  desc: String,
  listItems: Array,
  zIndexValue: Number,
});

const inputTitle = ref(props.title);
const idValue = ref(props.id);
const listItemsArray = ref(props.listItems);
const title = ref("");
const desc = ref(props.desc);
const settingOpen = ref(false);
const atFocus = ref("");
const detailedTaskId = ref(null);

const {
  addItem,
  addDescription,
  deleteItem,
  addNewListItem,
  addNewItem,
  deleteListItem,
} = useTask();

const handleTitleSubmit = () => {
  if (title.value.trim()) {
    addItem(idValue.value, title.value.trim());
  }
};
const handleAddNewItem = (index) => {
  addNewListItem(idValue.value, index, listItemsArray.value[index]);
};
const handleDescSubmit = () => {
  if (desc.value.trim()) {
    addDescription(idValue.value, desc.value.trim());
  }
};
const handleDeleteItem = (index) => {
  deleteListItem(idValue.value, index);
};
const deleteList = (idValue) => {
  deleteItem(idValue);
};
</script>

<template>
  <div
    class="bg-[#121212] h-auto relative p-[10px] w-[280px] max-sm:w-full backdrop-blur-[5px] rounded-[13px]"
    :style="{ zIndex: props.zIndexValue }"
  >
    <div v-if="inputTitle">
      <div class="flex h-auto relative justify-between items-center mb-[20px]">
        <p class="text-[#ffffff90] pl-[8px]">{{ inputTitle }}</p>
        <div class="flex gap-[8px] items-center">
          <svg
            @click="detailedTaskId = idValue"
            class="opacity-40 hover:opacity-70 transition-all cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#EFEFEF"
          >
            <path
              d="M240-240v-240h72v168h168v72H240Zm408-240v-168H480v-72h240v240h-72Z"
            />
          </svg>
          <img
            @click="settingOpen = !settingOpen"
            :src="More"
            class="invert cursor-pointer opacity-40 hover:opacity-70 transition-all"
            alt=""
          />
        </div>
        <div
          v-if="settingOpen"
          class="absolute bg-[#fff] text-[black] rounded-[7px] w-[240px] cursor-pointer z-[15] right-[-10px] top-[25px] px-[20px] py-[10px] white"
        >
          <ul>
            <li @click="deleteList(idValue)">Delete List</li>
          </ul>
        </div>
        <DetailedTask
          @closeModal="detailedTaskId = ''"
          v-if="idValue === detailedTaskId"
          :id="detailedTaskId"
          :title="inputTitle"
          :desc="desc"
          :listItems="listItemsArray"
        />
      </div>
      <form @submit="handleDescSubmit">
        <input
          type="text"
          v-model="desc"
          class="w-full focus:h-[38px] h-[32px] transition-all focus:outline-[#00BDFE] focus:outline-[1px] text-[#ffffff66] bg-[#393d3d66] pl-[12px] py-[4px] rounded-[7px]"
          placeholder="enter description here"
          name=""
          id=""
        />
      </form>
      <div v-for="(item, index) in listItemsArray" :key="index">
        <form
          class="mt-[10px] relative"
          @submit="() => handleAddNewItem(index)"
        >
          <input
            type="text"
            @focusin="atFocus = index"
            @focusout="atFocus = ''"
            placeholder="Enter a title or paste a link"
            class="w-full focus:h-[38px] h-[32px] transition-all focus:outline-[#00BDFE] focus:outline-[1px] text-[#ffffff66] bg-[#393d3d66] pl-[12px] py-[4px] rounded-[7px]"
            v-model="listItemsArray[index]"
          />
          <svg
            v-if="atFocus === index"
            @mousedown.prevent="handleDeleteItem(index)"
            class="absolute top-[10px] hover:opacity-70 transition-all cursor-pointer right-[8px] opacity-40"
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#EFEFEF"
          >
            <path
              d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
            />
          </svg>
        </form>
      </div>
    </div>
    <form v-else @submit="handleTitleSubmit" action="">
      <div class="flex h-auto relative justify-between items-center mb-[20px]">
        <p class="text-[#ffffff90] pl-[8px]"></p>
        <div class="flex gap-[8px] items-center">
          <svg
            @click="detailedTaskId = idValue"
            class="opacity-40 hover:opacity-70 transition-all cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#EFEFEF"
          >
            <path
              d="M240-240v-240h72v168h168v72H240Zm408-240v-168H480v-72h240v240h-72Z"
            />
          </svg>
          <img
            @click="settingOpen = !settingOpen"
            :src="More"
            class="invert cursor-pointer opacity-40 hover:opacity-70 transition-all"
            alt=""
          />
        </div>
        <div
          v-if="settingOpen"
          class="absolute bg-[white] text-black rounded-[7px] w-[240px] cursor-pointer z-[15] right-[-10px] top-[25px] px-[20px] py-[10px] white"
        >
          <ul>
            <li @click="deleteList(idValue)">Delete List</li>
          </ul>
        </div>
        <DetailedTask
          @closeModal="detailedTaskId = ''"
          v-if="idValue === detailedTaskId"
          :id="detailedTaskId"
          :title="inputTitle"
          :desc="desc"
          :listItems="listItemsArray"
        />
      </div>
      <input
        v-model="title"
        type="text"
        maxlength="30"
        class="w-full focus:h-[38px] h-[32px] transition-all focus:outline-[#00BDFE] focus:outline-[1px] text-[#ffffff66] bg-[#393d3d66] pl-[12px] py-[4px] rounded-[7px]"
        placeholder="Enter title here"
      />
    </form>
    <button
      @click="addNewItem(idValue)"
      class="bg-[#00BDFE] cursor-pointer text-black font-semibold px-[10px] rounded-[3px] mt-[20px] py-[5px]"
    >
      Add Card
    </button>
  </div>
</template>
