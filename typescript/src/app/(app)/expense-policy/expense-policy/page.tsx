'use client'

import { useState } from 'react'
import { Input } from '@/components/input'
import Actions from '../../basic-master/address-master/common/components/Actions.jsx'
import Header from '../../basic-master/address-master/common/components/Header.jsx'
import CommonPagination from '../../basic-master/address-master/common/components/Pagination.jsx'
import CommonTable from '../../basic-master/address-master/common/components/Table.jsx'
import {
    ViewAlert,
    EditAlert,
    DeleteAlert,
    AddAlert
} from '../../basic-master/address-master/common/components/Alert.jsx'

// ============================================================================
// CONSTANTS
// ============================================================================

const ITEMS_PER_PAGE = 10

// ============================================================================
// INITIAL DATA
// ============================================================================

const initialExpensePolicies = [
    {
        id: 1,
        expenseCategory: 'Travel',
        expenseType: 'Flight',
        expenseCode: 'EXP-001',
        cityCategory: 'Metro',
        expenseRules: 'Economy class only',
    },
    {
        id: 2,
        expenseCategory: 'Accommodation',
        expenseType: 'Hotel',
        expenseCode: 'EXP-002',
        cityCategory: 'Tier 1',
        expenseRules: 'Max 5000 per night',
    },
    {
        id: 3,
        expenseCategory: 'Food',
        expenseType: 'Dinner',
        expenseCode: 'EXP-003',
        cityCategory: 'All',
        expenseRules: 'Max 1000 per person',
    },
]

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function ExpensePolicyPage() {
    // State management
    const [expensePolicies, setExpensePolicies] = useState(initialExpensePolicies)

    // Modal state management
    const [activeModal, setActiveModal] = useState<string | null>(null)
    const [selectedPolicy, setSelectedPolicy] = useState<any>(null)

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1)

    // Calculate pagination
    const totalPages = Math.max(1, Math.ceil(expensePolicies.length / ITEMS_PER_PAGE))
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const currentPolicies = expensePolicies.slice(startIndex, endIndex)

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    // ========================================================================
    // ACTION HANDLERS
    // ========================================================================

    const handleView = (policy: any) => {
        setSelectedPolicy(policy)
        setActiveModal('view')
    }

    const handleEdit = (policy: any) => {
        setSelectedPolicy(policy)
        setActiveModal('edit')
    }

    const handleDelete = (policy: any) => {
        setSelectedPolicy(policy)
        setActiveModal('delete')
    }

    const handleAddClick = () => {
        setActiveModal('add')
    }

    const closeModal = () => {
        setActiveModal(null)
        setSelectedPolicy(null)
    }

    // ========================================================================
    // CRUD HANDLERS
    // ========================================================================

    const handleAddPolicy = (form: any) => {
        const newId = expensePolicies.length > 0 ? Math.max(...expensePolicies.map(e => e.id)) + 1 : 1

        setExpensePolicies(prev => [...prev, {
            id: newId,
            expenseCategory: form.expenseCategory,
            expenseType: form.expenseType,
            expenseCode: form.expenseCode,
            cityCategory: form.cityCategory,
            expenseRules: form.expenseRules,
        }])
        closeModal()
    }

    const handleSaveEdit = (form: any) => {
        if (!selectedPolicy) return
        setExpensePolicies(prev =>
            prev.map(policy =>
                policy.id === selectedPolicy.id
                    ? {
                        ...policy,
                        expenseCategory: form.expenseCategory,
                        expenseType: form.expenseType,
                        expenseCode: form.expenseCode,
                        cityCategory: form.cityCategory,
                        expenseRules: form.expenseRules,
                    }
                    : policy
            )
        )
        closeModal()
    }

    const handleConfirmDelete = () => {
        if (!selectedPolicy) return
        setExpensePolicies(prev => prev.filter(e => e.id !== selectedPolicy.id))
        closeModal()
    }

    // Import/Export handlers (Placeholder)
    const handleImportExcel = () => console.log('Import from Excel clicked')
    const handleExportExcel = () => console.log('Export to Excel clicked')
    const handleDownloadFormat = () => console.log('Download Format clicked')

    return (
        <div className="flex flex-col" style={{ height: "calc(100vh - 110px)" }}>
            {/* HEADER */}
            <Header
                title="Expense Policy"
                subtitle="Manage expense policies and rules"
                addLabel="Add Expense Category"
                onAdd={handleAddClick}
                dropdownOptions={[
                    { label: 'Import from Excel', onClick: handleImportExcel },
                    { label: 'Export to Excel', onClick: handleExportExcel },
                    { label: 'Download Format', onClick: handleDownloadFormat },
                ] as any}
            />

            {/* Table using CommonTable component */}
            <CommonTable
                data={currentPolicies.map(policy => ({
                    id: policy.id,
                    expenseCategory: policy.expenseCategory,
                    expenseType: policy.expenseType,
                    expenseCode: policy.expenseCode,
                    cityCategory: policy.cityCategory,
                    expenseRules: policy.expenseRules,
                    raw: policy,
                })) as any}
                emptyMessage="No expense policies found. Click 'Add Expense Category' to create one."
                minWidth="1200px"
                stickyColumns={true}
                columns={[
                    { key: 'id', label: 'ID', width: '80px', align: 'left' },
                    { key: 'expenseCategory', label: 'Expense Category', width: '200px', align: 'left' },
                    { key: 'expenseType', label: 'Expense Type', width: '200px', align: 'left' },
                    { key: 'expenseCode', label: 'Expense Code', width: '150px', align: 'left' },
                    { key: 'cityCategory', label: 'City Category', width: '180px', align: 'left' },
                    { key: 'expenseRules', label: 'Expense Rules', width: '300px', align: 'left' },
                ] as any}
                // @ts-ignore
                renderActions={(row: any) => (
                    <Actions
                        onView={() => handleView(row.raw)}
                        onEdit={() => handleEdit(row.raw)}
                        onDelete={() => handleDelete(row.raw)}
                    />
                ) as any}
                pagination={
                    <CommonPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    /> as any
                }
            />

            {/* ================================================================== */}
            {/* ADD MODAL */}
            {/* ================================================================== */}

            <AddAlert
                isOpen={activeModal === 'add'}
                onClose={closeModal}
                title="Add Expense Category"
                message="Enter the expense category details below"
                fields={{
                    expenseCategory: '',
                    expenseType: '',
                    expenseCode: '',
                    cityCategory: '',
                    expenseRules: '',
                }}
                fieldConfig={{
                    expenseCategory: { label: 'Expense Category', type: 'text', placeholder: 'e.g., Travel', required: true },
                    expenseType: { label: 'Expense Type', type: 'text', placeholder: 'e.g., Flight', required: true },
                    expenseCode: { label: 'Expense Code', type: 'text', placeholder: 'e.g., EXP-001', required: true },
                    cityCategory: { label: 'City Category', type: 'text', placeholder: 'e.g., Metro', required: true },
                    expenseRules: { label: 'Expense Rules', type: 'textarea', placeholder: 'Enter rules...', required: true },
                }}
                onSave={handleAddPolicy}
            />

            {/* ================================================================== */}
            {/* VIEW MODAL */}
            {/* ================================================================== */}

            {selectedPolicy && (
                <ViewAlert
                    isOpen={activeModal === 'view'}
                    onClose={closeModal}
                    title="Expense Policy Details"
                    message="View the expense policy information"
                    fields={{
                        'Expense Category': selectedPolicy.expenseCategory,
                        'Expense Type': selectedPolicy.expenseType,
                        'Expense Code': selectedPolicy.expenseCode,
                        'City Category': selectedPolicy.cityCategory,
                        'Expense Rules': selectedPolicy.expenseRules,
                    }}
                />
            )}

            {/* ================================================================== */}
            {/* EDIT MODAL */}
            {/* ================================================================== */}

            {selectedPolicy && (
                <EditAlert
                    isOpen={activeModal === 'edit'}
                    onClose={closeModal}
                    title="Edit Expense Policy"
                    message="Update the expense policy details"
                    fields={{
                        expenseCategory: selectedPolicy.expenseCategory,
                        expenseType: selectedPolicy.expenseType,
                        expenseCode: selectedPolicy.expenseCode,
                        cityCategory: selectedPolicy.cityCategory,
                        expenseRules: selectedPolicy.expenseRules,
                    }}
                    fieldConfig={{
                        expenseCategory: { label: 'Expense Category', type: 'text', required: true },
                        expenseType: { label: 'Expense Type', type: 'text', required: true },
                        expenseCode: { label: 'Expense Code', type: 'text', required: true },
                        cityCategory: { label: 'City Category', type: 'text', required: true },
                        expenseRules: { label: 'Expense Rules', type: 'textarea', required: true },
                    }}
                    onSave={handleSaveEdit}
                />
            )}

            {/* ================================================================== */}
            {/* DELETE MODAL */}
            {/* ================================================================== */}

            {selectedPolicy && (
                <DeleteAlert
                    isOpen={activeModal === 'delete'}
                    onClose={closeModal}
                    title="Delete Expense Policy"
                    message={`Are you sure you want to delete "${selectedPolicy.expenseCategory}"?`}
                    itemName={selectedPolicy.expenseCategory}
                    onConfirm={handleConfirmDelete}
                />
            )}
        </div>
    )
}
