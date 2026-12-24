import { SignInPage } from '@/modules/auth/components/sign-in-form'
import { signIn } from '@/auth'
import Image from 'next/image'

async function signInWith(providerId: string) {
  "use server";

  if (providerId !== "github" && providerId !== "google") {
    throw new Error("Unsupported sign-in provider.");
  }

  await signIn(providerId, { redirectTo: "/" });
}

export default function Page() {
  return (
    <>
    <Image src="/login.svg" alt="Login Image" width={100} height={100} />
    <SignInPage
    brand={<span className="text-3xl font-semibold">CurseForge</span>}
    lead="Sign in to continue."
    providers={[
      { id: "github", name: "GitHub", icon: <span aria-hidden="true">GH</span> },
      { id: "google", name: "Google", icon: <span aria-hidden="true">G</span> },
    ]}
    onSignIn={signInWith}
    align="center"
  />
    </>
  );
}