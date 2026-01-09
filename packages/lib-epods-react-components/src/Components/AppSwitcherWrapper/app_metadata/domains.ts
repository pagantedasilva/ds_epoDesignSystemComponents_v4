/**
 * Supported EPO environments
 */
export const epoEnvironments = ['intg', 'osa', 'prod'] as const;

export type EpoEnv = (typeof epoEnvironments)[number];

/**
 * Domain configuration for EPO environments
 */
export const EPO_DOMAINS = {
  staging: 'https://endurance.internal.epo.org',
  production: 'https://batavia.internal.epo.org',
} as const;

export const EPO_DOMAINS_DFR = {
  staging: 'https://dfr.apps-staging.epo.org',
  production: 'https://dfr.apps.epo.org',
} as const;

/**
 * Environment to domain mapping
 */
export const ENV_DOMAIN_MAP: Record<EpoEnv, keyof typeof EPO_DOMAINS> = {
  intg: 'staging',
  osa: 'staging',
  prod: 'production',
};
