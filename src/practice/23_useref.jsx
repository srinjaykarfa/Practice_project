import React, { useRef } from 'react'

const Useref = () => {
    const inputtag = useRef(null)
    const handleInput=()=>{
        // console.log(inputtag.current.value)
        inputtag.current.focus()
        inputtag.current.style.backgroundColor="#b94848"

    }
  return (
    <>
        <div>Useref</div>
        <label htmlFor="name">Name: </label>
        <input ref={inputtag} type="text" name="name" id="name" placeholder='Enter your name...' />
        <button onClick={handleInput}>Submit</button>
        
    </>
  )
}

export default Useref