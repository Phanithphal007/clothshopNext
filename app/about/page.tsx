import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const values = [
  {
    title: "Quality First",
    description: "Every piece in our collection is carefully selected for exceptional quality and craftsmanship.",
  },
  {
    title: "Sustainable Fashion",
    description: "We're committed to ethical sourcing and environmentally responsible practices.",
  },
  {
    title: "Timeless Design",
    description: "Our collections focus on versatile pieces that transcend seasonal trends.",
  },
  {
    title: "Customer Focus",
    description: "Your satisfaction is our priority, from browsing to delivery and beyond.",
  },
]

const stats = [
  { number: "50K+", label: "Happy Customers" },
  { number: "15+", label: "Years Experience" },
  { number: "500+", label: "Products" },
  { number: "30", label: "Countries Served" },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[50vh] lg:h-[60vh] overflow-hidden bg-muted">
        <Image src="/placeholder.svg?key=epmxc" alt="LUXE Fashion Studio" fill className="object-cover" />
        <div className="absolute inset-0 bg-primary/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="max-w-3xl px-4">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4">
              Our Story
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto">
              Crafting exceptional fashion experiences since 2010
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-accent mb-4">Our Mission</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6">Redefining Modern Fashion</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              At LUXE, we believe that great style should be accessible to everyone. Our mission is to curate
              collections that combine timeless elegance with contemporary design, all while maintaining our commitment
              to quality and sustainability.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2010, we've grown from a small boutique to a global fashion destination, but our core values
              remain unchanged: exceptional quality, thoughtful design, and outstanding customer service.
            </p>
          </div>
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
            <Image src="/placeholder.svg?key=auwq7" alt="Fashion design studio" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl lg:text-5xl font-bold text-accent mb-2">{stat.number}</p>
                <p className="text-sm text-primary-foreground/70 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-accent mb-4">Our Values</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold">What We Stand For</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Discover our latest collections and find pieces that speak to your unique style.
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
