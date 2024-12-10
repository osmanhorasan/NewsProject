import React from 'react'
import LayoutContainer from '../components/LayoutContainer'
import Items from '../components/items/Items'
import EditorContainer from '../components/editor/EditorContainer'
import PostList from './components/PostList'
import PostEdit from './components/PostEdit'

const page = () => {
  return (
    <LayoutContainer>
      <Items>
        <PostList />
      </Items>
      <EditorContainer>
        <PostEdit />
      </EditorContainer>
    </LayoutContainer>
  )
}

export default page
