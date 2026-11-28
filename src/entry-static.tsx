import { renderToString } from 'react-dom/server'
import { App } from './App'
import { profile } from './content'

export { profile }

export function render() {
  return renderToString(<App />)
}
