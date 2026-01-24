'use client'

import { Avatar } from '@/components/avatar'

interface LeaderboardProps {
    title: string
    items: {
        id: number | string
        name: string
        subtext?: string
        value: string
        image?: string
        rank?: number
    }[]
    valueLabel?: string
}

export function Leaderboard({ title, items, valueLabel }: LeaderboardProps) {
    return (
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10 h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
                {valueLabel && <span className="text-xs font-medium text-zinc-500">{valueLabel}</span>}
            </div>
            <ul className="divide-y divide-zinc-100 dark:divide-white/5">
                {items.map((item, index) => (
                    <li key={item.id} className="flex items-center gap-4 py-3">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${index === 0 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                index === 1 ? 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400' :
                                    index === 2 ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                                        'text-zinc-500'
                            }`}>
                            {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3">
                                {item.image && <Avatar src={item.image} className="size-8" />}
                                <div>
                                    <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">{item.name}</p>
                                    {item.subtext && <p className="text-xs text-zinc-500 truncate">{item.subtext}</p>}
                                </div>
                            </div>
                        </div>
                        <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                            {item.value}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
