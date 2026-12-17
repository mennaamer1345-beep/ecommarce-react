import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ChangePasswordPage() {
  const { changePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await changePassword({ currentPassword, password, rePassword });
      setMessage('Password updated successfully.');
      setCurrentPassword('');
      setPassword('');
      setRePassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update password.');
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2 className="section-title" style={{ marginBottom: 0 }}>Change Password</h2>
        <input
          type="password"
          className="input"
          placeholder="Current password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />
        <input
          type="password"
          className="input"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          className="input"
          placeholder="Confirm new password"
          value={rePassword}
          onChange={(e) => setRePassword(e.target.value)}
          required
        />
        {message && <div className="alert-success">{message}</div>}
        {error && <div className="alert-error">{error}</div>}
        <button type="submit" className="btn">
          Update Password
        </button>
      </form>
    </div>
  );
}
