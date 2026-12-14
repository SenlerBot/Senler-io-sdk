# @senlerio/api
  
  Senler.io API SDK — fetch edition.
  
  Auto-generated from OpenAPI specification.
  
API documentation: https://dev.senler.io

  
  ## Installation
  
  Pin a version for reproducible installs:
  
  ```bash
  npm install github:SenlerBot/Senler-io-sdk#v0.11.0-contacts.1
  ```
  
  
  For the latest commit from `main`:
  
  ```bash
  npm install github:SenlerBot/Senler-io-sdk
  ```
  
  ## Requirements
  
  - Node.js 18+.
  - A runtime with global `fetch`.
- TypeScript declarations are included.
  
  ## Quick Start
  
  ```typescript
  import { AiSenlerClient } from '@senlerio/api';
  
  const client = new AiSenlerClient({
    accessToken: 'access_token',
  });
  
  const project = await client.projects.getMe();
  ```
  
  ## Installed application actions

  Import the framework-neutral contract and validator from
  `@senlerio/api/app-actions`. NestJS applications can import
  `AppAction`, `AgentToolConfigurator`, and
  `AutomationStepConfigurator` from `@senlerio/api/app-actions/nest`.
  The NestJS packages are optional peer dependencies and are not loaded by the
  main SDK entry point.

  Validate the generated application OpenAPI document in CI:

  ```bash
  npx senler-app validate-openapi ./openapi.json
  ```
  
  
  All generated API groups are available as client properties. Method parameters are passed as one camelCase object:
  
  ```typescript
  const agents = await client.agents.agentsList({
    projectId: 'project_id',
    limit: 20,
  });
  ```
  
  ## Token Refresh
  
  If you use OAuth tokens with refresh support:
  
  ```typescript
  const client = new AiSenlerClient({
    accessToken: 'access_token',
    refreshToken: 'refresh_token',
    clientId: 'your_client_id',
    clientSecret: 'your_client_secret',
    onTokenRefreshed: (newAccess, newRefresh) => {
      // Persist the new tokens in your storage
      db.saveTokens(newAccess, newRefresh);
    },
  });
  
  // SDK automatically refreshes the token on 401 and retries the request
  ```
  
  Auto-refresh is enabled only when `refreshToken`, `clientId`, and `clientSecret` are provided. Keep `clientSecret` in server-side code only.
  
  ## Update Token Manually
  
  ```typescript
  client.accessToken = 'new_token';
  ```
  
  ## Base URL
  
  Default: `https://api.senler.io`
  
  ```typescript
  const client = new AiSenlerClient({
    accessToken: 'token',
    baseUrl: 'https://custom.api.url',
  });
  ```
  
  ## Errors
  
  Non-2xx responses throw an error with the original `response` attached.
  
  ```typescript
  import { ResponseError } from '@senlerio/api';
  
  try {
    await client.projects.getMe();
  } catch (error) {
    if (error instanceof ResponseError) {
      console.log(error.response.status);
    }
  }
  ```