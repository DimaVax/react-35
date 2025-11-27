
import {createReducer} from "@reduxjs/toolkit";
import {addTask, toggleTask, removeTask} from "./action";

const initalState = [
  { id: Date.now(), text: "Task1", done: false }
];


export const taskReducer = createReducer(initalState, (builder) => {
  builder.addCase(addTask, (state, action) => {
    state.push(action.payload);
  }).addCase(toggleTask, (state, action) => {
    return [...state].map(task => {
      if (task.id === action.payload) {
        return action.payload;
      } else {
        return task;
      }
    });
  }).addCase(removeTask, (state, action) => {
    return [...state].filter(task => task.id !== action.payload);
  });
});