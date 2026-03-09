import React from 'react'
import Navbar from './components/navbar/Navbar'
import { RouterProvider } from 'react-router-dom'
import { routes } from './router/Route'

const CrudOperationHome = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default CrudOperationHome