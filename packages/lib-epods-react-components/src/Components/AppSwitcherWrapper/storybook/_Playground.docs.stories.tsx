import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { useEffect, useRef, useState } from 'react';
import { AppSwitcherWrapper, getAppStats, validateApiResponse } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Drawer } from '../../Drawer';
import { Feedback } from '../../Feedback';
import { AppSwitcherWrapperProps, AugmentedApiResponse, CustomMetadataOverrides, StatEntity } from '../types';
import { argTypes } from './config/argTypes';
import { EPO_APP_METADATA } from '../app_metadata/EPO_APP_METADATA';

const mockResponse: AugmentedApiResponse = {
  meta: {
    env: 'prod',
  },
  apps: EPO_APP_METADATA.map((app) => ({ id: app.id })),
};

const customMeta: CustomMetadataOverrides = {
  task_management: { useExternalNavigation: true },
  dossier_portfolio: { target: 'self' },
  dqa_workload_admin: { target: 'self' },
  workload_admin: { target: 'self' },
  file_info: { target: 'self' },
  dfr: {
    urlTransform: ({ resolvedUrl }) => {
      return `${resolvedUrl}?docId=111`;
    },
  },
};

export default {
  title: 'EPO/AppSwitcherWrapper',
  component: AppSwitcherWrapper,
  argTypes,
  args: {
    apiResponse: mockResponse,
    customMetadataOverrides: customMeta,
  },
  parameters: {
    experimental: true,
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
  },
};

export const PlaygroundLite = (args: AppSwitcherWrapperProps) => {
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const [transformError, setTransformError] = useState<Error | null>(null);
  const spanRef = useRef(null);
  const { apiResponse, customMetadataOverrides } = args;

  useEffect(() => {
    try {
      setTransformError(null);
      if (validateApiResponse(apiResponse)) {
        // to have appSwitcherMetadata before opening drawer with component
        const appStats = getAppStats(apiResponse);
        console.log('Transformed AppSwitherData: ', appStats);
      }
    } catch (error) {
      console.log('useEffect', error);
    }
  }, [apiResponse]);

  const handleTransformSuccess = (stats: StatEntity) => {
    console.log('handleTransformSuccess: ', stats);
  };

  const handleTransformError = (error: Error) => {
    setTransformError(error);
    console.error('handleTransformError: ', error.message);
  };

  // event handlers
  const handleOnClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const useExternalNav = customMetadataOverrides[id]?.useExternalNavigation;
    if (useExternalNav) {
      console.log('The external navigation is enabled for this app', { event });
    }
  };

  const handleOnKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>, id: string) => {
    console.log('handleOnKeyDown: ', { id, event });
  };

  const handleOnTouchStart = (event: React.TouchEvent<HTMLAnchorElement>, id: string) => {
    console.log('handleOnTouchStart: ', { id, event });
  };

  const eventHandlers = {
    onClick: handleOnClick,
    onTouchStart: handleOnTouchStart,
    onKeyDown: handleOnKeyDown,
  };

  return (
    <>
      <Button className="mx-l" onClick={() => setOpenDrawer(true)}>
        Open AppSwitcher
      </Button>
      <Drawer
        noLateralMargins
        mountNode={spanRef?.current || undefined}
        maintitle={<p className="h3 pl-m mt-xs mb-0 pb-m border-bottom">Apps and services</p>}
        overrides={{
          DrawerContainer: {
            style: {
              maxWidth: '430px',
            },
          },
          DrawerBody: {
            style: {
              marginLeft: '14px',
            },
          },
        }}
        showBackdrop
        anchor="left"
        isOpen={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
      >
        {transformError ? (
          <Feedback
            text={transformError.message}
            displayTitleOnTooltip
            multiline
            kind="negative"
            className="w-100 mt-m"
          />
        ) : (
          <AppSwitcherWrapper
            apiResponse={apiResponse}
            customMetadataOverrides={customMetadataOverrides}
            onTransformSuccess={handleTransformSuccess}
            onTransformError={handleTransformError}
            eventHandlers={eventHandlers}
            dragOverlayZIndex={1142}
            {...args}
          />
        )}
      </Drawer>
    </>
  );
};
