# TxStreet V3 · registry

Curated project metadata and contract classifications.

Ethereum mainnet entries use lowercase contract addresses. Include project name, category, house identifier and source. Run `node check.mjs`. After review, sync contracts.json into v3-processor/contracts.json and v3-frontend/relay/contracts.json together. Automatically observed candidates are separate from this curated list.

Ethereum mainnet review, 21 December 2026. Router and liquidity contracts were checked against the [Uniswap v3 deployments](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-ethereum) and [v4 deployments](https://developers.uniswap.org/docs/protocols/v4/deployments). A direct call identifies the destination contract. Aggregators and other apps may also use these contracts. Keep the house ID stable across versions.
