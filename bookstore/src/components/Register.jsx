import { useState } from "react";
import {useNavigate, Link} from 'react-router-dom'

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errorState, setErrorState] = useState(false);
  const [error, setError] = useState("");

  

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!email.endsWith("@gmail.com")) {
      setErrorState(true);
      setError("Enter Valid Email!");
    } else if (name === "") {
      setErrorState(true);
      setError("Enter name!");
    } else if (password === "") {
      setErrorState(true);
      setError("Enter Password!");
    } else {
      setErrorState(false);
      setError("");
      const url = "hhttps://bookstore-backend-xuej.onrender.com/auth/register";
      const userData = JSON.stringify({ email, name, password });
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: userData,
      };

      const response = await fetch(url, options);
      if (!response.ok) {
        const err = await response.json();
        setErrorState(true)
        setError(err.message)
        return
      }
      navigate("/login")      
      
    }
  };

  const handleShowPass = () => setShowPass((prev) => !prev);

  const renderRegister = () => (
    <form className="p-2 flex flex-col">
      <div className="flex flex-col">
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          id="email"
          className="bg-gray-300 text-sm rounded outline-0 mt-1 px-2 h-8"
          placeholder="Enter email here..."
        />
      </div>
      <div className="flex flex-col mt-3">
        <label htmlFor="name" className="text-sm font-semibold">
          Name
        </label>
        <input
          type="text"
          id="name"
          onChange={(e) => setName(e.target.value)}
          className="bg-gray-300 text-sm rounded outline-0 mt-1 px-2 h-8"
          placeholder="Enter name here..."
        />
      </div>
      <div className="flex flex-col mt-3">
        <label htmlFor="password" className="text-sm font-semibold">
          Password
        </label>
        <input
          type={`${showPass ? "text" : "password"}`}
          id="password"
          onChange={(e) => setPassword(e.target.value)}
          className="bg-gray-300 text-sm rounded outline-0 mt-1 px-2 h-8"
          placeholder="Enter password here..."
        />
      </div>
      <div className="mt-3 flex items-center">
        <input
          onClick={handleShowPass}
          id="regShowPass"
          className="h-4 w-4"
          type="checkbox"
        />
        <label
          htmlFor="regShowPass"
          className="ml-1 text-sm font-semibold cursor-pointer"
        >
          Show Password
        </label>
      </div>
      <p className="text-xs mt-1 text-red-500">{errorState ? `*${error}` : ""}</p>
      <button
        onClick={handleRegister}
        className="bg-green-500 cursor-pointer text-white px-3 mt-5 py-2"
      >
        Register
      </button>
      <p className='text-center mt-3 text-sm'>Already Registered? Please Login <Link className="text-green-600" to="/login">Here</Link></p>
    </form>
  );

  return (
    <section className="login-bg h-screen flex justify-center items-center">
      <div className="bg-white w-[90%] md:w-[60%] lg:w-[40%] xl:w-[35%]  py-6 rounded-md p-2">
        <h3 className="text-center text-2xl font-semibold text-green-500 mb-5">
          Register before login
        </h3>
        {renderRegister()}
      </div>
    </section>
  );
};

export default Register;
