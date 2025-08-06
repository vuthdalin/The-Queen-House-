"use client"

import { useState, useEffect } from "react"
import { ShoppingCart, X, Menu, Binary, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ServiceCard from "@/components/service-card"
import ServiceDetailModal from "@/components/service-detail-modal"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { beautyServices, categories, type Service } from "@/data/services"

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

export default function BeautyClinicMenu() {
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0])
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Filter services by selected category
  const filteredServices = beautyServices.filter((service) => service.category === selectedCategory)

  // Calculate cart totals
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  // Add to cart function
  const addToCart = (service: Service) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === service.id)

      if (existingItem) {
        return prevCart.map((item) => (item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        return [
          ...prevCart,
          {
            id: service.id,
            name: service.name,
            price: service.price,
            quantity: 1,
          },
        ]
      }
    })
  }

  // Remove from cart function
  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  // View service details
  const viewServiceDetails = (service: Service) => {
    setSelectedService(service)
  }

  // Close service details modal
  const closeServiceDetails = () => {
    setSelectedService(null)
  }

  // Close mobile menu when category is selected on mobile
  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }
  }, [selectedCategory])

  return (
    <div className="relative min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-white/80 backdrop-blur-md p-4 border-b shadow-sm">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu />
            <span className="sr-only">Menu</span>
          </Button>
          <div className="flex items-center gap-0 ">
            <img
              src="/logo.png"
              alt="The Queen House Logo"
              className="w-20 h-20 object-contain"
            />
            <h1 className="text-2xl font-semibold text-[#ea9a02] leading-none">
              The Queen House
            </h1>
          </div>



          
        </div>

        <div className="relative">
          <Button
            variant="outline"
            size="icon"
            className="relative bg-transparent"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-rose-500">
                {cartItemCount}
              </Badge>
            )}
          </Button>

          {/* Cart dropdown */}
          {isCartOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-md shadow-lg z-50 border">
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium">Your Cart</h3>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsCartOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {cart.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Your cart is empty</p>
                ) : (
                  <>
                    <ul className="space-y-2 max-h-60 overflow-auto">
                      {cart.map((item) => (
                        <li key={item.id} className="flex justify-between  text-sm">
                          <div>
                            <p>{item.name}</p>
                            <p className="text-muted-foreground">
                              ${item.price} × {item.quantity}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-8 w-8 text-red-700" />
                          </Button>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-4 border-t">
                      <div className="flex justify-between font-medium">
                        <span>Total:</span>
                        <span>${cartTotal.toFixed(2)}</span>
                      </div>
                      <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">Book Appointment</Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Mobile sidebar */}
        <div
          className={`
          md:hidden fixed inset-0 z-20 bg-white transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="font-semibold">Service Categories</h2>
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
              <X />
            </Button>
          </div>
          <div className="p-4">
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category}>
                  <Button
                    variant={selectedCategory === category ? "default" : "ghost"}
                    className={`w-full justify-start ${selectedCategory === category ? "bg-rose-100 text-rose-800 hover:bg-rose-200" : ""}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Desktop sidebar */}
        <SidebarProvider >
          <Sidebar className="hidden md:flex border-r w-52" collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Service Categories</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {categories.map((category) => (
                      <SidebarMenuItem key={category}>
                        <SidebarMenuButton
                          isActive={selectedCategory === category}
                          onClick={() => setSelectedCategory(category)}
                        >
                          {category}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          {/* Main content */}
          <main className="flex-1 p-4 md:p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-[#f7a000]">{selectedCategory}</h2>
              <p className="text-sm text-muted-foreground">
                {filteredServices.length} service{filteredServices.length !== 1 ? "s" : ""} available
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onAddToCart={() => addToCart(service)}
                  onViewDetails={() => viewServiceDetails(service)}
                />
              ))}
            </div>
          </main>
        </SidebarProvider>
      </div>

      {/* Service detail modal */}
      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={closeServiceDetails}
          onAddToCart={() => addToCart(selectedService)}
        />
      )}
    </div>
  )
}
