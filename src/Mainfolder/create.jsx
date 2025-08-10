import React from "react";
import { useContext } from "react";
import blogContext from "./context";
import { useState } from "react";
import "./create.css"
import { useEffect } from "react";
import {Link,useNavigate} from "react-router-dom"
function CreateB(){
    let [blog,setBlog]=useState({
        id:null,
        title:"",
        detail:""
    })
    let {state,setter}=useContext(blogContext)
    useEffect(()=>{
        console.log(state)
    },[state])
    let navi=useNavigate()
    return(
        <>
        <div>
            <Link to={'/'}><button className="back-btn" >ALL the Blogs</button></Link>
        </div>
        <h1>Add a New Blog</h1>
        <form className="blog-form">
            <input type="text" placeholder="Title" name="title" 
            onChange={(e)=>setBlog((prev)=>({...prev,[e.target.name]:e.target.value}))} />
            <input type="text" placeholder="Blog" name="detail"
            onChange={(e)=>setBlog((prev)=>({...prev,[e.target.name]:e.target.value}))}/>
            <button  className="submit-btn" onClick={(e)=>{
                e.preventDefault()
                 if(blog.title!="" && blog.detail!=""){
                    setter((prev)=>[...prev,{id:prev[prev.length-1].id+1,title:blog.title,detail:blog.detail}])
                    navi('/')
                 }
                }}>ADD</button>
        </form>
        </>

    )
}
export default CreateB