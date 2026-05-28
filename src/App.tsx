import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { TripsPage } from './pages/TripsPage';
import { CitiesPage } from './pages/CitiesPage';
import { ApprovalPage } from './pages/ApprovalPage';
import { UsersPage } from './pages/UsersPage';
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();
  
  return (
    <BrowserRouter>
      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        theme="light"
      />
      
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />} 
        />
        
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <DashboardPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/trips"
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'PEGAWAI']}>
              <Layout>
                <TripsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/cities"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <Layout>
                <CitiesPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/approval"
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'SDM']}>
              <Layout>
                <ApprovalPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/users"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <Layout>
                <UsersPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        {/* Default Route */}
        <Route 
          path="/" 
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} 
        />
        
        {/* 404 */}
        <Route 
          path="*" 
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
