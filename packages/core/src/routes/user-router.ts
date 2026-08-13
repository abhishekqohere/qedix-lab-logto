import Router from 'koa-router';

import { koaManagementApiHooks } from '#src/middleware/koa-management-api-hooks.js';
import koaEmailI18n from '#src/middleware/koa-email-i18n.js';
import type TenantContext from '#src/tenants/TenantContext.js';

import accountRoutes from './account/index.js';
import type { UserRouter } from './types.js';
import verificationRoutes from './verification/index.js';

export default function createUserRouter(tenant: TenantContext): UserRouter {
  const router: UserRouter = new Router();
  router.use(koaEmailI18n(tenant.queries));
  router.use(koaManagementApiHooks(tenant.libraries.hooks));
  accountRoutes(router, tenant);
  verificationRoutes(router, tenant);

  return router;
}
