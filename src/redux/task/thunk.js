import { createAsyncThunk } from "@reduxjs/toolkit";
import { v4 as uuid } from "uuid";
import axios from "axios";

const API_URL = "https://6928afa6b35b4ffc50169415.mockapi.io/idk";

export const getTodos = createAsyncThunk("todos/getTodos", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

export const addTodo = createAsyncThunk("todos/addTodo", async (text) => {
  const res = await axios.post(API_URL, { id: uuid(), text, done: false });
  return res.data;
});

export const toggleTodo = createAsyncThunk("todos/toggleTodo", async (todo) => {
  const res = await axios.put(`${ API_URL }/${ todo.id }`, { ...todo, done: !todo.done });
  return res.data;
});

export const removeTodo = createAsyncThunk("todos/removeTodo", async (id) => {
  await axios.delete(`${ API_URL }/${ id }`);
  return id;
});