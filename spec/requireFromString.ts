import {createRequire} from "module"

const cjsParams = ["exports", "require", "module"]
const requireModule = createRequire(__filename)

// Evaluates the code of a CommonJS module and returns its exports - it allows to test
// the generated standalone code without writing it to a file.
export default function requireFromString(code: string): any {
  const mod = {exports: {}}
  new Function(...cjsParams, code).call(mod.exports, mod.exports, requireModule, mod)
  return mod.exports
}
