'use client'

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'

export function useSafeNavigation() {
  const router = useRouter()

  const safePush = useCallback((url: any) => {
    // Validate the URL parameter
    if (!url || typeof url !== 'string') {
      console.error('useSafeNavigation: Invalid URL provided:', url)
      return
    }

    // Check if URL is an object converted to string
    if (url === '[object Object]' || url.includes('[object')) {
      console.error('useSafeNavigation: Object detected in URL:', url)
      return
    }

    // Proceed with navigation if URL is valid
    router.push(url)
  }, [router])

  const safeReplace = useCallback((url: any) => {
    // Validate the URL parameter
    if (!url || typeof url !== 'string') {
      console.error('useSafeNavigation: Invalid URL provided:', url)
      return
    }

    // Check if URL is an object converted to string
    if (url === '[object Object]' || url.includes('[object')) {
      console.error('useSafeNavigation: Object detected in URL:', url)
      return
    }

    // Proceed with navigation if URL is valid
    router.replace(url)
  }, [router])

  return {
    push: safePush,
    replace: safeReplace,
    back: router.back,
    forward: router.forward,
    refresh: router.refresh
  }
}