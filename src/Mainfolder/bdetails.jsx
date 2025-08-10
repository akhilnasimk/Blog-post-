import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import {Link, useParams} from "react-router-dom"
import { useContext } from "react";
import "./pdetails.css"
import blogContext from "./context";
function Bdetails(){
    let [th,setTh]=useState({})
    let {id}=useParams()
    let {state}=useContext(blogContext)

    useEffect(()=>{ 
        console.log(state)
        const blog = state.find(val => String(val.id) === String(id));
        setTh(blog);
    },[state,id])
    return(
        <div className="blog-detail-page">
            
            <div className="blog-detail-card">
            <Link to={'/'}><button className="back-to-blogs" > See all blog</button></Link>
                <h1 className="blog-detail-title">{th.title}</h1>
                <p className="blog-detail-text">{th.detail}</p>
            </div>
        </div>
    )
}
export default Bdetails