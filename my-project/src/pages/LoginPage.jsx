import { Header } from '../components/Header.jsx';
import { LoginForm } from '../components/LoginForm.jsx';

export function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <LoginForm />
    </div>
  );
} 