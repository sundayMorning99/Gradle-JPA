import { useStore } from '../stores/useStore';

const UserProfile = () => {
  const {
    user,
    showPasswordModal,
    passwordData,
    passwordLoading,
    passwordError,
    passwordSuccess,
    setShowPasswordModal,
    setPasswordData,
    changePassword,
    resetPasswordForm
  } = useStore();

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="text-center mb-4">
          <h2>User Profile</h2>
        </div>
        
        {passwordSuccess && (
          <div className="alert alert-success text-center">{passwordSuccess}</div>
        )}
        
        <div className="card">
          <div className="card-body text-center">
            <h5 className="card-title">Account Information</h5>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Role:</strong> {user.role}</p>
            
            <button className="btn btn-primary" onClick={() => {resetPasswordForm();setShowPasswordModal(true);}}>Change Password</button>
          </div>
        </div>

        {showPasswordModal && (
          <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header text-center">
                  <h5 className="modal-title w-100">Change Password</h5>
                  <button type="button" className="btn-close" onClick={() => setShowPasswordModal(false)}></button>
                </div>
                <form onSubmit={changePassword}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label htmlFor="currentPassword" className="form-label text-center d-block">Current Password</label>
                      <input id="currentPassword" type="password" className="form-control text-center" value={passwordData.currentPassword} onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})} required/>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="newPassword" className="form-label text-center d-block">New Password</label>
                      <input id="newPassword" type="password" className="form-control text-center" value={passwordData.newPassword} onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} required/>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="confirmPassword" className="form-label text-center d-block">Confirm New Password</label>
                      <input id="confirmPassword" type="password" className="form-control text-center" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} required/>
                    </div>
                    {passwordError && <div className="alert alert-danger text-center">{passwordError}</div>}
                  </div>
                  <div className="modal-footer justify-content-center">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowPasswordModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={passwordLoading}>
                      {passwordLoading ? 'Changing...' : 'Change Password'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
        {showPasswordModal && <div className="modal-backdrop show"></div>}
      </div>
    </div>
  );
};

export default UserProfile;