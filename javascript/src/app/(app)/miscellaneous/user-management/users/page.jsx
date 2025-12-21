import React, { useState } from 'react';
import Heading from '../../../components/heading.jsx';
import Button from '../../../components/button.jsx';
import Actions from '../../../components/dropdown.jsx';
import CommonPagination from '../../../components/pagination.jsx';
import PlusIcon from '@heroicons/react/24/outline/PlusIcon';
import { ITEMS_PER_PAGE, initialUsers } from '../../../services/usersService.js';
import AddUserAlert from './AddUserAlert.jsx';
import EditUserAlert from './EditUserAlert.jsx';
import ViewUserAlert from './ViewUserAlert.jsx';
import DeleteUserAlert from './DeleteUserAlert.jsx';

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(users.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentUsers = users.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setActiveModal('view');
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setActiveModal('edit');
  };

  const handleDelete = (user) => {
    setSelectedUser(user);
    setActiveModal('delete');
  };

  const handleAddClick = () => {
    setActiveModal('add');
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedUser(null);
  };

  const handleAddUser = (formData) => {
    const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser = { id: newId, ...formData };
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  const handleSaveEdit = (id, formData) => {
    setUsers((prevUsers) => prevUsers.map((user) => (user.id === id ? { ...user, ...formData } : user)));
  };

  const handleConfirmDelete = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Users</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Manage all users in the system</div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add User
            </Button>
          </div>
        </div>
      </div>
      {/* Table Card */}
      <div className="flex flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden">
        {/* Content Container */}
        <div className="overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:h-0">
          <div style={{ minWidth: '1800px' }}>
            {/* Sticky Table Header */}
            <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900 sticky top-0 z-10">
              <div className="w-[80px] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
              <div className="w-[180px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Name</div>
              <div className="w-[150px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Username</div>
              <div className="w-[220px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Email</div>
              <div className="w-[150px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Email Verified At</div>
              <div className="w-[160px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Roles</div>
              <div className="w-[160px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Customer Type</div>
              <div className="w-[180px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Customer</div>
              <div className="w-[180px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Employee</div>
              <div className="w-[160px] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Actions</div>
            </div>
            {/* Scrollable Table Body */}
            {users.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
                No users found. Click "Add User" to create one.
              </div>
            ) : (
              currentUsers.map((user, index) => (
                <div
                  key={user.id}
                  className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                    index === currentUsers.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <div className="w-[80px] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">{user.id}</div>
                  <div className="w-[180px] text-sm font-medium text-zinc-950 dark:text-white truncate pr-4">{user.name}</div>
                  <div className="w-[150px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">{user.username}</div>
                  <div className="w-[220px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">{user.email}</div>
                  <div className="w-[150px] text-sm text-zinc-600 dark:text-zinc-300">{user.emailVerifiedAt || '-'}</div>
                  <div className="w-[160px] text-sm text-zinc-600 dark:text-zinc-300">{user.roles}</div>
                  <div className="w-[160px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">{user.customerType || '-'}</div>
                  <div className="w-[180px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">{user.customer || '-'}</div>
                  <div className="w-[180px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">{user.employee || '-'}</div>
                  <div className="w-[160px] px-4 flex items-center justify-center">
                    <Actions
                      onView={() => handleView(user)}
                      onEdit={() => handleEdit(user)}
                      onDelete={() => handleDelete(user)}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        {/* Sticky Horizontal Scrollbar at Bottom */}
        <div className="flex shrink-0 sticky bottom-0 bg-white dark:bg-zinc-900">
          <div className="flex-1 overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-300 [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600">
            <div style={{ width: '1800px', height: '1px' }}></div>
          </div>
        </div>
        {/* Pagination Footer */}
        <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>
      {/* ALERT MODALS */}
      <AddUserAlert isOpen={activeModal === 'add'} onClose={closeModal} onAdd={handleAddUser} />
      <ViewUserAlert isOpen={activeModal === 'view'} onClose={closeModal} user={selectedUser} />
      <EditUserAlert isOpen={activeModal === 'edit'} onClose={closeModal} user={selectedUser} onSave={handleSaveEdit} />
      <DeleteUserAlert isOpen={activeModal === 'delete'} onClose={closeModal} user={selectedUser} onConfirm={handleConfirmDelete} />
    </div>
  );
}
