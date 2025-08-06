"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Eye, Clock } from "lucide-react"
import type { Service } from "@/data/services"

interface ServiceCardProps {
  service: Service
  onAddToCart: () => void
  onViewDetails: () => void
}

export default function ServiceCard({ service, onAddToCart, onViewDetails }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image src={service.image || "/placeholder.svg"} alt={service.name} fill className="object-cover" />
          {service.discount && (
            <Badge className="absolute top-2 right-2 bg-red-500 text-white">{service.discount}</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-lg leading-tight">{service.name}</h3>
          <div className="text-right">
            {service.originalPrice && service.originalPrice > service.price ? (
              <div className="flex flex-col items-end">
                <span className="text-sm text-muted-foreground line-through">${service.originalPrice}</span>
                <span className="font-semibold text-rose-600">${service.price}</span>
              </div>
            ) : (
              <span className="font-semibold text-rose-600">${service.price}</span>
            )}
          </div>
        </div>

        {service.sessions && (
          <div className="flex items-center gap-1 mb-2">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{service.sessions}</span>
          </div>
        )}

        {service.duration && (
          <div className="flex items-center gap-1 mb-2">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{service.duration}</span>
          </div>
        )}

        <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
      </CardContent>
      <CardFooter className="flex gap-2 p-4 pt-0">
        <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={onViewDetails}>
          <Eye className="h-4 w-4 mr-2" />
          Details
        </Button>
        <Button size="sm" className="flex-1 bg-[#f7a000] hover:bg-[#dd9000]" onClick={onAddToCart}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
