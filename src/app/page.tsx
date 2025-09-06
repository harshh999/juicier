"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ClientButton } from "@/components/client-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState, useRef, useCallback, useEffect } from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselApi } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export default function Home() {
  const menuCategories = [
    {
      name: "Fresh Juices",
      emoji: "🥤",
      items: [
        { name: "Orange", price: "₹90" },
        { name: "Apple", price: "₹90" },
        { name: "Mango", price: "₹90" },
        { name: "Pineapple", price: "₹90" },
        { name: "Papaya", price: "₹90" },
        { name: "Fresh Guava", price: "₹90" },
        { name: "Water Melon", price: "₹90" },
        { name: "Avocado", price: "₹120" },
        { name: "Jamun", price: "₹120" },
        { name: "Lychee", price: "₹120" },
        { name: "Peach", price: "₹120" },
        { name: "Pomegranate", price: "₹120" },
        { name: "Kiwi", price: "₹120" },
        { name: "Muskmelon", price: "₹90" },
        { name: "Grapes", price: "₹90" },
        { name: "Sweet Lime", price: "₹90" },
        { name: "Carrot", price: "₹90" },
        { name: "Green Grapes", price: "₹90" },
        { name: "Strawberry", price: "₹120" },
        { name: "Black Grapes", price: "₹90" },
        { name: "Coconut Punch", price: "₹90" }
      ]
    },
    {
      name: "Mixer Juices",
      emoji: "🧉",
      items: [
        { name: "Grapes + Kiwi", price: "₹130" },
        { name: "Apple + Pineapple", price: "₹130" },
        { name: "Rose + Watermelon", price: "₹100" },
        { name: "Kiwi + Mango", price: "₹140" },
        { name: "Watermelon + Pineapple", price: "₹100" },
        { name: "Pomegranate + Pineapple", price: "₹130" },
        { name: "Pomegranate + Orange", price: "₹130" },
        { name: "Orange + Strawberry", price: "₹130" },
        { name: "Grapes + Pineapple", price: "₹130" },
        { name: "Kiwi + Apple", price: "₹140" },
        { name: "Kiwi + Avocado", price: "₹150" },
        { name: "Pomegranate + Strawberry", price: "₹150" },
        { name: "Kiwi + Pineapple", price: "₹150" },
        { name: "Kiwi + Strawberry", price: "₹150" },
        { name: "Kiwi + Jamun", price: "₹150" },
        { name: "Strawberry + Apple", price: "₹150" },
        { name: "Strawberry + Kiwi", price: "₹150" },
        { name: "Pineapple + Grapes", price: "₹130" }
      ]
    },
    {
      name: "Milk Shakes",
      emoji: "🍨",
      items: [
        { name: "Vanilla", price: "₹120" },
        { name: "Strawberry", price: "₹120" },
        { name: "Chocolate", price: "₹120" },
        { name: "Pineapple", price: "₹120" },
        { name: "Mango", price: "₹120" },
        { name: "Banana", price: "₹120" },
        { name: "Apple", price: "₹120" },
        { name: "Papaya", price: "₹120" },
        { name: "Black Current", price: "₹130" },
        { name: "Lychee", price: "₹130" },
        { name: "Musk Melon", price: "₹130" },
        { name: "Chikku", price: "₹130" },
        { name: "Khajur", price: "₹140" },
        { name: "Chikku + Chocolate", price: "₹150" },
        { name: "Khajur + Banana", price: "₹150" },
        { name: "Khajur + Chocolate", price: "₹150" },
        { name: "Anjir", price: "₹150" },
        { name: "Anjir + Mango", price: "₹150" },
        { name: "Anjir + Papaya", price: "₹150" },
        { name: "Kaju Dry Fruit", price: "₹170" },
        { name: "Kaju + Mango", price: "₹170" },
        { name: "Kaju + Anjir", price: "₹170" },
        { name: "Kaju + Papaya", price: "₹170" },
        { name: "Kaju + Pineapple", price: "₹170" },
        { name: "Kaju + Strawberry", price: "₹170" }
      ]
    },
    {
      name: "Special Shakes",
      emoji: "🍧",
      items: [
        { name: "Rose", price: "₹120" },
        { name: "Pineapple", price: "₹120" },
        { name: "Banana", price: "₹120" },
        { name: "Apple", price: "₹120" },
        { name: "Black Current", price: "₹130" },
        { name: "Lychee", price: "₹130" },
        { name: "Mango", price: "₹130" },
        { name: "Papaya", price: "₹130" },
        { name: "Sitafal", price: "₹150" },
        { name: "Kesar", price: "₹150" },
        { name: "Kaju + Anjir", price: "₹170" },
        { name: "Belgian Chocolate", price: "₹180" },
        { name: "Dark Chocolate (Boost)", price: "₹190" }
      ]
    },
    {
      name: "Lassi",
      emoji: "🥛",
      items: [
        { name: "Sweet Lassi", price: "₹90" },
        { name: "Dry Fruit Lassi", price: "₹120" },
        { name: "Pineapple Lassi", price: "₹120" },
        { name: "Mango Lassi", price: "₹120" },
        { name: "Rose Lassi", price: "₹120" },
        { name: "Strawberry Lassi", price: "₹130" },
        { name: "Kesar Lassi", price: "₹130" },
        { name: "Anjir Lassi", price: "₹130" }
      ]
    }
  ]

  const [showingRemaining, setShowingRemaining] = useState<{[key: string]: boolean}>({
    "Fresh Juices": false,
    "Mixer Juices": false,
    "Milk Shakes": false,
    "Special Shakes": false,
    "Lassi": false
  })

  const initialItemsCount = {
    "Fresh Juices": 12,
    "Mixer Juices": 12,
    "Milk Shakes": 12,
    "Special Shakes": 12,
    "Lassi": 8
  }

  const showRemainingItems = (categoryName: string) => {
    setShowingRemaining(prev => ({
      ...prev,
      [categoryName]: true
    }))
  }

  const showInitialItems = (categoryName: string) => {
    setShowingRemaining(prev => ({
      ...prev,
      [categoryName]: false
    }))
  }

  const showcaseImages = [
    { src: "/ph1.webp", title: "Refreshing Orange Juice", description: "A burst of citrusy goodness." },
    { src: "/ph2.webp", title: "Tropical Mango Delight", description: "Sweet and tangy, a taste of paradise." },
    { src: "/ph3.webp", title: "Vibrant Berry Blend", description: "Packed with antioxidants and flavor." },
    { src: "/ph4.webp", title: "Cooling Watermelon Splash", description: "Hydrating and perfectly sweet." },
    { src: "/ph6.webp", title: "Exotic Pineapple Punch", description: "A zesty and invigorating tropical treat." },
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget
    img.style.display = 'none'
    const parent = img.parentElement
    if (parent) {
      parent.innerHTML = `
        <div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-500">
          <div class="text-center">
            <div class="text-4xl mb-2">🖼️</div>
            <div class="text-sm font-medium">Image not available</div>
          </div>
        </div>
      `
    }
  }

  const plugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#EDEADE' }}>
      {/* Header */}
      <header className="text-center py-12 px-4">
        <img src="/favicon.jpg" alt="Juicier Logo" className="mx-auto mb-4 h-24 w-24" />
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
          Juicier
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light">
          Refreshing Shakes & Beverages
        </p>
      </header>

      {/* Menu Section */}
      <main className="max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Juicier Menu
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Freshly prepared juices, shakes, and beverages made with quality ingredients
          </p>
        </div>

        <Tabs defaultValue="Fresh Juices" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 mb-12 bg-transparent p-0 max-w-4xl mx-auto">
            {menuCategories.map((category) => (
              <TabsTrigger 
                key={category.name} 
                value={category.name}
                className="flex-1 min-w-[120px] sm:min-w-[140px] md:min-w-[160px] bg-white border-2 border-orange-200 text-gray-900 hover:bg-orange-50 hover:border-orange-300 data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:border-orange-500 rounded-xl px-4 py-3 text-sm sm:text-base font-medium transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-center w-full">
                  <span className="text-center">{category.name}</span>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category.name} value={category.name} className="mt-12">
              <div className="relative">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 md:px-12">
                  {(showingRemaining[category.name] 
                    ? category.items.slice(initialItemsCount[category.name])
                    : category.items.slice(0, initialItemsCount[category.name])
                  ).map((item, index) => (
                    <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 border-2 border-orange-200 hover:border-orange-300 shadow-sm bg-white">
                      <CardContent className="p-6 text-center">
                        <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-3 leading-tight">{item.name}</h3>
                        <Badge variant="secondary" className="bg-orange-100 text-orange-800 hover:bg-orange-200 text-sm sm:text-base px-3 py-1">
                          {item.price}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Navigation Buttons */}
                <div className="absolute inset-y-0 left-0 flex items-center z-10">
                  {showingRemaining[category.name] && (
                    <ClientButton
                      size="sm"
                      className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg mr-2 md:mr-4"
                      onClick={() => showInitialItems(category.name)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </ClientButton>
                  )}
                </div>
                
                <div className="absolute inset-y-0 right-0 flex items-center z-10">
                  {!showingRemaining[category.name] && category.items.length > initialItemsCount[category.name] && (
                    <ClientButton
                      size="sm"
                      className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg ml-2 md:ml-4"
                      onClick={() => showRemainingItems(category.name)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </ClientButton>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Auto-Sliding Image Showcase Section */}
        <div className="mt-16 mb-16">
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-8">
            Our Fresh Creations
          </h3>
          <Carousel
            setApi={setApi}
            plugins={[plugin.current]}
            opts={{
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-xl"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {showcaseImages.map((image, index) => (
                <CarouselItem key={index} className="fade">
                  <div className="aspect-video relative">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <h4 className="text-xl font-semibold mb-1">{image.title}</h4>
                        <p className="text-sm opacity-90">{image.description}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  className={`h-2 w-2 rounded-full ${
                    index + 1 === current ? "bg-orange-500" : "bg-gray-300"
                  }`}
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </Carousel>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 text-center mt-16 shadow-sm">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">
            Order Now
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Ready to enjoy our refreshing beverages? Order through WhatsApp or visit us at our location.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <ClientButton 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-medium rounded-full"
              onClick={() => window.open('https://wa.me/919327086632', '_blank')}
            >
              Order on WhatsApp
            </ClientButton>
            
            <ClientButton 
              variant="outline" 
              size="lg"
              className="px-8 py-3 text-lg font-medium rounded-full border-gray-300 hover:bg-gray-100"
              onClick={() => window.open('https://maps.app.goo.gl/TqyQ5irCFsPpNiH38', '_blank')}
            >
              View Location
            </ClientButton>
          </div>

          <div className="text-gray-600">
            <p className="mb-2">
              <strong>Address:</strong> 1, Yashraj Complex, Makrand Desai Road, Diwalipura, Vadodara
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-4">
            <h3 className="text-2xl font-bold mb-2">Juicier</h3>
            <p className="text-gray-400">Refreshing Shakes & Beverages</p>
          </div>
          
          <div className="border-t border-gray-800 pt-6">
            <p className="text-gray-400">
              <strong>Shop Timings:</strong> Mon–Sun, 1 PM – 11 PM
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Scan QR code to view menu anytime, anywhere
            </p>
          </div>
          
          <div className="border-t border-gray-800 pt-6 mt-6">
            <p className="text-gray-400 text-sm">
              Digital Menu crafted with precision by{' '}
              <a 
                href="https://www.lazlle.studio/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline transition-colors"
              >
                Lazlle & Co.
              </a>
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Professional QR Code Menu Solutions for Restaurants
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}