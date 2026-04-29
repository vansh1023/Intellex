import React, { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { router } from './app.routes'
import { useAuth } from '../features/auth/hook/useAuth'

const App = () => {

  const auth = useAuth()

  useEffect(async () => {
    const fetUserDetails = async () => {
      await auth.handleGetMe()
    }

    fetUserDetails()
  },[])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App