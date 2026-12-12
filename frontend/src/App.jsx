import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/PublicLayout.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import RecetasPage from './pages/RecetasPage.jsx';
import ColaboradoresPage from './pages/ColaboradoresPage.jsx';
import RecetaFormPage from './pages/RecetaFormPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AdminDashboardPage from './pages/admin/AdminDashboardPage.jsx';
import AdminRecetasPage from './pages/admin/AdminRecetasPage.jsx';
import AdminColaboradoresPage from './pages/admin/AdminColaboradoresPage.jsx';
import AdminUsuariosPage from './pages/admin/AdminUsuariosPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* FrontOffice: parte pública */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<RecetasPage />} />
        <Route path="/colaboradores" element={<ColaboradoresPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* BackOffice: solo administradores */}
      <Route
        path="/admin"
        element={
          <PrivateRoute adminOnly>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="recetas" element={<AdminRecetasPage />} />
        <Route path="recetas/nueva" element={<RecetaFormPage />} />
        <Route path="recetas/:id/editar" element={<RecetaFormPage />} />
        <Route path="colaboradores" element={<AdminColaboradoresPage />} />
        <Route path="usuarios" element={<AdminUsuariosPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}