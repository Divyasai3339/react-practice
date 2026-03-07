import React, { useState } from 'react'

// spread operator
const one = ["apple","mango"]
const two = ["grapes","orange"]
const three = ["pineapple", "banana"]
const fruits = [...one, ...two, ...three]
console.log(fruits)

const obj1 = {a:1, b:2}
const obj2 = {c:3, d:4}

const total = {...obj1, ...obj2}
console.log(total)


const Circuit = () => {
    const [game, setGame] = useState(true)

    const MyGame = () =>{
        return(
            <div>
                <h2>I like Cricketer Dhoni</h2>
            </div>
        )
    }

  return (
    <div>
    {/* {game && <div>I like Cricket</div>} */}
    {game && <MyGame/>}

    </div>
  )
}

export default Circuit