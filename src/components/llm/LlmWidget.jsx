import { widgetRegistry } from './widgets/index.jsx'

function LlmWidget({ widget }) {
  if (!widget) return null
  const Widget = widgetRegistry[widget]
  if (!Widget) return null
  return <Widget />
}

export default LlmWidget
