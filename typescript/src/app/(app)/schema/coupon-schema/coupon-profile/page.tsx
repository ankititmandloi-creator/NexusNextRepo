'use client'

import { useState } from 'react'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import Header from '../../../basic-master/address-master/common/components/Header.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import CommonTable from '../../../basic-master/address-master/common/components/Table.jsx'
import {
    ViewAlert,
    EditAlert,
    DeleteAlert,
    AddAlert
} from '../../../basic-master/address-master/common/components/Alert.jsx'

// ============================================================================
// CONSTANTS
// ============================================================================

const ITEMS_PER_PAGE = 10

// ============================================================================
// INITIAL DATA
// ============================================================================

const initialCouponProfiles = [
    {
        id: 'CP-001',
        profileName: 'Standard Discount',
        pattern: 'SD-####',
        length: '8',
        excludingChar: 'O, I, L',
        customerTypeRequired: 'Yes',
        customerType: 'Retailer',
        status: 'Active',
    },
    {
        id: 'CP-002',
        profileName: 'Premium Bonus',
        pattern: 'PB-####',
        length: '10',
        excludingChar: 'None',
        customerTypeRequired: 'Yes',
        customerType: 'Distributor',
        status: 'Active',
    },
    {
        id: 'CP-003',
        profileName: 'Season Sale',
        pattern: 'SS-####',
        length: '6',
        excludingChar: 'Q, Z',
        customerTypeRequired: 'No',
        customerType: '-',
        status: 'Inactive',
    },
]

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function CouponProfilePage() {
    // State management
    const [profiles, setProfiles] = useState(initialCouponProfiles)

    // Modal state management
    const [activeModal, setActiveModal] = useState<string | null>(null)
    const [selectedProfile, setSelectedProfile] = useState<any>(null)

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1)

    // Calculate pagination
    const totalPages = Math.max(1, Math.ceil(profiles.length / ITEMS_PER_PAGE))
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const currentProfiles = profiles.slice(startIndex, endIndex)

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    // ========================================================================
    // ACTION HANDLERS
    // ========================================================================

    const handleView = (profile: any) => {
        setSelectedProfile(profile)
        setActiveModal('view')
    }

    const handleEdit = (profile: any) => {
        setSelectedProfile(profile)
        setActiveModal('edit')
    }

    const handleDelete = (profile: any) => {
        setSelectedProfile(profile)
        setActiveModal('delete')
    }

    const handleAddClick = () => {
        setActiveModal('add')
    }

    const closeModal = () => {
        setActiveModal(null)
        setSelectedProfile(null)
    }

    // ========================================================================
    // CRUD HANDLERS
    // ========================================================================

    const handleAddProfile = (form: any) => {
        const newId = `CP-00${profiles.length + 1}`
        setProfiles(prev => [...prev, {
            id: newId,
            profileName: form.profileName,
            pattern: form.pattern,
            length: form.length,
            excludingChar: form.excludingChar,
            customerTypeRequired: form.customerTypeRequired,
            customerType: form.customerType,
            status: form.status,
        }])
        closeModal()
    }

    const handleSaveEdit = (form: any) => {
        if (!selectedProfile) return
        setProfiles(prev =>
            prev.map(profile =>
                profile.id === selectedProfile.id
                    ? {
                        ...profile,
                        profileName: form.profileName,
                        pattern: form.pattern,
                        length: form.length,
                        excludingChar: form.excludingChar,
                        customerTypeRequired: form.customerTypeRequired,
                        customerType: form.customerType,
                        status: form.status,
                    }
                    : profile
            )
        )
        closeModal()
    }

    const handleConfirmDelete = () => {
        if (!selectedProfile) return
        setProfiles(prev => prev.filter(p => p.id !== selectedProfile.id))
        closeModal()
    }

    // Import/Export handlers
    const handleImportExcel = () => console.log('Import')
    const handleExportExcel = () => console.log('Export')
    const handleDownloadFormat = () => console.log('Download')

    return (
        <div className="flex flex-col" style={{ height: "calc(100vh - 110px)" }}>
            {/* HEADER */}
            <Header
                title="Coupon Profile"
                subtitle="Manage coupon generation profiles"
                addLabel="Add Coupon Profile"
                onAdd={handleAddClick}
                dropdownOptions={[
                    { label: 'Import from Excel', onClick: handleImportExcel },
                    { label: 'Export to Excel', onClick: handleExportExcel },
                    { label: 'Download Format', onClick: handleDownloadFormat },
                ] as any}
            />

            {/* Table using CommonTable component */}
            <CommonTable
                data={currentProfiles.map(profile => ({
                    id: profile.id,
                    profileName: profile.profileName,
                    pattern: profile.pattern,
                    length: profile.length,
                    excludingChar: profile.excludingChar,
                    customerTypeRequired: profile.customerTypeRequired,
                    customerType: profile.customerType,
                    status: profile.status,
                    activity: (
                        <Button
                            onClick={() => console.log('View Activity', profile.id)}
                            color="zinc"
                            className="text-xs px-2 py-1 h-7 flex items-center justify-center w-full"
                        >
                            View
                        </Button>
                    ),
                    raw: profile,
                })) as any}
                emptyMessage="No coupon profiles found. Click 'Add Coupon Profile' to create one."
                minWidth="1400px"
                stickyColumns={true}
                columns={[
                    { key: 'id', label: 'ID', width: '100px', align: 'left' },
                    { key: 'profileName', label: 'Coupon Profile Name', width: '200px', align: 'left' },
                    { key: 'pattern', label: 'Coupon Pattern', width: '150px', align: 'left' },
                    { key: 'length', label: 'Length', width: '100px', align: 'left' },
                    { key: 'excludingChar', label: 'Excluding Char', width: '150px', align: 'left' },
                    { key: 'customerTypeRequired', label: 'Cust Type Req', width: '150px', align: 'left' },
                    { key: 'customerType', label: 'Customer Type', width: '150px', align: 'left' },
                    { key: 'status', label: 'Status', width: '100px', align: 'left' },
                    { key: 'activity', label: 'Activity', width: '100px', align: 'center' },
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
                title="Add Coupon Profile"
                message="Enter details for the new coupon profile"
                fields={{
                    profileName: '',
                    pattern: '',
                    length: '',
                    excludingChar: '',
                    customerTypeRequired: '',
                    customerType: '',
                    status: 'Active',
                }}
                fieldConfig={{
                    profileName: { label: 'Profile Name', type: 'text', required: true },
                    pattern: { label: 'Pattern', type: 'text', placeholder: 'e.g. ABCD-####', required: true },
                    length: { label: 'Length', type: 'number', required: true },
                    excludingChar: { label: 'Excluding Char', type: 'text' },
                    customerTypeRequired: {
                        label: 'Cust. Type Required',
                        type: 'select',
                        options: [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }],
                        required: true
                    },
                    customerType: { label: 'Customer Type', type: 'text' },
                    status: {
                        label: 'Status',
                        type: 'select',
                        options: [{ value: 'Active', label: 'Active' }, { value: 'Inactive', label: 'Inactive' }],
                        required: true
                    },
                }}
                onSave={handleAddProfile}
            />

            {/* ================================================================== */}
            {/* VIEW MODAL */}
            {/* ================================================================== */}

            {selectedProfile && (
                <ViewAlert
                    isOpen={activeModal === 'view'}
                    onClose={closeModal}
                    title="Coupon Profile Details"
                    message="View profile information"
                    fields={{
                        'ID': selectedProfile.id,
                        'Profile Name': selectedProfile.profileName,
                        'Pattern': selectedProfile.pattern,
                        'Length': selectedProfile.length,
                        'Excluding Char': selectedProfile.excludingChar,
                        'Cust. Type Req': selectedProfile.customerTypeRequired,
                        'Customer Type': selectedProfile.customerType,
                        'Status': selectedProfile.status,
                    }}
                />
            )}

            {/* ================================================================== */}
            {/* EDIT MODAL */}
            {/* ================================================================== */}

            {selectedProfile && (
                <EditAlert
                    isOpen={activeModal === 'edit'}
                    onClose={closeModal}
                    title="Edit Coupon Profile"
                    message="Update profile details"
                    fields={{
                        profileName: selectedProfile.profileName,
                        pattern: selectedProfile.pattern,
                        length: selectedProfile.length,
                        excludingChar: selectedProfile.excludingChar,
                        customerTypeRequired: selectedProfile.customerTypeRequired,
                        customerType: selectedProfile.customerType,
                        status: selectedProfile.status,
                    }}
                    fieldConfig={{
                        profileName: { label: 'Profile Name', type: 'text', required: true },
                        pattern: { label: 'Pattern', type: 'text', required: true },
                        length: { label: 'Length', type: 'number', required: true },
                        excludingChar: { label: 'Excluding Char', type: 'text' },
                        customerTypeRequired: {
                            label: 'Cust. Type Required',
                            type: 'select',
                            options: [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }],
                            required: true
                        },
                        customerType: { label: 'Customer Type', type: 'text' },
                        status: {
                            label: 'Status',
                            type: 'select',
                            options: [{ value: 'Active', label: 'Active' }, { value: 'Inactive', label: 'Inactive' }],
                            required: true
                        },
                    }}
                    onSave={handleSaveEdit}
                />
            )}

            {/* ================================================================== */}
            {/* DELETE MODAL */}
            {/* ================================================================== */}

            {selectedProfile && (
                <DeleteAlert
                    isOpen={activeModal === 'delete'}
                    onClose={closeModal}
                    title="Delete Coupon Profile"
                    message={`Are you sure you want to delete "${selectedProfile.profileName}"?`}
                    itemName={selectedProfile.profileName}
                    onConfirm={handleConfirmDelete}
                />
            )}
        </div>
    )
}
