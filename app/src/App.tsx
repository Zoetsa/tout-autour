import { useEffect, useRef, useState } from 'react'
import { Home } from '@/screens/Home'
import { Explorer, type Source } from '@/screens/Explorer'
import { Carnet } from '@/screens/Carnet'
import { Shell } from '@/components/Shell'
import { Review } from '@/screens/Review'
import { I18nProvider } from '@/lib/i18n'
import { useCarnet } from '@/lib/carnet'
import { loadModel } from '@/lib/detector'

export type Route = 'accueil' | 'explorer' | 'reviser' | 'carnet'
const routes: Route[] = ['accueil', 'explorer', 'reviser', 'carnet']
const fromHash = (): Route => {
  const h = location.hash.replace('#', '') as Route
  return routes.includes(h) ? h : 'accueil'
}

export default function App() {
  return <I18nProvider><Inner /></I18nProvider>
}

function Inner() {
  const [route, setRoute] = useState<Route>(fromHash)
  const [source, setSource] = useState<Source | null>(null)
  const carnet = useCarnet()
  const cameraRef = useRef<HTMLInputElement>(null)
  const uploadRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const on = () => setRoute(fromHash())
    window.addEventListener('hashchange', on)
    loadModel().catch(() => {}) // warm up quietly; Explorer shows real errors
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const go = (r: Route) => {
    if (location.hash !== '#' + r) location.hash = r
    setRoute(r)
    window.scrollTo({ top: 0 })
  }
  const pick = (f: File | undefined) => {
    if (!f) return
    setSource({ kind: 'file', url: URL.createObjectURL(f), name: f.name })
    go('explorer')
  }
  const actions = {
    camera: () => cameraRef.current?.click(),
    upload: () => uploadRef.current?.click(),
    sample: (url: string, name: string) => { setSource({ kind: 'sample', url, name }); go('explorer') },
    go,
  }

  return (
    <>
      <Shell route={route} go={go} onCamera={actions.camera} saved={carnet.entries.length}>
        {route === 'accueil' && <Home actions={actions} carnet={carnet} />}
        {route === 'explorer' && <Explorer source={source} setSource={setSource} actions={actions} carnet={carnet} />}
        {route === 'reviser' && <Review carnet={carnet} actions={actions} />}
        {route === 'carnet' && <Carnet carnet={carnet} actions={actions} />}
      </Shell>
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" id="camera-input"
        onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
      <input ref={uploadRef} type="file" accept="image/*" className="hidden" id="upload-input"
        onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
    </>
  )
}
export type Actions = {
  camera: () => void
  upload: () => void
  sample: (url: string, name: string) => void
  go: (r: Route) => void
}
