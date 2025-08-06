"use client"

import Image from "next/image"
import { X, Clock, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Service } from "@/data/services"

interface ServiceDetailModalProps {
  service: Service
  onClose: () => void
  onAddToCart: () => void
}

export default function ServiceDetailModal({ service, onClose, onAddToCart }: ServiceDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="relative bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
        <Button variant="ghost" size="icon" className="absolute right-2 top-2 z-10" onClick={onClose}>
          <X/>
          <span className="sr-only">Close</span>
        </Button>

        <div className="relative h-64 w-full">
          <Image src={service.image || "/placeholder.svg"} alt={service.name} fill className="object-cover" />
          {service.discount && (
            <Badge className="absolute top-4 right-4 bg-red-500 text-black text-lg px-3 py-1">{service.discount}</Badge>
          )}
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-semibold pr-4">{service.name}</h2>
            <div className="text-right">
              {service.originalPrice && service.originalPrice > service.price ? (
                <div className="flex flex-col items-end">
                  <span className="text-lg text-muted-foreground line-through">${service.originalPrice}</span>
                  <span className="text-2xl font-bold text-rose-600">${service.price}</span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-rose-600">${service.price}</span>
              )}
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            {service.duration && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{service.duration}</span>
              </div>
            )}
            {service.sessions && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{service.sessions}</span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Description</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">What to Expect</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                <li>Professional consultation before treatment</li>
                <li>Performed by certified specialists</li>
                <li>Uses premium quality products and equipment</li>
                <li>Customized to your specific needs and skin type</li>
                <li>Post-treatment care instructions provided</li>
              </ul>
            </div>

            {service.category === "PMU" && (
              <div>
                <h3 className="text-lg font-medium mb-2">Aftercare</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  <li>Keep the treated area clean and dry</li>
                  <li>Avoid direct sunlight for 2 weeks</li>
                  <li>Do not pick or scratch the treated area</li>
                  <li>Follow-up appointment recommended after 4-6 weeks</li>
                </ul>
              </div>
            )}
          </div>

          <div className="mt-8">
            <Button
              className="w-full  bg-[#f7a000] hover:bg-[#dd9000]"
              onClick={() => {
                onAddToCart()
                onClose()
              }}
            >
              Add to Cart - ${service.price}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
