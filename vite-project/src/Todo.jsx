import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');



  return (
    <div >
      <h2>Add a New Note</h2>
      <div>
        <div>
          <label htmlFor="todo-input" >Title:</label>
            type="text" 
            id="todo-input" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
           
          
        </div>
        
        <div>
          <label htmlFor="content-input" >Content:</label>
          <input 
            type="text" 
            id="content-input" 
            value={content}
            onChange={(e) => setContent(e.target.value)}
        
          />
        </div>
        
        <button >
          onClick={beforeSubmit}
         
        </button>
      </div>

      <h2>All Notes</h2>

    </div>
  )
}

export default Dashboard;
