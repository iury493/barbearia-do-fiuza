import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import AgendamentoPage from './pages/AgendamentoPage'
import PlanosPage from './pages/PlanosPage'
import ConfirmacaoPage from './pages/ConfirmacaoPage'
import LoginPage from './pages/admin/LoginPage'
import DashboardPage from './pages/admin/DashboardPage'
import ServicosPage from './pages/admin/ServicosPage'
import AgendaAdminPage from './pages/admin/AgendaAdminPage'
import HorariosPage from './pages/admin/HorariosPage'
import PlanosAdminPage from './pages/admin/PlanosAdminPage'
import AssinantesPage from './pages/admin/AssinantesPage'
import ConfigPage from './pages/admin/ConfigPage'
import AdminLayout from './layouts/AdminLayout'

function PrivateRoute({ children }) {
  const token = useAuthStore(s => s.token)
  return token ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AgendamentoPage />} />
        <Route path="/planos" element={<PlanosPage />} />
        <Route path="/confirmacao" element={<ConfirmacaoPage />} />
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
          <Route index element={<DashboardPage />} />
          <Route path="servicos" element={<ServicosPage />} />
          <Route path="agenda" element={<AgendaAdminPage />} />
          <Route path="horarios" element={<HorariosPage />} />
          <Route path="planos" element={<PlanosAdminPage />} />
          <Route path="assinantes" element={<AssinantesPage />} />
          <Route path="config" element={<ConfigPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
