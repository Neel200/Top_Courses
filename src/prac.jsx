//import { useEffect, useState } from "react";
//function App(){
  //const [text,setText]=useState('');
  //const [name,setName]=useState('love');
  // useEffect(callback function,array of dependencies)
  // variation1 -> Every Render
  //useEffect(()=>{
  //  console.log("UI RENDERING DONE");
  //})
  // variation2 -> First Render
  //useEffect(()=>{
  //  console.log("UI RENDERING DONE");
  //},[]);
  // variation3 -> First Render+whenever dependency changes
  //useEffect(()=>{
  //  console.log("UI RENDERING DONE");
  //},[name]);
  // variation4 -> to handle unmounting of a component
  //useEffect(()=>{
  //  console.log("listener added");
  //  return ()=>{
  //    console.log("listener removed");
  //  }
  //},[text]);
  //function change(event){
  //  setText(event.target.value);
  //  console.log(text);
  //}
  //return(
  //  <div className="app">
  //    <input type="text" onChange={change}></input>
  //  </div>
  //);
//}
//export default App;