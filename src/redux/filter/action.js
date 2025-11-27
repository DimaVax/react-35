import {createAction} from "@reduxjs/toolkit";

export const FILTER_TASKS = "FILTER_TASKS";


export const filterTasks = createAction(FILTER_TASKS);