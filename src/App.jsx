import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Properties from './pages/Properties'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import MyProperties from './pages/MyProperties'
import AddProperty from './pages/AddProperty'

function App ()
{
  return (
    <Layout>
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/properties" element={ <Properties /> } />
        <Route path="/login" element={ <Login /> } />
        <Route path="/register" element={ <Register /> } />
        <Route path="/dashboard" element={ <Dashboard /> } />
        <Route path="/MyProperties" element={ <MyProperties /> } />
        <Route path="/AddProperty" element={ <AddProperty /> } />
        <Route path="*" element={ <NotFound /> } />
      </Routes>
    </Layout>
  )
}

export default App