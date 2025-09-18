import { useState } from 'react';
import { useStore } from '../stores/useStore';

const Login = () => {
  const { login, register } = useStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    setError('');

    try {
      if (isRegistering) {
        await register(username, password);
        console.log('Registration successful');
      } else {
        await login(username, password);
        console.log('Login successful');
      }
    } catch (error) {
      setError(error.message || (isRegistering ? 'Registration failed' : 'Invalid username or password'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card mt-5">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">
                {isRegistering ? 'Register' : 'Login'} - ETF Portfolio Manager
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label text-center d-block">Username</label>
                  <input type="text" className="form-control text-center" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required autoComplete="username"/>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="password" className="form-label text-center d-block">Password</label>
                  <input type="password" className="form-control text-center" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete={isRegistering ? "new-password" : "current-password"}/>
                </div>
                
                {error && (
                  <div className="alert alert-danger text-center mb-3">
                    {error}
                  </div>
                )}
                
                <div className="d-grid mb-3">
                  <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        {isRegistering ? 'Registering...' : 'Logging in...'}
                      </>
                    ) : (
                      isRegistering ? 'Register' : 'Login'
                    )}
                  </button>
                </div>
              </form>
              
              <div className="text-center">
                <button type="button" className="btn btn-link" onClick={() => {setIsRegistering(!isRegistering); setError('');}}>
                  {isRegistering ? 'Already have an account? Login' : 'Need an account? Register'}
                </button>
              </div>
              
              {!isRegistering && (
                <div className="mt-3 text-center">
                  <small className="text-muted">
                    <strong>Demo accounts:</strong><br/>
                    admin, john_doe, jane_smith, bob_wilson, alice_johnson<br/>
                    <strong>Password:</strong> password123
                  </small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;