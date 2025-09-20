
import { Suspense } from 'react'
import './App.css'
import Countries from './Compunent/Countries/Countries'


const fetchCountries = fetch('https://openapi.programming-hero.com/api/all')
.then(res=>res.json())
console.log(fetchCountries)
function App() {

  
  return (
    <>
    <h1 style={{color:'red'}}>React on the world</h1>
    <Suspense fallback={<p>Countries Loadint...</p>}>
      <Countries fetchCountries={fetchCountries}></Countries>
    </Suspense>
    </>
  )
}

export default App
