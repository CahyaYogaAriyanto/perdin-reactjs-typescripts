import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { formatDate } from '../utils/date';
import { toast } from 'sonner';
import type { UserRole } from '../types';
import { useUserStore } from '../store/userStore';
import { useAuthStore } from '../store/authStore';

export function UsersPage() {
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>('PEGAWAI');
  const { users, updateUserRole, initializeUsers } = useUserStore();
  const { user: currentUser, updateCurrentUser } = useAuthStore();
  
  useEffect(() => {
    initializeUsers();
  }, [initializeUsers]);
  
  const handleOpenModal = (userId: string, currentRole: UserRole) => {
    setEditingUser(userId);
    setSelectedRole(currentRole);
  };
  
  const handleCloseModal = () => {
    setEditingUser(null);
  };
  
  const handleUpdateRole = () => {
    if (!editingUser) return;
    
    updateUserRole(editingUser, selectedRole);
    
    // Update current user jika yang diubah adalah user yang sedang login
    if (currentUser && currentUser.id === editingUser) {
      const updatedUser = { ...currentUser, role: selectedRole };
      updateCurrentUser(updatedUser);
    }
    
    const user = users.find(u => u.id === editingUser);
    toast.success(`Role ${user?.name} berhasil diubah menjadi ${selectedRole}`);
    handleCloseModal();
  };
  
  const roleOptions = [
    { value: 'ADMIN', label: 'Admin' },
    { value: 'PEGAWAI', label: 'Pegawai' },
    { value: 'SDM', label: 'SDM' },
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Manajemen User
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Kelola pengguna sistem PERDIN
        </p>
      </div>
      
      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pengguna ({users.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Nama
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Email
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Username
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Role
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Terdaftar
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {user.email}
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {user.username}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          user.role === 'ADMIN'
                            ? 'danger'
                            : user.role === 'SDM'
                            ? 'info'
                            : 'default'
                        }
                      >
                        {user.role}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleOpenModal(user.id, user.role)}
                        >
                          Ubah Role
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
      {/* Edit Role Modal */}
      <Modal
        isOpen={!!editingUser}
        onClose={handleCloseModal}
        title="Ubah Role User"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Pilih role baru untuk user ini:
          </p>
          
          <Select
            label="Role"
            options={roleOptions}
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value as UserRole)}
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={handleCloseModal}>
              Batal
            </Button>
            <Button onClick={handleUpdateRole}>
              Simpan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
