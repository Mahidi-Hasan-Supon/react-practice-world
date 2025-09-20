import React, { use, useState } from 'react';
import Country from '../Country/Country';
import '../Countries/Countries.css'
const Countries = ({fetchCountries}) => {
    // visite
    const [visiteCountry,setVisiteCountry] =useState([])
    const handleVisiteCountry = (country)=>{
        const viewCountry = [...visiteCountry,country]
        setVisiteCountry(viewCountry)
    }
    // filter
    const remove = (country)=>{
        console.log(country)
        const filter = visiteCountry.filter(c=>c.name.common!=country.name.common
        )
         setVisiteCountry(filter)
    }
    


    // countycount all
     const [countCountryAll, setCountCountryAll] = useState([])
  
    const handleInformation = (country)=>{
        const viewInormation = [...countCountryAll,country]
        setCountCountryAll(viewInormation)
       
    }




    const countriesData = use(fetchCountries)
    const countries = countriesData.countries
    console.log(countries)
    return (
        <div>
        <h1 style={{color:'green'}}>Countries World: {countries.length}</h1>
        <h3>Visited Country Count: {visiteCountry.length}</h3>
        <ol>
            {
                visiteCountry.map(country=><li>{country.name.common}
                <p>{country.region.region}</p>
                </li>)
            }
        </ol>
        <h3>Information: </h3>
        <ol>
            {
            countCountryAll.map(all=><p>{all.name.common}
            <img src={all.flags.flags.png} alt="" />
            </p>
            )
        }
        </ol>
        <div className='countries-container'>
            {
            countries.map(country=><Country 
            handleInformation={handleInformation}
            key={country.cca3.cca3}
            handleVisiteCountry={handleVisiteCountry}
            country={country}></Country>)
            }
        </div>
        </div>
    );
};

export default Countries;