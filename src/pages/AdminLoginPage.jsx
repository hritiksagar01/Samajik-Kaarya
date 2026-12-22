import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  getStoredToken,
  loginAdmin,
  setStoredToken,
  verifyAdminToken,
} from '../lib/api';
import { useContent } from '../hooks/useContent';
import './AdminLoginPage.css';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { content } = useContent();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setChecking(false);
      return;
    }
    verifyAdminToken()
      .then(() => navigate('/admin', { replace: true }))
      .catch(() => {
        setStoredToken('');
        setChecking(false);
      });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your administrator email and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await loginAdmin(email.trim(), password);
      if (res?.token) {
        setStoredToken(res.token);
        navigate('/admin', { replace: true });
      } else {
        setError('Login succeeded but no session token was returned.');
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="admin-login-page">
        <Loader2 size={32} className="spin" style={{ color: 'var(--terra-primary)' }} />
      </div>
    );
  }

  return (
    <div className="admin-login-page">
      <div className="stitch-card admin-login-card fade-in">
        <div className="admin-login-brand">
          <img
            src={content?.branding?.logoUrl || '/images/logo.jpeg'}
            alt="Foundation logo"
            className="admin-login-logo"
          />
          <span className="stitch-badge badge-secondary">
            <ShieldCheck size={13} />
            <span>Authorized Access Only</span>
          </span>
          <h1>Admin CMS Sign-In</h1>
          <p>{content?.branding?.orgName || 'Gaurishankar Jankalyan Foundation'}</p>
        </div>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="admin-login-field">
            <label htmlFor="admin-email">Administrator Email</label>
            <input
              id="admin-email"
              type="email"
              className="stitch-input"
              placeholder="admin@gaurishankarfoundation.org"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="stitch-input"
              placeholder="Enter password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="admin-login-error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', padding: '14px 20px', marginTop: 4 }}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={17} className="spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <Lock size={16} />
                <span>Sign In to Dashboard</span>
              </>
            )}
          </button>
        </form>

        <Link to="/" className="admin-login-back">
          <ArrowLeft size={16} />
          <span>Back to website</span>
        </Link>
      </div>
    </div>
  );
}
