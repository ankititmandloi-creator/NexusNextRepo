import { Stat } from '@/app/stat'
import { Avatar } from '@/components/avatar'
import { Heading, Subheading } from '@/components/heading'
import { Select } from '@/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getRecentOrders } from '@/data'
import { getDashboardData } from '@/dashboard-data'
import { RevenueChart, OrderStatusChart, FieldVisitsChart, AttendanceChart, RevenueContributionChart } from '@/components/dashboard-charts'
import { EmployeeSelector } from '@/components/employee-selector'
import { Leaderboard } from '@/components/leaderboard'
import { BanknotesIcon, UserGroupIcon, ShoppingBagIcon, TicketIcon, ClipboardDocumentCheckIcon, StarIcon, GiftIcon, UserPlusIcon } from '@heroicons/react/24/outline'

export default async function Home({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams
  const employeeId = typeof resolvedSearchParams.employeeId === 'string' ? resolvedSearchParams.employeeId : undefined
  const orders = await getRecentOrders()
  const {
    isEmployeeView,
    revenueData,
    orderStatusData,
    visitStatusData,
    topProducts,
    recentActivities,
    employeeStats,
    employees,
    newCustomersData,
    rewardsData,
    topBuyersGlobal,
    topEmployees
  } = await getDashboardData(employeeId)

  return (
    <div className="space-y-8 min-h-screen pb-20">
      {/* Header and Selectors */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading>{isEmployeeView ? `Employee Dashboard` : `Command Center`}</Heading>
          <div className="mt-1 text-zinc-500">
            {isEmployeeView
              ? `Performance metrics for ${employees.find(e => e.id === employeeId)?.name}`
              : `Overview of your business performance.`}
          </div>
        </div>
        <div className="flex gap-4">
          <EmployeeSelector employees={employees} />
          <Select name="period" defaultValue="last_month">
            <option value="last_week">Last week</option>
            <option value="last_two">Last two weeks</option>
            <option value="last_month">Last month</option>
            <option value="last_quarter">Last quarter</option>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {isEmployeeView && employeeStats ? (
          <>
            <Stat title="Personal Revenue" value={employeeStats.revenue} change="+8.5%" />
            <Stat title="Visit Completion" value={employeeStats.activeVisits} change="+2" />
            <Stat title="Order Fulfillment" value={employeeStats.fulfillment} change="+0.5%" />
            <Stat title="Pending Claims" value={employeeStats.pendingClaims} change="-12%" />
          </>
        ) : (
          <>
            <Stat title="Total Revenue" value="$84,200" change="+12.5%" />
            <Stat title="Active Field Force" value="24/30" change="+2" />
            <Stat title="Order Fulfillment" value="94.2%" change="+1.2%" />
            <Stat title="Pending Claims" value="$1,250" change="-5%" />
          </>
        )}
      </div>

      {/* Growth & Rewards Section (New) */}
      {!isEmployeeView && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">New Customers</p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-white">+{newCustomersData[newCustomersData.length - 1].customers}</p>
              <p className="mt-1 text-xs text-emerald-500">+12% vs last week</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
              <UserPlusIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Rewards Given</p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-white">{rewardsData.totalGiven}</p>
              <p className="mt-1 text-xs text-emerald-500">{rewardsData.monthlyChange} this month</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
              <GiftIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          {/* Add more refined metrics here later if needed */}
        </div>
      )}

      {/* Main Charts Row */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Revenue Trend - Takes up 2/3 width */}
        <div className="lg:col-span-2 rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10">
          <Subheading className="mb-6">{isEmployeeView ? 'Personal Sales Trend' : 'Revenue Trend'}</Subheading>
          <RevenueChart data={revenueData} />
        </div>

        {/* Action List / Stats - Takes up 1/3 width */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10 max-h-[400px] overflow-y-auto">
          <Subheading className="mb-4">{isEmployeeView ? 'Attendance' : 'Recent Activity'}</Subheading>
          {isEmployeeView && employeeStats ? (
            <AttendanceChart data={employeeStats.attendance} />
          ) : (
            <div className="flow-root">
              <ul role="list" className="-mb-8">
                {recentActivities.map((activity, activityIdx) => (
                  <li key={activity.id}>
                    <div className="relative pb-8">
                      {activityIdx !== recentActivities.length - 1 ? (
                        <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-zinc-200" aria-hidden="true" />
                      ) : null}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white dark:ring-zinc-900 ${activity.type === 'order' ? 'bg-blue-500' :
                            activity.type === 'visit' ? 'bg-violet-500' :
                              activity.type === 'expense' ? 'bg-amber-500' : 'bg-gray-500'
                            }`}>
                            {activity.type === 'order' && <ShoppingBagIcon className="h-5 w-5 text-white" />}
                            {activity.type === 'visit' && <UserGroupIcon className="h-5 w-5 text-white" />}
                            {activity.type === 'expense' && <BanknotesIcon className="h-5 w-5 text-white" />}
                            {activity.type === 'status' && <ClipboardDocumentCheckIcon className="h-5 w-5 text-white" />}
                          </span>
                        </div>
                        <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                          <div>
                            <p className="text-sm text-zinc-500">
                              <span className="font-medium text-zinc-900 dark:text-zinc-100">{activity.user}</span> {activity.action} <span className="font-medium text-zinc-900 dark:text-zinc-100">{activity.target}</span>
                            </p>
                          </div>
                          <div className="whitespace-nowrap text-right text-sm text-zinc-500">
                            <time>{activity.time}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Chart 1 */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10">
          <Subheading className="mb-4">{isEmployeeView ? 'Revenue Contribution' : 'Order Status'}</Subheading>
          {isEmployeeView && employeeStats ? (
            <RevenueContributionChart data={employeeStats.contribution} />
          ) : (
            <OrderStatusChart data={orderStatusData} />
          )}
        </div>

        {/* Chart 2 */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10">
          <Subheading className="mb-4">{isEmployeeView ? 'Visit Completion' : 'Field Visits'}</Subheading>
          <FieldVisitsChart data={visitStatusData} />
        </div>

        {/* Top Products / Buyers (Leaderboard 1) */}
        {!isEmployeeView ? (
          <Leaderboard
            title="Top Performers"
            items={topEmployees.map(e => ({ id: e.id, name: e.name, subtext: e.role, value: e.revenue, image: e.image }))}
            valueLabel="Revenue"
          />
        ) : (
          <Leaderboard
            title="Top Buyers"
            items={employeeStats?.topBuyers.map(b => ({ id: b.id, name: b.name, value: b.revenue })) || []}
            valueLabel="Sales"
          />
        )}
      </div>

      {/* Additional Leaderboards Row (Global Only) */}
      {!isEmployeeView && (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          <Leaderboard
            title="Top Buyers"
            items={topBuyersGlobal.map(b => ({ id: b.id, name: b.name, subtext: `${b.orders} orders`, value: b.totalPurchases, image: b.image }))}
            valueLabel="Total Spend"
          />
          <Leaderboard
            title="Top Selling Products"
            items={topProducts.slice(0, 5).map(p => ({ id: p.id, name: p.name, value: p.revenue, subtext: `${p.sales} units` }))}
            valueLabel="Revenue"
          />
        </div>
      )}

      {!isEmployeeView && (
        <>
          <Subheading className="mt-8">Recent orders</Subheading>
          <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
            <TableHead>
              <TableRow>
                <TableHeader>Order number</TableHeader>
                <TableHeader>Purchase date</TableHeader>
                <TableHeader>Customer</TableHeader>
                <TableHeader>Event</TableHeader>
                <TableHeader className="text-right">Amount</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} href={order.url} title={`Order #${order.id}`}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell className="text-zinc-500">{order.date}</TableCell>
                  <TableCell>{order.customer.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar src={order.event.thumbUrl} className="size-6" />
                      <span>{order.event.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">US{order.amount.usd}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  )
}
