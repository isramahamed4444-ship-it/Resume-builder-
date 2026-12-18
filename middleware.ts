import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
    const response = NextResponse.next();
    const pathname = request.nextUrl.pathname;

    const isProtectedRoute =
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/resumes") ||
        pathname.startsWith("/my-resumes") ||
        pathname.startsWith("/profile") ||
        pathname.startsWith("/settings") ||
        pathname.startsWith("/admin");

    const isAdminRoute = pathname.startsWith("/admin");

    const isAuthRoute =
        pathname === "/login" ||
        pathname === "/signup" ||
        pathname === "/forgot-password";

    const authToken = request.cookies.get("rb_auth_token")?.value;
    const demoAuth = request.cookies.get("rb_demo_auth")?.value;
    const userRole = request.cookies.get("rb_user_role")?.value;
    const userEmail = request.cookies.get("rb_user_email")?.value;

    const isAuthenticated = Boolean(authToken || demoAuth === "true");
    const isAdmin = Boolean(
        userRole === "admin" ||
        userEmail?.toLowerCase() === "abdifatahmarketing@gmail.com"
    );

    // 1. Unauthenticated users accessing protected routes -> Redirect to /login
    if (isProtectedRoute && !isAuthenticated) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url);
    }

    // 2. Non-admin users accessing /admin -> Redirect to /dashboard
    if (isAdminRoute && isAuthenticated && !isAdmin) {
        const url = request.nextUrl.clone();
        url.pathname = "/dashboard";
        return NextResponse.redirect(url);
    }

    // 3. Admin users accessing user dashboard routes -> Redirect to /admin
    if (pathname.startsWith("/dashboard") && isAuthenticated && isAdmin) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin";
        return NextResponse.redirect(url);
    }

    // 4. Authenticated users accessing login/signup -> Redirect to /admin or /dashboard
    if (isAuthRoute && isAuthenticated) {
        const url = request.nextUrl.clone();
        url.pathname = isAdmin ? "/admin" : "/dashboard";
        return NextResponse.redirect(url);
    }

    return response;
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};
