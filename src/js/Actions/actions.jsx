import { ADD_TODO, TOGGLE_TODO, DELETE_TODO } from "../Constants/actions-types.jsx";

export const addTodo = (newTodo) => ({
    type: ADD_TODO,
    payload: newTodo
});

export const toggleTodo = (id) => ({
    type: TOGGLE_TODO,
    payload: id
});

export const deleteTodo = (id) => ({
    type: DELETE_TODO,
    payload: id
});