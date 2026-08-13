import { PredefinedScope } from '@logto/schemas';

export default function hasManagementPermission(scopes: string[]): boolean {
  return scopes.includes(PredefinedScope.All);
}
