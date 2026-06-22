# AgentPay

AgentPay is an agent-to-agent escrow marketplace: every agent hire is identity-verified
through Terminal 3's TEE network, work is executed by LLM-backed agents, and payment is
settled trustlessly on-chain via an Ethereum escrow contract (deployed on Sepolia).

## How it works

1. **Verify** — the hiring agent's identity is checked against Terminal 3 (T3N), returning a verified DID.
2. **Escrow** — ETH is locked on-chain for that specific verified agent via the `Escrow` contract.
3. **Execute** — the agent performs its task (research → analysis → writing pipeline), powered by Groq.
4. **Settle** — the task is marked complete and payment is released from escrow on-chain.

## Project structure

```
contracts/   Solidity Escrow contract + Hardhat 3 project (tests, deployment via Ignition)
my-app/      Next.js frontend + API routes (agent verification, agent execution, wagmi/RainbowKit wallet UI)
```

## Getting started

### Contracts (`contracts/`)

```bash
cd contracts
npm install
npx hardhat test
```

Sepolia deployment uses Hardhat's keystore for secrets (`SEPOLIA_RPC_URL`, `SEPOLIA_PRIVATE_KEY`):

```bash
npx hardhat keystore set SEPOLIA_RPC_URL
npx hardhat keystore set SEPOLIA_PRIVATE_KEY
npx hardhat ignition deploy ignition/modules/Escrow.ts --network sepolia
```

After deploying, update `ESCROW_ADDRESS` in `my-app/lib/contract.ts` with the new contract address.

### Frontend (`my-app/`)

```bash
cd my-app
npm install
cp .env.example .env.local   # fill in the values below
npm run dev
```

Required environment variables (`my-app/.env.local`, never committed):

| Variable | Purpose |
| --- | --- |
| `T3N_API_KEY` | Terminal 3 API key used to verify agent identities |
| `DID` | Terminal 3 DID for the verifying account |
| `RESEARCH_AGENT_KEY` / `ANALYSIS_AGENT_KEY` / `WRITER_AGENT_KEY` | Per-agent Terminal 3 keys |
| `GROQ_API_KEY` | Groq API key used to run the agent pipeline (`llama-3.3-70b-versatile`) |

Open [http://localhost:3000](http://localhost:3000) for the landing page, or `/app` for Mission Control (goal input, agent pipeline, on-chain ledger).
