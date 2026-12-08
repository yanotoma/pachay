/// <reference types="vite/client" />
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import appCss from '@/styles/global.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Pachay — El mundo a través del tiempo' },
      {
        name: 'description',
        content:
          'Atlas histórico mundial interactivo: explora en un globo 3D o mapa mundi cómo cambiaron las fronteras y qué ocurría simultáneamente en todo el planeta.',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased">
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}
