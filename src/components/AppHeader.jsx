import React from 'react'
import {CheckSquare} from 'lucide-react'

const AppHeader = () => {
  return (
    <header className='flex items-center justify-between mb-8'>
      <div className='flex items-center gap-2'>
        <CheckSquare className='h-8 w-8 text-red-500'/>

        <h1 className='text-3xl font-bold text-gray-800'>To-Do List</h1>
      </div>
      <p className='text-sm text-gray-500 mr-8'>Manage Your Task</p>
    </header>
  )
}

export default AppHeader
