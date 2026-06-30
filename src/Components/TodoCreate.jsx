import React, { useState } from 'react'
import '../App.css'

function TodoCreate({ onCreateTodo }) {
    const [newTodo, setNewTodo] = useState('');

    const clearInput = () => {
        setNewTodo('');
    }

    const createTodo = () => {
        if (!newTodo.trim()) return

        const request = {
            id: Math.floor(Math.random() * 9999999999),
            content: newTodo
        }
        onCreateTodo(request);
        clearInput();
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            createTodo();
        }
    }

    return (
        <div className="todo-create">
            <input
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyDown={handleKeyDown}
                className="todo-input"
                type="text"
                placeholder='Todo Girin'
            />
            <button onClick={createTodo} className="todo-create-button">Todo Oluştur</button>
        </div>
    )
}

export default TodoCreate