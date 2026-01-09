import React, { useEffect, useMemo } from 'react';
import { AppSwitcher } from '../AppSwitcher';
import { appDataAdapter } from './adaptAppData';
import { AppSwitcherWrapperProps } from './types';

export type {
  ApiAppInput,
  AppMetadataOverrides,
  AppSwitcherWrapperProps,
  AugmentedApiResponse,
  CustomMetadataOverrides,
  StatEntity,
  UrlTransformContext,
  UrlTransformFn,
} from './types';

export type { EpoEnv } from './app_metadata/domains';
export type { AppId } from './app_metadata/EPO_APP_METADATA';

/**
 * AppSwitcherWrapper
 * Handles data transformation and renders View (AppSwitcher component) with transformed data
 *
 * Note: This component does NOT handle loading/error states from data fetching.
 * That is the responsibility of the consuming application. This component only:
 * - Transforms API data using EPO_APP_METADATA
 * - Notifies parent about transformation success/errors via callbacks
 * - Renders AppSwitcher with transformed applications
 */
export const AppSwitcherWrapper: React.FC<AppSwitcherWrapperProps> = ({
  apiResponse,
  customMetadataOverrides,
  onTransformError,
  onTransformSuccess,
  ...rest
}) => {
  // transform API data to ProjectData[]
  const { applications, error, stats } = useMemo(
    () => appDataAdapter(apiResponse ?? null, customMetadataOverrides),
    [apiResponse, customMetadataOverrides]
  );

  useEffect(() => {
    if (error && onTransformError) {
      console.error('[AppSwitcherWrapper] Transformation error:', error.message);
      onTransformError(error);
    }
  }, [error, onTransformError]);

  useEffect(() => {
    if (stats && onTransformSuccess) {
      onTransformSuccess(stats);
    }
  }, [stats, onTransformSuccess]);

  return <AppSwitcher applications={applications} {...rest} />;
};

export { getAppStats } from './adaptAppData';
export { validateApiResponse } from './app_metadata/helpers';
