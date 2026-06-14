import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo } from './js/Actions/actions.jsx';
import './App.css';

export default function App() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const handleToggleComplete = (id) => {
    dispatch(toggleTodo(id));
  };
  const handleDeleteTodo = (id, e) => {
    e.stopPropagation();
    dispatch(deleteTodo(id));
  };
  const handleAddTodo = () => {
    const newTodo = {
      id: Date.now(),
      text: newTaskText,
      completed: false
    };

    dispatch(addTodo(newTodo));
    setNewTaskText('');
    setIsAdding(false);
  };
  return (
    <div className="app-container">
      <div className="todo-card">
        <div className="header">
          <h1>TO-DO LIST</h1>
          <button className="edit-btn" onClick={() => setIsAdding(!isAdding)}>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
        </div>

        {isAdding && (
          <div className="add-todo-container">
            <input 
              type="text"
              placeholder="Écrivez votre tâche..."
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              autoFocus
            />
            <button className="add-btn" onClick={handleAddTodo}>Ajouter</button>
          </div>
        )}
        <div className="todo-list">
          {todos.map(todo => (
            <div 
              key={todo.id} 
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
              onClick={() => handleToggleComplete(todo.id)}
            >
              <div className="delete-btn" onClick={(e) => handleDeleteTodo(todo.id, e)}>
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </div>
              <span className="todo-text">{todo.text}</span>
            </div>
          ))}
          {todos.length === 0 && (
            <div className="empty-message">Aucune tâche pour le moment.</div>
          )}
        </div>

      </div>
    </div>
  );
}