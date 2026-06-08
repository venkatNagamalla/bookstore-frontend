import {useEffect,useState} from 'react'
import Headers from './Headers'

// set loader here

const apiStatusConstants = {
    initial: "INITIAL",
    inProgress: "IN_PROGRESS",
    success : "SUCCESS",
    failure: "FAILURE",
}

const Profile = () => {

    const [user,setUser] = useState("");
    const [apiStatus,setApiStatus] = useState(apiStatusConstants.initial)
 

    const getProfileDetails = async() => {
        const url = "https://bookstore-backend-xuej.onrender.com/auth/profile";
        const token = localStorage.getItem("token");
        const options = {
            method: "GET",
            headers:{
                "Authorization": `Bearer ${token}`
            }
        }
        const response =await fetch(url,options);
        if(!response.ok){
           setApiStatus(apiStatusConstants.failure);
           return;
        }

        const data = await response.json();
        setApiStatus(apiStatusConstants.success);
        setUser(data.name);
    }

  useEffect(()=>{
     getProfileDetails()
  },[])


  return (
    <>
        <Headers/>
        <section className='flex items-center justify-center h-[90vh]'>
            <h1 className='text-2xl font-semibold'>Hello, <span className='text-green-600'>{user.toUpperCase()}!</span></h1>
        </section>
    </>
  )
}

export default Profile