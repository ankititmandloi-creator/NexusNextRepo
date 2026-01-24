'use client'

import { Heading } from '@/components/heading'

export default function LocalOutstationExpensePage() {
    return (
        <div className="flex flex-col h-[calc(100vh-110px)]">
            {/* Header */}
            <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="max-sm:w-full sm:flex-1">
                        <Heading>Local Outstation Expense</Heading>
                        <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            Manage local and outstation expenses
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex items-center justify-center rounded-lg border border-zinc-950/10 dark:border-white/10 border-dashed m-4">
                <div className="text-center p-8">
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Coming Soon</h3>
                    <p className="text-base text-zinc-500 dark:text-zinc-400">
                        Page is in Under Development
                    </p>
                </div>
            </div>
        </div>
    )
}
