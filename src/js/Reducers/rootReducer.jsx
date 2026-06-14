import { ADD_TODO, TOGGLE_TODO, DELETE_TODO } from '../Constants/actions-types.jsx';

const initialState = {
    todos: [
        { id: 1, text: 'Make A Folder Containing All My Frameworks', completed: false },
        { id: 2, text: 'Check Trello', completed: false },
        { id: 3, text: 'Add Calculator Features To Trello', completed: false },
        { id: 4, text: 'Go On With Github', completed: false },
        { id: 5, text: 'Go On With Google Fonts', completed: false }
    ]
};

function rootReducer(state = initialState, action) {
    switch(action.type) {
        case ADD_TODO:
            return {
                ...state,
                todos: [action.payload, ...state.todos]
            };
        case TOGGLE_TODO:
            return {
                ...state,
                todos: state.todos.map(todo =>
                    todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
                )
            };
        case DELETE_TODO:
            return {
                ...state,
                todos: state.todos.filter(todo => todo.id !== action.payload)
            };
        default:
            return state;
    }
}

export default rootReducer;