import React from 'react'
import { NavLink } from 'react-router-dom'
import { getUser } from '../services/auth';

function Navbar ()
{

    const linkClass = ( { isActive } ) =>
        `text-sm font-medium transition-colors  ${ isActive
            ? 'text-blue-600' : 'text-gray-600 hover: text-gray-900'
        }`
    const user = getUser();
    return (
        <header className="border-b border-gray-200 bg-white gap-7">
            <div className="mx-auto flex items-center justify-between max-w-6xl px-4 py-4">
                <div>
                    <h1>Real Estate</h1>
                </div>
                <nav className="flex gap-2">
                    <nav className="flex gap-4 items-center">
                        <NavLink to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</NavLink>
                        <NavLink to="/properties" className="text-gray-700 hover:text-blue-600 font-medium transition-colors"> Properties</NavLink>
                        { !user && (
                            <>
                                <NavLink to="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors" > Login</NavLink>
                                <NavLink to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Register</NavLink>
                            </>
                        ) }
                        { user && (
                            <>
                                <li>
                                    <NavLink to="/dashboard" className={ linkClass }>dashboard</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/myproperties" className={ linkClass }>My Properties</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/addproperty" className={ linkClass }>Add Property</NavLink>
                                </li>
                                <li>
                                    Hi,{ user.fullName }
                                </li>
                                <li>
                                    <button>Log Out</button>
                                </li>
                            </>
                        ) }
                    </nav>
                </nav>
            </div>
        </header>
    )
}

export default Navbar;