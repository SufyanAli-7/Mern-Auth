import React, { useContext, useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'

const EmailVerify = () => {

  axios.defaults.withCredentials = true
  const navigate = useNavigate()
  const inputRefs = useRef([])
  const { backendUrl , isLoggedIn,userData, getUserData } = useContext(AppContext)

  const handleInput = (e, index) => {
    if(e.target.value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {
    if(e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('')
    pasteArray.forEach((char, index) => {
      if(inputRefs.current[index]) {
        inputRefs.current[index].value = char
      }
    })
  }
  

  const handleSubmit = (e) => {
    e.preventDefault()
    const otpArry = inputRefs.current.map(input => input.value)
    const otp = otpArry.join('')
    axios.post(`${backendUrl}/api/auth/verify-account`, { otp })
    .then(res => {
      const { success, message } = res.data
      if(success) {
        toast.success(message)
        getUserData()
        navigate('/')
      }else {
        toast.error(message || 'Verification Failed')
      }
    })
    .catch(err => {
      toast.error(err.response?.data?.message || 'Verification Failed')
    })
  }


  useEffect(() => {
    isLoggedIn && userData && userData.isAccountVerified && navigate('/')
  }, [isLoggedIn, userData])
  return (
    <div className='flex items-center justify-center min-h-screen bg-linear-to-br from-blue-200 to-purple-400'>
      
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt=""
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />

      <form onSubmit={handleSubmit} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>
          Email Verify OTP
        </h1>

        <p className='text-center mb-6 text-indigo-300'>
          Enter the 6-digit code sent to your email id.
        </p>
        <div className='flex justify-between mb-8' onPaste={handlePaste}>
              {Array(6).fill(0).map((_, index) => (
                <input type="text" maxLength='1' key={index} required
                className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl  rounded-md '
                ref={el => inputRefs.current[index] = el}
                onInput={(e) => handleInput(e,index)}
                onKeyDown={(e) => handleKeyDown(e,index)}                
                />
              ))}
        </div>
        <button className='w-full py-3 bg-linear-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>Verify Email</button>
      </form>

    </div>
  ) 
}

export default EmailVerify