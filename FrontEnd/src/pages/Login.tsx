import { useNavigate } from "react-router-dom"
import { useState } from "react";
// import axios from 'axios';
import { TextField, Button, Box, Typography, Paper,IconButton,InputAdornment} from '@mui/material';
import { Link } from "react-router-dom";
import { login } from "../services/allApi";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';


const Login = () => {

  const navigate = useNavigate();
  const [formData,setFormData] = useState({email:"",password:""});

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
    setFormData(prev=>({...prev,[e.target.name]:e.target.value}));
  };

  const handleSubmit = async (e:React.FormEvent)=>{
    e.preventDefault();
    try{
      // await axios.post('http://localhost:4000/api/login',formData);
      const res = await login(formData);            
      localStorage.setItem('token',res.data.accesstoken)
      navigate('/dashboard');
    }
    catch(err:any){
      alert(err.response.data.error || "Login failed");
    }

  };

  return (
    <div>
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Paper   elevation={5} sx={{ p: 4, width: 450,height:450,borderRadius:5}}>
        <Typography variant="h4"sx={{color:"#096B68",fontWeight:"bold", mb:5}} gutterBottom>Login</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            onChange={handleChange}
            required
            sx={{mb:4,
                "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                borderColor: "#129990", // Your focus color
                },},
            }}            
          />
          <TextField
            label="Password"
            name="password"
            type={showPassword ? "text":"password"}
            fullWidth
            margin="normal"
            onChange={handleChange}
            required
            sx={{mb:4,
                "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                borderColor: "#129990", // Your focus color
                },},
            }}
              InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(prev => !prev)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}          
          />
          <Button type="submit" variant="contained" fullWidth sx={{height:50, mt: 2, bgcolor:"#129990","&:hover":{bgcolor:"#096B68"} }}>
            <h2>Login</h2>
          </Button>
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
               Don't have an account?{" "}
               <Link to="/"  >
                SignUp 
               </Link>
          </Typography>
        </form>
      </Paper>
    </Box>
    </div>
  )
}

export default Login