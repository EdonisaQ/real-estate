const baseUrl = "http://localhost:3000";

export function registerUser ( newUser )
{
    return fetch( `${ baseUrl }/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( newUser ),
    } ).then( ( response ) => response.json() );
}

export function loginUser ( { email, password } )
{
    return fetch( `${ baseUrl }/users?email=${ encodeURIComponent( email ) }` )
        .then( ( response ) => response.json() )
        .then( ( users ) =>
        {
            const user = users.find( ( u ) => u.password === password ); 
            if ( !user )
            {
                localStorage.removeItem( "user" );
                return null;
            }
            localStorage.setItem( "user", JSON.stringify( user ) );
            return user;
        } )
        .catch( () =>
        {
            localStorage.removeItem( "user" );
            return null;
        } );
}

export function getUser ()
{
    const currentUser = localStorage.getItem( "user" );
    if ( !currentUser || currentUser === "undefined" )
    { 
        return null;
    }
    return JSON.parse( currentUser );
}
