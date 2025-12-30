import React, {useState} from 'react';
import AuthLayout from '../../components/layouts/AuthLayout';
import {useNavigate} from 'react-router-dom';
import { Link } from 'react-router-dom';
import input from '../../components/inputs/input';
import { validateEmail } from '../../utils/helper';
import ProfilePhotoSelector from '../../components/inputs/profilePhotoSelector';
import { useContext } from 'react';
import { UserContext } from '../../context/userContext';
import uploadImage from '../../utils/uploadImage';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';


const SignUp = () =>{
    const [profilePic, setProfilePic] = useState(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const {updateUser}=useContext(UserContext)
    const navigate=useNavigate();

    //Handle Sign Up Submit
    const handleSignUp=async (e) =>{
        e.preventDefault();

        let profileImageUrl = "";

        if(!fullName){
            setError("Please enter your name");
            return;
        }

        if(!validateEmail(email)) {
            setError("Please enter a valid email address");
            return;
        }

        if(!password){
            setError("Please enter the password");
            return;
        }

        setError("");

        //Signup API call
        try{

            // Upload image if present
            if(profilePic){
                const imgUploadRes = await uploadImage(profilePic);
                profileImageUrl=imgUploadRes.imageUrl || "";
            }
            const response=await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
                fullName,
                email,
                password,
                profileImageUrl
            });

            const {token, user}=response.data;

            if(token){
                localStorage.setItem("token",token);
                updateUser(user);
                navigate("/dashboard");
            }
        } catch(error){
            if(error.response && error.response.data.message){
                setError(error.response.data.message);
            }else{
                setError("Something went wrong. Please try again.");
            }
        }
    };
    
    return(
        <AuthLayout>
            <div className="lg:w-[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-black">Create an Account</h3>
                    <p className="text-xs text-slate-70 mt-[5px] mb-6">
                        Join us today entering your details below.
                    </p>

                    <form onSubmit={handleSignUp}>

                        <ProfilePhotoSelector image={profilePic}setImage={setProfilePic}/>
                        <div className="grid grid-cols-1 md:grid-cols2 gap-4">
                            <label>Full Name</label>
                            <input
                            value={fullName}
                            onChange={({target})=> setFullName(target.value)}
                            placeholder="Name"
                            type="text"
                            />

                            <label>Email Address</label>
                            <input
                            value={email}
                            onChange={({target})=>setEmail(target.value)}
                            placeholder="email@mail.com"
                            type="text"
                            />
                            
                            <label>Password</label>
                            <input
                            value={password}
                            onChange={({target})=>setPassword(target.value)}
                            placeholder="Min 8 characters"
                            type="password"
                            /><br/>

                        </div>
                         {error && <p className="text-red-500 text-xs pb-2.5 ">{error}</p>}
                        
                            <button type="Submit" className="btn-primary">
                               SIGNUP
                            </button>
                        
                            <p className="text-[13px] text-slate-800 mt-3">
                               Already have an account?{""}
                            <Link className="font-medium text-purple-600 underline" to="/login">
                                Login</Link>
                            </p>
                    </form>
            </div>
        </AuthLayout>
    )
}

export default SignUp;