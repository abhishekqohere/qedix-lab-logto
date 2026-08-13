export default function hasManagementPermission(scopes: string[]): boolean {
  return scopes.length > 0;
}
