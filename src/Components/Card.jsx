import React from "react";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";
const Card=(props)=>{
    let course=props.course;
    let category=props.category;
    let likedCourses=props.likedCourses;
    let setLikedCourses=props.setLikedCourses;
    function clickHandler(){
        if (likedCourses.includes(course.id)){
            setLikedCourses((prev)=>prev.filter((cid)=>(cid!==course.id)));
            toast.warning("Like removed");
        }
        else{
            if (likedCourses.length===0){
                setLikedCourses([course.id]);
            }
            else{
                setLikedCourses((prev)=>[...prev,course.id]);
            }
            toast.success("Liked Successfully");
        }
    }
    return(
        <div className="card">
            <div className="card-image-wrapper">
                <img src={course.image.url} 
                className="card-image"></img>
                <div className="like-btn">
                    <button onClick={clickHandler}>
                        {
                            likedCourses.includes(course.id) ?
                            (<FcLike fontSize="1.75rem"/>):(<FcLikePlaceholder fontSize="1.75rem"/>)
                        }
                    </button>
                </div>
            </div>
            <div className="card-content">
                <p className="card-title">{course.title}</p>
                <p className="card-description">
                    {
                        category==="All" ?
                        (course.description.length>100 ?
                        (course.description.substr(0,100))+"...":
                        (course.description)):(course.description)
                    }
                </p>
            </div>
        </div>
    )
}
export default Card;