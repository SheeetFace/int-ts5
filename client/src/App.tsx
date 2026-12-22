import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { AppHeader } from './components/layout/AppHeader';
import { RegisterPage } from './pages/RegisterPage';

export function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <AppHeader />
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/register" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}