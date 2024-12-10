import React from 'react'

const LayoutContainer = ({
    children,
}: {
    children: React.ReactNode
}) => {
    return (
        <div className='grid grid-cols-[minmax(auto,320px)_1fr] h-screen w-full'>
            {children}
        </div>
    )
}

export default LayoutContainer
