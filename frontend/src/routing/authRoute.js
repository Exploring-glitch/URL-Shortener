import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./routeTree"
import UserAuthPage from "../pages/AuthPage"

export const authRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/auth',
    validateSearch: (search) => ({
        mode: search.mode === 'signup' ? 'signup' : 'login',
    }),
    component: UserAuthPage,
})