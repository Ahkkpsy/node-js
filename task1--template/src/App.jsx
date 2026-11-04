import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
 import './App.css'

function App() 
{
let user = [
  {name:"Vijay",age:20,location:"Kochi"},
  {name:"Rajesh",age:19, location:"tvm"},
  {name:"don",age:20, location:"kollam"},
  {name:"jacob",age:22, location:"alapuzha"},
  {name:"kevin",age:21, location:"idukki"}
  




];

  return (
          <center>
          <div>
          {user.map((item=>{
            return(
            <section className="" key={item.name} style= {{ maxWidth: "320px",border:"2px solid black",borderRadius:"10px",padding:"5px",margin:"28px",backgroundColor:"indigo"}}>
            <div className="card-body">
            <h4 className="card-title" style={{padding:"5px",margin:"28px"}}>NAME: {item.name}</h4>
            <p className="card-text" style={{padding:"5px",margin:"28px"}}>AGE: {item.age}</p>
            <p className="card-text" style={{padding:"5px",margin:"28px"}}>LOCATION: {item.location}</p>
          </div>
            </section>
      
        )})) }
    </div>
    </center>
  )
}

export default App
