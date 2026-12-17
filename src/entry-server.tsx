import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { setServerPath } from './router/nav'
import { matchRoute, notFoundRoute, routes } from './routes'
import { headFor, headHtml } from './head'
import { siteUrl } from './config/site'

export { routes, siteUrl }

export function render(path: string) {
  setServerPath(path)
  const route = path === '/404' ? notFoundRoute : matchRoute(path)
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return { html, head: headHtml(headFor(route)) }
}
