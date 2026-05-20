import React from 'react'
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Login = () => {
  return (
    <div>
        {/*<h3>Welcome to Login page </h3>
        <br/><br/>
        <form action="">
            <input type="text" placeholder='USERNAME' />    
            <br />
            <br/>
            <input type="password" placeholder='PASSWORD' />
            <br />
            <br />
            <button type='submit'>LOGIN</button>
        </form>
        <br /><br /><br /><br /><br /><br /><br />*/}

        
      <Typography variant="h3" gutterBottom>
        Welcome to login Page
      </Typography>
      <br /><br />
      <TextField id="filled-basic" label="Username" variant="outlined" />
      <br /><br />
      <TextField id="filled-basic" label="Password" variant="filled" />
      <br /><br />
      <Button variant="outlined">Login</Button><br /><br />
      <Button variant="contained">Signup</Button>
      
      
   
      
        
    </div>
  )
}

export default Login