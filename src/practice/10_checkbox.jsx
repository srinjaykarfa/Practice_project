import React, { useState } from 'react'

const Checkbox = () => {
    const [value, setValue] = useState([])
    const handleChange=(e)=>{
            if (e.target.checked) {
                setValue([...value, e.target.value])
            } else {
                setValue(value.filter(item => item !== e.target.value))
            }
    }
    
  return (<>
    <p>Checkbox</p>
    <input onChange={handleChange} type="checkbox" name="php" id="php" value="PHP" />
    <label htmlFor="php">PHP</label>
    <br />
    <input onChange={handleChange} type="checkbox" name="python" id="python" value="Python" />
    <label htmlFor="python">Python</label>
    <br />
    <input onChange={handleChange} type="checkbox" name="java" id="java" value="Java" />
    <label htmlFor="java">Java</label>
    <br />
    <input onChange={handleChange} type="checkbox" name="javascript" id="javascript" value="JavaScript" />
    <label htmlFor="javascript">JavaScript</label>
    <br />
    <p>Selected: {value.join(", ")}</p>
  </>
  )
}

export default Checkbox