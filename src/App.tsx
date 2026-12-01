import { NavLink, Outlet } from "react-router-dom"
import { cn } from "cn"

const navLinkClasses =
  "rounded-4xl px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"

function getNavLinkClasses({ isActive }: { isActive: boolean }) {
  return cn(
    navLinkClasses,
    isActive
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:bg-muted hover:text-foreground"
  )
}

export function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-5xl items-center px-6 py-4">
          <nav aria-label="Main" className="flex items-center gap-1">
            <NavLink to="/" end className={getNavLinkClasses}>
              Home
            </NavLink>
            <NavLink to="/products" className={getNavLinkClasses}>
              Products
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default App
