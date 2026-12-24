"use client"

import { SpinnerGapIcon, WarningOctagonIcon } from '@phosphor-icons/react'
import { type ReactNode, useState } from 'react'

import { cn } from '@/lib/utils'
import { GrainBackground } from '@/components/backdrop'
import { Button } from '@/components/ui/button'

export type SignInProvider = { id: string; name: string; icon: ReactNode }

/**
 * A sign-in page on the grain gradient: your brand, one line saying which account to use,
 * and a button for each provider. Left-aligned and lifted a little above the middle, where
 * the eye rests, as Masterji's own is. `align="center"` puts it in the middle of the page. Pressing a provider shows its spinner until `onSignIn` settles; if it
 * rejects, the reason shows under the buttons.
 */
export function SignInPage({
  brand,
  title = 'Sign in',
  lead,
  providers,
  onSignIn,
  terms,
  corner,
  align = 'start',
}: {
  /** Your logo or name, large. */
  brand: ReactNode
  /** Read out to screen readers; the buttons say it for everyone else. */
  title?: string
  /** One line under the brand: which account to use. */
  lead?: ReactNode
  providers: SignInProvider[]
  onSignIn: (providerId: string) => Promise<void> | void
  /** The small print under the buttons: terms and privacy links. */
  terms?: ReactNode
  /** The top right corner: a theme toggle. */
  corner?: ReactNode
  align?: 'center' | 'start'
}) {
  const centred = align === 'center'
  const [pending, setPending] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const signIn = async (id: string) => {
    setError(null)
    setPending(id)
    try {
      await onSignIn(id)
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Couldn't sign you in. Try again.")
    } finally {
      setPending(null)
    }
  }

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden">
      <GrainBackground dim />
      {corner && <div className="absolute top-4 right-2 z-50 sm:top-8 sm:right-10">{corner}</div>}
      {/* Centred, then lifted a little: the optical centre sits above the true middle. */}
      <main className="relative z-10 flex flex-1 items-center overflow-y-auto pb-[12dvh]">
        <div className={cn('mx-auto w-full max-w-7xl px-4 py-12 sm:px-10', centred && 'flex flex-col items-center text-center')}>
          {brand}
          <h1 className="sr-only">{title}</h1>
          {lead && <p className="mt-10 text-base text-foreground/80 sm:text-lg">{lead}</p>}
          {/* The buttons stay a comfortable width however wide the page is. */}
          <div className="mt-6 w-full max-w-xl space-y-4">
            <div className={providers.length > 1 ? 'grid grid-cols-2 gap-3' : 'grid gap-3'}>
              {providers.map(({ id, name, icon }) => (
                <Button
                  key={id}
                  variant="outline"
                  size="lg"
                  onClick={() => signIn(id)}
                  disabled={pending !== null}
                  aria-label={`Continue with ${name}`}
                  className="w-full gap-2.5 bg-background/60 text-sm font-medium tracking-normal text-foreground normal-case backdrop-blur-sm"
                >
                  {pending === id ? <SpinnerGapIcon className="size-5 animate-spin" /> : icon}
                  {/* One element, so the button's gap doesn't split the words. */}
                  <span>
                    <span className="hidden sm:inline">Continue with </span>
                    {name}
                  </span>
                </Button>
              ))}
            </div>
            {error && (
              <p role="alert" className={cn('flex items-center text-sm text-destructive', centred && 'justify-center')}>
                <WarningOctagonIcon className="mr-2 size-4 shrink-0" weight="fill" />
                {error}
              </p>
            )}
          </div>
          {terms && <p className="mt-5 text-xs leading-5 text-muted-foreground">{terms}</p>}
        </div>
      </main>
    </div>
  )
}
