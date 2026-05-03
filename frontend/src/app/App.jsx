import React, { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { router } from './app.routes'
import { useAuth } from '../features/auth/hook/useAuth.js'

const App = () => {

  const { handleGetMe } = useAuth()

  useEffect(() => {
    const fetchUserDetails = async () => {
      await handleGetMe()
    }

    fetchUserDetails()
  },[])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App