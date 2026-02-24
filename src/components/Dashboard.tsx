import { useAuth } from '@/hooks/useAuth';
import { Button } from './ui/button';
import { useNavigate } from 'react-router';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <h1 className="font-bold text-2xl">Profile</h1>
      <strong>Email:</strong> {user?.email}
      <br />
      <Button variant="link" onClick={handleLogout}>
        Log Out
      </Button>
    </div>
  );
}
