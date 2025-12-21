import React from 'react';
import Alert, { AlertTitle, AlertDescription, AlertBody, AlertActions } from '../../../components/alert.jsx';
import Button from '../../../components/button.jsx';

export default function ViewUserAlert({ isOpen, onClose, user }) {
  if (!user) return null;
  return (
    <Alert open={isOpen} onClose={onClose} size="2xl">
      <AlertTitle>User Details</AlertTitle>
      <AlertDescription>View the complete details of the selected user below.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">ID</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.id}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Name</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.name}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Username</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.username}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Email</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.email}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Roles</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.roles}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Email Verified At</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.emailVerifiedAt || '-'}</span>
            </div>
          </div>
          {user.customerType && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Customer Type</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.customerType}</span>
            </div>
          )}
          {user.customer && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Customer</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.customer}</span>
            </div>
          )}
          {user.employee && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Employee</span>
              <span className="text-zinc-600 dark:text-zinc-400">{user.employee}</span>
            </div>
          )}
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>Close</Button>
      </AlertActions>
    </Alert>
  );
}
