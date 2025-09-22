import React, { useState } from 'react'

function Render() {

    const[coin,setcoin]=useState(true)
let message
    coin?message="head":message="tail"
    function flipfun(){
        setcoin(!coin)
    }
  return (
    <div>
      <h1>{message}</h1>
      <button onClick={flipfun}>flip</button>
    </div>
  )
}

export default Render
