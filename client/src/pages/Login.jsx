import { useState, useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {

  const { backendUrl, setIsLoggedIn , getUserData} = useContext(AppContext)

  const navigate = useNavigate();
  const [state, setState] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = (e) => {
  
      e.preventDefault();

      axios.defaults.withCredentials = true;

      if (state === "signup") {

         axios.post(`${backendUrl}/api/auth/register`, {
          name,
          email,
          password
        }).then((res) => {
          const { success, message } = res.data;
          if (success) {
            toast.success(message)
            setIsLoggedIn(true);
            getUserData();
            navigate('/')
          }
        })
          .catch((err) => {
            const { message } = err.response?.data;
            toast.error(message)
          })

      }    

      else {
         axios.post(`${backendUrl}/api/auth/login`, { email, password })
          .then((res) => {
            const { success, message } = res.data;
            if (success) {
              toast.success(message)
              setIsLoggedIn(true);
              getUserData();
              navigate('/')
            }
          })
          .catch((err) => {
            const { message } = err.response?.data;
            toast.error(message)
          })
      }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400">
      <img
        onClick={() => { navigate('/') }}
        src={assets.logo}
        alt="Login"
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
      />
      <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">
        <h2 className="text-3xl font-semibold text-white text-center mb-3">
          {state === "signup" ? "Create Your Account" : "Login to Your Account"}
        </h2>
        <p className="text-center text-sm mb-6">
          {state === "signup"
            ? "Sign up to get started"
            : "Login to your account"}
        </p>

        <form onSubmit={onSubmitHandler}>
          {state === "signup" && (
            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
              <img src={assets.person_icon} alt="" />
              <input
                className="bg-transparent outline-none"
                type="text"
                placeholder="Full Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
            <img src={assets.mail_icon} alt="" />
            <input
              className="bg-transparent outline-none"
              type="email"
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
            <img src={assets.lock_icon} alt="" />
            <input
              className="bg-transparent outline-none"
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <p onClick={() => { navigate('/reset-password') }} className="mb-4 text-indigo-500 cursor-pointer">
            Forgot Password?
          </p>
          <button className="w-full py-2.5 rounded-full bg-linear-to-r from-indigo-500 to-indigo-950 cursor-pointer text-white font-medium">
            {state === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
        {state === "signup" ? (
          <p className="text-gray-400 text-center text-xs mt-4">
            Already have an account?{" "}
            <span onClick={() => { setState('login') }} className="text-blue-400 cursor-pointer underline">
              Login here
            </span>
          </p>
        ) : (
          <p className="text-gray-400 text-center text-xs mt-4">
            Don't have an account?{" "}
            <span onClick={() => { setState('signup') }} className="text-blue-400 cursor-pointer underline">
              Sign up
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
