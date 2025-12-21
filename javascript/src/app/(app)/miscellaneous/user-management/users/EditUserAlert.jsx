import React, { useState, useEffect } from 'react';
import Alert, { AlertTitle, AlertDescription, AlertBody, AlertActions } from '../../../components/alert.jsx';
import Button from '../../../components/button.jsx';
import Input from '../../../components/input.jsx';
import Select from '../../../components/select.jsx';
import { customerTypeOptions, roleOptions, customerOptions, employeeOptions } from '../../../services/usersService.js';
import SearchableSelect from './SearchableSelect.jsx';

export default function EditUserAlert({ isOpen, onClose, user, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    roles: 'Client Employee',
    customerType: '',
    customer: '',
    employee: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && isOpen) {
      setFormData({
        name: user.name,
        username: user.username,
        email: user.email,
        password: '',
        roles: user.roles,
        customerType: user.customerType,
        customer: user.customer,
        employee: user.employee,
      });
    }
  }, [user, isOpen]);

  const handleSave = async () => {
    if (!user || !formData.name.trim() || !formData.email.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const updatedUser = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        emailVerifiedAt: user.emailVerifiedAt,
        roles: formData.roles,
        customerType: formData.customerType,
        customer: formData.customer,
        employee: formData.employee,
      };
      onSave(user.id, updatedUser);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  const handleCancel = () => {
    onClose();
  };

  if (!user) return null;

  return (
    <Alert open={isOpen} onClose={handleCancel} size="3xl">
      <AlertTitle>Edit User</AlertTitle>
      <AlertDescription>Update the user information below.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-w-4xl max-h-[60vh] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-300 [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600">
          <div className="space-y-2">
            <label htmlFor="editName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Name</label>
            <Input id="editName" type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Enter name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="editUsername" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Username</label>
            <Input id="editUsername" type="text" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} placeholder="Enter username" />
          </div>
          <div className="space-y-2">
            <label htmlFor="editEmail" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
            <Input id="editEmail" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="Enter email" />
          </div>
          <div className="space-y-2">
            <label htmlFor="editPassword" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Password</label>
            <Input id="editPassword" type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="Leave blank to keep current password" />
          </div>
          <div className="space-y-2">
            <label htmlFor="editRoles" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Roles</label>
            <Select id="editRoles" value={formData.roles} onChange={e => setFormData({ ...formData, roles: e.target.value })}>
              {roleOptions.map(role => <option key={role} value={role}>{role}</option>)}
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="editCustomerType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Customer Type</label>
            <Select id="editCustomerType" value={formData.customerType} onChange={e => setFormData({ ...formData, customerType: e.target.value })}>
              <option value="">Please select</option>
              {customerTypeOptions.map(type => <option key={type} value={type}>{type}</option>)}
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="editCustomer" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Customer</label>
            <SearchableSelect id="editCustomer" value={formData.customer} onChange={val => setFormData({ ...formData, customer: val })} options={customerOptions} placeholder="Search and select customer" />
          </div>
          <div className="space-y-2">
            <label htmlFor="editEmployee" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Employee</label>
            <SearchableSelect id="editEmployee" value={formData.employee} onChange={val => setFormData({ ...formData, employee: val })} options={employeeOptions} placeholder="Search and select employee" />
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>Cancel</Button>
        <Button color="dark/zinc" onClick={handleSave} disabled={!formData.name.trim() || !formData.email.trim() || isSubmitting}>{isSubmitting ? 'Saving...' : 'Save'}</Button>
      </AlertActions>
    </Alert>
  );
}
