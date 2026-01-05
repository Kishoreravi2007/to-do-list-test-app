"use client";

import React from 'react';

const TodoItem = ({ todo, onToggleComplete, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-3 border-b">
      <span className={`flex-grow mr-2 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
        {todo.text}
      </span>
      <div className="flex space-x-2">
        <button 
          onClick={() => onToggleComplete(todo.id)} 
          className={`px-2 py-1 rounded text-sm ${todo.completed ? 'bg-gray-300 text-gray-700' : 'bg-green-500 text-white'}`}
        >
          {todo.completed ? 'Undo' : 'Complete'}
        </button>
        <button 
          onClick={() => onDelete(todo.id)} 
          className="px-2 py-1 rounded bg-red-500 text-white text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;