import { NavLink, Outlet } from "react-router-dom"
import { cn } from "cn"

export function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b bg-background">
        <nav className="container mx-auto flex h-14 items-center gap-6 px-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground"
              )
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground"
              )
            }
          >
            Products
          </NavLink>
        </nav>
      </header>
      <main className="container mx-auto flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default App
