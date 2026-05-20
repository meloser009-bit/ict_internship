import React from 'react'
import Typography from '@mui/material/Typography';

const Profile = (props) => {
  return (
    <div>
        <Typography variant='h3' >Welcome {props.name}</Typography>
        <Typography variant='h3' >{props.age}</Typography>
        
    </div>

  )
}

export default Profile