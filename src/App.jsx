import { createBrowserRouter,RouterProvider } from "react-router"
import Home from "./pages/Home"
import Booking from "./pages/Booking"
import NotFound from "./pages/NotFound"

const skeelooRouter = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/booking', element: <Booking /> },
  { path: '*', element: <NotFound /> },
])

export default function App() {

  return (
    <>
      <RouterProvider router={skeelooRouter} />
    </>
  )
}
