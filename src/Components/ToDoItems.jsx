import React, { useState } from "react";
import tick from '../assets/tick.png';
import nottick from '../assets/not_tick.png';
import deleteimg from '../assets/delete.png';
import editimg from '../assets/edit.png';   

const ToDoItems = ({ text, id, isComplete, deleteTodo, toggle, editTodo }) => {

    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(text);

    const saveEdit = () => {
        if (newText.trim() === "") {
            return;
        }
        editTodo(id, newText);
        setIsEditing(false);
    };

    return (
        <div className="flex items-center my-3 gap-2">

            <div
                onClick={() => toggle(id)}
                className="flex flex-1 items-center cursor-pointer"
            >
                <img className="w-7" src={isComplete ? tick : nottick} />
                
                {isEditing ? (
                    <input
                        className="ml-4 border rounded px-2 py-1 w-full"
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                    />
                ) : (
                    <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500 ${isComplete ? "line-through" : ""}`}>
                        {text}
                    </p>
                )}
            </div>

            {!isEditing ? (
                <img
                    onClick={() => setIsEditing(true)}
                    className="w-6 cursor-pointer"
                    src={editimg}
                />
            ) : (
                <button
                    onClick={saveEdit}
                    className="px-2 text-sm bg-blue-600 text-white rounded"
                >
                    Save
                </button>
            )}

            <img
                onClick={() => deleteTodo(id)}
                className="w-4 cursor-pointer ml-1"
                src={deleteimg}
            />
        </div>
    );
};

export default ToDoItems;
