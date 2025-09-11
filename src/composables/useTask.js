import { reactive, watch } from "vue";

let savedTasks = {};
try {
  savedTasks = JSON.parse(localStorage.getItem("list")) || {};
} catch (e) {
  console.error("Failed to parse task list from localStorage", e);
}

const task = reactive(savedTasks);

watch(
  task,
  (newVal) => {
    localStorage.setItem("list", JSON.stringify(newVal));
  },
  { deep: true }
);

const createItem = () => {
  const id = crypto.randomUUID();
  task[id] = { id };
};
const addItem = (id, title) => {
  if (task[id]) {
    task[id] = reactive({
      id,
      listTitle: title,
      description: "",
      items: [""],
    });
  } else {
    task[id] = { id, listTitle: title };
  }
};
const addDescription = (id, desc) => {
  if (task[id]) {
    task[id].description = desc;
  } else {
    task[id] = { id, description: desc };
  }
};
const deleteItem = (id) => {
  if (task[id]) {
    delete task[id];
  }
};
const addNewListItem = (id, index, item) => {
  if (task[id].items[index]) {
    task[id].items.splice(index, 1, item);
  } else {
    task[id].items[index] = "";
  }
};
const addNewItem = (id) => {
  task[id].items.push("");
};
const deleteListItem = (id, index) => {
  task[id].items.splice(index, 1);
};
export default function useTask() {
  return {
    task,
    createItem,
    addDescription,
    addItem,
    deleteItem,
    addNewListItem,
    addNewItem,
    deleteListItem,
  };
}
