import { useState } from 'react';
import { useOnboarding } from '../../../contexts/OnboardingContext';
import StepTemplate from '../StepTemplate';

export default function AdminLogin({ onLoginSuccess, onBack }) {
  const { setAdminLoggedIn } = useOnboarding();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === '1234') {
      setAdminLoggedIn(true);
      onLoginSuccess();
    } else {
      setError('Invalid admin credentials');
    }
  };

  return (
    <StepTemplate title="Admin Login" onBack={onBack}>
      <div className="login-container">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="error-message">{error}</p>}
        <button onClick={handleLogin} className="login-button">Login</button>
      </div>
    </StepTemplate>
  );
}
