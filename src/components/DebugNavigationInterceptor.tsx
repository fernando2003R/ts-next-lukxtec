'use client'

import { useEffect } from 'react'

export default function DebugNavigationInterceptor() {
  useEffect(() => {
    // Intercept all click events to debug navigation
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      
      // Check if it's a link or button that might navigate
      if (target.tagName === 'A' || target.closest('a')) {
        const link = target.tagName === 'A' ? target : target.closest('a')
        const href = link?.getAttribute('href')
        
        console.log('🔍 Navigation Debug - Link clicked:', {
          element: link,
          href: href,
          hrefType: typeof href,
          isObject: href === '[object Object]' || (href && href.includes('[object')),
          target: target,
          innerHTML: link?.innerHTML
        })
        
        if (href === '[object Object]' || (href && href.includes('[object'))) {
          console.error('🚨 FOUND THE ISSUE! Object being used as href:', {
            element: link,
            href: href,
            stackTrace: new Error().stack
          })
          event.preventDefault()
          alert('Navigation blocked: Object detected as href. Check console for details.')
        }
      }
      
      // Check for buttons that might trigger navigation
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        const button = target.tagName === 'BUTTON' ? target : target.closest('button')
        console.log('🔍 Navigation Debug - Button clicked:', {
          element: button,
          onClick: button?.getAttribute('onclick'),
          innerHTML: button?.innerHTML
        })
      }
    }
    
    // Intercept window.location changes
    const originalPushState = history.pushState
    const originalReplaceState = history.replaceState
    
    history.pushState = function(state, title, url) {
      console.log('🔍 Navigation Debug - pushState called:', {
        state,
        title,
        url,
        urlType: typeof url,
        isObject: url === '[object Object]' || (url && url.toString().includes('[object')),
        stackTrace: new Error().stack
      })
      
      if (url === '[object Object]' || (url && url.toString().includes('[object'))) {
        console.error('🚨 FOUND THE ISSUE! Object being pushed to history:', {
          state,
          title,
          url,
          stackTrace: new Error().stack
        })
        return
      }
      
      return originalPushState.apply(this, arguments as any)
    }
    
    history.replaceState = function(state, title, url) {
      console.log('🔍 Navigation Debug - replaceState called:', {
        state,
        title,
        url,
        urlType: typeof url,
        isObject: url === '[object Object]' || (url && url.toString().includes('[object')),
        stackTrace: new Error().stack
      })
      
      if (url === '[object Object]' || (url && url.toString().includes('[object'))) {
        console.error('🚨 FOUND THE ISSUE! Object being replaced in history:', {
          state,
          title,
          url,
          stackTrace: new Error().stack
        })
        return
      }
      
      return originalReplaceState.apply(this, arguments as any)
    }
    
    document.addEventListener('click', handleClick, true)
    
    return () => {
      document.removeEventListener('click', handleClick, true)
      history.pushState = originalPushState
      history.replaceState = originalReplaceState
    }
  }, [])
  
  return null
}