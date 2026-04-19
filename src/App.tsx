import { Route, Routes } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import UserProfile from "./pages/UserProfile";
import TimeLine from "./pages/TimeLine";
import Tendencias from "./pages/Tendencias";
import Liked from "./pages/Liked";


function App() {

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={
        <ProtectedRoute>
          <Feed />
        </ProtectedRoute>
      } />
      <Route path="/timeline" element={
        <ProtectedRoute>
          <TimeLine />
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      <Route path="/user/:username" element={
        <ProtectedRoute>
          <UserProfile />
        </ProtectedRoute>
      } />
      <Route path="/tendencias/:tag" element={
        <ProtectedRoute>
          <Tendencias />
        </ProtectedRoute>
      } />
      <Route path="/likes" element={
        <ProtectedRoute>
          <Liked/>
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default App
