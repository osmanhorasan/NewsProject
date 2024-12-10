import React from 'react'

const PostListItem = () => {
    return (
        <div className="flex items-center gap-2 hover:bg-gray-50 p-2 w-full cursor-pointer">
            <div className="w-12 h-12 inline-flex items-center justify-center rounded-sm bg-indigo-100 text-indigo-500 flex-shrink-0">
                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-8 h-8" viewBox="0 0 24 24">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
            </div>
            <div className="flex-grow">
                <h2 className="text-gray-900 text-sm title-font font-medium">Shooting Stars</h2>
                <p className="leading-relaxed text-xs text-wrap truncate line-clamp-1">Blue bottle crucifix vinyl post-ironic four dollar toast vegan taxidermy. Gastropub indxgo juice poutine.</p>
            </div>
        </div>
    )
}

export default PostListItem
