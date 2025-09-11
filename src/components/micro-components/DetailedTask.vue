<script setup>
import { onMounted, ref } from "vue";
import useTask from "../../composables/useTask";

const props = defineProps({
  title: String,
  id: String,
  desc: String,
  listItems: Array,
});

const emit = defineEmits(["closeModal"]);

const inputTitle = ref(props.title || "");
const idValue = ref(props.id);
const listItemsArray = ref(props.listItems);
const desc = ref(props.desc);
const atFocus = ref("");

onMounted(() => {
  console.log(inputTitle.value);
});
const {
  addItem,
  addDescription,
  deleteItem,
  addNewListItem,
  addNewItem,
  deleteListItem,
} = useTask();

const handleTitleSubmit = () => {
  if (inputTitle.value.trim()) {
    addItem(idValue.value, inputTitle.value.trim());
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
const handleEmitEvent = () => {
  emit("closeModal");
};
const isOpen = ref(props.id);
</script>

<template>
  <teleport to="body">
    <div
      class="bg-black z-[999999] opacity-40 fixed top-0 left-0 w-full h-[100vh]"
    ></div>
    <section
      class="w-[80%] max-md:w-[90%] max-md:left-[5%] max-md:h-[90vh] max-md:top-[5vh] flex gap-[0px] h-[80vh] overflow-scroll fixed top-[10vh] p-[70px] max-md:p-[30px] z-[9999999] cursor-pointer rounded-[35px] left-[10%] bg-[#121212]"
    >
      <svg
        @click="handleEmitEvent"
        class="fixed max-md:right-[calc(5%+30px)] max-md:top-[calc(5vh+30px)] right-[calc(10%+30px)] top-[calc(10vh+30px)] opacity-40 hover:opacity-70 transition-all"
        xmlns="http://www.w3.org/2000/svg"
        height="35px"
        viewBox="0 -960 960 960"
        width="35px"
        fill="#EFEFEF"
      >
        <path
          d="m291-240-51-51 189-189-189-189 51-51 189 189 189-189 51 51-189 189 189 189-51 51-189-189-189 189Z"
        />
      </svg>
      <div class="w-[70%] border-r-[1px] max-md:w-[90%] max-sm:w-full max-md:border-0 max-sm:pr-0 max-sm:pt-[20px] pr-[30px] border-[#fefefe33]">
        <form @submit.prevent="handleTitleSubmit" action="">
          <label for="" class="text-[#fefefe] opacity-70 italic">Title</label>
          <input
            v-model="inputTitle"
            type="text"
            maxlength="30"
            class="w-full focus:h-[38px] h-[32px] mt-[4px] transition-all focus:outline-[#00BDFE] focus:outline-[1px] text-[#ffffff66] bg-[#393d3d66] pl-[12px] py-[4px] rounded-[7px]"
            placeholder="Enter title here"
          />
        </form>
        <form class="flex flex-col mt-[12px]" v-if="inputTitle !== ''">
          <label for="" class="text-[#fefefe] opacity-70 italic"
            >Description</label
          >
          <textarea
            type="text"
            v-model="desc"
            @focusout="handleDescSubmit"
            class="resize-none mt-[4px] mb-[24px] w-[80%] max-md:w-[90%] h-[80px] transition-all focus:outline-[#00BDFE] focus:outline-[1px] text-[#ffffff66] bg-[#393d3d66] pl-[12px] py-[4px] rounded-[7px]"
            placeholder="enter description here"
            name=""
            id=""
          ></textarea>
        </form>
        <label v-if="listItemsArray" for="" class="text-[#fefefe] opacity-70 italic"
          >List items</label
        >
        <div class="flex mt-[4px] flex-wrap w-[80%] max-md:w-[100%] gap-[12px]">
          <form
            class="relative"
            v-for="(item, index) in listItemsArray"
            :key="index"
            @submit.prevent="() => handleAddNewItem(index)"
          >
            <input
              type="text"
              @focusin="atFocus = index"
              @focusout="atFocus = ''"
              placeholder="Enter a title or paste a link"
              class="w-[240px] max-sm:w-full focus:h-[38px] h-[32px] transition-all focus:outline-[#00BDFE] focus:outline-[1px] text-[#ffffff66] bg-[#393d3d66] pl-[12px] py-[4px] rounded-[7px]"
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
        <div class="pb-[70px]">
          <button
            @click="addNewItem(idValue)"
            class="bg-[#00BDFE] cursor-pointer text-black font-semibold px-[10px] rounded-[3px] mt-[20px] py-[5px]"
          >
            Add Card
          </button>
          <button
            @click="deleteItem(idValue)"
            class="bg-[tomato] ml-[20px] cursor-pointer text-black font-semibold px-[10px] rounded-[3px] mt-[20px] py-[5px]"
          >
            Delete Task
          </button>
        </div>
      </div>
    </section>
  </teleport>
</template>

<style scoped></style>
