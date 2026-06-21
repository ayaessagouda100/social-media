
import 'flowbite'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Components/Home/Home';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import Layout from './Components/Layout/Layout';
import Notfound from './Components/Notfound/Notfound';
import './App.css'
import { Toaster } from 'react-hot-toast';
import { UserContextProvider } from './Context/UserContext';
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ProtectedRouting } from './ProtectedRouting/ProtectedRouting';
import EditProfile from './EditProfile/EditProfile';
import PostsDetails from './PostsDetails/PostsDetails';
import Notifications from './Notifications/Notifications';
import ChangePassword from './ChangePassword/ChangePassword';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';




function App() {
  let router = createBrowserRouter([
    {
      path: '/', element: <Layout />, children: [
        { index: true, element: <ProtectedRouting><Home /></ProtectedRouting> },
        { path: 'editprofile', element: <ProtectedRouting><EditProfile /></ProtectedRouting> },
        { path: 'postsdetails/:id', element: <ProtectedRouting><PostsDetails /></ProtectedRouting> },
        { path: 'notifications', element: <ProtectedRouting><Notifications /></ProtectedRouting> },
        { path: 'change-password', element: <ProtectedRouting><ChangePassword /></ProtectedRouting> },
        { path: 'login', element: <Login /> },
        { path: 'register', element: <Register /> },
        { path: '*', element: <Notfound /> }
      ]
    },
  ])
  let queryClient = new QueryClient
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <UserContextProvider>
          <RouterProvider router={router} />
          <Toaster />
        </UserContextProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
