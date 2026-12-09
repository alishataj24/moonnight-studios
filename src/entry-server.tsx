import { renderToString } from "react-dom/server"
import { App } from "./App"

/** The HTML Google receives before it runs JavaScript. */
export function render() {
  return renderToString(<App />)
}
