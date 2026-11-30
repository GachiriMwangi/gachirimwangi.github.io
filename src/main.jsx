import { ViteReactSSG } from 'vite-react-ssg'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SystemDetail from './pages/SystemDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import { systems } from './data'

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'systems/:slug',
        element: <SystemDetail />,
        // Pre-render one page per system at build time.
        getStaticPaths: () => systems.map(s => `systems/${s.slug}`),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]

export const createRoot = ViteReactSSG({ routes })
