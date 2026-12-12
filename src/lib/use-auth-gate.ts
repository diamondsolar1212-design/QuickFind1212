'use client'

import { useCallback } from 'react'
import { useApp } from '@/store/app'

/**
 * Returns a wrapper that keeps contact actions behind the login dialog.
 *
 * Guests get the existing auth modal, signed-in visitors run the action
 * exactly as before. The check is synchronous so `window.open` calls still
 * count as a user gesture and are not blocked as popups.
 */
export function useAuthGate() {
  const user = useApp((state) => state.user)
  const setShowAuthModal = useApp((state) => state.setShowAuthModal)

  return useCallback(
    (action: () => void) => {
      if (!user) {
        setShowAuthModal(true)
        return
      }
      action()
    },
    [user, setShowAuthModal]
  )
}
