import { appDataAdapter, getAppStats } from '../adaptAppData';
import { AugmentedApiResponse, CustomMetadataOverrides } from '../types';
import { AppId, EPO_APP_METADATA } from '../app_metadata/EPO_APP_METADATA';

const originalConsoleWarn = console.warn;
const originalConsoleError = console.error;
const originalConsoleLog = console.log;

describe('adaptAppData', () => {
  beforeEach(() => {
    console.warn = jest.fn();
    console.error = jest.fn();
    console.log = jest.fn();
  });

  afterEach(() => {
    console.warn = originalConsoleWarn;
    console.error = originalConsoleError;
    console.log = originalConsoleLog;
  });

  describe('appDataAdapter', () => {
    const createValidResponse = (apps: { id: AppId }[], env: string = 'prod'): AugmentedApiResponse => ({
      meta: { env },
      apps,
    });

    test('should return empty result for null apiResponse', () => {
      const result = appDataAdapter(null);

      expect(result).toEqual({
        applications: [],
        error: null,
        stats: null,
      });
    });

    test('should transform valid API response successfully', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }]);
      const result = appDataAdapter(response);

      expect(result.applications).toHaveLength(2);
      expect(result.error).toBeNull();
      expect(result.stats).not.toBeNull();
    });

    test('should return error for invalid API response', () => {
      const invalidResponse = { invalid: 'data' } as unknown as AugmentedApiResponse;
      const result = appDataAdapter(invalidResponse);

      expect(result.applications).toEqual([]);
      expect(result.error).toBeInstanceOf(Error);
      expect(result.stats).toBeNull();
    });

    test('should return error when apps is not an array', () => {
      const invalidResponse = { meta: { env: 'prod' }, apps: 'not-array' } as unknown as AugmentedApiResponse;
      const result = appDataAdapter(invalidResponse);

      expect(result.applications).toEqual([]);
      expect(result.error).toBeInstanceOf(Error);
      expect(result.error?.message).toContain('"apps" must be an array');
    });

    test('should apply metadata overrides', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          target: 'self',
          useExternalNavigation: true,
        },
      };

      const result = appDataAdapter(response, overrides);

      expect(result.applications[0].target).toBe('self');
      expect(result.applications[0].useExternalNavigation).toBe(true);
    });

    test('should include transformation stats on success', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }]);
      const result = appDataAdapter(response);

      expect(result.stats).toMatchObject({
        totalApiApps: 2,
        totalMetadataApps: EPO_APP_METADATA.length,
        transformedApps: 2,
        missingInMetadata: 0,
      });
    });

    test('should handle Error instance in catch block', () => {
      const invalidResponse = { meta: null } as unknown as AugmentedApiResponse;
      const result = appDataAdapter(invalidResponse);

      expect(result.error).toBeInstanceOf(Error);
    });

    test('should handle non-Error thrown in catch block', () => {
      // This tests the fallback error creation
      const result = appDataAdapter({ meta: { env: 'prod' }, apps: [{ id: 123 }] } as unknown as AugmentedApiResponse);

      expect(result.error).toBeInstanceOf(Error);
    });

    test('should work with empty apps array', () => {
      const response = createValidResponse([]);
      const result = appDataAdapter(response);

      expect(result.applications).toEqual([]);
      expect(result.error).toBeNull();
      expect(result.stats?.totalApiApps).toBe(0);
    });

    test('should transform apps with different environments', () => {
      const environments = ['intg', 'osa', 'prod'] as const;

      environments.forEach((env) => {
        const response = createValidResponse([{ id: 'dossier_portfolio' }], env);
        const result = appDataAdapter(response);

        expect(result.applications).toHaveLength(1);
        expect(result.error).toBeNull();
        expect(result.applications[0].url).toContain(env);
      });
    });

    test('should filter apps not in metadata', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'prod' },
        apps: [{ id: 'ansera' }, { id: 'nonexistent_app' as AppId }],
      };

      // This will fail validation due to invalid app id
      const result = appDataAdapter(response);

      expect(result.error).not.toBeNull();
    });
  });

  describe('getAppStats', () => {
    const createValidResponse = (apps: { id: AppId }[]): AugmentedApiResponse => ({
      meta: { env: 'prod' },
      apps,
    });

    test('should return stats without applications', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const result = getAppStats(response);

      expect(result).toHaveProperty('error');
      expect(result).toHaveProperty('stats');
      expect(result).not.toHaveProperty('applications');
    });

    test('should return null stats for null response', () => {
      const result = getAppStats(null);

      expect(result.error).toBeNull();
      expect(result.stats).toBeNull();
    });

    test('should return error for invalid response', () => {
      const invalidResponse = { invalid: 'data' } as unknown as AugmentedApiResponse;
      const result = getAppStats(invalidResponse);

      expect(result.error).toBeInstanceOf(Error);
      expect(result.stats).toBeNull();
    });

    test('should apply metadata overrides to stats calculation', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          urlTransform: ({ resolvedUrl }) => `${resolvedUrl}?test=1`,
        },
      };

      const result = getAppStats(response, overrides);

      expect(result.stats).not.toBeNull();
      expect(result.stats?.apps?.ansera?.url).toContain('?test=1');
    });

    test('should count transformed apps correctly', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }, { id: 'opus' }]);
      const result = getAppStats(response);

      expect(result.stats?.transformedApps).toBe(3);
      expect(result.stats?.totalApiApps).toBe(3);
    });
  });
});
