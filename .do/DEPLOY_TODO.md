# Deploy TODO

This file was auto-generated. Follow the steps below to deploy your app on DigitalOcean App Platform.

## 1. Authorize GitHub

Ensure your DigitalOcean account has access to the GitHub repository:
- Repository: `MrDiggles2/sample-project-nodejs-docker`
- Branch: `do-deploy-app-platform-1773694235`

## 2. Set Environment Variables

The following environment variables were detected and may need to be configured:

- `VITE_API_URL`
- `NODE_ENV`

## 3. Database

A dev database (engine: PG) will be created with your app.
For production workloads, consider upgrading to a managed database cluster.

## 4. Deploy

**Option A:** Merge the pull request to trigger automatic deployment.

**Option B:** Deploy manually using the DigitalOcean CLI:

```bash
doctl apps create --spec .do/app.yaml
```

To update an existing app:

```bash
doctl apps update <app-id> --spec .do/app.yaml
```
