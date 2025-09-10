import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import Filter from "./Components/Filter.jsx";
import {apiUrl,filterData} from "./data.jsx";
import Cards from "./Components/Cards.jsx";
import Spinner from "./Components/Spinner.jsx";
import { toast } from "react-toastify";
const App=()=>{
    const [courses,setCourses]=useState([]);
    const [loading,setLoading]=useState(true);
    const [category,setCategory]=useState(filterData[0].title);
    async function fetchData(){
        setLoading(true);
        try{
            const res=await fetch(apiUrl);
            const output=await res.json();
            setCourses(output.data);    
        }
        catch(error){
            toast.error("Something went wrong");
            alert(error);
        }
        setLoading(false);
    }
    useEffect(()=>{
        fetchData();
    },[]);
    return(
        <div className="app-container">
            <Navbar/>
            <div className="filter-section">
                <Filter filterData={filterData}
                category={category}
                setCategory={setCategory}/>
            </div>
            <div className="cards-container">
                {
                    loading?(<Spinner/>):(<Cards courses=
                        {courses} category={category}/>)
                }
            </div>
        </div>
    );
};
export default App;