import { useContext } from 'react'
import { UpdatesContext } from './updatesContext'

export function useUpdates() {
  const contextValue = useContext(UpdatesContext)

  if (!contextValue) {
    throw new Error('useUpdates must be used inside UpdatesProvider')
  }

  return contextValue
}
