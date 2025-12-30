import React, {useState} from 'react'
import {FaRegEye, FaRegEyeSlash} from 'react-icons/fa';


const input = ({value, onChange, placeholder, label, type}) =>{
    const [showPassword, setShowPassword]= useState(false);

    const toggleShowPassword = ()=>{
        setShowPassword(!showPassword);
    };
    return(
        <div>
            <label className="text-[13px] text-slate-800"></label><br/>
            <div className="input-box">
            <input 
              type={type === 'password' ? (showPassword ? 'text' : 'password') : type} // Corrected type assignment
              placeholder={placeholder}
              className="w-full bg-transparent outline-none"
              value={value}
              onChange={(e) => onChange(e)}
            />
            </div>
        </div>
    )
}

export default input;

