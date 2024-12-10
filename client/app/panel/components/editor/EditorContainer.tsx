import React from 'react'

const EditorContainer = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='border-r flex flex-col overflow-auto'>
            <h1 className=' border-b p-3 font-semibold sticky top-0 bg-white'>Düzenleme Aracı</h1>
            {children}
        </div>
    )
}

export default EditorContainer
