import { useSearchParams } from "react-router-dom"

import { Input } from "@/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useListProduct } from "@/hooks/use-list-product"
import { formatUsd } from "@/lib/format"

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const name = searchParams.get("name") ?? ""
  const rawPage = Number.parseInt(searchParams.get("page") ?? "1", 10)
  const requestedPage = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1

  const { data, isError, isPending } = useListProduct({
    name,
    page: requestedPage,
  })

  const page = data?.page ?? 1
  const pageCount = data?.pageCount ?? 1

  function hrefFor(target: number) {
    const params = new URLSearchParams(searchParams)
    params.set("page", String(target))
    return `?${params.toString()}`
  }

  function goTo(target: number) {
    return (event: React.MouseEvent) => {
      event.preventDefault()
      const params = new URLSearchParams(searchParams)
      params.set("page", String(target))
      setSearchParams(params)
    }
  }

  function onNameChange(value: string) {
    const params = new URLSearchParams(searchParams)
    if (value) params.set("name", value)
    else params.delete("name")
    params.delete("page")
    setSearchParams(params, { replace: true })
  }

  return (
    <div className="flex flex-col gap-4 p-6">
      <h1 className="text-xl font-medium">Products</h1>
      <Input
        className="max-w-sm"
        placeholder="Filter by name"
        aria-label="Filter by name"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
      />

      {isError ? (
        <p role="alert" className="text-sm text-destructive">
          Products could not be loaded. Please try again.
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Pricing</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              <TableRow>
                <TableCell colSpan={3}>Loading...</TableCell>
              </TableRow>
            ) : data.items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3}>No products found</TableCell>
              </TableRow>
            ) : (
              data.items.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{formatUsd(product.pricing)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      )}

      {!isError && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="flex gap-4 text-muted-foreground">
            <span>{data?.total ?? 0} products</span>
            <span>
              Page {page} of {pageCount}
            </span>
          </div>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href={hrefFor(Math.max(1, page - 1))}
                  onClick={goTo(Math.max(1, page - 1))}
                  aria-disabled={page <= 1}
                  className={page <= 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <PaginationItem key={n}>
                  <PaginationLink
                    href={hrefFor(n)}
                    onClick={goTo(n)}
                    isActive={n === page}
                  >
                    {n}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  href={hrefFor(Math.min(pageCount, page + 1))}
                  onClick={goTo(Math.min(pageCount, page + 1))}
                  aria-disabled={page >= pageCount}
                  className={
                    page >= pageCount ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}

export default ProductsPage
