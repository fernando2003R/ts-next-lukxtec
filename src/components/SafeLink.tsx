'use client'

import Link from 'next/link'
import { ReactNode } from 'react'

interface SafeLinkProps {
  href: string | object | undefined | null
  children: ReactNode
  className?: string
  [key: string]: any
}

export default function SafeLink({ href, children, className, ...props }: SafeLinkProps) {
  // Validate and sanitize href
  const getSafeHref = (href: any): string => {
    // If href is null, undefined, or not a string, return a safe default
    if (!href || typeof href !== 'string') {
      console.warn('SafeLink: Invalid href detected, using fallback:', href)
      return '#'
    }
    
    // If href is an object converted to string, return safe default
    if (href === '[object Object]' || href.includes('[object')) {
      console.warn('SafeLink: Object detected in href, using fallback:', href)
      return '#'
    }
    
    return href
  }

  const safeHref = getSafeHref(href)

  return (
    <Link href={safeHref} className={className} {...props}>
      {children}
    </Link>
  )
}