import { useAuthStore } from '@/stores/auth-store'

/** Name, email and initials of the signed-in user, for the account menus. */
export function useCurrentUser() {
  const user = useAuthStore((state) => state.auth.user)
  const email = user?.email ?? ''
  const name =
    user?.fullName || user?.username || email.split('@')[0] || 'Account'
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return { name, email, initials }
}
