'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Select } from './select'

export function EmployeeSelector({ employees }: { employees: any[] }) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const currentEmployee = searchParams.get('employeeId') || ''

    function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const employeeId = event.target.value
        const params = new URLSearchParams(searchParams)

        if (employeeId) {
            params.set('employeeId', employeeId)
        } else {
            params.delete('employeeId')
            params.delete('view') // Clean up other params if needed
        }

        router.push(`/?${params.toString()}`)
    }

    return (
        <Select name="employee" value={currentEmployee} onChange={handleChange}>
            <option value="">Global View (All Employees)</option>
            {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                    {emp.name} - {emp.role}
                </option>
            ))}
        </Select>
    )
}
