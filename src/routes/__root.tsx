import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TrailBlaze Outdoors — Gear Reviews & Adventure Guides',
      },
      {
        name: 'description',
        content:
          'Expert outdoor gear reviews and adventure guides for hiking, camping, climbing, and more. Amazon affiliate recommendations you can trust.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#fafaf8] flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
