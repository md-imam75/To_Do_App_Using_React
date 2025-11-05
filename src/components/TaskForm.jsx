import React, {useState} from 'react'
import {PlusCircle} from 'lucide-react';

const TaskForm = ({onAddTask}) => {
  const [title,setTitle] = useState('')
  const [category,setCategory] = useState('Personal')
  const [priority,setPriority] = useState('Low')
  const [error,setError] = useState('')

  const handleSubmit = (e) =>{
    e.preventDefault();
    if(title.trim() ===''){
      setError('Task Title cannot be empty');
      return;
    }
  const newTask={
    id:crypto.randomUUID(),
    title:title.trim(),
    category:category,
    priority:priority,
    completed:false,
    createdAt: new Date().toISOString(),  
  };
  onAddTask(newTask);
    // reset form
    setTitle('');
    setCategory('Personal');
    setPriority('Low');
    setError('');  
  }   
  
  

  return (
    <div className='bg-white rounded-lg shadow-md p-6 mb-4'>
      <h2 className='text-xl font-semibold text-gray-800 mb-4 '>Add Your Task Here</h2>
  <form onSubmit={handleSubmit} className='space-y-4 mt-4'>
      <div>
        <label htmlFor='title' className='block mb-1'>Task Title</label>
        <input type='text' id='title' value={title} onChange={(e)=>setTitle(e.target.value)} placeholder='Enter Your Task' className='w-full px-4 py-2 border-gray-500 border rounded  '/>
        {error && <p className='text-red-500 text-sm mt-1'>{error}</p>}
        
      </div>
      <div>
        <label htmlFor='category' className='block mb-1'>Category</label>
        <select id='category' value={category}
        onChange={(e)=>setCategory(e.target.value)} className='w-full px-4 py-2 border border-gray-500 rounded'>
          <option value='Personal'>Personal</option>
          <option value='Work'>Work</option>
          <option value='Shopping'>Shopping</option>
          <option value='Others'>Others</option>
        </select>
      </div>
     
      <div>
         <div>
        <label htmlFor='priority' className='block mb-1'>Priority</label>
  <select id='priority' value={priority}
        onChange={(e)=>setPriority(e.target.value)} className='w-full px-4 py-2 border border-gray-500 rounded'>
          <option value='High'>High</option>
          <option value='Medium'>Medium</option>
          <option value='Low'>Low</option>
         
        </select>
      </div>
      </div>
      <button type='submit' className='mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700 font-medium flex items-center justify-center'><PlusCircle className='h-4 w-4 mr-2'/>Add Task </button>
      </form>
    </div>
  )
}

export default TaskForm
