// @ts-nocheck
'use client'

import { useEffect, useMemo, useState } from 'react'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import {
  DeleteAlert,
  EditAlert,
  ViewAlert,
} from '@/app/(app)/basic-master/address-master/common/components/Alert.jsx'
import AddRedemptionSettingModal from './components/AddRedemptionSettingModal.jsx'
import { initialRedemptionSettings, customerTypes, statusOptions } from './services/redemptionSettingService'

const ITEMS_PER_PAGE = 10

export default function RedemptionSettingPage() {
  const [settings, setSettings] = useState(initialRedemptionSettings)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedSetting, setSelectedSetting] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Add form state
  const [form, setForm] = useState({
    redemptionTitle: '',
    customerTypeId: '',
    windowStartDate: '',
    windowEndDate: '',
    minimumBlockPoint: '',
    maxRedeemPercent: '',
    pointConversion: '',
    rewardType: '',
    calculationStartDate: '',
    calculationEndDate: '',
    statusId: '',
  })

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(settings.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [settings, currentPage])

  const paginatedSettings = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return settings.slice(start, start + ITEMS_PER_PAGE)
  }, [settings, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedSetting(payload ?? null)
    if (type === 'add') {
      setForm({
        redemptionTitle: '',
        customerTypeId: '',
        windowStartDate: '',
        windowEndDate: '',
        minimumBlockPoint: '',
        maxRedeemPercent: '',
        pointConversion: '',
        rewardType: '',
        calculationStartDate: '',
        calculationEndDate: '',
        statusId: '',
      })
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedSetting(null)
  }

  const handleAddSetting = () => {
    const customerType = customerTypes.find((c) => c.id === Number(form.customerTypeId))
    const status = statusOptions.find((s) => s.id === Number(form.statusId))

    if (
      !form.redemptionTitle ||
      !customerType ||
      !form.windowStartDate ||
      !form.windowEndDate ||
      !form.minimumBlockPoint ||
      !form.maxRedeemPercent ||
      !form.pointConversion ||
      !form.calculationStartDate ||
      !form.calculationEndDate ||
      !status
    ) {
      return
    }

    const newSetting = {
      id: `RS-${String(settings.length + 1).padStart(3, '0')}`,
      redemptionTitle: form.redemptionTitle,
      customerType: customerType.name,
      windowStartDate: form.windowStartDate,
      windowEndDate: form.windowEndDate,
      minimumBlockPoint: Number(form.minimumBlockPoint),
      maxRedeemPercent: Number(form.maxRedeemPercent),
      pointConversion: Number(form.pointConversion),
      calculationStartDate: form.calculationStartDate,
      calculationEndDate: form.calculationEndDate,
      status: status.name,
    }

    setSettings((prev) => [...prev, newSetting])
    closeModal()
  }

  const handleSaveEdit = (editForm) => {
    if (!selectedSetting) return

    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === selectedSetting.id
          ? {
            ...setting,
            redemptionTitle: editForm.redemptionTitle || setting.redemptionTitle,
            minimumBlockPoint: editForm.minimumBlockPoint
              ? Number(editForm.minimumBlockPoint)
              : setting.minimumBlockPoint,
            maxRedeemPercent: editForm.maxRedeemPercent
              ? Number(editForm.maxRedeemPercent)
              : setting.maxRedeemPercent,
          }
          : setting
      )
    )
  }

  const handleDelete = () => {
    if (!selectedSetting) return
    setSettings((prev) => prev.filter((setting) => setting.id !== selectedSetting.id))
  }

  const tableRows = paginatedSettings.map((setting) => ({
    id: setting.id,
    redemptionTitle: setting.redemptionTitle,
    customerType: setting.customerType,
    windowStartDate: setting.windowStartDate,
    windowEndDate: setting.windowEndDate,
    minimumBlockPoint: setting.minimumBlockPoint,
    maxRedeemPercent: `${setting.maxRedeemPercent}%`,
    pointConversion: setting.pointConversion,
    calculationStartDate: setting.calculationStartDate,
    calculationEndDate: setting.calculationEndDate,
    status: setting.status,
    raw: setting,
  }))

  const totalPages = Math.max(1, Math.ceil(settings.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* @ts-ignore - Header is a JSX component */}
      <Header
        title="Redemption Setting"
        subtitle="Manage redemption settings, customer types, and point conversion rules"
        addLabel="Add Redemption Setting"
        onAdd={() => openModal('add')}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      {/* @ts-ignore - CommonTable is a JSX component */}
      <CommonTable
        data={tableRows}
        emptyMessage="No redemption settings found."
        minWidth="2400px"
        stickyColumns={true}
        actionColumnWidth="150px"
        columns={[
          { key: 'id', label: 'ID', width: '120px' },
          { key: 'redemptionTitle', label: 'Redemption Title', width: '220px', flexible: true, align: 'left' },
          { key: 'customerType', label: 'Customer Type', width: '160px', align: 'left' },
          { key: 'windowStartDate', label: 'Window Start Date', width: '160px' },
          { key: 'windowEndDate', label: 'Window End Date', width: '160px' },
          { key: 'minimumBlockPoint', label: 'Minimum Block Point', width: '180px' },
          { key: 'maxRedeemPercent', label: 'Max Redeem Percent', width: '180px' },
          { key: 'pointConversion', label: 'Point Conversion', width: '160px' },
          { key: 'calculationStartDate', label: 'Calculation Start Date', width: '200px' },
          { key: 'calculationEndDate', label: 'Calculation End Date', width: '190px' },
          { key: 'status', label: 'Status', width: '120px' },
        ]}
        renderActions={(row) => (
          <Actions
            onView={() => openModal('view', row.raw)}
            onEdit={() => openModal('edit', row.raw)}
            onDelete={() => openModal('delete', row.raw)}
          />
        )}
        pagination={
          <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        }
      />

      {/* Add Redemption Setting Alert */}
      <AddRedemptionSettingModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        form={form}
        setForm={setForm}
        onAdd={handleAddSetting}
      />

      {selectedSetting && (
        <>
          <ViewAlert
            isOpen={activeModal === 'view'}
            onClose={closeModal}
            title="Redemption Setting Details"
            message="View the details of the selected redemption setting"
            fields={{
              ID: selectedSetting.id,
              'Redemption Title': selectedSetting.redemptionTitle,
              'Customer Type': selectedSetting.customerType,
              'Window Start Date': selectedSetting.windowStartDate,
              'Window End Date': selectedSetting.windowEndDate,
              'Minimum Block Point': selectedSetting.minimumBlockPoint,
              'Max Redeem Percent': `${selectedSetting.maxRedeemPercent}%`,
              'Point Conversion': selectedSetting.pointConversion,
              'Calculation Start Date': selectedSetting.calculationStartDate,
              'Calculation End Date': selectedSetting.calculationEndDate,
              Status: selectedSetting.status,
            }}
          />

          <EditAlert
            isOpen={activeModal === 'edit'}
            onClose={closeModal}
            title="Edit Redemption Setting"
            message="Update the redemption setting details"
            fields={{
              redemptionTitle: selectedSetting.redemptionTitle,
              minimumBlockPoint: selectedSetting.minimumBlockPoint,
              maxRedeemPercent: selectedSetting.maxRedeemPercent,
            }}
            onSave={handleSaveEdit}
          />

          <DeleteAlert
            isOpen={activeModal === 'delete'}
            onClose={closeModal}
            title="Delete Redemption Setting?"
            message={`Do you really want to delete the redemption setting "${selectedSetting.redemptionTitle}"?`}
            onConfirm={handleDelete}
          />
        </>
      )}
    </div>
  )
}
