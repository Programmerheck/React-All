import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

    // const [data, setData] = useState({})

    // useEffect(() => {
    //     fetch('https://api.github.com/users/octocat')
    //         .then(response => response.json())
    //         .then(data => {
    //             setData(data)
    //         })
    // }, [])

    return (
        <div className='text-center text-white text-3xl p-4 m-4 bg-gray-600'>
            <h1>Github User</h1>
            <p>Name: {data?.name}</p>
            <p>Username: {data?.login}</p>
            <img src={data?.avatar_url} alt="avatar" className='mx-auto w-32 rounded-full' />
        </div>
    )
}

export default Github

export const githubInfoLoader = async ()=>{
    const response = await fetch('https://api.github.com/users/octocat')
    return response.json()
}

// import React, { useEffect, useState } from 'react'

// function Github() {
//     const [data, setData] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState(null)
//     const [username, setUsername] = useState("octocat")

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 setLoading(true)
//                 setError(null)

//                 const res = await fetch(`https://api.github.com/users/${username}`)
                
//                 if (!res.ok) {
//                     throw new Error("User not found")
//                 }

//                 const result = await res.json()
//                 setData(result)

//             } catch (err) {
//                 setError(err.message)
//             } finally {
//                 setLoading(false)
//             }
//         }

//         fetchData()
//     }, [username])

//     return (
//         <div className='text-center text-white p-4 m-4 bg-gray-600 rounded-lg'>

//             <h1 className='text-3xl mb-4'>Github Profile Finder</h1>

//             {/* Input */}
//             <input
//                 type="text"
//                 placeholder="Enter GitHub username"
//                 className="p-2 rounded text-black"
//                 onChange={(e) => setUsername(e.target.value)}
//             />

//             {/* Loading */}
//             {loading && <p className='mt-4'>Loading...</p>}

//             {/* Error */}
//             {error && <p className='mt-4 text-red-400'>{error}</p>}

//             {/* Data */}
//             {data && !loading && (
//                 <div className='mt-4'>
//                     <h2 className='text-2xl'>{data.name}</h2>
//                     <p>@{data.login}</p>
//                     <img 
//                         src={data.avatar_url} 
//                         alt="avatar" 
//                         className='mx-auto w-32 rounded-full mt-2'
//                     />
//                     <p className='mt-2'>Followers: {data.followers}</p>
//                     <p>Public Repos: {data.public_repos}</p>
//                 </div>
//             )}

//         </div>
//     )
// }

// export default Github