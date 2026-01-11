import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroCarousel } from "@/components/hero-carousel"
import { CategoryCard } from "@/components/category-card"
import { ProductCard } from "@/components/product-card"
import { categories, products } from "@/lib/data"

export default function HomePage() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Categories Section */}
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collections designed for every style and occasion
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-muted py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Handpicked items just for you</p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="relative rounded-2xl overflow-hidden bg-secondary text-secondary-foreground">
          <div className="absolute inset-0 bg-[url('/abstract-fashion-texture.jpg')] opacity-10" />
          <div className="relative py-16 lg:py-24 px-8 lg:px-16 text-center">
            <p className="text-sm uppercase tracking-widest text-accent mb-4">Limited Time Offer</p>
            <h2 className="font-serif text-3xl lg:text-5xl font-bold mb-4 text-balance">
              Get 20% Off Your First Order
            </h2>
            <p className="text-secondary-foreground/70 max-w-xl mx-auto mb-8">
              Sign up for our newsletter and receive an exclusive discount on your first purchase.
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Shop Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
