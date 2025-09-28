import { useState,useEffect } from "react";

export default function Weatherapi() {
  const [data, setdata] = useState({});
  const [city, setcity] = useState("");
  const token = "e30d0b460e3d498dae890736252605";
  const [selectedcity,setselectedcity]=useState([]);

 useEffect(()=>{
    const savedcities=JSON.parse(localStorage.getItem("cities"));
    setselectedcity(savedcities);
 },[]);

 useEffect(()=>{
    if(selectedcity.length>0){
        localStorage.setItem("cities",JSON.stringify(selectedcity));
    }
 },[selectedcity]);


  

  async function showeather(city) {
    try {
      const result = await fetch(
        `http://api.weatherapi.com/v1/forecast.json?key=${token}&q=${city}&days=7&aqi=no&alerts=no`
      );
      const res = await result.json();
      setdata((prev)=>({...prev,[city]:res}));
      console.log(res);
    } catch (err) {
      console.error("error", err);
    }
  }
  function addcity(){
    if(!city){
        return;
    }
    if(!selectedcity.includes(city)){
        setselectedcity([...selectedcity,city]);
    }
    setcity("");
  }
  function removecity(c){
    const updatedcity=selectedcity.filter(p=>p!==c);
    setselectedcity(updatedcity);
    
  }
  return (
    <div>
      <input
        className="inputfield"
        onChange={(e) => setcity(e.target.value)}
        value={city}
      />
      <button onClick={addcity}>Add city</button>
    

    {selectedcity.length>0 && selectedcity.map((c)=>(
        <div key={c} style={{marginTop:"10px"}}>
            <span style={{fontWeight:"bold",fontSize:"20px"}}>{c}</span>

            <button style={{marginLeft:"10px"}} onClick={()=>removecity(c)}>Remove</button>
            <button style={{marginLeft:"10px"}} onClick={()=>showeather(c)}>Show Weather</button>
            {data[c]?.forecast?.forecastday ? (
  <ul>
        {data[c].forecast.forecastday.map((d) => (
           <li key={d.date}>
           {d.date}: {d.day.avgtemp_c} celsius, {d.day.condition.text}
         </li>
        ))}
      </ul>
       ) : (
         <p>No forecast yet</p>
)}

        </div>
    ))}



    
      
    </div>
  );
}
