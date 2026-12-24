import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { UserRole } from "@prisma/client"
import authConfig from "@/auth.config"
import { db } from "./prisma/db"

function isUserRole(role: unknown): role is UserRole {
  return role === UserRole.USER || role === UserRole.ADMIN || role === UserRole.PREMIUM
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  callbacks: {
    async jwt({token}){
      if(!token.sub) return token;

      const existingUser = await db.user.findUnique({
        where: { id: token.sub },
      });
      if(!existingUser) return token;
      token.name = existingUser.name;
      token.email = existingUser.email;
      token.role = existingUser.role;

      return token;
    },
    async session({session, token}){
      if(token.sub && session.user){
        session.user.id = token.sub;
      }
      if(session.user && isUserRole(token.role)){
        session.user.role = token.role;
      }
      return session;
    }
  },
  adapter: PrismaAdapter(db),
  ...authConfig,
})