import { useEffect } from 'react';
import { useStore } from '../stores/useStore';
import UserTable from './UserTable';
import UserModal from './UserModal';

const UserManagement = () => {
  const { userSearchTerm, fetchUsers } = useStore();

  useEffect(() => {
    fetchUsers();
  }, [userSearchTerm, fetchUsers]);

  return (
    <div>
      <UserTable />
      <UserModal />
    </div>
  );
};

export default UserManagement;