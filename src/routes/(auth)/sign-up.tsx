import { createFileRoute, redirect } from '@tanstack/react-router'

// Self-registration isn't offered: new accounts are created by an admin
// (see the API's /users endpoint), not by a visitor filling in a form.
export const Route = createFileRoute('/(auth)/sign-up')({
  beforeLoad: () => {
    throw redirect({ to: '/sign-in' })
  },
})
