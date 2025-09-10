import React from 'react';
const Filter=(props)=>{
    let filterData=props.filterData;
    let category=props.category;
    let setCategory=props.setCategory;
    function filterHandler(title){
        setCategory(title);
    }
    return(
        <div className='filter-buttons'>
            {filterData.map((data)=>(
                <button key={data.id} 
                className={`filter-btn ${category === data.title ? "active" : ""}`}
                onClick={() => filterHandler(data.title)}>
                    {data.title}
                </button> 
            ))}
        </div>
    );
};
export default Filter;