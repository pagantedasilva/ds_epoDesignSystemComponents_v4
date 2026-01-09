import { AppSwitcherProps } from '../AppSwitcher';
import { ProjectData, TLinkTarget } from '../AppSwitcher/types';
import { EpoEnv } from './app_metadata/domains';
import { AppId } from './app_metadata/EPO_APP_METADATA';

export type AppSwitcherWrapperProps = ISmartProps & Omit<AppSwitcherProps, 'applications'>;

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {}

export interface ApiAppInput {
  id: AppId;
}

export interface AugmentedApiResponse {
  meta: { env: string };
  apps: ApiAppInput[];
}

export interface ExtendedMetaData extends Omit<ProjectData, 'url' | 'id'> {
  id: string;
  url: string | ((env: EpoEnv, args: UrlArgs) => string);
}

export type AppMetadata = Omit<ExtendedMetaData, 'target' | 'useExternalNavigation'>;

/**
 * Metadata overrides for customizing app data (url)
 *
 * Allows modifying: url (apply relative/absolute path with isRelativePath flag), target, useExternalNavigation, and other ProjectData fields
 * Read-only fields from EPO_APP_METADATA: id, label, icon, iconSource
 *
 */
export type AppMetadataOverrides = {
  /**
   * URL transform function - modifies the resolved URL after pattern execution
   * use this to add query params, path segments, or modify the URL dynamically
   *
   * Priority: urlTransform is applied AFTER url resolution (from EPO_APP_METADATA or url override)
   *
   * @example Add query parameters
   * urlTransform: ({ resolvedUrl }) => `${resolvedUrl}?id=${dynamicId}&mode=edit`
   *
   * @example Add path segment
   * urlTransform: ({ resolvedUrl }) => `${resolvedUrl}details/${itemId}`
   *
   * @example Conditional modification based on environment
   * urlTransform: ({ resolvedUrl, env }) => env === 'prod' ? resolvedUrl : `${resolvedUrl}?debug=true`
   */
  urlTransform?: UrlTransformFn;
  target?: TLinkTarget; // default '_blank'
  useExternalNavigation?: boolean; // default false
  isRelativePath?: boolean; // default false
  isInternalPath?: boolean; // default false
};

export type UrlArgs = Omit<AppMetadataOverrides, 'urlTransform' | 'target' | 'useExternalNavigation'>;

/**
 * Context provided to urlTransform function
 * Contains all information needed to modify the resolved URL
 */
export interface UrlTransformContext {
  /** The resolved URL from EPO_APP_METADATA (after url pattern/function execution) */
  resolvedUrl: string;
}

/**
 * URL transform function type
 * receives resolved URL and context, returns modified URL
 */
export type UrlTransformFn = (context: UrlTransformContext) => string;

/**
 * Allows overriding only specific apps without requiring all AppIds
 */
export type CustomMetadataOverrides = Partial<Record<AppId, AppMetadataOverrides>>;

export type StatEntity = {
  apps?: Partial<Record<AppId, Partial<ProjectData>>>;
  totalApiApps: number;
  totalMetadataApps: number;
  transformedApps: number;
  missingInMetadata: number;
  missingInApi: number;
};

export interface AppDataAdapterResult {
  /**
   * Transformed applications ready for AppSwitcher
   */
  applications: ProjectData[];
  /**
   * Transformation error if any
   */
  error: Error | null;
  /**
   * Transformation statistics
   */
  stats: StatEntity | null;
}

export interface ISharedExternalProps {
  /**
   * Raw API response to transform internally using EPO_APP_METADATA
   * If null, renders empty AppSwitcher (no apps)
   *
   * Note: fetching data is the responsibility of the consuming project
   * The component only handles data transformation
   */
  apiResponse: AugmentedApiResponse | null;

  /**
   * Metadata overrides for customization
   * Only url can be overridden. Other fields (label, icon, iconSource, order) are read-only from EPO_APP_METADATA
   * If not provided, uses built-in EPO_APP_METADATA as-is
   */
  customMetadataOverrides?: CustomMetadataOverrides;
  /**
   * Callback invoked when data transformation fails
   * Use this to handle/log transformation errors in your app
   */
  onTransformError?: (error: Error) => void;

  /**
   * Callback invoked when data transformation succeeds
   * Provides statistics about the transformation (e.g., matched/unmatched apps)
   */
  onTransformSuccess?: (stats: StatEntity) => void;
}

// External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {}
export interface IHandlers {}
