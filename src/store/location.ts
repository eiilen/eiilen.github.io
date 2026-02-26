import { useState } from "react"
import { locations } from "../constants"

type Location = typeof locations[keyof typeof locations]

const DEFAULT_LOCATION = locations.aboutme

export function useLocationStore() {
  const [activeLocation, setActiveLocationState] = useState<Location>(
    DEFAULT_LOCATION
  )

  const setActiveLocation = (location: Location) => {
    if (!location) return
    setActiveLocationState(location)
  }

  const resetActiveLocation = () => {
    setActiveLocationState(DEFAULT_LOCATION)
  }

  return {
    activeLocation,
    setActiveLocation,
    resetActiveLocation,
  }
}