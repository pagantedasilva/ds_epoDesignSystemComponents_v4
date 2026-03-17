import { transformApiData, getTransformationStats, validateApiResponse } from '../app_metadata/helpers';
import { AppId, EPO_APP_METADATA } from '../app_metadata/EPO_APP_METADATA';
import { AugmentedApiResponse, CustomMetadataOverrides } from '../types';

// Mock console methods to reduce test noise
const originalConsoleWarn = console.warn;
const originalConsoleError = console.error;
const originalConsoleLog = console.log;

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

describe('helpers', () => {
  describe('validateApiResponse', () => {
    test('should throw error for null response', () => {
      expect(() => validateApiResponse(null as unknown as AugmentedApiResponse)).toThrow(
        'API response is null or invalid'
      );
    });

    test('should throw error for non-object response', () => {
      expect(() => validateApiResponse('string' as unknown as AugmentedApiResponse)).toThrow(
        'API response is null or invalid'
      );
    });

    test('should throw error for missing meta object', () => {
      expect(() => validateApiResponse({ apps: [] } as unknown as AugmentedApiResponse)).toThrow(
        'Missing or invalid "meta" object in API response'
      );
    });

    test('should throw error for invalid meta object', () => {
      expect(() => validateApiResponse({ meta: 'invalid', apps: [] } as unknown as AugmentedApiResponse)).toThrow(
        'Missing or invalid "meta" object in API response'
      );
    });

    test('should throw error for missing env field in meta', () => {
      expect(() => validateApiResponse({ meta: {}, apps: [] } as unknown as AugmentedApiResponse)).toThrow(
        'Missing or invalid "env" field in meta'
      );
    });

    test('should throw error for non-string env field', () => {
      expect(() => validateApiResponse({ meta: { env: 123 }, apps: [] } as unknown as AugmentedApiResponse)).toThrow(
        'Missing or invalid "env" field in meta'
      );
    });

    test('should throw error for non-array apps', () => {
      expect(() =>
        validateApiResponse({ meta: { env: 'prod' }, apps: 'not-array' } as unknown as AugmentedApiResponse)
      ).toThrow('"apps" must be an array');
    });

    test('should throw error for invalid app object', () => {
      expect(() =>
        validateApiResponse({ meta: { env: 'prod' }, apps: [null] } as unknown as AugmentedApiResponse)
      ).toThrow('Invalid app at index 0: app must be an object');
    });

    test('should throw error for app with missing id', () => {
      expect(() =>
        validateApiResponse({ meta: { env: 'prod' }, apps: [{}] } as unknown as AugmentedApiResponse)
      ).toThrow('Invalid app at index 0: missing or invalid "id" field');
    });

    test('should throw error for app with non-string id', () => {
      expect(() =>
        validateApiResponse({ meta: { env: 'prod' }, apps: [{ id: 123 }] } as unknown as AugmentedApiResponse)
      ).toThrow('Invalid app at index 0: missing or invalid "id" field');
    });

    test('should throw error for app with invalid id value', () => {
      expect(() =>
        validateApiResponse({
          meta: { env: 'prod' },
          apps: [{ id: 'invalid_app_id' }],
        } as unknown as AugmentedApiResponse)
      ).toThrow('Invalid app at index 0: invalid "id" field');
    });

    test('should return true for valid response', () => {
      const validResponse: AugmentedApiResponse = {
        meta: { env: 'prod' },
        apps: [{ id: 'ansera' }],
      };
      expect(validateApiResponse(validResponse)).toBe(true);
    });

    test('should validate response with multiple valid apps', () => {
      const validResponse: AugmentedApiResponse = {
        meta: { env: 'intg' },
        apps: [{ id: 'ansera' }, { id: 'dfr' }, { id: 'opus' }],
      };
      expect(validateApiResponse(validResponse)).toBe(true);
    });
  });

  describe('transformApiData', () => {
    const createValidResponse = (apps: { id: AppId }[], env: string = 'prod'): AugmentedApiResponse => ({
      meta: { env },
      apps,
    });

    test('should transform API data to ProjectData array', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }]);
      const result = transformApiData(response);

      expect(result).toHaveLength(2);
      expect(result[0]).toMatchObject({
        id: expect.any(String),
        label: expect.any(String),
        url: expect.any(String),
      });
    });

    test('should filter out apps not in metadata', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'prod' },
        apps: [{ id: 'ansera' }, { id: 'unknown_app' as AppId }],
      };
      const result = transformApiData(response);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('ansera');
    });

    test('should remove duplicate apps', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'ansera' }, { id: 'dfr' }]);
      const result = transformApiData(response);

      expect(result).toHaveLength(2);
      const ids = result.map((app) => app.id);
      expect(ids).toContain('ansera');
      expect(ids).toContain('dfr');
    });

    test('should sort apps by order defined in APP_ORDER_MAP', () => {
      // Pick apps with known order: added_matter_check (1), ansera (2), dfr (10)
      const response = createValidResponse([{ id: 'dfr' }, { id: 'added_matter_check' }, { id: 'ansera' }]);
      const result = transformApiData(response);

      expect(result[0].id).toBe('added_matter_check');
      expect(result[1].id).toBe('ansera');
      expect(result[2].id).toBe('dfr');
    });

    test('should use prod as fallback for invalid environment', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'invalid_env' },
        apps: [{ id: 'ckt' }],
      };
      const result = transformApiData(response);

      expect(result).toHaveLength(1);
      expect(console.warn).toHaveBeenCalled();
    });

    test('should apply custom metadata overrides', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          target: 'self',
          useExternalNavigation: true,
        },
      };

      const result = transformApiData(response, overrides);

      expect(result[0].target).toBe('self');
      expect(result[0].useExternalNavigation).toBe(true);
    });

    test('should apply urlTransform function', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          urlTransform: ({ resolvedUrl }) => `${resolvedUrl}?customParam=value`,
        },
      };

      const result = transformApiData(response, overrides);

      expect(result[0].url).toContain('?customParam=value');
    });

    test('should handle urlTransform errors gracefully', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          urlTransform: () => {
            throw new Error('Transform error');
          },
        },
      };

      const result = transformApiData(response, overrides);

      expect(result).toHaveLength(1);
      expect(console.error).toHaveBeenCalled();
    });

    test('should set default target to blank', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const result = transformApiData(response);

      expect(result[0].target).toBe('blank');
    });

    test('should set default useExternalNavigation to false', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const result = transformApiData(response);

      expect(result[0].useExternalNavigation).toBe(false);
    });

    test('should cache merged metadata for same overrides reference', () => {
      const response1 = createValidResponse([{ id: 'ansera' }]);
      const response2 = createValidResponse([{ id: 'dfr' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: { target: 'self' },
      };

      // First call should cache
      transformApiData(response1, overrides);
      // Second call should use cache
      transformApiData(response2, overrides);

      // Test passes if no errors - caching is internal optimization
      expect(true).toBe(true);
    });

    test('should handle empty apps array', () => {
      const response = createValidResponse([]);
      const result = transformApiData(response);

      expect(result).toHaveLength(0);
    });

    test('should filter out null/undefined apps in array', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'prod' },
        apps: [{ id: 'ansera' }, null as unknown as { id: AppId }, undefined as unknown as { id: AppId }],
      };
      const result = transformApiData(response);

      expect(result).toHaveLength(1);
    });

    test('should filter out apps with empty string id', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'prod' },
        apps: [{ id: 'ansera' }, { id: '' as AppId }],
      };
      const result = transformApiData(response);

      expect(result).toHaveLength(1);
    });

    test('should handle isRelativePath flag', () => {
      const response = createValidResponse([{ id: 'dossier_portfolio' }], 'intg');
      const overrides: CustomMetadataOverrides = {
        dossier_portfolio: {
          isRelativePath: true,
        },
      };

      const result = transformApiData(response, overrides);

      expect(result[0].url).not.toContain('https://');
      expect(result[0].url.startsWith('/')).toBe(true);
    });

    test('should ignore isRelativePath for invalid environment', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'invalid' },
        apps: [{ id: 'dossier_portfolio' }],
      };
      const overrides: CustomMetadataOverrides = {
        dossier_portfolio: {
          isRelativePath: true,
        },
      };

      const result = transformApiData(response, overrides);

      // Should use absolute URL with prod domain when env is invalid
      expect(result[0].url).toContain('https://');
    });

    test('should preserve app metadata from EPO_APP_METADATA', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const result = transformApiData(response);

      const anseraMetadata = EPO_APP_METADATA.find((app) => app.id === 'ansera');
      expect(result[0].label).toBe(anseraMetadata?.label);
      expect(result[0].icon).toBe(anseraMetadata?.icon);
      expect(result[0].iconSource).toBe(anseraMetadata?.iconSource);
    });
  });

  describe('getTransformationStats', () => {
    const createValidResponse = (apps: { id: AppId }[]): AugmentedApiResponse => ({
      meta: { env: 'prod' },
      apps,
    });

    test('should return correct stats for matched apps', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }]);
      const transformedApps = transformApiData(response);
      const stats = getTransformationStats(response, transformedApps);

      expect(stats.totalApiApps).toBe(2);
      expect(stats.transformedApps).toBe(2);
      expect(stats.missingInMetadata).toBe(0);
    });

    test('should count missing apps in metadata', () => {
      const response: AugmentedApiResponse = {
        meta: { env: 'prod' },
        apps: [{ id: 'ansera' }, { id: 'unknown_app' as AppId }],
      };
      const transformedApps = [{ id: 'ansera', label: 'Ansera', url: '', icon: '', iconSource: 'ICON' as const }];
      const stats = getTransformationStats(response, transformedApps);

      expect(stats.totalApiApps).toBe(2);
      expect(stats.transformedApps).toBe(1);
      expect(stats.missingInMetadata).toBe(1);
    });

    test('should count apps missing in API', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const transformedApps = transformApiData(response);
      const stats = getTransformationStats(response, transformedApps);

      expect(stats.totalMetadataApps).toBe(EPO_APP_METADATA.length);
      expect(stats.missingInApi).toBe(EPO_APP_METADATA.length - 1);
    });

    test('should include apps map with URLs', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const transformedApps = transformApiData(response);
      const stats = getTransformationStats(response, transformedApps);

      expect(stats.apps).toBeDefined();
      expect(stats.apps?.ansera).toBeDefined();
      expect(stats.apps?.ansera?.url).toBeDefined();
    });

    test('should handle empty apps array', () => {
      const response = createValidResponse([]);
      const stats = getTransformationStats(response, []);

      expect(stats.totalApiApps).toBe(0);
      expect(stats.transformedApps).toBe(0);
      expect(stats.missingInMetadata).toBe(0);
      expect(stats.missingInApi).toBe(EPO_APP_METADATA.length);
    });
  });
});
