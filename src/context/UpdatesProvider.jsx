import { useEffect, useMemo, useState } from 'react'
import { updates as seedUpdates } from '../data/updates'
import {
  UPDATES_STORAGE_KEY,
  UpdatesContext,
  loadCustomUpdates,
} from './updatesContext'

export function UpdatesProvider({ children }) {
  const [customUpdates, setCustomUpdates] = useState(() => loadCustomUpdates())

  useEffect(() => {
    localStorage.setItem(UPDATES_STORAGE_KEY, JSON.stringify(customUpdates))
  }, [customUpdates])

  const value = useMemo(() => {
    const allUpdates = [...customUpdates, ...seedUpdates]
    const isCustomUpdate = (id) => id.startsWith('u-custom-')
    const getUpdateById = (id) => allUpdates.find((update) => update.id === id)

    return {
      updates: allUpdates,
      isCustomUpdate,
      getUpdateById,
      addUpdate: (input) => {
        const newUpdate = {
          ...input,
          id: `u-custom-${Date.now()}`,
        }
        setCustomUpdates((previous) => [newUpdate, ...previous])
      },
      updateCustomUpdate: (id, input) => {
        if (!isCustomUpdate(id)) {
          return false
        }

        setCustomUpdates((previous) =>
          previous.map((update) =>
            update.id === id ? { ...update, ...input, id } : update,
          ),
        )
        return true
      },
      deleteCustomUpdate: (id) => {
        if (!isCustomUpdate(id)) {
          return false
        }

        setCustomUpdates((previous) =>
          previous.filter((update) => update.id !== id),
        )
        return true
      },
    }
  }, [customUpdates])

  return (
    <UpdatesContext.Provider value={value}>{children}</UpdatesContext.Provider>
  )
}
