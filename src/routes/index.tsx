import { createFileRoute } from '@tanstack/react-router'
import { Globe, Map as MapIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const SNAPSHOT_YEARS = [-2000, -500, 1, 500, 1000, 1450, 1532, 1789, 1914, 1945, 1994]

function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} a. C.` : `${year} d. C.`
}

function HomePage() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const [projection, setProjection] = useState<'globe' | 'mercator'>('globe')
  const [yearIndex, setYearIndex] = useState(6) // 1532 d. C.

  useEffect(() => {
    if (!containerRef.current) return

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [-30, 15],
      zoom: 1.6,
    })

    map.on('style.load', () => {
      map.setProjection({ type: projection })
    })

    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !map.isStyleLoaded()) return
    map.setProjection({ type: projection })
  }, [projection])

  const selectedYear = SNAPSHOT_YEARS[yearIndex]

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      <div ref={containerRef} className="h-full w-full" />

      <header className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-4">
        <div className="pointer-events-auto rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-2.5 backdrop-blur">
          <h1 className="text-base font-semibold tracking-tight text-white">
            Pachay
          </h1>
          <p className="text-xs text-slate-400">
            El mundo a través del tiempo · {formatYear(selectedYear)}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setProjection((prev) => (prev === 'globe' ? 'mercator' : 'globe'))
          }
          className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/85 px-3.5 py-2 text-xs font-medium text-slate-100 backdrop-blur transition hover:border-slate-500 hover:bg-slate-900"
        >
          {projection === 'globe' ? (
            <>
              <MapIcon className="h-4 w-4" />
              Vista mapa mundi
            </>
          ) : (
            <>
              <Globe className="h-4 w-4" />
              Vista globo 3D
            </>
          )}
        </button>
      </header>

      <footer className="pointer-events-none absolute bottom-6 left-4 right-4 z-10 flex justify-center">
        <div className="pointer-events-auto w-full max-w-2xl rounded-2xl border border-slate-800/80 bg-slate-950/85 px-5 py-3.5 backdrop-blur">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">Línea de tiempo</span>
            <span className="font-semibold text-amber-300">
              {formatYear(selectedYear)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={SNAPSHOT_YEARS.length - 1}
            value={yearIndex}
            onChange={(e) => setYearIndex(Number(e.target.value))}
            aria-label="Seleccionar época histórica"
            className="w-full accent-amber-400"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>{formatYear(SNAPSHOT_YEARS[0])}</span>
            <span>{formatYear(SNAPSHOT_YEARS[SNAPSHOT_YEARS.length - 1])}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
