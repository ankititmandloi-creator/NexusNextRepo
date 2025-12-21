export default function MultiSelect({ label, options, selectedValues, onChange }) {
  const toggleOption = (option) => {
    if (selectedValues.includes(option)) {
      onChange(selectedValues.filter((v) => v !== option))
    } else {
      onChange([...selectedValues, option])
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>
      <div className="border border-zinc-300 dark:border-zinc-700 rounded-lg p-3 max-h-48 overflow-y-auto bg-white dark:bg-zinc-900">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 py-1.5 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 px-2 rounded">
            <input
              type="checkbox"
              checked={selectedValues.includes(option)}
              onChange={() => toggleOption(option)}
              className="rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">{option}</span>
          </label>
        ))}
      </div>
      {selectedValues.length > 0 && (
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          Selected: {selectedValues.join(', ')}
        </div>
      )}
    </div>
  )
}
