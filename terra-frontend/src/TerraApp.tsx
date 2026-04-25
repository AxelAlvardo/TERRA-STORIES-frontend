import { RouterProvider } from "react-router"
import terraRouter from "./routes/AppRouter"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


const queryClient = new QueryClient()

export const TerraApp = () => {

    return (
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={terraRouter} />
            <ReactQueryDevtools initialIsOpen={false} position="bottom" />
        </QueryClientProvider>
    )
}