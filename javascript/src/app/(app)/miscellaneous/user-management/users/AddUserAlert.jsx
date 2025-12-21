import React, { useState, useEffect } from 'react';
import Alert, { AlertTitle, AlertDescription, AlertBody, AlertActions } from '../../../components/alert.jsx';
import Button from '../../../components/button.jsx';
import Input from '../../../components/input.jsx';
import Select from '../../../components/select.jsx';
import { customerTypeOptions, roleOptions, customerOptions, employeeOptions } from '../../../services/usersService.js';
import SearchableSelect from './SearchableSelect.jsx';

export default function AddUserAlert({ isOpen, onClose, onAdd }) {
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
    if (!isOpen) {
      setFormData({
        name: '',
        username: '',
        email: '',
        password: '',
        roles: 'Client Employee',
        customerType: '',
        customer: '',
        employee: '',
      });
    }
  }, [isOpen]);

  const handleAdd = async () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const newUser = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        emailVerifiedAt: '',
        roles: formData.roles,
        customerType: formData.customerType,
        customer: formData.customer,
        employee: formData.employee,
      };
      onAdd(newUser);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Alert open={isOpen} onClose={handleCancel} size="3xl">
      <AlertTitle>Add User</AlertTitle>
      <AlertDescription>Fill in the details to create a new user.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-w-4xl max-h-[60vh] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-300 [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600">
          <div className="space-y-2">
            <label htmlFor="newName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Name</label>
            <Input id="newName" type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Enter name" autoFocus />
          </div>
          <div className="space-y-2">
            <label htmlFor="newUsername" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Username</label>
            <Input id="newUsername" type="text" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} placeholder="Enter username" />
          </div>
          <div className="space-y-2">
            <label htmlFor="newEmail" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
            <Input id="newEmail" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="Enter email" />
          </div>
          <div className="space-y-2">
            <label htmlFor="newPassword" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Password</label>
            <Input id="newPassword" type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="Enter password" />
          </div>
          <div className="space-y-2">
            <label htmlFor="newRoles" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Roles</label>
            <Select id="newRoles" value={formData.roles} onChange={e => setFormData({ ...formData, roles: e.target.value })}>
              {roleOptions.map(role => <option key={role} value={role}>{role}</option>)}
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="newCustomerType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Customer Type</label>
            <Select id="newCustomerType" value={formData.customerType} onChange={e => setFormData({ ...formData, customerType: e.target.value })}>
              <option value="">Please select</option>
              {customerTypeOptions.map(type => <option key={type} value={type}>{type}</option>)}
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="newCustomer" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Customer</label>
            <SearchableSelect id="newCustomer" value={formData.customer} onChange={val => setFormData({ ...formData, customer: val })} options={customerOptions} placeholder="Search and select customer" />
          </div>
          <div className="space-y-2">
            <label htmlFor="newEmployee" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Employee</label>
            <SearchableSelect id="newEmployee" value={formData.employee} onChange={val => setFormData({ ...formData, employee: val })} options={employeeOptions} placeholder="Search and select employee" />
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>Cancel</Button>
        <Button color="dark/zinc" onClick={handleAdd} disabled={!formData.name.trim() || !formData.email.trim() || !formData.password.trim() || isSubmitting}>{isSubmitting ? 'Creating...' : 'Create'}</Button>
      </AlertActions>
    </Alert>
  );
}
