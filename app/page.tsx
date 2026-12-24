import { Button } from '@/components/ui/button'
import { signOut } from "@/auth";

export default function Home() {

  async function logout() {
  "use server";
  await signOut({ redirectTo: "/auth/sign-in" });
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Button onClick={logout}>logout</Button>
    </div>
  )
}
