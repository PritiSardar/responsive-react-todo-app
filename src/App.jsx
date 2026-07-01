import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";

function App() {

  const [todo, setTodo] = useState("")

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [showFinished, setShowFinished] = useState(true)


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const toggleFinished = () => {
  setShowFinished(prev => !prev);
}


  const handleEdit = (id) => {

    let selectedTodo = todos.filter(i => i.id === id)
    setTodo(selectedTodo[0].todo)

    let updatedTodos = todos.filter(item => {
      return item.id !== id;
    })
    setTodos(updatedTodos)

  }

  const handleDelete = (id) => {
    if (confirm("Delete this task?")) {
      let newTodos = todos.filter(item => {
        return item.id !== id;
      })
      setTodos(newTodos)
    }

  }

  const handleAdd = () => {
    if (todo.trim() === "") return;

    const updatedTodos = [
      ...todos,
      {
        id: uuidv4(),
        todo: todo.trim(),
        isCompleted: false,
      },
    ];

    setTodos(updatedTodos);
    setTodo("");
  };

  const handleChange = (e) => {

    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {

    let id = e.target.name


    let index = todos.findIndex(item => {
      return item.id === id;
    })


    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)

  }

  return (
    <>
      <Navbar />
      <div className="container my-auto mx-auto w-3/4">
        <div className="main flex flex-col lg:flex-row gap-10 justify-center items-center  my-10">
          <div className="First my-5 rounded-xl p-5 bg-slate-300 w-full lg:w-[600px] h-[500px] overflow-y-auto">
            <h1 className="font-bold text-xl text-center">TaskNest - Manage your todos at one place</h1>
            <div className="addTodo my-5 ">
              <h2 className="font-bold text-lg my-2"> Add a todo</h2>
              <div className="flex flex-col gap-2">
                <input type="text" onChange={handleChange} value={todo} placeholder="Enter your task..."  onKeyDown={(e) => { if (e.key === "Enter") { handleAdd() } }} className="w-full rounded-lg mx-auto px-5 py-1 focus:outline-none focus:ring-2 focus:ring-slate-700" />
                <button onClick={handleAdd} disabled={todo.trim().length < 3} className="bg-slate-800 disabled:bg-slate-500 hover:bg-slate-950 mx-auto px-4 py-1 text-sm font-bold text-white rounded-lg w-full">Save</button>
              </div>
            </div>
            <div className="flex items-center gap-2 my-3">
  <input
    onChange={toggleFinished}
    type="checkbox"
    checked={showFinished}
  />
  <label>Show completed tasks</label>
</div>
            <h2 className="font-bold text-lg my-4">Your Todos</h2>
            <div className="todos scroll-auto overflow-auto">
              {todos.length === 0 && <div className="m-3 italic"><p>🎉 No tasks yet. </p><p>Add your first task to get started!</p></div>}
              {todos.map(item => {

                return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between w-full my-3">

                  <div className="flex gap-5 flex-1">
                    <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                    <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
                  </div>
                  <div className="buttons flex h-full">
                    <button onClick={() => { handleEdit(item.id) }} className="bg-slate-800 hover:bg-slate-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 transition-all duration-200"><FaEdit /></button>
                    <button onClick={() => { handleDelete(item.id) }} className="bg-slate-800 hover:bg-slate-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 transition-all duration-200"><AiFillDelete /></button>
                  </div>
                </div>
              })}


            </div>
          </div>
          <div className="Second w-full lg:w-[70%] text-center text-slate-700">

            <h1 className="font-bold text-3xl  my-2">Stay Organized.</h1>
            <h1 className="font-bold text-2xl  my-2">One Task at a Time.</h1>
            <h1 className="font-bold text-2xl  my-2">Keep track of your daily tasks with TaskNest.</h1>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
