export interface Product {
  id: number
  name: string
  price: number
  image: string
  sizes: string[]
  category: string
  description: string
  rating: number
}

export const products: Product[] = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    price: 29.99,
    image: "/white-cotton-t-shirt-on-model.jpg",
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    description: "Essential cotton t-shirt with a relaxed fit. Perfect for everyday wear.",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Slim Fit Denim Jeans",
    price: 79.99,
    image: "/slim-fit-blue-denim-jeans.jpg",
    sizes: ["28", "30", "32", "34", "36"],
    category: "Men",
    description: "Modern slim fit jeans crafted from premium stretch denim.",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Floral Summer Dress",
    price: 89.99,
    image: "/floral-summer-dress-model.png",
    sizes: ["XS", "S", "M", "L"],
    category: "Women",
    description: "Lightweight floral dress perfect for warm summer days.",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Leather Bomber Jacket",
    price: 199.99,
    image: "/black-leather-bomber-jacket.jpg",
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    description: "Premium leather bomber jacket with quilted lining.",
    rating: 4.9,
  },
  {
    id: 5,
    name: "Cashmere Sweater",
    price: 149.99,
    image: "/beige-cashmere-sweater.jpg",
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Women",
    description: "Luxuriously soft cashmere sweater in a timeless design.",
    rating: 4.6,
  },
  {
    id: 6,
    name: "Athletic Shorts",
    price: 39.99,
    image: "/black-athletic-shorts.jpg",
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    description: "Breathable athletic shorts with moisture-wicking technology.",
    rating: 4.4,
  },
  {
    id: 7,
    name: "Silk Blouse",
    price: 119.99,
    image: "/elegant-silk-blouse-cream-color.jpg",
    sizes: ["XS", "S", "M", "L"],
    category: "Women",
    description: "Elegant silk blouse with a relaxed silhouette.",
    rating: 4.7,
  },
  {
    id: 8,
    name: "Kids Graphic Tee",
    price: 19.99,
    image: "/colorful-kids-graphic-t-shirt.jpg",
    sizes: ["4", "6", "8", "10", "12"],
    category: "Kids",
    description: "Fun graphic tee made from soft organic cotton.",
    rating: 4.5,
  },
  {
    id: 9,
    name: "Wool Overcoat",
    price: 249.99,
    image: "/charcoal-wool-overcoat.jpg",
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    description: "Sophisticated wool overcoat for the modern professional.",
    rating: 4.8,
  },
  {
    id: 10,
    name: "High-Waist Trousers",
    price: 69.99,
    image: "/black-high-waist-trousers-women.jpg",
    sizes: ["XS", "S", "M", "L"],
    category: "Women",
    description: "Tailored high-waist trousers with a flattering fit.",
    rating: 4.6,
  },
  {
    id: 11,
    name: "Kids Denim Jacket",
    price: 49.99,
    image: "/kids-blue-denim-jacket.jpg",
    sizes: ["4", "6", "8", "10", "12"],
    category: "Kids",
    description: "Classic denim jacket sized for little ones.",
    rating: 4.7,
  },
  {
    id: 12,
    name: "Linen Summer Shirt",
    price: 59.99,
    image: "/light-blue-linen-shirt.jpg",
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    description: "Breathable linen shirt perfect for warm weather.",
    rating: 4.5,
  },
]

export const categories = [
  {
    name: "Men",
    image: "/mens-fashion-collection.jpg",
    count: 156,
  },
  {
    name: "Women",
    image: "/womens-fashion-collection.jpg",
    count: 234,
  },
  {
    name: "Kids",
    image: "/placeholder-a4bcf.png",
    count: 89,
  },
]
