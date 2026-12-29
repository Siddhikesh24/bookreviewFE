import { useState, useEffect } from "react";
import axios from "axios";

function ViewReview(){
    const [info,setInfo]=useState([]);
    const [error,setError]=useState("");
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        let url = import.meta.env.VITE_VIEW;

        if (!url) {
            setError("View URL is not configured.");
            setLoading(false);
            return;
        }

        axios.get(url)
        .then(res=>{
            setInfo(res.data);
            //setInfo(Array.isArray(res.data) ? res.data : []);
        }).catch(err=>{
            console.log("issue"+err);
            //setError("Unable to load reviews: " + (err.message || "Server issue"));
        }).finally(()=>{
            setLoading(false);
        })
    },[])
    return(
        <>
            {/* {loading && <p>Loading reviews...</p>}
            {error && <p role="alert">{error}</p>} */}
            <table className="reviews-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Title</th>
                        <th>Review </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        info.map((e)=>(
                            <tr key={e._id}>
                                <td>{e.name}</td>
                                <td>{e.title}</td>
                                <td>{e.review}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>  
        </>
    )
}export default ViewReview;