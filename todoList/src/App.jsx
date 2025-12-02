import { useRef, useState } from 'react';
import { FaRegTrashAlt } from 'react-icons/fa';

function App() {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef();
  const [inputValue, setInputValue] = useState("");

  const addTodo = () => {
    const text = inputRef.current.value;
    const todoItem = {
      completed: false, text
    }
    const newTodos = [...todos, todoItem];

    setTodos(newTodos)
    localStorage.setItem("Todos", JSON.stringify(newTodos));
    inputRef.current.value = "";
  };

  const handleDone = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  }

  const deleteTodo =(index)=>{
    const newTodos = [...todos]
    newTodos.splice(index , 1);
    setTodos(newTodos);
  }

  console.log(todos)


  return <>
    <div className='my-10 mx-auto max-w-xl bg-gray-100 shadow-2xl p-4 rounded-md'>
      <h1 className='text-center font-bold text-3xl'>Todo-List</h1>
      <ul>
        {todos.map(({ text, completed }, index) => (<div className='flex items-center justify-between px-4 py-2 bg-gray-50 rounded-lg 
  border border-gray-300 mb-2 hover:shadow'>
          <li key={index}
            onClick={() => handleDone(index)}
            className={`  ${completed ? "line-through text-gray-500" : ""}`} >{text}</li>
          <FaRegTrashAlt className='cursor-pointer' onClick={() => deleteTodo(index)} />
        </div>
        ))}
      </ul>

      <div className="flex flex-col gap-2 w-full">
        <input ref={inputRef}
          className=' p-3 border-2 rounded-md mt-3 border-gray-100 hover:border-gray-300 w-full'
          placeholder='Add new task...'
        />
        <button
          onClick={addTodo}
          className='rounded-md cursor-pointer bg-black text-white py-2'
        >
          Add
        </button>
      </div>
    </div>
  </>

}

export default App;
