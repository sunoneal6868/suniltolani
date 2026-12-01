/**
 * The Postgres driver already checks the database's certificate fully when the address says
 * sslmode=require, but it warns that its next major version will make require, prefer and
 * verify-ca weaker. Asking for verify-full keeps today's strict check after that upgrade and
 * stops the warning. Addresses with any other mode, or none (local and CI databases), are left as they are.
 */
export function withStrictSsl(url: string): string {
  return url.replace(/([?&]sslmode=)(prefer|require|verify-ca)(?=&|#|$)/i, '$1verify-full')
}
