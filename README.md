# AI Agent Memory Layer – Flowbit Assignment

## Overview
This project implements a memory-driven AI agent layer for invoice automation.
The system learns from past human corrections and applies reusable insights to future invoices.

## Tech Stack
- TypeScript (strict)
- Node.js
- SQLite (persistent memory)

## Memory Types
- Vendor Memory (vendor-specific labels & patterns)
- Correction Memory (repeated corrections like VAT included)
- Resolution Memory (human approved / rejected)
- Duplicate Detection Memory

## Decision Flow
1. Recall memory
2. Apply memory with confidence thresholds
3. Decide auto-accept or human review
4. Learn from human feedback
5. Maintain audit trail

## How to Run
```bash
npm install
npx ts-node src/demo/demoRunner.ts
