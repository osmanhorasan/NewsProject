import React from 'react'

const Items = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='border-r flex flex-col overflow-auto'>
      <h1 className=' border-b p-3 font-semibold sticky top-0 bg-white'>Liste</h1>
      {children}
    </div>
  )
}

export default Items
