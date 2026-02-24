

import React from 'react'

import { useState, useEffect } from 'react'

const StateMgm = () => {
    const [city,setCity] = useState('Hyd');
    // console.log(city)
    // setCity('kkd');
    // console.log(city)

    useEffect(()=>{
        if(city === "Goa"){
            setCity("Banglore")
        }else{
            setCity('Delhi')
        }

    },[city])


  return (
    <div>
       <h1>I live in {city}</h1> 
    </div>
  )
}

export default StateMgm