import React, { useState } from 'react'

export default function ToDoApp() {
    const [todos, setTodos] = useState([]);
    const [userInput, setUserInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(userInput.trim() != "")
        {
            const newEntry = {
                id: Math.random(),
                title: userInput
            };

            setTodos([...todos, newEntry]);
            setUserInput("");
        }

        return;
    }

    const handleDelete = (id) => {
        const filterTodo = todos.filter((element) => element.id != id);
        setTodos(filterTodo);
    }

    return (
        <div>
            <h2>Todo App</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Add todo:' onChange={(e) => setUserInput(e.target.value)} value={userInput}/>
                <button>Add</button>
            </form>
            <ul>
                {
                    todos.length == 0
                    ? <p>No Entries</p>
                    : todos.map((element) => (
                            <div key={element.id}>
                                <li>{element.title}</li>
                                <button onClick={() => handleDelete(element.id)}>Delete</button>
                            </div>))
                }
            </ul>        
        </div>
    )
}