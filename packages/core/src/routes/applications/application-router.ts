import { getManagementApiResourceIndicator } from '@logto/schemas';
import Router from 'koa-router';

import { koaManagementApiHooks } from '#src/middleware/koa-management-api-hooks.js';
import koaTenantGuard from '#src/middleware/koa-tenant-guard.js';
import type TenantContext from '#src/tenants/TenantContext.js';

import koaAuth from '../../middleware/koa-auth/index.js';
import type { ManagementApiRouter } from '../types.js';

import applicationRoutes from './application.js';

export default function createApplicationRouter(tenant: TenantContext): ManagementApiRouter {
  const router: ManagementApiRouter = new Router();
  router.use(koaAuth(tenant.envSet, getManagementApiResourceIndicator(tenant.id)));
  router.use(koaTenantGuard(tenant.id, tenant.queries));
  router.use(koaManagementApiHooks(tenant.libraries.hooks));
  applicationRoutes(router, tenant);

  return router;
}
