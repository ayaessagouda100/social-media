import React, { useContext } from 'react'
import logo from '../../assets/gradient-logo-template-with-abstract-shape.png'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../Context/UserContext'

export default function Navbar({ mode, changeMode }) {
  let { user, setUser } = useContext(UserContext)
  let navigate = useNavigate()
  function Logout() {
    localStorage.removeItem('token')
    setUser(null)
    navigate('./login')
  }
  function EditProfile(){
    navigate('./editprofile')
  }
  return (
    <>
      <nav className="bg-violet-400 dark:bg-violet-800 dark:text-white px-20 fixed w-full z-20 top-0 start-0">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src={logo} className="h-10 w-10" alt="Chatify Logo" />
            <span className="self-center dark:text-white font-poppins text-3xl font-semibold whitespace-nowrap text-white">Chatify</span>
          </Link>
          <div className="flex md:order-2 space-x-3 rtl:space-x-reverse items-center">
            {user ? (
              <div className="flex items-center gap-4">
                <img className="w-10 h-10 rounded-full" src={user.photo} alt="Profile" />
                <div className="font-medium text-white flex items-center gap-2">
                  <span>Hello {user.name},</span>
                  <Link to="editprofile">
                  <button
                  onClick={EditProfile}
                    type="button"
                    className="text-white hover:bg-violet-800 cursor-pointer font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-violet-400 bg-violet-600 dark:hover:bg-violet-700 dark:focus:ring-violet-800"
                  >
                    Edit Profile
                  </button>
                </Link>
                  <i onClick={Logout} className="fa-solid fa-right-from-bracket cursor-pointer"></i>
                </div>
              </div>
            ) : (
              <>
                <Link to="register">
                  <button
                    type="button"
                    className="text-white hover:bg-violet-800 cursor-pointer font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-violet-400 bg-violet-600 dark:hover:bg-violet-700 dark:focus:ring-violet-800"
                  >
                    Register
                  </button>
                </Link>
                <Link to="login">
                  <button
                    type="button"
                    className="text-white hover:bg-violet-800 cursor-pointer font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-violet-400 bg-violet-600 dark:hover:bg-violet-700 dark:focus:ring-violet-800"
                  >
                    Login
                  </button>
                </Link>
              </>
            )}

            <div onClick={changeMode} className="cursor-pointer">
              {mode === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-yellow-200 mt-1 ms-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 mt-1 ms-4 text-gray-700-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}