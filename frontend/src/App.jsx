import { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Header from './components/Header'
import GetStarted from './pages/GetStarted'
import { ToastContainer } from 'react-toastify'
import { AppContext } from './context/AppContext'
import VerifyOTP from './pages/VerifyOTP'

function App() {

  const { isLoggedIn } = useContext(AppContext)

  return (
    <>
      <Header />
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        {
          isLoggedIn ?
            (<Route path='/getstarted' element={<GetStarted />} />)
            : (<Route path='/getstarted' element={<Navigate to='/login' replace />} />)
        }
        <Route path='/verifyOTP' element={<VerifyOTP />} />
      </Routes>
    </>
  )
}

export default App
