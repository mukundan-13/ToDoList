import React, { useEffect, useRef, useState } from "react";
import todoIcon from "../assets/todo_icon.png";
import ToDoItems from "./ToDoItems";

const Todo = () => {
        const [todoList, settodoList] = useState(localStorage.getItem("todos")? JSON.parse(localStorage.getItem("todos")): []);

        const [filter, setFilter] = useState("all"); 
        const [dragItem, setDragItem] = useState(null);
        const inputRef = useRef();

        const add = () => {
          const inputText = inputRef.current.value.trim();
          if (inputText === "") return;

          const newTodo = {
            id: Date.now(),
            text: inputText,
            isComplete: false,
          };

          settodoList((prev) => [...prev, newTodo]);
          inputRef.current.value = "";
        };

        const deleteTodo = (id) => {
          settodoList((prev) => prev.filter((todo) => todo.id !== id));
        };

        const toggle = (id) => {
          settodoList((prev) =>
            prev.map((todo) =>
              todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo)
          );
        };

        const editTodo = (id, newText) => {
          settodoList((prev) =>
            prev.map((todo) =>
              todo.id === id ? { ...todo, text: newText } : todo
            )
          );
        };

        const clearAll = () => {
          settodoList([]);
        };

        const markAllComplete = () => {
          settodoList((prev) =>
            prev.map((todo) => ({ ...todo, isComplete: true }))
          );
        };

        const handleKeyDown = (e) => {
          if (e.key === "Enter"){
            add();
          }
        };

        const pendingCount = todoList.filter((t) => !t.isComplete).length;

        const filteredTodos = todoList.filter((todo) => {
          if (filter === "completed") {
            return todo.isComplete;
          }
          if (filter === "pending") {
            return !todo.isComplete;
          }
          return true;
        });

        const onDragStart = (index) => {
          setDragItem(index);
        };

        const onDragOver = (index) => {
          if (dragItem === index){
             return;
          }
          const listCopy = [...todoList];
          const draggedItem = listCopy[dragItem];
          listCopy.splice(dragItem, 1);
          listCopy.splice(index, 0, draggedItem);
          setDragItem(index);
          settodoList(listCopy);
        };

        useEffect(() => {
          localStorage.setItem("todos", JSON.stringify(todoList));
        }, [todoList]);

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl">

      <div className="flex items-center mt-7 gap-2">
        <img className="w-10" src={todoIcon} alt="" />
        <h1 className="text-3xl font-semibold">ToDo List App</h1>
      </div>

      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input ref={inputRef} onKeyDown={handleKeyDown} className="bg-transparent flex-1 h-14 pl-6 pr-2 outline-none"
        type="text" placeholder="Add task"/>
        <button onClick={add} className="bg-orange-600 w-32 h-14 rounded-full text-white text-lg font-medium">
          ADD +
        </button>
      </div>

      <div className="flex justify-between mb-4">
        <p className="text-slate-700 text-lg font-medium">
          Pending: {pendingCount}
        </p>

        <div className="flex gap-2">
          <button onClick={markAllComplete} className="px-3 py-1 bg-green-600 text-white rounded-full text-sm" >
            Mark All
          </button>

          <button onClick={clearAll} className="px-3 py-1 bg-red-500 text-white rounded-full text-sm">
            Clear
          </button>
        </div>
      </div>
      <div className="flex justify-center gap-3 mb-5">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-1 rounded-full text-sm ${
            filter === "all" ? "bg-blue-600 text-white" : "bg-gray-300"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("pending")}
          className={`px-4 py-1 rounded-full text-sm ${
            filter === "pending" ? "bg-blue-600 text-white" : "bg-gray-300"
          }`}
        >
          Pending
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-1 rounded-full text-sm ${
            filter === "completed" ? "bg-blue-600 text-white" : "bg-gray-300"
          }`}
        >
          Completed
        </button>
      </div>

      <div>
        {filteredTodos.map((item, index) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => onDragStart(index)}
            onDragOver={() => onDragOver(index)}
          >
            <ToDoItems
              text={item.text}
              id={item.id}
              isComplete={item.isComplete}
              deleteTodo={deleteTodo}
              toggle={toggle}
              editTodo={editTodo}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
