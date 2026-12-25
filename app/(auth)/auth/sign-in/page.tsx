import type { Metadata } from 'next'
import { SignInPage } from '@/modules/components/sign-in-form'
import { signIn } from '@/auth'
import Link from 'next/link'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Sign in | CurseForge',
  description: 'Sign in to your CurseForge AI coding workspace.',
}

type PageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>
}

function safeRedirectTo(callbackUrl: string | string[] | undefined) {
  const candidate = Array.isArray(callbackUrl) ? callbackUrl[0] : callbackUrl
  if (!candidate) return '/dashboard'

  try {
    const baseUrl = 'https://curseforge.invalid'
    const redirectUrl = new URL(candidate, baseUrl)
    if (redirectUrl.origin !== baseUrl) return '/dashboard'
    return `${redirectUrl.pathname}${redirectUrl.search}${redirectUrl.hash}`
  } catch {
    return '/dashboard'
  }
}

async function SignInContent({ redirectTo }: { redirectTo: string }) {
  async function signInWith(providerId: string) {
    'use server'
    if (providerId !== 'github' && providerId !== 'google') {
      throw new Error('Unsupported sign-in provider.')
    }
    await signIn(providerId, { redirectTo })
  }

  return (
    <SignInPage
      brand={
        <>
          <span className="grid size-9 place-items-center rounded-xl border border-orange-300/20 bg-gradient-to-br from-orange-300/20 to-orange-500/[0.04] text-sm font-bold text-orange-200">
            C
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
            Curse<span className="text-orange-300">Forge</span>
          </span>
        </>
      }
      title="Sign in to CurseForge"
      lead="Choose a provider to continue to your workspace."
      providers={[
        {
          id: 'github',
          name: 'GitHub',
          icon: (
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-1.9c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.5 3.19 1.77.1-.72.39-1.2.71-1.48-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.43-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.56 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          ),
        },
        {
          id: 'google',
          name: 'Google',
          icon: (
            <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
              <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.7h11c-.5 2.5-1.9 4.7-4.1 6.1v5h6.6c3.9-3.6 6.1-8.7 6.1-14.7Z" />
              <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.2 39.5 16 44 24 44Z" />
              <path fill="#FBBC05" d="M12.6 27.7a12.1 12.1 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2Z" />
              <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.8 29.5 4 24 4 16 4 9.2 8.5 5.8 15.1l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4Z" />
            </svg>
          ),
        },
      ]}
      onSignIn={signInWith}
      terms={<>New to CurseForge? Your account is created the first time you continue.</>}
      corner={
        <Link href="/" className="text-xs font-medium text-slate-400 transition hover:text-white sm:text-sm">
          Back to home <span aria-hidden="true">↗</span>
        </Link>
      }
    />
  )
}

async function SignInWithRedirect({ searchParams }: PageProps) {
  const { callbackUrl } = await searchParams
  return <SignInContent redirectTo={safeRedirectTo(callbackUrl)} />
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<SignInContent redirectTo="/dashboard" />}>
      <SignInWithRedirect searchParams={searchParams} />
    </Suspense>
  );
}