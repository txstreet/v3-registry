import assert from 'node:assert/strict'
import contracts from './contracts.json' with { type: 'json' }
assert.ok(Object.keys(contracts).length)
for (const [address, row] of Object.entries(contracts)) {
  assert.match(address, /^0x[a-f0-9]{40}$/)
  for (const key of ['house', 'category', 'name', 'source'])
    assert.ok(typeof row[key] === 'string' && row[key].trim(), address + ' lacks ' + key)
}
