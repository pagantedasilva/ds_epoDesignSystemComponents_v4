import { ProjectData } from '../../AppSwitcher/types';
import {
  ApiAppInput,
  AppMetadata,
  AppMetadataOverrides,
  AugmentedApiResponse,
  CustomMetadataOverrides,
  ExtendedMetaData,
  StatEntity,
  UrlArgs,
  UrlTransformContext,
  UrlTransformFn,
} from '../types';
import { EpoEnv, epoEnvironments } from './domains';
import { APP_ORDER_MAP, AppId, EPO_APP_METADATA } from './EPO_APP_METADATA';
import { isValidEnv } from './urlPatterns';

const uniqueApps = (apps: AugmentedApiResponse['apps'] = []): AugmentedApiResponse['apps'] => {
  const seen = new Set<AppId>();
  const appList: AugmentedApiResponse['apps'] = [];

  for (const app of apps) {
    if (app?.id && !seen.has(app.id)) {
      seen.add(app.id);
      appList.push(app);
    }
  }
  return appList;
};

// cache for merged metadata to avoid recomputation
const metadataCache = new WeakMap<CustomMetadataOverrides, ExtendedMetaData[]>();

/**
 * Cache for metadata Maps to avoid recreating Map for same metadata
 * WeakMap structure: CustomAppMetadata -> Map<AppId, ExtendedMetaData>
 */
const metadataMapCache = new WeakMap<ExtendedMetaData[], Map<AppId, ExtendedMetaData>>();

export function transformApiData(
  apiResponse: AugmentedApiResponse,
  metadataOverrides?: CustomMetadataOverrides
): ProjectData[] {
  const { meta, apps } = apiResponse;
  const { env: metaEnv } = meta;

  // validate and sanitize environment
  const envIsValid = isValidEnv(metaEnv);
  const env: EpoEnv = envIsValid ? metaEnv : 'prod';

  if (!envIsValid) {
    console.warn(
      `[transformApiData] Invalid environment "${metaEnv}", using "prod" as fallback. Valid values: ${epoEnvironments.join(', ')}`
    );
  }

  let mergedMetadata: MergedMetadata[];
  if (metadataOverrides && metadataCache.has(metadataOverrides)) {
    mergedMetadata = metadataCache.get(metadataOverrides)!;
  } else {
    mergedMetadata = mergeMetadataWithOverrides(EPO_APP_METADATA, metadataOverrides);

    if (metadataOverrides) {
      metadataCache.set(metadataOverrides, mergedMetadata);
    }
  }

  let metadataMap: Map<string, MergedMetadata>;
  if (metadataMapCache.has(mergedMetadata)) {
    metadataMap = metadataMapCache.get(mergedMetadata)!;
  } else {
    metadataMap = new Map(mergedMetadata.map((app) => [app.id, app]));
    metadataMapCache.set(mergedMetadata, metadataMap);
  }

  const applications = uniqueApps(apps)
    .flatMap((app) => {
      const metadata = metadataMap.get(app.id);
      const appData = metadata ? transformSingleAppData(app, env, metadata, envIsValid) : [];
      return appData ?? [];
    })
    .sort((a, b) => {
      const ma = APP_ORDER_MAP[a.id] ?? Number.MAX_SAFE_INTEGER;
      const mb = APP_ORDER_MAP[b.id] ?? Number.MAX_SAFE_INTEGER;
      return ma - mb;
    });

  return applications;
}

/** extended metadata type that includes urlTransform */
type MergedMetadata = ExtendedMetaData & AppMetadataOverrides & { urlTransform?: UrlTransformFn };

function mergeMetadataWithOverrides(
  baseMetadata: AppMetadata[],
  overrides?: CustomMetadataOverrides
): MergedMetadata[] {
  if (!overrides || Object.keys(overrides).length === 0) {
    return baseMetadata;
  }

  return baseMetadata.map((base) => {
    const override = overrides[base.id];
    if (!override) {
      return base;
    }

    return {
      ...base, // all basic fields (label, icon, iconSource, order are read-only)
      ...(override.target !== undefined && { target: override.target }),
      ...(override.useExternalNavigation !== undefined && { useExternalNavigation: override.useExternalNavigation }),
      ...(override.urlTransform !== undefined && { urlTransform: override.urlTransform }),
      ...(override.isRelativePath !== undefined && { isRelativePath: override.isRelativePath }),
      ...(override.isInternalPath !== undefined && { isInternalPath: override.isInternalPath }),
    };
  });
}

/**
 * Transform a single app data entry
 *
 * @param apiApp - app input from API
 * @param env - resolved environment (always valid: intg, osa, or prod)
 * @param metadata - merged metadata with overrides
 * @param envIsValid - whether the original env from API is valid.
 * when false, isRelativePath and isInternalPath flags are ignored
 * to ensure only absolute URLs with prod domain are generated.
 */
function transformSingleAppData(
  apiApp: ApiAppInput,
  env: EpoEnv,
  metadata: MergedMetadata,
  envIsValid: boolean = true
): ProjectData | null {
  if (typeof apiApp !== 'object' || apiApp == null) return null;

  const id = (apiApp.id ?? '').trim();
  if (!id) return null;

  // when env is invalid, force absolute URLs with prod domain by ignoring all path flags
  const isInternalPath = envIsValid && !!metadata?.isInternalPath;
  const isRelativePath = envIsValid && !!metadata?.isRelativePath;

  const args: UrlArgs = {
    isInternalPath,
    isRelativePath,
  };

  // step 1: Resolve base URL from metadata (pattern function or string)
  const resolvedUrl = typeof metadata.url === 'function' ? metadata.url(env, args) : metadata.url;

  // step 2: Apply urlTransform if provided (for dynamic modifications like query params, path segments)
  let finalUrl = resolvedUrl ?? '/';

  if (metadata.urlTransform) {
    const transformContext: UrlTransformContext = {
      resolvedUrl: finalUrl,
    };

    try {
      finalUrl = metadata.urlTransform(transformContext);
    } catch (error) {
      console.error(`[transformSingleAppData] urlTransform failed for app "${id}": `, error);
      // keep the original resolved URL on transform error
    }
  }

  return {
    id,
    label: metadata.label,
    icon: metadata.icon,
    iconSource: metadata.iconSource,
    url: finalUrl,
    target: metadata.target ?? 'blank',
    useExternalNavigation: metadata.useExternalNavigation ?? false,
  };
}

export function getTransformationStats(apiResponse: AugmentedApiResponse, apps: ProjectData[]): StatEntity {
  const metadataIds = EPO_APP_METADATA.map((app) => app.id);

  const transformedCount = apiResponse.apps.filter((app) => metadataIds.includes(app.id)).length;

  const appMap = apps.reduce<Record<AppId, ProjectData>>((acc, app) => {
    acc[app.id as AppId] = app;
    return acc;
  }, {});

  return {
    apps: appMap,
    totalApiApps: apiResponse.apps.length,
    totalMetadataApps: EPO_APP_METADATA.length,
    transformedApps: transformedCount,
    missingInMetadata: apiResponse.apps.length - transformedCount,
    missingInApi: EPO_APP_METADATA.length - transformedCount,
  };
}

export function validateApiResponse(apiResponse: AugmentedApiResponse) {
  if (!apiResponse || typeof apiResponse !== 'object') {
    throw new Error('API response is null or invalid');
  }

  if (!apiResponse.meta || typeof apiResponse.meta !== 'object') {
    throw new Error('Missing or invalid "meta" object in API response');
  }

  if (!apiResponse.meta.env || typeof apiResponse.meta.env !== 'string') {
    throw new Error('Missing or invalid "env" field in meta');
  }

  if (!Array.isArray(apiResponse.apps)) {
    throw new TypeError('"apps" must be an array');
  }

  // Validate each app in the array
  const validAppList = EPO_APP_METADATA.map((app) => app.id);

  apiResponse.apps.forEach((app, index) => {
    if (!app || typeof app !== 'object') {
      throw new Error(`Invalid app at index ${index}: app must be an object`);
    }
    if (!app.id || typeof app.id !== 'string') {
      throw new Error(`Invalid app at index ${index}: missing or invalid "id" field`);
    }
    if (!validAppList.includes(app.id)) {
      throw new Error(
        `Invalid app at index ${index}: invalid "id" field "${app.id}". Must be one of: ${validAppList.join(', ')}`
      );
    }
  });

  return true;
}
