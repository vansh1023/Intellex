import { createBrowserRouter } from 'react-router'
import Register from '../features/auth/pages/Register'
import Login from '../features/auth/pages/Login'
import Dashboard from '../features/chat/pages/Dashboard'
import Protected from '../features/auth/components/Protected'
import Layout from '../features/chat/pages/Layout'
import ChatView from '../features/chat/pages/ChatView'
        

export const router = createBrowserRouter([
    // {
    //     path: '/',
    //     // element: <Protected> <Dashboard /> </Protected>
    //     element: <Dashboard />
    // },
    {
        path: '/',
        element: (
        //   <Protected>
        //     <Layout />
        //   </Protected>
            <Layout />
        ),
        children: [
            {
              index: true,
              element: <Dashboard />
            },
            {
              path: 'chat/:chatId',
              element: <ChatView />
            }
        ]
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/login',
        element: <Login />
    }
])