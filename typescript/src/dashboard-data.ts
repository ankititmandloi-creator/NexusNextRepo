export const revenueData = [
    { date: 'Jan 01', revenue: 4000, orders: 24, visits: 15 },
    { date: 'Jan 02', revenue: 3000, orders: 18, visits: 12 },
    { date: 'Jan 03', revenue: 2000, orders: 12, visits: 8 },
    { date: 'Jan 04', revenue: 2780, orders: 20, visits: 14 },
    { date: 'Jan 05', revenue: 1890, orders: 14, visits: 10 },
    { date: 'Jan 06', revenue: 2390, orders: 17, visits: 13 },
    { date: 'Jan 07', revenue: 3490, orders: 25, visits: 20 },
    { date: 'Jan 08', revenue: 4200, orders: 28, visits: 22 },
    { date: 'Jan 09', revenue: 3800, orders: 22, visits: 18 },
    { date: 'Jan 10', revenue: 5000, orders: 35, visits: 28 },
    { date: 'Jan 11', revenue: 4600, orders: 32, visits: 26 },
    { date: 'Jan 12', revenue: 3200, orders: 19, visits: 15 },
    { date: 'Jan 13', revenue: 2900, orders: 16, visits: 13 },
    { date: 'Jan 14', revenue: 4100, orders: 27, visits: 21 },
    { date: 'Jan 15', revenue: 5600, orders: 40, visits: 32 },
    { date: 'Jan 16', revenue: 6200, orders: 45, visits: 35 },
    { date: 'Jan 17', revenue: 5800, orders: 42, visits: 33 },
    { date: 'Jan 18', revenue: 4900, orders: 34, visits: 27 },
    { date: 'Jan 19', revenue: 4300, orders: 30, visits: 24 },
    { date: 'Jan 20', revenue: 5100, orders: 36, visits: 29 },
    { date: 'Jan 21', revenue: 5300, orders: 38, visits: 30 },
    { date: 'Jan 22', revenue: 6400, orders: 48, visits: 38 },
    { date: 'Jan 23', revenue: 6100, orders: 44, visits: 35 },
    { date: 'Jan 24', revenue: 5900, orders: 43, visits: 34 },
];

export const orderStatusData = [
    { name: 'Delivered', value: 450, color: '#10b981' }, // Emerald 500
    { name: 'Processing', value: 120, color: '#3b82f6' }, // Blue 500
    { name: 'Pending', value: 80, color: '#f59e0b' },   // Amber 500
    { name: 'Returned', value: 20, color: '#ef4444' },   // Red 500
];

export const visitStatusData = [
    { name: 'Completed', visits: 125, color: '#8b5cf6' }, // Violet 500
    { name: 'Planned', visits: 45, color: '#a78bfa' },    // Violet 400
    { name: 'Missed', visits: 12, color: '#ddd6fe' },     // Violet 200
];

export const topProducts = [
    { id: 1, name: 'Premium Coffee Beans', sales: '8,400', revenue: '$45,000', growth: '+12%', image: '' },
    { id: 2, name: 'Espresso Machine Pro', sales: '1,200', revenue: '$120,000', growth: '+8%', image: '' },
    { id: 3, name: 'Reusable Cup Set', sales: '5,600', revenue: '$28,000', growth: '+25%', image: '' },
    { id: 4, name: 'Vanilla Syrup', sales: '3,100', revenue: '$15,500', growth: '-2%', image: '' },
    { id: 5, name: 'Barista Apron', sales: '900', revenue: '$9,000', growth: '+5%', image: '' },
];

export const recentActivities = [
    { id: 1, user: 'Alice Smith', action: 'placed a new order', target: '#ORD-3029', time: '5 min ago', type: 'order' },
    { id: 2, user: 'Bob Jones', action: 'checked in at', target: 'Downtown Café', time: '12 min ago', type: 'visit' },
    { id: 3, user: 'Charlie Brown', action: 'submitted expense for', target: '$120 Lunch', time: '45 min ago', type: 'expense' },
    { id: 4, user: 'Diana Prince', action: 'updated status of', target: '#ORD-3015', time: '1 hr ago', type: 'status' },
];

// Employee Data
export const employees = [
    { id: '1', name: 'Alice Smith', role: 'Sales rep', image: '/avatars/alice.jpg' },
    { id: '2', name: 'Bob Jones', role: 'Field Agent', image: '/avatars/bob.jpg' },
    { id: '3', name: 'Charlie Brown', role: 'Account Manager', image: '/avatars/charlie.jpg' },
    { id: '4', name: 'Diana Prince', role: 'Sales Lead', image: '/avatars/diana.jpg' },
];

// Mock data for specific employee analytics
const employeeStats = {
    '1': { // Alice
        revenue: '$32,500',
        activeVisits: '42/50',
        fulfillment: '98%',
        pendingClaims: '$200',
        attendance: [
            { name: 'Present', value: 20, color: '#10b981' },
            { name: 'Late', value: 2, color: '#f59e0b' },
            { name: 'Absent', value: 1, color: '#ef4444' },
        ],
        contribution: [
            { name: 'Alice', value: 35, color: '#8b5cf6' },
            { name: 'Others', value: 65, color: '#e5e7eb' },
        ],
        topBuyers: [
            { id: 1, name: 'Downtown Cafe', sales: '12 orders', revenue: '$4,200', growth: '+5%' },
            { id: 2, name: 'City Roasters', sales: '8 orders', revenue: '$3,100', growth: '+12%' },
            { id: 3, name: 'Morning Brew', sales: '5 orders', revenue: '$1,800', growth: '-2%' },
        ]
    },
    '2': { // Bob
        revenue: '$12,100',
        activeVisits: '55/60',
        fulfillment: '100%',
        pendingClaims: '$85',
        attendance: [
            { name: 'Present', value: 22, color: '#10b981' },
            { name: 'Late', value: 0, color: '#f59e0b' },
            { name: 'Absent', value: 1, color: '#ef4444' },
        ],
        contribution: [
            { name: 'Bob', value: 15, color: '#8b5cf6' },
            { name: 'Others', value: 85, color: '#e5e7eb' },
        ],
        topBuyers: [
            { id: 1, name: 'Tech Hub Office', sales: '4 orders', revenue: '$2,200', growth: '+20%' },
            { id: 2, name: 'Design Studio', sales: '3 orders', revenue: '$1,100', growth: '+5%' },
        ]
    }
}


// ... existing data ...

export const newCustomersData = [
    { date: 'Jan 01', customers: 5 },
    { date: 'Jan 05', customers: 8 },
    { date: 'Jan 10', customers: 12 },
    { date: 'Jan 15', customers: 7 },
    { date: 'Jan 20', customers: 15 },
    { date: 'Jan 24', customers: 22 },
];

export const rewardsData = {
    totalGiven: '$12,450',
    monthlyChange: '+15%',
    topReceivers: [
        { name: 'Downtown Cafe', amount: '$450' },
        { name: 'Tech Hub', amount: '$320' },
    ]
};

export const topBuyersGlobal = [
    { id: 1, name: 'Downtown Cafe', totalPurchases: '$15,200', orders: 45, image: '' },
    { id: 2, name: 'Tech Hub Office', totalPurchases: '$12,800', orders: 32, image: '' },
    { id: 3, name: 'City Roasters', totalPurchases: '$9,500', orders: 28, image: '' },
    { id: 4, name: 'Design Studio', totalPurchases: '$6,200', orders: 15, image: '' },
    { id: 5, name: 'Morning Brew', totalPurchases: '$3,800', orders: 10, image: '' },
];

export const topEmployees = [
    { id: 1, name: 'Alice Smith', revenue: '$32,500', visits: 42, role: 'Sales Rep', image: '/avatars/alice.jpg' },
    { id: 2, name: 'Bob Jones', revenue: '$12,100', visits: 55, role: 'Field Agent', image: '/avatars/bob.jpg' },
    { id: 3, name: 'Diana Prince', revenue: '$28,400', visits: 38, role: 'Sales Lead', image: '/avatars/diana.jpg' },
    { id: 4, name: 'Charlie Brown', revenue: '$18,900', visits: 25, role: 'Account Manager', image: '/avatars/charlie.jpg' },
];

export async function getDashboardData(employeeId?: string) {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 300));

    if (employeeId && employeeStats[employeeId as keyof typeof employeeStats]) {
        const stats = employeeStats[employeeId as keyof typeof employeeStats];
        return {
            isEmployeeView: true,
            revenueData: revenueData.map(d => ({ ...d, revenue: d.revenue * 0.4, orders: Math.floor(d.orders * 0.4) })),
            orderStatusData: orderStatusData,
            visitStatusData: visitStatusData,
            topProducts: topProducts,
            recentActivities: recentActivities.filter(a => a.user.startsWith(employees.find(e => e.id === employeeId)?.name.split(' ')[0] || '')),
            employeeStats: stats,
            employees,
            newCustomersData,
            rewardsData,
            topBuyersGlobal,
            topEmployees
        };
    }

    return {
        isEmployeeView: false,
        revenueData,
        orderStatusData,
        visitStatusData,
        topProducts,
        recentActivities,
        employees,
        newCustomersData,
        rewardsData,
        topBuyersGlobal,
        topEmployees
    };
}
