import React, { use, useState } from "react";
import { Link } from "react-router-dom";

const Register=()=> {
    const [user,setUser] = useState(
        {
            username:'',
            email:'',
            password:'',
            gender:'',
            city:'',
            dob:''
        }
    )

    const handleInput = (e)=>{
        e.preventDefault();
        console.log(user)
    }

    const handleSubmit=(e)=>{
        const {name,value}  = e.target

        setUser({...user,[name]:value})
    }
    
    // const {username,email,password,gender,city,dob}=user
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-8">

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create an Account
        </h2>

        <form onSubmit={handleInput}  className="space-y-5">

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              value={user.username}
              name="username"
              
              onChange={handleSubmit}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              value={user.email}
              onChange={handleSubmit}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              name="password"
              value={user.password}
              onChange={handleSubmit}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Gender */}
          <div>
            <label 
           
            className="block text-sm font-medium text-gray-600 mb-2">
              Gender
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input 
                type="radio" name="gender" value={"male"} checked={user.gender = "male"} onChange={handleSubmit} className="accent-blue-500" />
                Male
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" value={"female"} checked={user.gender = "female"} onChange={handleSubmit} className="accent-blue-500" />
                Female
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" value={"other"} onChange={handleSubmit} checked={user.gender = "other"} className="accent-blue-500" />
                Other
              </label>
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              City
            </label>
            <select 
            name="city"
            value={user.city}
            onChange={handleSubmit}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option>Select your city</option>
              <option>Bhubaneswar</option>
              <option>Cuttack</option>
              <option>Puri</option>
              <option>Balasore</option>
              <option>Rourkela</option>
            </select>
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              name="dob"
              value={user.dob}
              onChange={handleSubmit}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Register
          </button>

          {/* Login link */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}
export default Register