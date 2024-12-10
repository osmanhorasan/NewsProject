"use client"
import React, { useState, useRef, useMemo } from 'react';
import JoditEditor from 'jodit-react';
import PostProperties from './postProperties/PostProperties';
const PostEdit = () => {
    const editor = useRef(null);
    const [content, setContent] = useState('');

    const config = {
        readonly: false, // all options from https://xdsoft.net/jodit/docs/,
    }


    return (
        <div className='grid grid-cols-[1fr_minmax(150px,200px)] p-5 gap-5'>
            <JoditEditor
                ref={editor}
                value={content}
                config={config}
                onBlur={newContent => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
                onChange={newContent => { }}


            />
            <PostProperties />
        </div>
    );
}

export default PostEdit
