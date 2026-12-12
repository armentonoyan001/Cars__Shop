import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Պարզեցված ստուգում հատուկ օգտատիրոջ համար
    if (email === 'Armennn' && password === '1100()') {
      console.log('Admin login successful (Local Check)');
      localStorage.setItem('isAdminLoggedIn', 'true');
      navigate('/admin');
      setLoading(false);
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log('Login attempt result:', { data, error });

    if (error) {
      setError(error.message);
    } else {
      console.log('Login successful, navigating...');
      navigate('/admin');
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Մուտք Ադմինիստրատոր</h2>
        {error && <div className="error-message">{error}</div>}
        <div className="form-group">
          <label>Մուտքանուն</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Մուտքանուն"
          />
        </div>
        <div className="form-group">
          <label>Գաղտնաբառ</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Մուտք...' : 'Մուտք գործել'}
        </button>
      </form>
    </div>
  );
};

export default Login;
