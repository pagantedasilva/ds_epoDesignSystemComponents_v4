import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { SyntheticEvent, useRef, useState } from 'react';
import { AppSwitcherWrapper } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Drawer } from '../../Drawer';
import { AugmentedApiResponse, CustomMetadataOverrides, StatEntity } from '../types';
import { AppDataTable } from './components/AppDataTable';

export default {
  title: 'EPO/AppSwitcherWrapper/Patterns/DFR',
  component: AppSwitcherWrapper,
  parameters: {
    experimental: true,
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
  },
};

export const DFR = () => {
  const apiResponse: AugmentedApiResponse = {
    meta: {
      env: 'osa',
    },
    apps: [
      { id: 'task_management' },
      { id: 'dossier_portfolio' },
      { id: 'seql_verification' },
      { id: 'create_form' },
      { id: 'form_editor' },
      { id: 'opus' },
      // bulk_actions
      { id: 'transfer_of_rights' },
      { id: 'change_of_representation' },
      { id: 'manage_client_data' },
      // formalities
      { id: 'formalities_epup' },
      { id: 'formalities_pctro' },
      { id: 'formalities_pctipea' },
      { id: 'dqa_workload_admin' },
      { id: 'workload_admin' },
      { id: 'file_info' },
      { id: 'added_matter_check' },
      { id: 'opst' },
      { id: 'awb_case_manager' },
      { id: 'awb_task_manager' },
      { id: 'awb_bds' },
    ],
  };

  const customMetadataOverrides: CustomMetadataOverrides = {
    create_form: {
      isRelativePath: true,
      useExternalNavigation: true, // to enable programatic navigation for app
    },
    opus: {
      urlTransform: ({ resolvedUrl }) => {
        return `${resolvedUrl}?id=111`;
      },
    },
  };

  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const spanRef = useRef(null);

  const handleTransformSuccess = (stats: StatEntity) => {
    console.log('handleTransformSuccess: ', stats);
  };

  const onNavigate = (event: SyntheticEvent, id: string) => {
    const config = customMetadataOverrides[id];

    if (config?.useExternalNavigation) {
      // Get URL from the clicked anchor element
      const target = event.currentTarget as HTMLAnchorElement;
      const url = target.getAttribute('href');

      if (url) {
        // Use React Router for internal navigation
        console.log(`Navigated to ${id} via React Router:`, url);
      }
    }
  };

  // event handlers
  const handleOnClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    onNavigate(event, id);
  };

  const handleOnKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>, id: string) => {
    if (event.key === 'Enter') {
      onNavigate(event, id);
    }
  };

  const handleOnTouchStart = (event: React.TouchEvent<HTMLAnchorElement>, id: string) => {
    console.log('handleOnTouchStart: ', { id, event });
  };

  const eventHandlers = {
    onClick: handleOnClick,
    onTouchStart: handleOnTouchStart,
    onKeyDown: handleOnKeyDown,
  };

  const handleTransformError = (error: Error) => {
    console.error('handleTransformError: ', error);
  };

  return (
    <div>
      <AppDataTable apiResponse={apiResponse} customMetadataOverrides={customMetadataOverrides}>
        {({ response, customMetadataOverrides }) => {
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
                      maxWidth: '405px',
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
                <AppSwitcherWrapper
                  apiResponse={response}
                  customMetadataOverrides={customMetadataOverrides}
                  eventHandlers={eventHandlers}
                  onTransformSuccess={handleTransformSuccess}
                  onTransformError={handleTransformError}
                  dragOverlayZIndex={1142}
                />
              </Drawer>
            </>
          );
        }}
      </AppDataTable>
      <div ref={spanRef}></div>
    </div>
  );
};
