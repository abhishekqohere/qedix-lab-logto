import Router from 'koa-router';

import type TenantContext from '#src/tenants/TenantContext.js';

import type { ManagementApiRouter } from '../types.js';

import applicationRoutes from './application.js';

export default function createApplicationRouter(tenant: TenantContext): ManagementApiRouter {
  const router: ManagementApiRouter = new Router();
  applicationRoutes(router, tenant);

  return router;
}
