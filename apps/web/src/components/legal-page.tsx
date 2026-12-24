import type React from 'react'
import { SiteHeader } from '@/components/site-header'

type LegalPageProps = {
  title: string
  lead: string
  children: React.ReactNode
}

export const LegalPage = ({ title, lead, children }: LegalPageProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto max-w-3xl px-6 pt-12 pb-24 md:pt-16 md:pb-20"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            {title}
          </h1>
          <p className="text-base text-gray-600">{lead}</p>
        </div>
        {children}
      </main>
    </div>
  )
}
