import React, { use } from 'react'

import { userData } from './data'

// console.log(userData)

// let sampleArray = ["Apple","Mango",100, {userName:"Kalyan"}]

let fruits = ['Apple',"mango"]
let players = [
    {
        cricket: "Dhoni",
        tennis: "Sania",
        chess: "Anand",
        hockey: "Dyan Chand"
    },
    {
        cricket: "Msd",
        tennis: "Sania",
        chess: "Anand",
        hockey: "Dyan Chand"
    }
]

const SampleArray = () => {
  return (
    <div>
        {/* {sampleArray[1]}        
        <h2>{sampleArray[0]} is Red in color</h2>
        <h2>my age is {sampleArray[2]}</h2>
        <h2>my name is {sampleArray[3].userName}</h2> */}

        {/* {fruits[0]} */}

        {/* {players.map((item)=>{
            return(
                <div>
                    <h2>My Fav Cricketer {item.cricket}</h2>
                    <h2>My Fav Player in Tennis {item.tennis}</h2>
                    <h2>My Fav Player in Chess {item.chess}</h2>
                    <h2>My Fav player in hockey {item.hockey}</h2>
                    
                </div>
            )
        })} */}

        {/* {players[0].chess} <br />
        {players[0].tennis} <br />
        {players[0].cricket} <br />
        {players[0].hockey} */}


        {/* {players.slice(0,1).map((item, index) => (
  <div key={index}>
    <h2>My Fav Cricketer {item.cricket}</h2>
    <h2>My Fav Player in Tennis {item.tennis}</h2>
    <h2>My Fav Player in Chess {item.chess}</h2>
    <h2>My Fav Player in Hockey {item.hockey}</h2>
  </div>
))} */}


    {userData.map((user)=>{
        return (
            <div style={{border:"1px solid blue"}}>
                <div>{user.username}</div>
                <div>{user.email}</div>
                <div>{user.address.street}</div>
            </div>
        )
    })}


    </div>
  )
}

export default SampleArray