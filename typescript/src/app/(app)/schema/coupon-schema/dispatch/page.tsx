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

const initialDispatchData = [
    {
        id: 'SCH-001',
        title: 'Diwali Dhamaka',
        type: 'Festival',
        validFrom: '2023-10-01',
        validTo: '2023-11-15',
        custType: 'Retailer',
    },
    {
        id: 'SCH-002',
        title: 'Monsoon Magic',
        type: 'Seasonal',
        validFrom: '2023-06-01',
        validTo: '2023-09-30',
        custType: 'Distributor',
    },
    {
        id: 'SCH-003',
        title: 'New Year Bash',
        type: 'Event',
        validFrom: '2023-12-25',
        validTo: '2024-01-05',
        custType: 'All',
    },
]

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function DispatchPage() {
    // State management
    const [dispatches, setDispatches] = useState(initialDispatchData)

    // Modal state management
    const [activeModal, setActiveModal] = useState<string | null>(null)
    const [selectedDispatch, setSelectedDispatch] = useState<any>(null)

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1)

    // Calculate pagination
    const totalPages = Math.max(1, Math.ceil(dispatches.length / ITEMS_PER_PAGE))
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const currentDispatches = dispatches.slice(startIndex, endIndex)

    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    // ========================================================================
    // ACTION HANDLERS
    // ========================================================================

    const handleView = (item: any) => {
        setSelectedDispatch(item)
        setActiveModal('view')
    }

    const handleEdit = (item: any) => {
        setSelectedDispatch(item)
        setActiveModal('edit')
    }

    const handleDelete = (item: any) => {
        setSelectedDispatch(item)
        setActiveModal('delete')
    }

    const handleAddClick = () => {
        setActiveModal('add')
    }

    const closeModal = () => {
        setActiveModal(null)
        setSelectedDispatch(null)
    }

    // ========================================================================
    // CRUD HANDLERS
    // ========================================================================

    const handleAddDispatch = (form: any) => {
        const newId = `SCH-00${dispatches.length + 1}`
        setDispatches(prev => [...prev, {
            id: newId,
            title: form.title,
            type: form.type,
            validFrom: form.validFrom,
            validTo: form.validTo,
            custType: form.custType,
        }])
        closeModal()
    }

    const handleSaveEdit = (form: any) => {
        if (!selectedDispatch) return
        setDispatches(prev =>
            prev.map(item =>
                item.id === selectedDispatch.id
                    ? {
                        ...item,
                        title: form.title,
                        type: form.type,
                        validFrom: form.validFrom,
                        validTo: form.validTo,
                        custType: form.custType,
                    }
                    : item
            )
        )
        closeModal()
    }

    const handleConfirmDelete = () => {
        if (!selectedDispatch) return
        setDispatches(prev => prev.filter(item => item.id !== selectedDispatch.id))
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
                title="Dispatch"
                subtitle="Manage coupon dispatch schemes"
                addLabel="Add Scheme Title"
                onAdd={handleAddClick}
                dropdownOptions={[
                    { label: 'Import from Excel', onClick: handleImportExcel },
                    { label: 'Export to Excel', onClick: handleExportExcel },
                    { label: 'Download Format', onClick: handleDownloadFormat },
                ] as any}
            />

            {/* Table using CommonTable component */}
            <CommonTable
                data={currentDispatches.map(item => ({
                    id: item.id,
                    title: item.title,
                    type: item.type,
                    validFrom: item.validFrom,
                    validTo: item.validTo,
                    custType: item.custType,
                    activity: (
                        <Button
                            onClick={() => console.log('View Activity', item.id)}
                            color="zinc"
                            className="text-xs px-2 py-1 h-7 flex items-center justify-center w-full"
                        >
                            View
                        </Button>
                    ),
                    raw: item,
                })) as any}
                emptyMessage="No schemes found. Click 'Add Scheme Title' to create one."
                minWidth="1200px"
                stickyColumns={true}
                columns={[
                    { key: 'id', label: 'ID', width: '100px', align: 'left' },
                    { key: 'title', label: 'Title', width: '250px', align: 'left' },
                    { key: 'type', label: 'Type', width: '150px', align: 'left' },
                    { key: 'validFrom', label: 'Valid From', width: '120px', align: 'left' },
                    { key: 'validTo', label: 'Valid To', width: '120px', align: 'left' },
                    { key: 'custType', label: 'Cust Type', width: '150px', align: 'left' },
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
                title="Add Scheme Title"
                message="Enter details for the new scheme"
                fields={{
                    title: '',
                    type: '',
                    validFrom: '',
                    validTo: '',
                    custType: '',
                }}
                fieldConfig={{
                    title: { label: 'Title', type: 'text', required: true },
                    type: { label: 'Type', type: 'text', placeholder: 'e.g. Festival', required: true },
                    validFrom: { label: 'Valid From', type: 'date', required: true },
                    validTo: { label: 'Valid To', type: 'date', required: true },
                    custType: { label: 'Cust Type', type: 'text', required: true },
                }}
                onSave={handleAddDispatch}
            />

            {/* ================================================================== */}
            {/* VIEW MODAL */}
            {/* ================================================================== */}

            {selectedDispatch && (
                <ViewAlert
                    isOpen={activeModal === 'view'}
                    onClose={closeModal}
                    title="Scheme Details"
                    message="View scheme information"
                    fields={{
                        'ID': selectedDispatch.id,
                        'Title': selectedDispatch.title,
                        'Type': selectedDispatch.type,
                        'Valid From': selectedDispatch.validFrom,
                        'Valid To': selectedDispatch.validTo,
                        'Cust Type': selectedDispatch.custType,
                    }}
                />
            )}

            {/* ================================================================== */}
            {/* EDIT MODAL */}
            {/* ================================================================== */}

            {selectedDispatch && (
                <EditAlert
                    isOpen={activeModal === 'edit'}
                    onClose={closeModal}
                    title="Edit Scheme"
                    message="Update scheme details"
                    fields={{
                        title: selectedDispatch.title,
                        type: selectedDispatch.type,
                        validFrom: selectedDispatch.validFrom,
                        validTo: selectedDispatch.validTo,
                        custType: selectedDispatch.custType,
                    }}
                    fieldConfig={{
                        title: { label: 'Title', type: 'text', required: true },
                        type: { label: 'Type', type: 'text', required: true },
                        validFrom: { label: 'Valid From', type: 'date', required: true },
                        validTo: { label: 'Valid To', type: 'date', required: true },
                        custType: { label: 'Cust Type', type: 'text', required: true },
                    }}
                    onSave={handleSaveEdit}
                />
            )}

            {/* ================================================================== */}
            {/* DELETE MODAL */}
            {/* ================================================================== */}

            {selectedDispatch && (
                <DeleteAlert
                    isOpen={activeModal === 'delete'}
                    onClose={closeModal}
                    title="Delete Scheme"
                    message={`Are you sure you want to delete "${selectedDispatch.title}"?`}
                    itemName={selectedDispatch.title}
                    onConfirm={handleConfirmDelete}
                />
            )}
        </div>
    )
}
