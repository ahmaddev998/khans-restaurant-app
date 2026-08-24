# Khan's Restaurant — App Repository

This repository contains the Khan's Restaurant website source code, its Dockerfile, the Helm chart used to deploy it, and the Azure DevOps CI/CD pipeline that builds and ships it.

**For the full project write-up** — architecture, design decisions, and step-by-step setup instructions — see the companion infrastructure repository:

👉 **[khans-restaurant-infra/DOCUMENTATION.md](https://github.com/ahmaddev998/khans-restaurant-infra/blob/main/DOCUMENTATION.md)**

## What's in this repo

| Path | What it is |
|---|---|
| `index.html`, `style.css`, `script.js` | The website itself |
| `Dockerfile`, `nginx.conf` | A hardened, non-root Nginx container image |
| `azure-pipelines.yml` | CI/CD pipeline: builds the image, pushes to Azure Container Registry, and deploys to the inactive blue/green slot |
| `deploy/helm/khans-app/` | The Helm chart, using a blue-green deployment pattern watched by ArgoCD |

## Related repository

Infrastructure (Terraform: private AKS, ACR, Key Vault, networking, jump server): [khans-restaurant-infra](https://github.com/ahmaddev998/khans-restaurant-infra)
