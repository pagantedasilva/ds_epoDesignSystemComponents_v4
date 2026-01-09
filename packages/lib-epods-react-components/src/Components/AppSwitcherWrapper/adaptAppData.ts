import { getTransformationStats, transformApiData, validateApiResponse } from './app_metadata/helpers';
import { AppDataAdapterResult, AugmentedApiResponse, CustomMetadataOverrides } from './types';

export function appDataAdapter(
  apiResponse: AugmentedApiResponse | null,
  metadataOverrides?: CustomMetadataOverrides
): AppDataAdapterResult {
  if (!apiResponse) {
    return {
      applications: [],
      error: null,
      stats: null,
    };
  }

  try {
    validateApiResponse(apiResponse);
    const apps = transformApiData(apiResponse, metadataOverrides);
    const stats = getTransformationStats(apiResponse, apps);

    return {
      applications: apps,
      error: null,
      stats,
    };
  } catch (error) {
    return {
      applications: [],
      error: error instanceof Error ? error : new Error('Apps data transformation failed'),
      stats: null,
    };
  }
}

export const getAppStats = (
  apiResponse: AugmentedApiResponse | null,
  metadataOverrides?: CustomMetadataOverrides
): Omit<AppDataAdapterResult, 'applications'> => {
  const appData = appDataAdapter(apiResponse ?? null, metadataOverrides);
  return {
    error: appData.error,
    stats: appData.stats,
  };
};
