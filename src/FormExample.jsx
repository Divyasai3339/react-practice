import React, { useState } from 'react'
  import { ToastContainer, toast } from 'react-toastify';

const FormExample = () => {
        const notify = () => toast("Your Data is Uploaded Successfully!");

    const [userName, SetUserName] = useState("")

    const [newUserDetails, SetNewUserDetails] = useState("")
    

    const getUserName = (event) => {
        // console.log(event.target.value)
        SetUserName(event.target.value);
    }

    const userDetails=(e)=>{
        e.preventDefault();
        SetNewUserDetails(userName)
        notify()
    }
  return (
    <section className='formSection'>
        {/* <h2>Hello, {userName}</h2> */}
        <h2>Hello, {newUserDetails}</h2>
                <ToastContainer />

        {/* <br /> */}
        <div className='inputDiv'>
            <form onSubmit={userDetails}>
                <input type="text" name="name" placeholder="Enter Your Name" onChange={getUserName} />
                <br />
                {/* <button className='submitBtn' onClick={userDetails}>Submit</button> */}
                <button className='submitBtn' type='submit'>Submit</button>
            </form>
        </div>
    </section>
  )
}

export default FormExample