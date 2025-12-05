import React, { useState } from 'react'

export default function Taskform() {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [category, setCategory] = useState('General');
      
return (
    <div>
        <form id="task-from">

            <div id='inp'>
                <input type="text" placeholder="Enter the task" 
                onChange={(e) => setTask(e.target.value)}/>
                <span><button type='submit'>Add Task</button></span>

            </div>

            <div className="btns">
                <select onChange={(e) => setPriority(e.target.value)}>
                    <option value="high"> High </option>
                    <option value="medium"> Medium </option>
                    <option value="low"> Low </option>
                </select>

                <select onChange={(e) => setCategory(e.target.value)}>
                    <option value="general">General</option>
                    <option value="personal">Personal</option>
                    <option value="work">Work</option>
                </select>
            </div>

        </form>
    </div>
    )
}
