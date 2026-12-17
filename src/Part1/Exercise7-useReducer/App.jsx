import React,{ useState , useReducer }  from 'react'
import './App.css'

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      return [...state, action.payload];
      case 'DELETE':
      return state.filter((task) => task.id !== action.payload);
      case 'EDIT':
      return state.map((task) => (task.id === action.payload.id ? action.payload : task));
      case 'COMPLETE':
      return state.map((task) => (task.id === action.payload ? { ...task,completed: !task.completed } : task));
    default:
      return state;
  }
};

const App = () => {
  const [taskText, setTaskText] = useState('')
  const [editId, setEditId] = useState(null)
const [tasks, dispatch] = useReducer(taskReducer, []);
  return (
    <div className="App">
      <div className="task-manager">
        <h1>Task Manager</h1>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button className="btn" onClick={() => {
        if (taskText.trim() !== '') {
             if(editId !== null) {
            dispatch({ type: 'EDIT', payload: { id: editId, text: taskText, completed: tasks.find(task => task.id === editId).completed } });
            setEditId(null);
          }else{
            dispatch({ type: 'ADD', payload: { id: Date.now(), text: taskText, completed: false } });
          }
          setTaskText('');
        }
      }}>{editId === null ? 'Add Task' : 'Update Task'}</button>
     
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>

          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</span>

          <button className="btn1" onClick={() => dispatch({ type: 'DELETE', payload: task.id })}>
        🗑️
      </button>

      <button className="btn1" onClick={() => dispatch({ type: 'COMPLETE', payload: task.id })}>
        {task.completed ? '❌' : '✔️'}
        </button>

      <button className="btn1" onClick={() => {
        setEditId(task.id);
        setTaskText(task.text);
      }}>
        ✏️
      </button>
          </li>
        ))}
      </ul></div>
      
    </div>
  )
}

export default App