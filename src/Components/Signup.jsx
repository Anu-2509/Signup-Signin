import { useForm } from 'react-hook-form';
import { nanoid } from 'nanoid'
import { useContext } from 'react';
import { userContext } from '../Context/DataContext';
const Signup = () => {
const {toggler,settoggler,users,setusers} = useContext(userContext)
const {register,handleSubmit,reset} = useForm();
const SubmitHandler = (data) => {
    data.id  = nanoid();
     let copyusers = [...users];
     copyusers.push(data);
     setusers(copyusers);
     reset();
}
  return (
    <div className='flex items-center justify-center m-5'>
      <div>
        <div className='w-[260px] h-[407px] flex flex-col justify-center items-center border-1 border-gray-300 relative'>
              <img className='w-[200px] mb-2' src="src/Components/insta img.jpeg" alt="" />
              <p className='text-xs font-semibold text-gray-500 text-center mb-3'>Sign up to see photos and videos<br/>from your friends.</p>
              <h2 className='w-[200px] font-bold text-white bg-blue-400 text-xs mb-3 p-2 rounded text-center'>Log in with Facebook</h2>
              <section className='flex items-center gap-3 mb-3'>
                <hr className='w-[80px] border-0.5 border-gray-300'></hr>
                  <span className='font-semibold text-xs text-gray-500'>OR</span>
                <hr className='w-[80px] border-0.5 border-gray-300'></hr>
              </section>

              <form onSubmit={handleSubmit(SubmitHandler)} className='flex flex-col items-center'>
                 <input {...register("email")} className='w-[200px] text-xs  border-1 border-gray-300 p-2 mb-2' type="text" placeholder='Mobile number or email address'/>
                 <input {...register("password")} className='w-[200px] text-xs  border-1 border-gray-300 p-2 mb-2' type="password" placeholder='Password'/>
                 <input {...register("Full Name")} className='w-[200px] text-xs  border-1 border-gray-300 p-2 mb-2' type="text" placeholder='Full Name' />
                 <input {...register("Username")} className='w-[200px] text-xs  border-1 border-gray-300 p-2 mb-2' type="text" placeholder='Username' />
               
                 <button className='w-[200px] text-center bg-blue-400 text-white font-bold p-0.5 rounded mb-5'>Sign up</button>
              </form>
          </div>
                <div className='w-[260px] h-[50px] border-1 border-gray-300 mt-2 text-center p-2 text-xs flex items-center justify-center font-normal text-gray-600'>
                  <p>Have an account? <button className='text-blue-400 bg-white font-bold' onClick={() => settoggler(!toggler)}>Log in</button></p>
                </div>
      </div>
    </div>
    
  )
}

export default Signup