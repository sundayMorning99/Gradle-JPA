import { useStore } from '../stores/useStore';

const UserModal = () => {
  const {
    showUserModal,
    setShowUserModal,
    editingUser,
    userFormData,
    setUserFormData,
    submitUser,
    userError
  } = useStore();

  if (!showUserModal) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editingUser ? 'Edit User' : 'Add New User'}
              </h5>
              <button type="button" className="btn-close" onClick={() => setShowUserModal(false)}></button>
            </div>
            <form onSubmit={submitUser}>
              <div className="modal-body">
                <div className="container-fluid">
                  <div className="row justify-content-center">
                    <div className="col-12">
                      <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input id="username" type="text" className="form-control text-center" value={userFormData.username} onChange={(e) => setUserFormData({...userFormData, username: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Role</label>
                        <select className="form-select text-center" value={userFormData.role} onChange={(e) => setUserFormData({...userFormData, role: e.target.value})}>
                          <option value="USER">User</option>
                          <option value="ADMIN">Admin</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                          {editingUser ? 'New Password (leave blank to keep current)' : 'Password'}
                        </label>
                        <input id="password" type="password" className="form-control text-center" value={userFormData.password} onChange={(e) => setUserFormData({...userFormData, password: e.target.value})} required={!editingUser}/>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <input id="confirmPassword" type="password" className="form-control text-center" value={userFormData.confirmPassword} onChange={(e) => setUserFormData({...userFormData, confirmPassword: e.target.value})} required={!editingUser || userFormData.password !== ''}/>
                      </div>
                      {userError && <div className="alert alert-danger text-center">{userError}</div>}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer justify-content-center">
                <button type="button" className="btn btn-secondary" onClick={() => setShowUserModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingUser ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
};

export default UserModal;