import { Routes, Route } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import Contact from './pages/Contact.jsx'

import DashboardLayout from './dashboard/components/DashboardLayout.jsx'
import Dashboard from './dashboard/pages/Dashboard.jsx'
import DashboardContact from './dashboard/pages/DashboardContact.jsx'
import GetDashboard from './dashboard/pages/GetDashboard.jsx'
import PostDashboard from './dashboard/pages/PostDashboard.jsx'
import PutDashboard from './dashboard/pages/PutDashboard.jsx'

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Admin dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<GetDashboard />} />
        <Route path="products/new" element={<PostDashboard />} />
        <Route path="products/edit/:id" element={<PutDashboard />} />
        <Route path="contacts" element={<DashboardContact />} />
      </Route>
    </Routes>
  )
}
