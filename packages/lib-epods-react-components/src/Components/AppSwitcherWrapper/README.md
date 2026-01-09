# AppSwitcherWrapper

## Table of contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Usage patterns](#usage-patterns)
  - [Basic usage](#basic-usage)
  - [Dynamic URLs with urlTransform](#dynamic-urls-with-urltransform)
  - [Pre-rendering statistics with getAppStats](#pre-rendering-statistics-with-getappstats)
  - [Programmatic navigation with useExternalNavigation](#programmatic-navigation-with-useexternalnavigation)
- [Sequence diagram](#sequence-diagram)
- [API reference](#api-reference)
- [Validation with validateApiResponse](#validation-with-validateapiresponse)
- [Type Definitions](#type-definitions)
- [Integration checklist](#integration-checklist)

---

## Overview

`AppSwitcherWrapper` is a smart wrapper component that transforms raw API payloads into the `ProjectData[]` format expected by the underlying `AppSwitcher` component.

**Key characteristics**

- **No data fetching**: the component never fetches data; consumers supply the API response.
- **Internal transformation**: combines `EPO_APP_METADATA` with optional per-app overrides.
- **Environment-aware URLs**: resolves URLs based on environment (intg, osa, prod).
- **Callback-based error handling**: notifies host apps via `onTransformSuccess` / `onTransformError`.

---

## Architecture

### Component hierarchy

```
AppSwitcherWrapper (Smart component)
    |
    +-- appDataAdapter (Data transformation layer)
    |       |
    |       +-- validateApiResponse (Validation)
    |       +-- transformApiData (Transformation)
    |       +-- getTransformationStats (Statistics)
    |
    +-- AppSwitcher (UI Component)
```

### Responsibilities

| Layer                | Responsibility                                                             |
| -------------------- | -------------------------------------------------------------------------- |
| `AppSwitcherWrapper` | Props handling, memoization, effect-based callbacks, renders `AppSwitcher` |
| `appDataAdapter`     | Validation, transformation, statistics generation                          |
| `AppSwitcher`        | Renders the final application list                                         |

---

## Usage patterns

### 1. Basic usage

The basic usage pattern involves passing `apiResponse` and optionally `customMetadataOverrides` directly to the component.

#### When to use

- simple integration without dynamic URL manipulation;
- when you don't need to inspect/modify URLs before rendering;
- static override configurations.

#### Flags for URL generation

| Flag              | Result                                                                                                                | Example                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| default (no flag) | apply full path with domain                                                                                           | prod: `https://batavia.internal.epo.org/inbox-prod/inbox/file-info`, osa: `https://endurance.internal.epo.org/inbox-osa/inbox/file-info` |
| `isRelativePath`  | apply the path without domain                                                                                         | `/inbox-prod/inbox/file-info`                                                                                                            |
| `isInternalPath`  | apply the internal path inside of app (can have incorrect result for applying to the route that is not a part of app) | for `inbox` the outcome: `file-info`                                                                                                     |

#### Code example

```tsx
import React, { useState } from 'react';
import { AppSwitcherWrapper } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';
import type {
  AugmentedApiResponse,
  CustomMetadataOverrides,
} from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper/types';

const PWBAppSwitcher: React.FC = () => {
  // 1. Prepare API response (typically from fetch/API call)
  const apiResponse: AugmentedApiResponse = {
    meta: {
      env: 'osa', // 'intg' | 'osa' | 'prod'
    },
    apps: [
      { id: 'task_management' },
      { id: 'dossier_portfolio' },
      { id: 'dfr' },
      { id: 'opus' },
      { id: 'create_form' },
    ],
  };
  // 2. Define static overrides (optional)
  const customMetadataOverrides: CustomMetadataOverrides = {
    task_management: {
      target: 'self', // open in same tab
      isInternalPath: true, // use internal URL path (for inbox apps: path doesn't include app path (not `/inbox-osa/inbox/tasks` but `tasks` ))
    },
    create_form: {
      isRelativePath: true, // use relative URL (no domain)
    },
  };
  // 3. Handle transformation callbacks
  const handleTransformSuccess = (stats) => {
    console.log(`Transformed ${stats.transformedApps} of ${stats.totalApiApps} apps`);
  };

  const handleTransformError = (error) => {
    console.error('Transformation failed:', error);
    // handle error (show fallback UI, report to monitoring, etc.)
  };

  // 4. Render component
  return (
    <AppSwitcherWrapper
      apiResponse={apiResponse}
      customMetadataOverrides={customMetadataOverrides}
      onTransformSuccess={handleTransformSuccess}
      onTransformError={handleTransformError}
    />
  );
};
```

---

### Dynamic URLs with `urlTransform`

The `urlTransform` function provides a clean, single-pass approach to dynamically modify URLs after they are resolved from `EPO_APP_METADATA`. Use this for adding query parameters, path segments, or any dynamic URL modifications.

#### Benefits

- **Single transformation pass** - efficient, no double processing.
- **Full WeakMap cache efficiency** - no cache invalidation from new objects.
- **Low complexity** - simple inline function definition.
- **Direct access to resolved URL** - in the transform context.

#### UrlTransformContext

The transform function receives the resolved URL:

```typescript
interface UrlTransformContext {
  /** The resolved URL from EPO_APP_METADATA (after url pattern/function execution) */
  resolvedUrl: string;
}

type UrlTransformFn = (context: UrlTransformContext) => string;
```

> **Note**: The context only contains `resolvedUrl`. Environment and path flags are already applied when resolving the URL from `EPO_APP_METADATA`.

#### Code examples

##### Example 1: Adding query parameters

```tsx
import React from 'react';
import { AppSwitcherWrapper } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';
import type {
  AugmentedApiResponse,
  CustomMetadataOverrides,
  UrlTransformContext,
} from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';

const PWBAppSwitcher: React.FC<{ documentId: string }> = ({ documentId }) => {
  const apiResponse: AugmentedApiResponse = {
    meta: { env: 'osa' },
    apps: [{ id: 'opus' }, { id: 'dfr' }, { id: 'task_management' }],
  };

  // Dynamic query parameters via urlTransform
  const customMetadataOverrides: CustomMetadataOverrides = {
    opus: {
      isRelativePath: true,
      // Transform adds query params to the resolved URL
      urlTransform: ({ resolvedUrl }: UrlTransformContext) => {
        return `${resolvedUrl}?id=${documentId}&mode=edit`;
      },
    },
    dfr: {
      urlTransform: ({ resolvedUrl }) => {
        return `${resolvedUrl}?docId=${documentId}`;
      },
    },
    task_management: {
      target: 'self',
      isInternalPath: true,
    },
  };

  return <AppSwitcherWrapper apiResponse={apiResponse} customMetadataOverrides={customMetadataOverrides} />;
};
```

##### Example 2: Adding path segments

```tsx
const customMetadataOverrides: CustomMetadataOverrides = {
  dfr: {
    // Add path segment for specific document
    urlTransform: ({ resolvedUrl }) => {
      // resolvedUrl: /digital-file-repository/digital-file-repository-frontend-osa/
      // result:      /digital-file-repository/digital-file-repository-frontend-osa/documents/12345/
      return `${resolvedUrl}documents/${documentId}/`;
    },
  },
  opus: {
    // Combine path and query parameters
    urlTransform: ({ resolvedUrl }) => {
      return `${resolvedUrl}session/${sessionId}?role=${roleId}`;
    },
  },
};
```

#### Error handling

If `urlTransform` throws an error, the original resolved URL is preserved:

```typescript
urlTransform: ({ resolvedUrl }) => {
  // If this throws, resolvedUrl is used as fallback
  const data = JSON.parse(someUnsafeData);
  return `${resolvedUrl}?data=${data.id}`;
};
```

Console output on error:

```
[transformSingleAppData] urlTransform failed for app "opus": SyntaxError: ...
```

---

### Pre-rendering statistics with `getAppStats`

The `getAppStats` utility allows you to collect transformation statistics and validate data **before** rendering the `AppSwitcher` component. This is useful for:

- **pre-fetching analytics**: collect app metadata for monitoring/tracking before UI display;
- **early error detection**: validate API response and handle errors before component mount;
- **conditional rendering**: decide whether to show AppSwitcher based on available apps;
- **loading optimization**: prepare data while other UI elements are loading.

#### Function signature

```typescript
function getAppStats(
  apiResponse: AugmentedApiResponse | null,
  metadataOverrides?: CustomMetadataOverrides
): { stats: StatEntity | null; error: Error | null };
```

#### Return type

```typescript
interface StatEntity {
  apps?: Partial<Record<AppId, Partial<ProjectData>>>; // transformed app data
  totalApiApps: number; // number of apps in API response
  totalMetadataApps: number; // number of apps in EPO_APP_METADATA
  transformedApps: number; // successfully transformed apps count
  missingInMetadata: number; // apps in API but not in metadata
  missingInApi: number; // apps in metadata but not in API
}
```

#### Code examples

##### Example 1 Pre-validation and analytics before rendering

```tsx
import React, { useEffect, useState } from 'react';
import {
  AppSwitcherWrapper,
  getAppStats,
  validateApiResponse,
} from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';
import type { AugmentedApiResponse } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper/types';

const PWBAppSwitcher: React.FC<{ apiResponse: AugmentedApiResponse }> = ({ apiResponse }) => {
  const [isReady, setIsReady] = useState(false);
  const [preloadError, setPreloadError] = useState<Error | null>(null);

  useEffect(() => {
    try {
      // 1. Validate response structure
      validateApiResponse(apiResponse);

      // 2. Get stats before rendering (useful for analytics/monitoring)
      const { stats, error } = getAppStats(apiResponse);

      if (error) {
        setPreloadError(error);
        return;
      }

      // 3. Log to analytics/monitoring system
      console.log('AppSwitcher pre-loaded:', {
        totalApps: stats?.totalApiApps,
        transformedApps: stats?.transformedApps,
        missingApps: stats?.missingInMetadata,
      });

      setIsReady(true);
    } catch (validationError) {
      setPreloadError(validationError as Error);
    }
  }, [apiResponse]);

  if (preloadError) {
    return <div className="error">Failed to load apps: {preloadError.message}</div>;
  }

  if (!isReady) {
    return <div>Loading...</div>;
  }

  return <AppSwitcherWrapper apiResponse={apiResponse} />;
};
```

#### Key differences from `onTransformSuccess`

| Aspect          | `getAppStats`                                                                   | `onTransformSuccess`                                     |
| --------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------- |
| **When called** | Synchronously, before component renders but after the apiResponse was retrieved | After component mounts and transforms data               |
| **Use case**    | Pre-validation, analytics, conditional rendering                                | Post-render logging, monitoring                          |
| **Access to**   | `stats` and `error`                                                             | `stats` only (error via `onTransformError`)              |
| **Performance** | Separate transformation pass                                                    | Uses same transformation as component with a cached data |

> **Note**: If you use `getAppStats` before AppSwitcher rendering, the component will perform the transformation again internally using cached data (if no changes in the `customMetadataOverrides`).

---

### Programmatic navigation with `useExternalNavigation`

The `useExternalNavigation` flag disables the default anchor navigation behavior, allowing you to implement custom programmatic navigation using `eventHandlers`. This is essential for:

- **SPA routing**: integrate with React Router, Next.js App Router, or other client-side routing solutions;
- **Navigation guards**: add confirmation dialogs, save unsaved changes, or validate before navigation;
- **Analytics tracking**: execute tracking code before navigation;
- **Custom transitions**: implement page transitions or loading states.

#### How it works

1. Set `useExternalNavigation: true` in `customMetadataOverrides` for specific apps
2. The anchor's default click behavior is prevented
3. Your `eventHandlers` callbacks receive the event and app `id`
4. You handle navigation programmatically (e.g., `navigate()`, `router.push()`)

#### Code examples

##### Example 1: React Router integration

```tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppSwitcherWrapper } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';
import type {
  AugmentedApiResponse,
  CustomMetadataOverrides,
} from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper/types';

const PWBAppSwitcher: React.FC = () => {
  const navigate = useNavigate();

  const apiResponse: AugmentedApiResponse = {
    meta: { env: 'prod' },
    apps: [
      { id: 'task_management' },
      { id: 'dossier_portfolio' },
      { id: 'create_form' },
      { id: 'dfr' },
    ],
  };

  // Enable programmatic navigation for specific apps
  const customMetadataOverrides: CustomMetadataOverrides = {
    task_management: {
      useExternalNavigation: true, // disable default anchor behavior
      isInternalPath: true,        // use internal path for navigation
    },
    dossier_portfolio: {
      useExternalNavigation: true,
      isRelativePath: true,
    },
    create_form: {
      useExternalNavigation: true,
      isRelativePath: true,
    },
    // dfr uses default navigation (new tab)
  };

  const onNavigate (event: React.MouseEvent, id: string) => {
    const config = customMetadataOverrides[id];

    if (config?.useExternalNavigation) {
      // Get URL from the clicked anchor element
      const target = event.currentTarget as HTMLAnchorElement;
      const url = target.getAttribute('href');

      if (url) {
        // Use React Router for internal navigation
        navigate(url);
        console.log(`Navigated to ${id} via React Router:`, url);
      }
    }
  }

  // Handle click events
  const handleOnClick = (event: React.MouseEvent, id: string) => {
    onNavigate(event, id);
    // Apps without useExternalNavigation will use default anchor behavior
  };

  // Handle keyboard navigation (Enter key)
  const handleOnKeyDown = (event: React.KeyboardEvent, id: string) => {
    if (event.key === 'Enter') {
      onNavigate(event, id);
    }
  };

  const eventHandlers = {
    onClick: handleOnClick,
    onKeyDown: handleOnKeyDown,
  };

  return (
    <AppSwitcherWrapper
      apiResponse={apiResponse}
      customMetadataOverrides={customMetadataOverrides}
      eventHandlers={eventHandlers}
    />
  );
};
```

## Sequence diagram

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend App
    participant API

    box AppSwitcherWrapper
        participant ASN as AppSwitcherWrapper
        participant Adapter as appDataAdapter
      participant Cache as Metadata Cache
        participant AS as AppSwitcher UI
    end

    U->>FE: Open page / Click app switcher button
    FE->>API: GET /apps
    API-->>FE: 200 { meta.env, apps[] }

    FE->>FE: Compose customMetadataOverrides<br/>{ [appId]: { target?, isRelativePath?, isInternalPath?, urlTransform? } }

    FE->>ASN: Render AppSwitcherWrapper with apiResponse, overrides, callbacks

    rect rgb(240, 248, 255)
        Note over ASN,Cache: Data Transformation
        ASN->>Adapter: appDataAdapter(apiResponse, overrides)
        Adapter->>Adapter: validateApiResponse(apiResponse)
        Adapter->>Cache: Merge metadata + memoize maps
        Cache-->>Adapter: Merged metadata
        Adapter->>Adapter: transformApiData + apply urlTransform
        Adapter-->>ASN: { applications, stats, error }
    end

    alt error
        ASN-->>FE: onTransformError(error)
        FE->>FE: Handle error (log, show fallback UI)
    else success
        ASN-->>FE: onTransformSuccess(stats)
        FE->>FE: Log stats, monitoring
    end

    ASN->>AS: Render applications + appSwitcherProps
    AS-->>U: Display application list

    U->>AS: Click / Keydown / Touch on app card
    AS-->>FE: eventHandlers (onClick / onKeyDown / onTouchStart)
    FE->>FE: useExternalNavigation ? custom navigation : native anchor

    alt useExternalNavigation = true
        FE->>FE: Execute custom navigation logic
    else useExternalNavigation = false
        Note over FE: Browser navigates via anchor href
    end
```

---

## API Reference

### Imports

```typescript
// Main component
import { AppSwitcherWrapper } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';

// Utility functions
import { validateApiResponse, getAppStats } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';

// Type imports
import {
  AppSwitcherWrapperProps,
  AugmentedApiResponse,
  ApiAppInput,
  CustomMetadataOverrides,
  AppMetadataOverrides,
  UrlTransformContext,
  UrlTransformFn,
  StatEntity,
  EpoEnv,
  AppId,
} from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper/types';
```

### AppSwitcherWrapper props

| Prop                      | Type                           | Required | Description                                           |
| ------------------------- | ------------------------------ | -------- | ----------------------------------------------------- |
| `apiResponse`             | `AugmentedApiResponse \| null` | yes      | Raw service payload; `null` renders an empty switcher |
| `customMetadataOverrides` | `CustomMetadataOverrides`      | no       | Per-app overrides for URL, target, navigation flags   |
| `onTransformError`        | `(error: Error) => void`       | no       | Callback invoked when transformation fails            |
| `onTransformSuccess`      | `(stats: StatEntity) => void`  | no       | Callback with transformation statistics               |
| `...appSwitcherProps`     | `AppSwitcherProps`             | no       | All props supported by the underlying AppSwitcher     |

### AppSwitcher props

| Prop                                               | Type                                                       | Required | Description                                                                                               |
| -------------------------------------------------- | ---------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| `eventHandlers` (onClick, onTouchStart, onKeyDown) | IEventHandlers<HTMLAnchorElement, keyof CardEventNameEnum> | no       | Custom event handlers for app interactions (for the external Motomo stat collection)                      |
| `isDraggable`                                      | boolean                                                    | no       | Enables drag and drop for the app switcher                                                                |
| `dragOverlayZIndex`                                | number                                                     | no       | Z-index for drag overlay                                                                                  |
| `onStateChange`                                    | (projectData: ProjectData[]) => any                        | no       | Event triggered once a drag and drop is finished.                                                         |
| `hasLocalStoragePersistency`                       | boolean                                                    | no       | Enables AppSwitcher position persistency. Will store the positioning of the drag & drop into LocalStorage |
| `localStorageKey`                                  | string                                                     | no       | Key name for LocalStorage persistency                                                                     |

### EventHandlers

```typescript
interface EventHandlers {
  onClick?: (event: React.MouseEvent, appId: string) => void;
  onKeyDown?: (event: React.KeyboardEvent, appId: string) => void;
  onTouchStart?: (event: React.TouchEvent, appId: string) => void;
}
```

---

## Validation with `validateApiResponse`

The `validateApiResponse` function provides comprehensive validation of the API response structure before transformation. This is useful for frontend applications that want to validate data early, provide meaningful error messages, or implement fallback logic.

### Function signature

```typescript
function validateApiResponse(apiResponse: AugmentedApiResponse): boolean | throws Error
```

### What it salidates

1. **Response structure**:

   - Response must be a non-null object
   - Must contain `meta` object
   - Must contain `apps` array

2. **Meta object**:

   - Must have `env` field
   - `env` must be a non-empty string

3. **Apps Array**:
   - Must be a valid array
   - Each item must be an object with valid `id` field
   - `id` must exist in `EPO_APP_METADATA`

### Error messages

| Condition             | Error message                                                                  |
| --------------------- | ------------------------------------------------------------------------------ |
| Null/invalid response | `"API response is null or invalid"`                                            |
| Missing meta          | `"Missing or invalid \"meta\" object in API response"`                         |
| Missing env           | `"Missing or invalid \"env\" field in meta"`                                   |
| Apps not array        | `"\"apps\" must be an array"`                                                  |
| Invalid app object    | `"Invalid app at index {N}: app must be an object"`                            |
| Missing app id        | `"Invalid app at index {N}: missing or invalid \"id\" field"`                  |
| Unknown app id        | `"Invalid app at index {N}: invalid \"id\" field. Must be one of: {validIds}"` |

### Usage examples

#### Example 1: Early validation in FE app

```typescript
import { validateApiResponse, AppSwitcherWrapper } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';
import type { AugmentedApiResponse } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper/types';

async function fetchAndValidateApps(): Promise<AugmentedApiResponse | null> {
  try {
    const response = await fetch('/api/apps');
    const data = await response.json();

    // Validate before using
    try {
      validateApiResponse(data);
      return data;
    } catch (validationError) {
      console.error('API response validation failed:', validationError.message);
      // Report to monitoring
      reportError('apps_validation_failed', validationError);
      return null;
    }
  } catch (fetchError) {
    console.error('Failed to fetch apps:', fetchError);
    return null;
  }
}

// In component
const MyComponent: React.FC = () => {
  const [apiResponse, setApiResponse] = useState<AugmentedApiResponse | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    fetchAndValidateApps()
      .then(setApiResponse)
      .catch(err => setValidationError(err.message));
  }, []);

  if (validationError) {
    return <div className="error">Configuration error: {validationError}</div>;
  }

  return <AppSwitcherWrapper apiResponse={apiResponse} />;
};
```

#### Example 2: Conditional validation with fallback UI

```typescript
import { validateApiResponse } from '@epo/epods-react-components/lib/Components/AppSwitcherWrapper';

function getValidApps(rawResponse: unknown): AugmentedApiResponse {
  const defaultResponse: AugmentedApiResponse = {
    meta: { env: 'prod' },
    apps: [],
  };

  if (!rawResponse) {
    console.warn('No API response, using default');
    return defaultResponse;
  }

  try {
    validateApiResponse(rawResponse as AugmentedApiResponse);
    return rawResponse as AugmentedApiResponse;
  } catch (error) {
    console.warn('Invalid API response, using default:', error.message);
    return defaultResponse;
  }
}
```

### Internal usage

Note: `validateApiResponse` is called automatically inside `appDataAdapter`. If validation fails, the adapter returns:

```typescript
{
  applications: [],
  error: Error,  // The validation error
  stats: null
}
```

And the `onTransformError` callback is triggered with the error.

## Type definitions

### Core types

```typescript
// supported EPO environments
type EpoEnv = 'intg' | 'osa' | 'prod';

// valid application identifiers (from EPO_APP_METADATA)
type AppId =
  | 'added_matter_check'
  | 'ansera'
  | 'canopee'
  | 'change_of_representation'
  | 'ckt'
  | 'clasma'
  | 'classera'
  | 'concept_manager'
  | 'create_form'
  | 'dfr'
  | 'dossier_portfolio'
  | 'dqa_workload_admin'
  | 'epy_que'
  | 'file_info'
  | 'form_editor'
  | 'formalities_epup'
  | 'formalities_pctipea'
  | 'formalities_pctro'
  | 'intranet'
  | 'manage_client_data'
  | 'opst'
  | 'opus'
  | 'precla'
  | 'recla'
  | 'seql_verification'
  | 'service_desk'
  | 'sls'
  | 'smart_way_2'
  | 'success_factors'
  | 'task_management'
  | 'transfer_of_rights'
  | 'workload_admin';

// Link target options
type TLinkTarget = 'self' | 'blank';
```

### Input Types

```typescript
// AugmentedApiResponse - the API response format
interface AugmentedApiResponse {
  meta: {
    env: string; // environment: 'intg' | 'osa' | 'prod'
  };
  apps: ApiAppInput[]; // list of applications
}

// ApiAppInput - single app entry from API
interface ApiAppInput {
  id: AppId; // application identifier (must match EPO_APP_METADATA)
}

// CustomMetadataOverrides - per-app customization
type CustomMetadataOverrides = Partial<Record<AppId, AppMetadataOverrides>>;

// AppMetadataOverrides - override options for each app
interface AppMetadataOverrides {
  /**
   * URL transform function - modifies the resolved URL after pattern execution
   * use this to add query params, path segments, or modify the URL dynamically
   *
   * Priority: urlTransform is applied AFTER url resolution (from EPO_APP_METADATA or url override)
   */
  urlTransform?: UrlTransformFn;
  /**
   * URL transform flags - modifies the URL during URL pattern execution
   */
  isRelativePath?: boolean; // generate relative URL (no domain)
  isInternalPath?: boolean; // apply internal path
  /**
   * link target on app card click /Enter button keydown events
   * @default blank
   */
  target?: 'self' | 'blank'; // anchor target ('blank' = new tab)
  /**
   * Enables custom navigation on app card click /Enter button keydown events
   * disables default anchor tag behavior, navigation can be customized with hooks for different navigation systems (e.g. React-Router, NextJS App Router) in the eventHandlers (onClick, onKeyDown) for appSwitcher
   * @default false
   */
  useExternalNavigation?: boolean; // use custom navigation handler
}

interface UrlArgs {
  isInternalPath?: boolean;
  isRelativePath?: boolean;
}

// Context provided to urlTransform function
interface UrlTransformContext {
  /** The resolved URL from EPO_APP_METADATA (after url pattern/function execution) */
  resolvedUrl: string;
}

// URL transform function type
type UrlTransformFn = (context: UrlTransformContext) => string;
```

---

## Integration checklist

- [ ] **Data fetching**: Ensure your app fetches the API payload before rendering; pass `null` until data arrives.
- [ ] **Dynamic URLs**: use `urlTransform` for adding query parameters or path segments.
- [ ] **Error handling**: Implement `onTransformError` handler for logging and fallback UI.
- [ ] **Validation**: Consider using `validateApiResponse` for early validation in your fetch layer.
- [ ] **Memoization**: Cache or memoize `customMetadataOverrides` objects for optimal WeakMap cache performance.
- [ ] **Environment**: Verify `meta.env` matches your environment (intg/osa/prod).
- [ ] **Event handlers**: wire up `eventHandlers` if using `useExternalNavigation`.
- [ ] **Stats logging**: use `onTransformSuccess` to log/monitor transformation metrics.

---

## Metadata & Environment notes

- Supported environments: `intg`, `osa`, `prod`
- **Invalid environment handling**: When `meta.env` is invalid, the component:
  - falls back to `prod` environment;
  - ignores all path flags (`isRelativePath`, `isInternalPath`);
  - forces **absolute URLs with production domain** only;
  - Logs a warning to console.
- URL builders inspect `env`, `isInternalPath`, and `isRelativePath` to construct appropriate navigation targets:
  **Example**:
  - default path - absolute `https://endurance.internal.epo.org/inbox-osa/inbox/tasks`;
  - with `isRelativePath` flag = `true` - `/inbox-osa/inbox/tasks`;
  - with `isInternalPath` flag = `true` - `tasks`.
- Overrides only mutate navigation-related fields; labels, icons, and ordering stay aligned with `EPO_APP_METADATA`.
- Domain mapping: `intg`/`osa` -> staging, `prod` -> production.
