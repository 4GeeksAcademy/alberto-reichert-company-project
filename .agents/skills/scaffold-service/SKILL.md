---
name: "scaffold-service"
description: "Create a new subfolder under services/ with README, skeleton entry point, and placeholder routes — following monorepo conventions."
---

# scaffold-service

## Objective

Create a new subdirectory under `services/` with a README, skeleton entry point, and placeholder route definitions, without creating any files outside the target folder.

## Project Context

Before running, read:
- [`memory-bank/techContext.md`](../../../memory-bank/techContext.md) — for the central API principle and `services/` conventions
- [`services/README.md`](../../../services/README.md) — for the per-service documentation requirement

## Inputs

| Name | Type | Required | Example |
|---|---|---|---|
| `service_name` | string | yes | `"api-locations"` |
| `description` | string | yes | `"Locations and telemetry service for Brasaland's 14 restaurants"` |
| `language` | string | yes | `"python"` |
| `key_endpoints` | array of strings | no | `["/locations", "/locations/{id}/telemetry"]` |

## Steps

1. Create `services/<service_name>/` directory.
2. Create `services/<service_name>/README.md` documenting the service's objective, tech used, and how to run it. Reference `memory-bank/techContext.md`.
3. Create a skeleton entry point:
   - For Python: `main.py` with a FastAPI app skeleton and CORS setup.
   - For TypeScript: `index.ts` with an Express or plain HTTP server skeleton.
4. If `key_endpoints` was provided, add placeholder route definitions to the entry point.
5. Verify no files were created outside `services/<service_name>/` — list the folder and confirm.

## Output Context / Acceptance criteria

- [ ] `services/<service_name>/` directory exists
- [ ] `services/<service_name>/README.md` exists with objective, tech used, and run instructions
- [ ] `services/<service_name>/README.md` links to `memory-bank/techContext.md`
- [ ] Skeleton entry point exists (`main.py` for Python, `index.ts` for TypeScript)
- [ ] No files exist outside `services/<service_name>/`

## Example run

**Input:**
- `service_name`: `"api-locations"`
- `description`: `"Locations and telemetry service for Brasaland's 14 restaurants"`
- `language`: `"python"`
- `key_endpoints`: `["/locations", "/locations/{id}/telemetry"]`

**Result:** `services/api-locations/` is created with `README.md` and `main.py`. `main.py` contains a FastAPI app with placeholder routes for `/locations` and `/locations/{id}/telemetry`. No files outside `services/api-locations/`.