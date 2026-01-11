import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface CategoryCardProps {
  name: string
  image: string
  count: number
}

export function CategoryCard({ name, image, count }: CategoryCardProps) {
  return (
    <Link href={`/products?category=${name}`} className="group relative block overflow-hidden rounded-lg aspect-[3/4]">
      <Image
        src={image || "/placeholder.svg"}
        alt={name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-serif text-2xl font-bold text-primary-foreground mb-1">{name}</h3>
        <p className="text-sm text-primary-foreground/70 mb-3">{count} products</p>
        <div className="flex items-center gap-2 text-accent">
          <span className="text-sm font-medium">Shop Now</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
