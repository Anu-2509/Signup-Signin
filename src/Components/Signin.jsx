import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';
import { userContext } from '../Context/DataContext';


const Signin = () => {
const {toggler,settoggler,users} = useContext(userContext)
const {register, handleSubmit, reset, formState:{ errors }} = useForm();
const SubmitHandler = (data) => {
    const isUser = users.find ((users) => data.email === users.email && data.password === users.password);
    if(isUser) {toast.success("User Logged In!"); reset();}
    else toast.error("User Not Found!")
}
console.log(errors);

  return (
  <div className='flex items-center justify-center m-10'>
    <div>
      <div className='w-[260px] h-[350px] flex flex-col justify-center items-center border-1 border-gray-300 relative'>
        <img className='w-[200px] mb-3' src="src/Components/insta img.jpeg" alt="Login Image" />
       
        <form onSubmit={handleSubmit(SubmitHandler)} className='flex flex-col items-center'>
         
           <input {...register('email',{required:"Email cannot be empty!"})} className='w-[200px] text-xs  border-1 border-gray-300 p-2 ' type="text" placeholder='Phone number,username or email address'/>
            <small className='mb-2 text-red-600 text-xs'>{errors?.email?.message}</small>
           <input {...register("password",{required:"Password cannot be empty!"})} className='w-[200px] text-xs border-1 border-gray-300 p-2' type="password" placeholder='Password'/>
            <small className='mb-2 text-red-600 text-xs'>{errors?.password?.message}</small>
           <button className='w-[200px] text-center bg-blue-400 text-white font-bold p-0.5 rounded mb-5' >Log in</button>
          
          <section className='flex items-center gap-3 mb-3'>
             <hr className='w-[80px] border-0.5 border-gray-300'></hr>
               <span className='font-semibold text-xs text-gray-500'>OR</span>
             <hr className='w-[80px] border-0.5 border-gray-300'></hr>
          </section>

           <h2 className='font-semibold text-blue-500 text-xs mb-3'>Log in with Facebook</h2>
          <p className='text-[rgb(41, 55, 107] text-xs'>Forgotten your password?</p>
      
        </form>
      </div>
        <div className='w-[260px] h-[50px] border-1 border-gray-300 mt-2 text-center p-2 text-xs flex items-center justify-center font-normal text-gray-600'>
          <p>Don't have an account? <button className='text-blue-400 bg-white font-bold' onClick={() => settoggler(!toggler)}>Sign up</button></p>
        </div>
    </div>
  </div>
  )
}

export default Signin