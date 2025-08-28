import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import Main from './views/dashboard/Main'
import Quizes from './views/dashboard/Quizes'
import Users from './views/dashboard/Users'
import Announcements from './views/dashboard/Announcements' 
import TempView from './views/dashboard/TempView'
import ManageUsers from './views/dashboard/MangeUsers'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<Main />} />
            <Route path="quizes" element={<Quizes />} />
            <Route path="manage-users" element={<ManageUsers />} />
            <Route path="users" element={<Users />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="temp-view" element={<TempView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
