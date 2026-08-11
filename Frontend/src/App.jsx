import { BrowserRouter, Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/PublicLayout'

import Home from './pages/Home'
import Events from './pages/Events'
import SubmitEvent from './pages/SubmitEvent'
import About from './pages/About'

import Login from './components/Login'
import Signup from './components/Signup'

import EventDetails from './pages/EventDetails'

function App() {
  return (
    <BrowserRouter>

      <PublicLayout>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/events" element={<Events />} />

          <Route path="/submit-event" element={<SubmitEvent />} />

          <Route path="/about" element={<About />} />

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />

          <Route
  path="/events/:id"
  element={<EventDetails />}
/>

        </Routes>

      </PublicLayout>

    </BrowserRouter>
  )
}

export default App