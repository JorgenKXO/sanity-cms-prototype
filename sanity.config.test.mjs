import assert from 'node:assert/strict'
import {after, test} from 'node:test'
import {mkdtemp, rm} from 'node:fs/promises'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {build} from 'esbuild'

const root = fileURLToPath(new URL('./', import.meta.url))
const directory = await mkdtemp(`${root}node_modules/.config-tests-`)
after(() => rm(directory, {recursive: true, force: true}))

await build({
  entryPoints: [`${root}sanity.config.ts`],
  outfile: `${directory}/config.mjs`,
  bundle: true,
  packages: 'external',
  platform: 'node',
  format: 'esm',
  loader: {'.css': 'empty'},
  plugins: [{
    name: 'config-test-stubs',
    setup(builder) {
      builder.onResolve({filter: /^\.\/(schemaTypes|structure)$/}, (args) => ({
        path: args.path,
        namespace: 'config-test-stubs',
      }))
      builder.onLoad({filter: /.*/, namespace: 'config-test-stubs'}, ({path}) => ({
        contents: path === './schemaTypes'
          ? 'export const schemaTypes = []'
          : 'export const defaultDocumentNode = () => {}; export const deskStructure = () => {}',
        loader: 'js',
      }))
    },
  }],
})

const previousProjectId = process.env.SANITY_STUDIO_PROJECT_ID
process.env.SANITY_STUDIO_PROJECT_ID = 'test1234'
const {default: config} = await import(pathToFileURL(`${directory}/config.mjs`).href)
if (previousProjectId === undefined) delete process.env.SANITY_STUDIO_PROJECT_ID
else process.env.SANITY_STUDIO_PROJECT_ID = previousProjectId

const options = [
  'article', 'sectionPage', 'sectionPageV2', 'globalVarselPanel', 'globalKrisePanel', 'forside',
].map((templateId) => ({templateId}))

test('allows each global alert type in its own Studio list', () => {
  for (const schemaType of ['globalVarselPanel', 'globalKrisePanel']) {
    const result = config.document.newDocumentOptions(options, {
      creationContext: {type: 'structure', schemaType},
    })
    assert.ok(result.some((option) => option.templateId === schemaType))
    assert.ok(!result.some((option) =>
      ['globalVarselPanel', 'globalKrisePanel'].includes(option.templateId) &&
      option.templateId !== schemaType))
  }
})

test('keeps global alerts and other hidden types out of the global create menu', () => {
  const result = config.document.newDocumentOptions(options, {
    creationContext: {type: 'global'},
  })
  assert.deepEqual(result.map((option) => option.templateId), [
    'article', 'sectionPage', 'sectionPageV2',
  ])
})
