import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/auth';

function Register ()
{
    const navigate = useNavigate();
    const [ fullName, setFullName ] = useState( "" );
    const [ email, setEmail ] = useState( "" );
    const [ password, setPassword ] = useState( "" );
    const [ error, setError ] = useState( "" )
    const handleSubmit = ( event ) =>
    {
        event.preventDefault();

        if ( password.length < 3 )
        {
            setError( "Password needs to be at least 3 characters long" );
            return;
        }
        if ( !fullName || !email || !password )
        {
            setError( "All fields are required" )
            return
        }
        registerUser( { fullName, email, password } ).then( () => navigate( './login' ) )
    }
    return (
        <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-6">create new account</h1>
            <form
                className='bg-white rounded-xl shadow-2xl border-grey-200 p-8 space-y-8'
                onSubmit={ handleSubmit }
            >
                { error &&
                    <p className='bg-red-200 text-red-600 p-2 rounded-sm'>
                        { error }
                    </p>
                }

                <label htmlFor='' className="block">
                    <span className='block text-sm font-medium text-gray-700'>Full name</span>
                    <input
                        className='w-full rounded-lg border border-gray-300 px-3 py-2'
                        type='text'
                        placeholder='fullname' onChange={ ( e ) => setFullName( e.target.value ) } />
                </label>
                <label htmlFor='' className="block">
                    <span className='block text-sm font-medium text-gray-700'>Email</span>
                    <input
                        className='w-full rounded-lg border border-gray-300 px-3 py-2'
                        type='text'
                        placeholder='email' onChange={ ( e ) => setEmail( e.target.value ) } />
                </label>
                <label htmlFor='' className="block">
                    <span className='block text-sm font-medium text-gray-700'>Password</span>
                    <input
                        className='w-full rounded-lg border border-gray-300 px-3 py-2'
                        type='password'
                        placeholder='password' onChange={ ( e ) => setPassword( e.target.value ) } />
                </label>
                <button className=' bg-blue-400 text-white px-4 py-2 rounded-md hover:bg-blue-600' type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register