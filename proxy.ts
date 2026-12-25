import nextAuth from "next-auth"
import {DEFAULT_LOGIN_REDIRECT, publicRoutes, authRoutes} from "@/proxy.routes"
import authConfig from "@/auth.config"


const {auth} = nextAuth(authConfig)

export default auth((req) => {
    const {pathname} = req.nextUrl
    const isLoggedIn = !!req.auth

    const isPublicRoute = publicRoutes.some((route) =>
        pathname === route || (route !== "/" && pathname.startsWith(`${route}/`))
    )
    const isAuthRoute = authRoutes.includes(pathname)

    if(isAuthRoute){
        if(isLoggedIn) {
            return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, req.url))
        }
        return null;
    }

    if(!isLoggedIn && !isPublicRoute) {
        const signInUrl = new URL("/auth/sign-in", req.url)
        signInUrl.searchParams.set(
            "callbackUrl",
            `${pathname}${req.nextUrl.search}`,
        )
        return Response.redirect(signInUrl)
    }

    return null;
})

export const config = {
    matcher: [
        "/((?!api/auth|_next/static|_next/image|favicon.ico).*)"
    ]
}
