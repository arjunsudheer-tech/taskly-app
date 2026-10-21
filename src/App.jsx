import { useEffect, useRef, useState } from 'react';
import './App.css';

const App = () => {

  const [todo , setToDo] = useState('');
  const [todos , setToDos] = useState(JSON.parse(localStorage.getItem('todos')) || []);
  const [editId , setEditId] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('todos',JSON.stringify(todos));
    inputRef.current.focus();
  } , [todos]);

  const handleInput = (e) => {
    setToDo(e.target.value);
  }

  const handleKeyDown = (e) => {
    if(e.key === 'Enter') {
      onAdd();
    }
  }

  const onAdd = () => {

    if(!todo.trim()) return;

    if(editId !== null) {
      const updatedToDo = todos.map((to) => {
        if(to.id === editId) {
          return {...to , item: todo};
        }
        return to;
      });

      setToDos(updatedToDo);
      setEditId(null);

    } else {

      const newToDo = {
        id: Date.now(),
        item: todo,
        status: false
      }
      setToDos((prevToDos) => [...prevToDos,newToDo]);
    }
    setToDo('');
  } 

  const onComplete = (id) => {
    let completed = todos.map((todo) => {
      if(todo.id === id) {
        return ({...todo , status: !todo.status})
      }
      return todo;
    })
    setToDos(completed);
  }

  const onEdit = (id) => {
    const selectedTodo = todos.find((todo) => todo.id === id);
    setToDo(selectedTodo.item);
    setEditId(id);
  }

  const onDelete = (id) => {
    setToDos(todos.filter((todo) => todo.id !== id));

    if(editId === id) {
      setEditId(null);
      setToDo('');
    }
  }

  return (
    <div className="app-container">
      <div className="main-heading">
        <h1>Taskly App</h1>
      </div>
      <div className="app-input">
        <input 
          value={todo}
          type="text" 
          placeholder="Enter todo item..."
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          ref={inputRef}
          />
          <i className="fas fa-plus" onClick={onAdd}></i>
      </div>

      <div className="todos">

        {
          todos.map((todo) => {
            return (
            <div className="todo" key={todo.id}>
              <div className="left">
                <input 
                  type="checkbox" 
                  checked={todo.status}
                  onChange={() => onComplete(todo.id)}
                />
                <div id={todo.status ? 'todo-item' : ''}>{todo.item}</div>
              </div>
              <div className="right">
                <i 
                  className="fa-solid fa-pen-to-square" 
                  title='Edit'
                  onClick={() => onEdit(todo.id)}
                >
                </i>
                <i 
                  className="fas fa-times" 
                  title='Delete'
                  onClick={() => onDelete(todo.id)}
                >
                </i>
              </div>
            </div>
            );
          })
        }
      </div>
    </div>
  )
}

export default App