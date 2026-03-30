import React, { useState } from 'react'
import '../style/register.scss'
import FormGroup from '../components/FormGroup'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
const Register = () => {
  
    const [email, setemail] = useState('') ; 
    const [password, setpassword] = useState('');
    const [username, setusername] = useState('');
    const navigate=useNavigate();

    const {loading,handleRegister}=useAuth();

    async function handleSubmit(e){
    e.preventDefault();
    await handleRegister({username,email,password})
    .then(()=>{
      navigate('/')
    })
}
  return (
  <main className="register-page">
      <div className="form-container">
        <h1>Register</h1>
        <form
        onSubmit={handleSubmit}>
          <FormGroup        
          onChange={(e)=>{setusername(e.target.value)}}   
          id="username" type="text" name="Username" placeholder="Enter username"/>
          <FormGroup 
          onChange={(e)=>{setemail(e.target.value)}}
          id="email" type="email" name="Email" placeholder="Enter email"/>
          <FormGroup
          onChange={(e)=>{setpassword(e.target.value)}}
          id="password" type="password" name="password" placeholder="Enter password"/>
          <button className='btn' type='submit'>Register now</button>
          <p>Already have an account? <Link to='/login'> login</Link></p>
        
        </form>
      </div>

    </main>
  )
}

export default Register
