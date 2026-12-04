import { useEffect, useRef, useState } from 'react';
import './App.css';

const App = () => {

  const [todos, setToDos] = useState(JSON.parse(localStorage.getItem('todos')) || []);
  const [todo , setToDo] = useState('');
  const [editId , setEditId] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('todos',JSON.stringify(todos));
  } , [todos]);

  useEffect(() => {
    inputRef.current.focus();
  } , []);

  const addToDo = () => {

    if(!todo.trim()) return;

    if(editId !== null) {

      setToDos((prev) => 
        prev.map((to) => 
          to.id === editId
            ? {...to , item: todo.trim() }
            : to
      ))
      setEditId(null);
      setToDo('');

    } else {
        const newToDo = {
          id: Date.now(),
          item: todo.trim(),
          status: false
        }
    
        setToDos((prev) => [...prev , newToDo]);
    
        setToDo('');
    }
  }

  const handleKeyDown = (e) => {
    if(e.key === 'Enter') {
      addToDo();
    }
  }

  const deleteToDo = (id) => {
    setToDos((prev) => prev.filter((todo) => todo.id !== id));

    if(editId === id) {
      setEditId(null);
      setToDo('');
    }
  }

  const toggleToDo = (id) => {
    setToDos((prev) => 
      prev.map((todo) => 
        todo.id === id
          ? {...todo , status: !todo.status}
          : todo
    )
  );
  };

  const editToDo = (id) => {
    const selectedToDo = todos.find((todo) => todo.id === id);
    setToDo(selectedToDo.item);
    setEditId(id);
  }

  return (
    <div className='main-container'>
      <div className="main-heading">
        <h1>ToDo App</h1>
      </div>
      <div className="input-container">
        <input 
          type="text"
          placeholder='Enter todo item...' 
          value={todo}
          onChange={(e) => setToDo(e.target.value)}
          onKeyDown={handleKeyDown}
          ref={inputRef}
        />
        <i className={editId !== null ? "fa-solid fa-check" : "fa-solid fa-plus"} onClick={addToDo}></i>
      </div>

      <div className="todos">

        {
          todos.map((todo) => {
            return(
            <div className="todo" key={todo.id}>
              <div className="left">
                <input 
                  type="checkbox" 
                  checked={todo.status}
                  onChange={() =>toggleToDo(todo.id)}
                />
                <div className={todo.status ? 'todo-item' : ''}>{todo.item}</div>
              </div>
              <div className="right">
                <i className="fa-solid fa-pen-to-square" onClick={() => editToDo(todo.id)}></i>
                <i className="fa-solid fa-x" onClick={() => deleteToDo(todo.id)}></i>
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