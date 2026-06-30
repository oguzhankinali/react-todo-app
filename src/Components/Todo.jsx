import React, { useState } from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit, FaCheck } from "react-icons/fa";
import '../App.css'

function Todo({ todo, onRemoveTodo, onUpdateTodo }) {
    const { id, content } = todo;
    const [newTodo, setNewTodo] = useState(content);
    const [editable, setEditable] = useState(false);

    const removeTodo = () => {
        onRemoveTodo(id)
    }

    const updateTodo = () => {
        if (!newTodo.trim()) return;
        const request = {
            id: id,
            content: newTodo
        }
        onUpdateTodo(request);
        setEditable(false);
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            updateTodo();
        }
    }

    return (
        <div className="todo-row">
            <div className="todo-text">
                {
                    editable ? (
                        <input
                            value={newTodo}
                            onChange={(e) => setNewTodo(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="todo-edit-input"
                            type="text"
                        />
                    ) : content
                }
            </div>

            <div className="todo-actions">
                <IoIosRemoveCircle onClick={removeTodo} className="todo-icons delete-icon" />
                {
                    editable ? (
                        <FaCheck className="todo-icons edit-icon" onClick={updateTodo} />
                    ) : (
                        <FaEdit className="todo-icons edit-icon" onClick={() => setEditable(true)} />
                    )
                }
            </div>
        </div>
    )
}

export default Todo