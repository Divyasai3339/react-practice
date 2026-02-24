
import React from 'react'

function FirstComp(props) {
    console.log(props)
  return (
    <div>{props.name}</div>
  )
}

export default FirstComp