'use client';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react'

const TodoApp = () => {

    // let count = 1;

    // const [count, setCount] = useState(1);

    const [taskList, setTaskList] = useState([]);

    const addNewTask = (e) => {
        if (e.code === 'Enter') {
            console.log(e.target.value);

            const newTask = { task: e.target.value, completed: false };

            setTaskList([newTask, ...taskList]);

            e.target.value = '';
        }
    };

    const removeTask = (index) => {
        console.log(index);
        const temp = taskList;
        temp.splice(index, 1);
        setTaskList([...temp]);
    };

    return (
        <div className='bg-slate-100 h-screen'>
            <h1 className='text-center text-3xl font-bold'>Todo App</h1>
            <div className='container mx-auto py-10'>

                {/* <h1 className='text-3xl'>{count}</h1>
                <button
                    className='border p-3'
                    onClick={() => {
                        setCount(count + 1);
                        console.log(count);
                    }}>
                    Increase Count
                </button> */}

                <div className='border rounded-md bg-white shadow-lg'>
                    <div className='p-4'>
                        <input type="text"
                            onKeyDown={addNewTask}
                            className='px-4 py-2 border w-full'
                            placeholder='Enter your task here...'
                        />
                    </div>
                    <div className='p-4 border-t'>
                        {
                            taskList.length === 0 ? (
                                <p className='font-bold text-center text-gray-400 text-xl'>No Todos to show here😢...</p>
                            ) : (
                                taskList.map((obj, index) => {
                                    return (
                                        <div key={index} className='border rounded-lg p-4 mb-6 flex justify-between items-center'>

                                            <div className='flex gap-3 items-center w-1/4'>
                                                <input type="checkbox"
                                                    checked={obj.completed}
                                                    onChange={e => {
                                                        const temp = taskList;
                                                        temp[index].completed = e.target.checked;
                                                        setTaskList([...temp]);
                                                    }}
                                                />
                                                <p>{obj.task}</p>
                                            </div>

                                            {
                                                obj.completed ? (
                                                    <p className='text-sm bg-green-100 text-green-600 rounded-full px-3'>
                                                        Completed
                                                    </p>
                                                ) : (
                                                    <p className='text-sm bg-amber-100 text-amber-600 rounded-full px-3'>
                                                        Pending
                                                    </p>

                                                )
                                            }

                                            <button
                                                onClick={() => { removeTask(index) }}
                                                className='bg-red-500 text-white p-3 rounded-lg'>
                                                <Trash2 />
                                            </button>

                                        </div>
                                    )
                                })
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TodoApp