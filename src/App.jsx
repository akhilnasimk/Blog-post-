import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Blog from './Mainfolder/blogs'
import Bdetails from './Mainfolder/bdetails'
import CreateB from './Mainfolder/create'
import blogContext from './Mainfolder/context'
function App() {
  const [blog, setBlog] = useState(() => {
    const saved = localStorage.getItem("blog");
    return saved ? JSON.parse(saved) : [{ id: 1, title: "somethign", detail: "somethig else" }];
  });
  useEffect(()=>{
    localStorage.setItem("blog",JSON.stringify(blog))
  },[blog])
  return (
    <>
    <blogContext.Provider value={{id:1,state:blog,setter:setBlog}}>
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Blog></Blog>}></Route>
          <Route path='/blog-details/:id' element={<Bdetails></Bdetails>}> </Route>
          <Route path='/crete-blog' element={<CreateB></CreateB>}> </Route>
          <Route path='*' element={<h1>This route does not exist</h1>}></Route>
      </Routes>
    </BrowserRouter>
    </blogContext.Provider>
   
    </>
  )
}

export default App
