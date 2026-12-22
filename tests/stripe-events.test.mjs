import assert from 'node:assert/strict'
import { test } from 'node:test'
import ts from 'typescript'
import pkg from '../package.json' with { type: 'json' }

// Check the published component props against every on() overload on the bound Stripe object.
const { types } = pkg
const program = ts.createProgram([types], {
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ESNext,
  strict: true
})
const checker = program.getTypeChecker()
const entry = program.getSourceFile(types)
const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(entry))

for (const component of exports) {
  const name = component.name
  if (name === 'isServer' || name === 'EmbeddedCheckout') continue

  test(`${name} exposes all Stripe events`, () => {
    const signature = checker.getTypeOfSymbol(component).getCallSignatures()[0]
    const props = checker.getTypeOfSymbol(signature.parameters[1])
    const binding = props.getProperty(name === 'Elements' ? 'elements' : 'element')
    const instance = checker.getNonNullableType(checker.getTypeOfSymbol(binding))
    const listeners = checker.getTypeOfSymbol(instance.getProperty('on')).getCallSignatures()
    assert.ok(listeners.length > 0)
    for (const listener of listeners) {
      const event = checker.getTypeOfSymbol(listener.parameters[0]).value
      const callback = `on${event.replaceAll('-', '')}`
      assert.ok(props.getProperty(callback), `${name} is missing ${callback}`)
    }
  })
}
