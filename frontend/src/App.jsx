import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import useAuthStore from './store/useAuthStore'
import Dashboard from './pages/Dashboard'

const ProtectedRoute = ({children}) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {

  return (
   <BrowserRouter>
        <Routes>
            <Route path='/' element={<Navigate to="/login" replace/>}></Route>
            <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/dashboard' element={<ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>}/>
        </Routes>
   </BrowserRouter>
  )
}

export default App
