"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { searchRawMaterials, getRawMaterialCategories } from "@/lib/calculator"
import { ChevronDown, Search, X } from "lucide-react"

interface IngredientInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function IngredientInput({
  value,
  onChange,
  placeholder = "Zutat eingeben...",
  className = "",
}: IngredientInputProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const categories = getRawMaterialCategories()
  const filteredMaterials = searchRawMaterials(searchTerm).filter(
    (material) => !selectedCategory || material.category === selectedCategory,
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    onChange(newValue)
    setSearchTerm(newValue)
    setIsOpen(true)
  }

  const handleSelectMaterial = (materialName: string) => {
    onChange(materialName)
    setSearchTerm("")
    setIsOpen(false)
    inputRef.current?.focus()
  }

  const handleInputFocus = () => {
    setSearchTerm(value)
    setIsOpen(true)
  }

  const clearSelection = () => {
    onChange("")
    setSearchTerm("")
    setIsOpen(false)
    inputRef.current?.focus()
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {value && (
            <button type="button" onClick={clearSelection} className="p-1 hover:bg-gray-100 rounded">
              <X className="h-3 w-3 text-gray-400" />
            </button>
          )}
          <button type="button" onClick={() => setIsOpen(!isOpen)} className="p-1 hover:bg-gray-100 rounded">
            <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-80 overflow-hidden">
          {/* Suchfeld */}
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rohstoff suchen..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Kategorie-Filter */}
          <div className="p-3 border-b border-gray-200">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("")}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  !selectedCategory ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Alle
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category === selectedCategory ? "" : category)}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Rohstoff-Liste */}
          <div className="max-h-60 overflow-y-auto">
            {filteredMaterials.length > 0 ? (
              <div className="py-1">
                {filteredMaterials.map((material) => (
                  <button
                    key={material.id}
                    onClick={() => handleSelectMaterial(material.name)}
                    className="w-full px-4 py-2 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-900">{material.name}</span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{material.category}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-gray-500 text-sm">Keine Rohstoffe gefunden</div>
            )}
          </div>

          {/* Direkteingabe-Option */}
          {searchTerm && !filteredMaterials.some((m) => m.name.toLowerCase() === searchTerm.toLowerCase()) && (
            <div className="border-t border-gray-200 p-2">
              <button
                onClick={() => handleSelectMaterial(searchTerm)}
                className="w-full px-3 py-2 text-left text-sm text-blue-600 hover:bg-blue-50 rounded"
              >
                "{searchTerm}" als neue Zutat hinzufügen
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
