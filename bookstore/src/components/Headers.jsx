import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";

const Headers = (props) => {
  const {getSearch} = props
  const navigate = useNavigate();
  const [search,setSearch] = useState("");
  const [sidebar, setSidebar] = useState(false);
  const [logout, setLogout] = useState(false);

  const handleSideBar = () => setSidebar((preState) => !preState);
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };



  const renderSearch = () => (
    <div className="h-full flex items-center justify-between w-[70%] md:w-[50%]">
      <input
        className="w-[75%] bg-gray-100 px-3 outline-none h-full"
        placeholder="Enter Book name..."
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={() => getSearch(search)} className="w-[25%] cursor-pointer text-white bg-green-500 h-full">
        Search
      </button>
    </div>
  );

  const renderLogo = () => <h2>B</h2>;

  const renderProfile = () => (
    <Link className="self-end md:self-center" to="/profile">
      <CgProfile className="cursor-pointer text-blue-500" size={25} />
    </Link>
  );

  const renderMobileView = () => (
    <div className="md:hidden bg-white flex h-full justify-between items-center px-2">
      {/* Logo */}
      {renderLogo()}

      {/* search */}
      {renderSearch()}

      {/* sidebar */}
      <button className="cursor-pointer" onClick={handleSideBar}>
        {sidebar ? "Close" : "Open"}
      </button>

      <nav
        className={`w-[60%] border-black bg-white border transition-all duration-300 ease-in-out flex flex-col p-2 h-[90vh] fixed ${sidebar ? "right-0" : "-right-full"} top-13`}
      >
        {renderProfile()}
        <ul className="flex flex-col mt-8">
          {[
            { to: "/", label: "Home" },
            { to: "/allbooks", label: "Books" },
            { to: "/cart", label: "Cart" },
          ].map(({ to, label }) => (
            <li key={to} className="mb-2">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `block px-4 py-3 border border-black cursor-pointer ${
                    isActive ? "bg-black text-white" : "bg-white text-black"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setLogout(true)}
          className="bg-red-300 px-10 mt-auto py-2 mb-3 cursor-pointer"
        >
          Logout
        </button>
      </nav>
    </div>
  );

  const renderLaptopView = () => (
    <div className="hidden md:flex items-center h-full px-3 justify-between">
      {/*Logo */}
      {renderLogo()}

      {/* search */}
      {renderSearch()}

      <nav className="w-[23%]">
        <ul className="flex items-center justify-between w-full">
          <li className="font-semibold cursor-pointer px-3">
            <NavLink to="/">Home</NavLink>
          </li>
          <li className="font-semibold cursor-pointer px-3">
            <NavLink to="/allbooks">Book</NavLink>
          </li>

          <li className="font-semibold cursor-pointer px-3">
            <NavLink to="/cart">Cart</NavLink>
          </li>
        </ul>
      </nav>
      <button
        onClick={() => setLogout(true)}
        className="bg-red-300 px-3 rounded-2xl cursor-pointer py-1"
      >
        Logout
      </button>
      {renderProfile()}
    </div>
  );

  const renderLogoutView = () => (
    <div className="bg-gray-200 w-[90%] md:w-[60%] lg:w-[40%] h-50 flex flex-col justify-center items-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 shadow-xl rounded-xl">
      <h1 className="text-center font-semibold text-xl">
      Are you sure! want to logout?

      </h1>
      <div className="flex items-center w-[50%] justify-around mt-5">
        <button
          onClick={() => setLogout(false)}
          className="bg-blue-400 rounded cursor-pointer px-4 py-1"
        >
          No
        </button>
        <button
          onClick={handleLogout}
          className="bg-red-600 cursor-pointer rounded px-4 py-1"
        >
          Yes
        </button>
      </div>
    </div>
  );

  return (
    <>
  <header className="h-12 sticky top-0 z-50 bg-white py-1.5 shadow-lg">
    {renderMobileView()}
    {renderLaptopView()}
  </header>

  {logout && (
    <div className="fixed top-12 right-0 z-50">
      {renderLogoutView()}
    </div>
  )}
</>
  );
};

export default Headers;
