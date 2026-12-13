import type React from 'react'

export interface UserAuthFormProps extends React.HTMLAttributes<HTMLFormElement> {
  redirectTo?: string
}

export type SignUpFormProps = React.HTMLAttributes<HTMLFormElement>

export type ForgotPasswordFormProps = React.HTMLAttributes<HTMLFormElement>

export type OtpFormProps = React.HTMLAttributes<HTMLFormElement>

export type AuthLayoutProps = {
  children: React.ReactNode
}


