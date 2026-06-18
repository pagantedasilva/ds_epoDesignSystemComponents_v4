import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { ProjectData } from '../../AppSwitcher/types';
import { AppId } from '../app_metadata/EPO_APP_METADATA';
import { EPO_DOMAINS, EPO_DOMAINS_DFR, EpoEnv } from '../app_metadata/domains';
import {
  createBmcdUrl,
  createDfrUrl,
  createFormalitiesUrl,
  createInboxUrl,
  createRoutedServiceUrl,
  createServiceUrl,
  createUrl,
  getDomainForEnv,
  isValidEnv,
  isValidUrl,
} from '../app_metadata/urlPatterns';
import { AppSwitcherWrapper } from '../index';
import { AugmentedApiResponse, CustomMetadataOverrides, UrlArgs } from '../types';

// Mock the AppSwitcher component to avoid complex dependencies
jest.mock('../../AppSwitcher', () => ({
  AppSwitcher: ({ applications }: { applications: ProjectData[] }) => (
    <div data-testid="mock-app-switcher">
      {applications.map((app: ProjectData, index: number) => (
        <div key={app.id || index} data-testid={`app-${app.id}`}>
          {app.label}
        </div>
      ))}
    </div>
  ),
}));

// Mock console methods
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;
const originalConsoleLog = console.log;

describe('AppSwitcherWrapper', () => {
  beforeEach(() => {
    console.error = jest.fn();
    console.warn = jest.fn();
    console.log = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
    console.warn = originalConsoleWarn;
    console.log = originalConsoleLog;
  });

  const createValidResponse = (apps: { id: AppId }[], env: string = 'prod'): AugmentedApiResponse => ({
    meta: { env },
    apps,
  });

  describe('rendering', () => {
    test('should render AppSwitcher with transformed applications', () => {
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }]);
      render(<AppSwitcherWrapper apiResponse={response} />);

      expect(screen.getByTestId('mock-app-switcher')).toBeInTheDocument();
      expect(screen.getByTestId('app-ansera')).toBeInTheDocument();
      expect(screen.getByTestId('app-dfr')).toBeInTheDocument();
    });

    test('should render empty AppSwitcher when apiResponse is null', () => {
      render(<AppSwitcherWrapper apiResponse={null} />);

      expect(screen.getByTestId('mock-app-switcher')).toBeInTheDocument();
      expect(screen.queryByTestId('app-ansera')).not.toBeInTheDocument();
    });

    test('should render with correct app labels', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      render(<AppSwitcherWrapper apiResponse={response} />);

      expect(screen.getByText('Ansera')).toBeInTheDocument();
    });

    test('should pass additional props to AppSwitcher', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      render(<AppSwitcherWrapper apiResponse={response} isDraggable={true} />);

      expect(screen.getByTestId('mock-app-switcher')).toBeInTheDocument();
    });
  });

  describe('transformation callbacks', () => {
    test('should call onTransformSuccess with stats when transformation succeeds', async () => {
      const onTransformSuccess = jest.fn();
      const response = createValidResponse([{ id: 'ansera' }]);

      render(<AppSwitcherWrapper apiResponse={response} onTransformSuccess={onTransformSuccess} />);

      await waitFor(() => {
        expect(onTransformSuccess).toHaveBeenCalledWith(
          expect.objectContaining({
            totalApiApps: 1,
            transformedApps: 1,
          })
        );
      });
    });

    test('should call onTransformError when transformation fails', async () => {
      const onTransformError = jest.fn();
      const invalidResponse = { invalid: 'data' } as unknown as AugmentedApiResponse;

      render(<AppSwitcherWrapper apiResponse={invalidResponse} onTransformError={onTransformError} />);

      await waitFor(() => {
        expect(onTransformError).toHaveBeenCalledWith(expect.any(Error));
      });
    });

    test('should not call onTransformError when apiResponse is null', async () => {
      const onTransformError = jest.fn();

      render(<AppSwitcherWrapper apiResponse={null} onTransformError={onTransformError} />);

      // Give time for any potential callback
      await new Promise((resolve) => setTimeout(resolve, 50));
      expect(onTransformError).not.toHaveBeenCalled();
    });

    test('should call onTransformSuccess with detailed stats', async () => {
      const onTransformSuccess = jest.fn();
      const response = createValidResponse([{ id: 'ansera' }, { id: 'dfr' }]);

      render(<AppSwitcherWrapper apiResponse={response} onTransformSuccess={onTransformSuccess} />);

      await waitFor(() => {
        expect(onTransformSuccess).toHaveBeenCalledWith(
          expect.objectContaining({
            totalApiApps: 2,
            transformedApps: 2,
            missingInMetadata: 0,
            apps: expect.objectContaining({
              ansera: expect.objectContaining({ url: expect.any(String) }),
              dfr: expect.objectContaining({ url: expect.any(String) }),
            }),
          })
        );
      });
    });

    test('should handle missing onTransformSuccess callback gracefully', () => {
      const response = createValidResponse([{ id: 'ansera' }]);

      // should not throw error
      expect(() => {
        render(<AppSwitcherWrapper apiResponse={response} />);
      }).not.toThrow();
    });

    test('should handle missing onTransformError callback gracefully', () => {
      const invalidResponse = { invalid: 'data' } as unknown as AugmentedApiResponse;

      // should not throw error
      expect(() => {
        render(<AppSwitcherWrapper apiResponse={invalidResponse} />);
      }).not.toThrow();
    });
  });

  describe('metadata overrides', () => {
    test('should apply customMetadataOverrides to transformed apps', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          target: 'self',
        },
      };

      render(<AppSwitcherWrapper apiResponse={response} customMetadataOverrides={overrides} />);

      expect(screen.getByTestId('app-ansera')).toBeInTheDocument();
    });

    test('should apply urlTransform from overrides', async () => {
      const onTransformSuccess = jest.fn();
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides: CustomMetadataOverrides = {
        ansera: {
          urlTransform: ({ resolvedUrl }) => `${resolvedUrl}?customParam=123`,
        },
      };

      render(
        <AppSwitcherWrapper
          apiResponse={response}
          customMetadataOverrides={overrides}
          onTransformSuccess={onTransformSuccess}
        />
      );

      await waitFor(() => {
        expect(onTransformSuccess).toHaveBeenCalledWith(
          expect.objectContaining({
            apps: expect.objectContaining({
              ansera: expect.objectContaining({
                url: expect.stringContaining('?customParam=123'),
              }),
            }),
          })
        );
      });
    });
  });

  describe('environment handling', () => {
    test('should handle different environments correctly', () => {
      const environments = ['intg', 'osa', 'prod'] as const;

      environments.forEach((env) => {
        const response = createValidResponse([{ id: 'ansera' }], env);
        const { unmount } = render(<AppSwitcherWrapper apiResponse={response} />);

        expect(screen.getByTestId('app-ansera')).toBeInTheDocument();
        unmount();
      });
    });

    test('should fallback to prod for invalid environment', async () => {
      const onTransformSuccess = jest.fn();
      const response: AugmentedApiResponse = {
        meta: { env: 'invalid_env' },
        apps: [{ id: 'ansera' }],
      };

      render(<AppSwitcherWrapper apiResponse={response} onTransformSuccess={onTransformSuccess} />);

      await waitFor(() => {
        expect(onTransformSuccess).toHaveBeenCalled();
        expect(console.warn).toHaveBeenCalled();
      });
    });
  });

  describe('memoization', () => {
    test('should memoize transformation result for same inputs', () => {
      const response = createValidResponse([{ id: 'ansera' }]);
      const onTransformSuccess = jest.fn();

      const { rerender } = render(
        <AppSwitcherWrapper apiResponse={response} onTransformSuccess={onTransformSuccess} />
      );

      // Rerender with same props - should use memoized result
      rerender(<AppSwitcherWrapper apiResponse={response} onTransformSuccess={onTransformSuccess} />);

      // The component should still work correctly
      expect(screen.getByTestId('app-ansera')).toBeInTheDocument();
    });

    test('should recalculate when apiResponse changes', async () => {
      const onTransformSuccess = jest.fn();
      const response1 = createValidResponse([{ id: 'ansera' }]);
      const response2 = createValidResponse([{ id: 'dfr' }]);

      const { rerender } = render(
        <AppSwitcherWrapper apiResponse={response1} onTransformSuccess={onTransformSuccess} />
      );

      rerender(<AppSwitcherWrapper apiResponse={response2} onTransformSuccess={onTransformSuccess} />);

      await waitFor(() => {
        expect(screen.getByTestId('app-dfr')).toBeInTheDocument();
        expect(screen.queryByTestId('app-ansera')).not.toBeInTheDocument();
      });
    });

    test('should recalculate when customMetadataOverrides changes', async () => {
      const onTransformSuccess = jest.fn();
      const response = createValidResponse([{ id: 'ansera' }]);
      const overrides1: CustomMetadataOverrides = {};
      const overrides2: CustomMetadataOverrides = {
        ansera: { target: 'self' },
      };

      const { rerender } = render(
        <AppSwitcherWrapper
          apiResponse={response}
          customMetadataOverrides={overrides1}
          onTransformSuccess={onTransformSuccess}
        />
      );

      rerender(
        <AppSwitcherWrapper
          apiResponse={response}
          customMetadataOverrides={overrides2}
          onTransformSuccess={onTransformSuccess}
        />
      );

      await waitFor(() => {
        expect(onTransformSuccess).toHaveBeenCalled();
      });
    });
  });

  describe('error logging', () => {
    test('should log error to console when transformation fails', async () => {
      const onTransformError = jest.fn();
      const invalidResponse = { meta: null } as unknown as AugmentedApiResponse;

      render(<AppSwitcherWrapper apiResponse={invalidResponse} onTransformError={onTransformError} />);

      await waitFor(() => {
        expect(console.error).toHaveBeenCalledWith('[AppSwitcherWrapper] Transformation error:', expect.any(String));
      });
    });
  });
});

describe('urlPatterns', () => {
  describe('isValidEnv', () => {
    it('should return true for valid environments', () => {
      expect(isValidEnv('intg')).toBe(true);
      expect(isValidEnv('osa')).toBe(true);
      expect(isValidEnv('prod')).toBe(true);
    });

    it('should return false for invalid environments', () => {
      expect(isValidEnv('invalid')).toBe(false);
      expect(isValidEnv('')).toBe(false);
      expect(isValidEnv('development')).toBe(false);
      expect(isValidEnv('staging')).toBe(false);
    });
  });

  describe('isValidUrl', () => {
    it('should return true for valid absolute URLs', () => {
      expect(isValidUrl('https://example.com')).toBe(true);
      expect(isValidUrl('http://example.com/path')).toBe(true);
      expect(isValidUrl('https://example.com/path?query=1')).toBe(true);
    });

    it('should return true for valid relative URLs with path', () => {
      expect(isValidUrl('/path/to/resource')).toBe(true);
      expect(isValidUrl('/app/')).toBe(true);
    });

    it('should return false for root-only relative URLs', () => {
      expect(isValidUrl('/')).toBe(false);
    });

    it('should return false for invalid URLs', () => {
      expect(isValidUrl('not-a-url')).toBe(false);
      expect(isValidUrl('://invalid')).toBe(false);
    });
  });

  describe('createUrl', () => {
    it('should wrap a URL builder function', () => {
      const builder = jest.fn((env: EpoEnv, args: UrlArgs) => `https://example.com/${env}`);
      const urlFn = createUrl(builder);

      const result = urlFn('intg', {});
      expect(result).toBe('https://example.com/intg');
      expect(builder).toHaveBeenCalledWith('intg', {});
    });

    it('should default to prod for invalid environments', () => {
      const builder = jest.fn((env) => `https://example.com/${env}`);
      const urlFn = createUrl(builder);

      const result = urlFn('invalid' as EpoEnv, {});
      expect(result).toBe('https://example.com/prod');
    });

    it('should handle undefined args by passing empty object', () => {
      const builder = jest.fn(() => `https://example.com`);
      const urlFn = createUrl(builder);

      urlFn('prod', undefined as unknown as UrlArgs);
      expect(builder).toHaveBeenCalledWith('prod', {});
    });
  });

  describe('getDomainForEnv', () => {
    it('should return staging domain for intg environment', () => {
      expect(getDomainForEnv('intg')).toBe(EPO_DOMAINS.staging);
    });

    it('should return staging domain for osa environment', () => {
      expect(getDomainForEnv('osa')).toBe(EPO_DOMAINS.staging);
    });

    it('should return production domain for prod environment', () => {
      expect(getDomainForEnv('prod')).toBe(EPO_DOMAINS.production);
    });
  });

  describe('createInboxUrl', () => {
    const inboxPath = 'tasks';

    it('should return internal path when isInternalPath is true', () => {
      const result = createInboxUrl(inboxPath, 'prod', { isInternalPath: true });
      expect(result).toBe('tasks');
    });

    it('should return relative path when isRelativePath is true', () => {
      const result = createInboxUrl(inboxPath, 'intg', { isRelativePath: true });
      expect(result).toBe('/inbox-intg/inbox/tasks');
    });

    it('should return full URL for prod environment', () => {
      const result = createInboxUrl(inboxPath, 'prod', {});
      expect(result).toBe(`${EPO_DOMAINS.production}/inbox-prod/inbox/tasks`);
    });

    it('should return full URL for staging environments', () => {
      const result = createInboxUrl(inboxPath, 'intg', {});
      expect(result).toBe(`${EPO_DOMAINS.staging}/inbox-intg/inbox/tasks`);

      const resultOsa = createInboxUrl(inboxPath, 'osa', {});
      expect(resultOsa).toBe(`${EPO_DOMAINS.staging}/inbox-osa/inbox/tasks`);
    });
  });

  describe('createServiceUrl', () => {
    const basePath = 'drafting-platform';
    const serviceName = 'on-demand-form-service-ui';

    it('should return path when isInternalPath is true', () => {
      const result = createServiceUrl(basePath, serviceName, 'prod', { isInternalPath: true });
      expect(result).toBe('/drafting-platform/on-demand-form-service-ui-prod/');
    });

    it('should return path when isRelativePath is true', () => {
      const result = createServiceUrl(basePath, serviceName, 'intg', { isRelativePath: true });
      expect(result).toBe('/drafting-platform/on-demand-form-service-ui-intg/');
    });

    it('should return full URL for external paths', () => {
      const result = createServiceUrl(basePath, serviceName, 'prod', {});
      expect(result).toBe(`${EPO_DOMAINS.production}/drafting-platform/on-demand-form-service-ui-prod/`);
    });

    it('should handle additional segments', () => {
      const result = createServiceUrl(basePath, serviceName, 'prod', {}, ['extra', 'path']);
      expect(result).toBe(`${EPO_DOMAINS.production}/drafting-platform/on-demand-form-service-ui-prod/extra/path/`);
    });
  });

  describe('createRoutedServiceUrl (AWS boa APPS)', () => {
    const basePath = 'boa';
    const serviceName = 'appeal-workbanch-frontend';
    const route = 'cases';

    it('should return internal path when isInternalPath is true', () => {
      const result = createRoutedServiceUrl(basePath, serviceName, route, 'prod', { isInternalPath: true });
      expect(result).toBe('cases');
    });

    it('should return relative path when isRelativePath is true', () => {
      const result = createRoutedServiceUrl(basePath, serviceName, route, 'intg', { isRelativePath: true });
      expect(result).toBe('/boa/appeal-workbanch-frontend-intg/cases');
    });

    it('should return full URL for prod environment', () => {
      const result = createRoutedServiceUrl(basePath, serviceName, route, 'prod', {});
      expect(result).toBe(`${EPO_DOMAINS.production}/boa/appeal-workbanch-frontend-prod/cases`);
    });

    it('should return full URL for staging environments', () => {
      const result = createRoutedServiceUrl(basePath, serviceName, route, 'intg', {});
      expect(result).toBe(`${EPO_DOMAINS.staging}/boa/appeal-workbanch-frontend-intg/cases`);

      const resultOsa = createRoutedServiceUrl(basePath, serviceName, 'tasks', 'osa', {});
      expect(resultOsa).toBe(`${EPO_DOMAINS.staging}/boa/appeal-workbanch-frontend-osa/tasks`);
    });
  });

  describe('createDfrUrl', () => {
    it('should return path when isInternalPath is true', () => {
      const result = createDfrUrl('prod', { isInternalPath: true });
      expect(result).toBe('/digital-file-repository/digital-file-repository-frontend-prod/');
    });

    it('should return path when isRelativePath is true', () => {
      const result = createDfrUrl('intg', { isRelativePath: true });
      expect(result).toBe('/digital-file-repository/digital-file-repository-frontend-intg/');
    });

    it('should return full URL with DFR domain for prod', () => {
      const result = createDfrUrl('prod', {});
      expect(result).toBe(
        `${EPO_DOMAINS_DFR.production}/digital-file-repository/digital-file-repository-frontend-prod/`
      );
    });

    it('should return full URL with staging DFR domain for non-prod', () => {
      const result = createDfrUrl('intg', {});
      expect(result).toBe(`${EPO_DOMAINS_DFR.staging}/digital-file-repository/digital-file-repository-frontend-intg/`);

      const resultOsa = createDfrUrl('osa', {});
      expect(resultOsa).toBe(
        `${EPO_DOMAINS_DFR.staging}/digital-file-repository/digital-file-repository-frontend-osa/`
      );
    });
  });

  describe('createFormalitiesUrl', () => {
    it('should return query string when isInternalPath is true', () => {
      const result = createFormalitiesUrl('EPUP', 'prod', { isInternalPath: true });
      expect(result).toBe('?procedure=EPUP');
    });

    it('should return relative URL when isRelativePath is true', () => {
      const result = createFormalitiesUrl('PCTRO', 'intg', { isRelativePath: true });
      expect(result).toBe('/pgp/patent-admin-tool-ui-host-intg/?procedure=PCTRO');
    });

    it('should return full URL for external paths', () => {
      const result = createFormalitiesUrl('PCTIPEA', 'prod', {});
      expect(result).toBe(`${EPO_DOMAINS.production}/pgp/patent-admin-tool-ui-host-prod/?procedure=PCTIPEA`);
    });

    it('should work for all procedure types', () => {
      const procedures: Array<'EPUP' | 'PCTRO' | 'PCTIPEA'> = ['EPUP', 'PCTRO', 'PCTIPEA'];
      procedures.forEach((procedure) => {
        const result = createFormalitiesUrl(procedure, 'prod', {});
        expect(result).toContain(`?procedure=${procedure}`);
      });
    });
  });

  describe('createBmcdUrl', () => {
    const transactionType = 'transfer_of_rights';

    it('should return relative URL when isRelativePath is true', () => {
      const result = createBmcdUrl(transactionType, 'prod', { isRelativePath: true });
      expect(result).toBe('/bmcd/ui2/prod/transaction/transfer_of_rights/');
    });

    it('should return full URL for external paths', () => {
      const result = createBmcdUrl(transactionType, 'prod', {});
      expect(result).toBe(`${EPO_DOMAINS.production}/bmcd/ui2/prod/transaction/transfer_of_rights/`);
    });

    it('should work for different transaction types', () => {
      const types = ['transfer_of_rights', 'change_of_representative', 'manage_client_data'];
      types.forEach((type) => {
        const result = createBmcdUrl(type, 'intg', {});
        expect(result).toContain(`/transaction/${type}/`);
      });
    });

    it('should use staging domain for non-prod environments', () => {
      const result = createBmcdUrl(transactionType, 'osa', {});
      expect(result).toBe(`${EPO_DOMAINS.staging}/bmcd/ui2/osa/transaction/transfer_of_rights/`);
    });
  });
});
