import { useStore } from '../stores/useStore';

const UserTable = () => {
  const {
    users,
    userLoading,
    userSearchTerm,
    setUserSearchTerm,
    editUser,
    deleteUser,
    addUser
  } = useStore();

  if (userLoading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
  <div>
    <div className="text-center mb-4">
      <h2 className="mb-3">User Management</h2>
      <button className="btn btn-primary" onClick={addUser}>Add User</button>
    </div>

    <div className="row justify-content-center mb-3">
      <div className="col-md-6">
        <input type="text" className="form-control text-center" placeholder="Search users..." value={userSearchTerm} onChange={(e) => setUserSearchTerm(e.target.value)}/>
      </div>
    </div>

    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr className="text-center">
            <th>ID</th>
            <th>Username</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="text-center">
              <td>{user.id}</td>
              <td><strong>{user.username}</strong></td>
              <td>
                <span className={`badge ${user.role === 'ADMIN' ? 'bg-danger' : 'bg-primary'}`}>
                  {user.role}
                </span>
              </td>
              <td>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => editUser(user)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => deleteUser(user.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
};

export default UserTable;