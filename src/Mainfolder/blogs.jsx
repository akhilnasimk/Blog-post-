import React  from "react";
import "./blog.css"
import { useContext } from "react";
import blogContext from "./context";
import {useNavigate,Link} from "react-router-dom"
import { useEffect } from "react";
function Blog(){
    const {state,setter}=useContext(blogContext)
    useEffect(()=>{
        console.log(state)
    },[])
    return(
        <>
        <div className="blog-header">
            <div className="header-top">
                <h1 className="app-title">This is my Blog APP</h1>
                <Link to={'/crete-blog'}><button className="add-btn">Add Blog</button></Link>
             </div>
             <h2 className="section-title">All Blogs</h2>
             {state.map((val,ind)=>{
                return(<Link to={`/blog-details/${val.id}`}>
                <div className="container" key={val.id}>
                    <div key={ind} className="blog-card">
                        <h3 className="blog-title">{val.title}</h3>
                    </div>
                </div></Link>)
             })}
        </div>
        </>
    )
}
export default Blog