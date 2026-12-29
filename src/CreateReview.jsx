import { useState, useRef } from "react";
import {ToastContainer, toast} from "react-toastify"
import axios from "axios"

function CreateReview(){
    const rName = useRef();
    const rTitle = useRef();
    const rReview = useRef();

    const [formData,setFormData] = useState({
        name:"",
        title:"",
        review:""
    })

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    const create = (event)=>{
        event.preventDefault();

        if(!validation()){
            return   
        }

        let name= formData.name;
        let title=formData.title;
        let review=formData.review;

        let data = {name,title,review}
        let url = import.meta.env.VITE_SAVE;
        axios.post(url,data )
        .then(res=>{
            toast.success("Review has been submited")
            setFormData(prev => ({
            ...prev,
            name:"",
            title:"",
            review:""
        }));
        })
        .catch(err=>{
            toast.error("some issue")
        })
    }
    return(
        <>
            <div className="container">
                <h1>Create Student Review</h1>
                <ToastContainer/>
                <form onSubmit={create}>
                    <div className="form-control">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" id="name" placeholder="Enter Name" 
                        onChange={handleChange} ref={rName} value={formData.name}/>
                    </div>
                    <div className="form-control">
                        <label htmlFor="title">Title</label>
                        <input type="text" name="title" id="title" placeholder="Enter Title"
                        onChange={handleChange} ref={rTitle} value={formData.title}/>
                    </div>
                    
                    <div className="form-control">
                        <label htmlFor="review">Review</label>
                        <textarea name="review" id="review" placeholder="Enter Review" 
                        onChange={handleChange} ref={rReview} value={formData.review}></textarea>
                    </div>
                    <button type="submit">Submit Review</button>
                </form>
            </div>
        </>
    )

    function validation(){
        const inputs = [
        ["name","Name",rName],
        ["title","Title",rTitle],
        ["review","Review",rReview]
        ];

        for(const[id,label,ref] of inputs){
            const input = document.getElementById(id);
            if(input.value.trim() ===""){
                toast.error(`Please enter ${label}`);
                ref.current.focus();
                return false;
            } 
        }

        return true;
    }

}export default CreateReview;