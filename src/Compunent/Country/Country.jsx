import React, { useState } from 'react';
import '../Country/County.css'
const Country = ({country,handleInformation,handleVisiteCountry,remove}) => {
   const [visited,setVisited] = useState(false)
   const handleVisited = ()=>{
    // setVisited(visited?false:true)
    if(visited){
        setVisited(false)
        remove(country)
        
    }else{
        setVisited(true)
        handleVisiteCountry(country)
    }
    
    
   }

    // console.log(country)
    return (
        <div className={`country ${(visited?'visite-country':'not-visite')}`}>
            <img src={country.flags.flags.png} alt=''></img>
            <h3>Name: {country.name.common}</h3>
            <h4>Region: {country.region.region}</h4>
            <h3>Population: {country.population.population}  {country.population.population>10000000 || country.region.region===('Europe','America')?'Big Country':'Small Country'}</h3>
            <button onClick={handleVisited}>{visited?'visited':'not visited'}</button>
            <button onClick={()=>{handleInformation(country)}}>Click btn 1</button>
            <button>Delete</button>
        </div>
    );
};

export default Country;

