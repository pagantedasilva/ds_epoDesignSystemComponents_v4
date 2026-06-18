import { UrlArgs } from '../types';
import { ENV_DOMAIN_MAP, EPO_DOMAINS, EPO_DOMAINS_DFR, EpoEnv, epoEnvironments } from './domains';

export function isValidEnv(env: string): env is EpoEnv {
  return Boolean(epoEnvironments.includes(env as EpoEnv));
}

export function isValidUrl(url: string): boolean {
  try {
    if (url.startsWith('/')) {
      return url.length > 1;
    }
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function createUrl(builder: (env: EpoEnv, args: UrlArgs) => string) {
  return (env: EpoEnv, args: UrlArgs) => {
    const safeEnv = isValidEnv(env) ? env : 'prod';
    return builder(safeEnv, args ?? {});
  };
}

export function getDomainForEnv(env: string): string {
  const domainType = ENV_DOMAIN_MAP[env];
  return EPO_DOMAINS[domainType];
}

type UrlGenerationArgs = UrlArgs & {
  internalPath?: string;
  relativePath?: string;
  fullPath: string;
};

const generateUrlBasedOnPath = (args: UrlGenerationArgs): string => {
  const { isInternalPath, isRelativePath, internalPath, relativePath, fullPath } = args;
  if (isInternalPath) return internalPath ?? relativePath ?? fullPath;
  if (isRelativePath) return relativePath ?? fullPath;
  return fullPath;
};

// ========================================
// PATTERN 1: INBOX APPS
// ========================================

/**
 * URL generator for Inbox applications
 *
 * 'dqa-workload-admin', 'dossier-portfolio', 'file-info', 'tasks', 'workload-admin'
 *
 */

export function createInboxUrl(inboxPath: string, env: EpoEnv, args: UrlArgs): string {
  const relativePath = `/inbox-${env}/inbox/${inboxPath}`;

  // for external/non-relative, build full URL
  const domain = getDomainForEnv(env);
  const fullPath = `${domain}${relativePath}`; // without '/' in the end

  return generateUrlBasedOnPath({
    ...args,
    internalPath: inboxPath,
    relativePath,
    fullPath,
  });
}

// ========================================
// PATTERN 2: ROUTED SERVICE & AWS APPS
// ========================================

function buildServiceRelativePath(
  basePath: string,
  serviceName: string,
  env: EpoEnv,
  segments: string[] = [],
  trailingSlash = true
): { relativePath: string; fullPath: string } {
  const pathParts = [basePath, `${serviceName}-${env}`, ...segments];
  const suffix = trailingSlash ? '/' : '';
  const relativePath = `/${pathParts.join('/')}${suffix}`;
  const fullPath = `${getDomainForEnv(env)}${relativePath}`;
  return { relativePath, fullPath };
}

/**
 * URL generator for Service/Tool apps
 *
 * create_form, opus, seql_verification, opst
 *
 */
export function createServiceUrl(
  basePath: string,
  serviceName: string,
  env: EpoEnv,
  args: UrlArgs,
  additionalSegments: string[] = []
): string {
  const { relativePath, fullPath } = buildServiceRelativePath(basePath, serviceName, env, additionalSegments);

  return generateUrlBasedOnPath({
    ...args,
    relativePath,
    fullPath,
  });
}

/**
 * URL generator for service apps with SPA route segment
 * awb_case_manager, awb_task_manager (BOA Appeal Workbench)
 * e.g. /boa/appeal-workbanch-frontend-{env}/{route}
 */
export function createRoutedServiceUrl(
  basePath: string,
  serviceName: string,
  route: string,
  env: EpoEnv,
  args: UrlArgs
): string {
  const { relativePath, fullPath } = buildServiceRelativePath(basePath, serviceName, env, [route], false);

  return generateUrlBasedOnPath({
    ...args,
    internalPath: route,
    relativePath,
    fullPath,
  });
}

// ========================================
// PATTERN 3: DFR
// ========================================

/**
 * URL generator for DFR (uses special domain)
 *  can be unified for URLs with new domains (apps/apps-staging)
 */
export function createDfrUrl(env: EpoEnv, args: UrlArgs): string {
  const serviceName = `digital-file-repository-frontend-${env}`;
  const relativePath = `/digital-file-repository/${serviceName}/`;

  const domainType = ENV_DOMAIN_MAP[env];
  const dfrDomainForEnv = EPO_DOMAINS_DFR[domainType];
  const fullPath = `${dfrDomainForEnv}${relativePath}`;

  return generateUrlBasedOnPath({
    ...args,
    relativePath,
    fullPath,
  });
}

// ========================================
// PATTERN 4: FORMALITIES
// ========================================

/**
 * URL generator for Formalities (with query parameter procedure)
 *
 * formalities_epup, formalities_pctro, formalities_pctipea
 *
 */
export function createFormalitiesUrl(procedure: 'EPUP' | 'PCTRO' | 'PCTIPEA', env: EpoEnv, args: UrlArgs): string {
  const domain = getDomainForEnv(env);
  const serviceWithEnv = `patent-admin-tool-ui-host-${env}`;
  const internalPath = `?procedure=${procedure}`;
  const relativePath = `/pgp/${serviceWithEnv}/${internalPath}`;
  const fullPath = `${domain}${relativePath}`;

  return generateUrlBasedOnPath({
    ...args,
    internalPath,
    relativePath,
    fullPath,
  });
}

// ========================================
// PATTERN 5: BMCD (BULK ACTIONS)
// ========================================

/**
 * URL generator for BMCD
 *
 * transfer_of_rights, change_of_representation, manage_client_data
 *
 */
export function createBmcdUrl(transactionType: string, env: EpoEnv, args: UrlArgs): string {
  const domain = getDomainForEnv(env);

  const url = args?.isRelativePath
    ? `/bmcd/ui2/${env}/transaction/${transactionType}/`
    : `${domain}/bmcd/ui2/${env}/transaction/${transactionType}/`;

  return url;
}
