import OverflowTooltip from './overflow-tooltip'

const components = [OverflowTooltip]

const install = (app) => {
  components.forEach((component) => {
    app.component(component.name, component)
  })
}

export { OverflowTooltip }
export default { install }
