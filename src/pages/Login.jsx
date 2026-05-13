import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/auth';

function Login ()
{
    const navigate = useNavigate();
    const [ email, setEmail ] = useState( "" );
    const [ password, setPassword ] = useState( "" );
    const [ error, setError ] = useState( "" );

    const handleSubmit = async ( event ) =>
    {
        event.preventDefault();

        if ( password.length < 3 )
        {
            setError( "Password needs to be at least 3 characters long" );
            return;
        }
        if ( !email || !password )
        {
            setError( "All fields are required" );
            return;
        }

        try
        {
            await loginUser( { email, password } );
            navigate( "/" );
        } catch ( error )
        {
            setError( "Login failed." );
        }
    };

    return (
        <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-6">Login</h1>
            <form
                className="bg-white rounded-xl shadow-2xl border-grey-200 p-8 space-y-8"
                onSubmit={ handleSubmit }
            >
                { error && (
                    <p className="bg-red-200 text-red-600 p-2 rounded-sm">{ error }</p>
                ) }
                <label htmlFor="email" className="block">
                    <span className="block text-sm font-medium text-gray-700">Email</span>
                    <input
                        id="email"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        type="text"
                        value={ email }
                        placeholder="email"
                        onChange={ ( e ) => setEmail( e.target.value ) }
                    />
                </label>
                <label htmlFor="password" className="block">
                    <span className="block text-sm font-medium text-gray-700">Password</span>
                    <input
                        id="password"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        type="password"
                        value={ password }
                        placeholder="password"
                        onChange={ ( e ) => setPassword( e.target.value ) }
                    />
                </label>
                <button
                    className="bg-blue-400 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                    type="submit"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;
