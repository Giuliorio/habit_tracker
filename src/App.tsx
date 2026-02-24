import Login from './components/login';
import Signup from './components/signup';
import Dashboard from './components/Dashboard';
import { AuthProvider } from './providers/AuthProvider';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import ProtectedRoutes from './components/ProtectedRoutes';
import Heatmap from './components/Heatmap';

export function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex min-h-screen items-center justify-center p-4">
          <Routes>
            <Route element={<ProtectedRoutes />}>
              <Route path="/" element={<Dashboard />} />
            </Route>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/heatmap" element={<Heatmap />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
