"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Filter, Grid3X3, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { SearchBar } from "@/components/search-bar"
import { Pagination } from "@/components/pagination"
import { products } from "@/lib/data"

const ITEMS_PER_PAGE = 8

const categories = ["All", "Men", "Women", "Kids"]

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "All"

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState(initialCategory)
  const [currentPage, setCurrentPage] = useState(1)
  const [gridSize, setGridSize] = useState<"small" | "large">("large")

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === "All" || product.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory)
    setCurrentPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setCurrentPage(1)
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl lg:text-4xl font-bold mb-2">Shop All</h1>
        <p className="text-muted-foreground">{filteredProducts.length} products found</p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1">
          <SearchBar value={search} onChange={handleSearchChange} />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-1 border rounded-lg p-1">
          <Button
            variant={gridSize === "large" ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => setGridSize("large")}
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="sr-only">Large grid</span>
          </Button>
          <Button
            variant={gridSize === "small" ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => setGridSize("small")}
          >
            <Grid3X3 className="h-4 w-4" />
            <span className="sr-only">Small grid</span>
          </Button>
        </div>
      </div>

      {/* Products Grid */}
      {paginatedProducts.length > 0 ? (
        <>
          <div
            className={`grid gap-6 mb-12 ${
              gridSize === "large" ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-3 lg:grid-cols-6"
            }`}
          >
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg mb-4">No products found</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearch("")
              setCategory("All")
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
