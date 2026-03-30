import React, { useState } from 'react'
import '../style/login.scss'
import FormGroup from '../components/FormGroup'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
  const [email, setemail] = useState('') ; 
  const [password, setpassword] = useState('');
  const navigate=useNavigate();

  const {loading,handleLogin}=useAuth();
  async function handleSubmit(e){
    e.preventDefault();
    await handleLogin({email,password})
    .then(()=>{
      navigate('/')
    })
}
  return (
    <main className="login-page">
      <div className="form-container">
        <h1>Login</h1>
        <form 
        onSubmit={handleSubmit}>
          <FormGroup
          onChange={(e)=>{setemail(e.target.value)}}
          id="email" type="email" name="Email" placeholder="Enter email or username"/>
          <FormGroup
          onChange={(e)=>{setpassword(e.target.value)}}

          id="password" type="password" name="password" placeholder="Enter password"/>
          <button className='btn' type='submit'>Login</button>
          <p>Don't have an account? <Link to='/register'> register now</Link></p>

        </form>
      </div>

    </main>
  )
}

export default Login
