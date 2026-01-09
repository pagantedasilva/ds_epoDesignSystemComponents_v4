import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { useRef, useState } from 'react';
import { AppSwitcherWrapper } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Drawer } from '../../Drawer';
import { AugmentedApiResponse, CustomMetadataOverrides, StatEntity } from '../types';
import { AppDataTable } from './components/AppDataTable';

export default {
  title: 'EPO/AppSwitcherWrapper/Patterns/PWB',
  component: AppSwitcherWrapper,
  parameters: {
    experimental: true,
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
  },
};

export const PWB = () => {
  const apiResponse: AugmentedApiResponse = {
    meta: {
      env: 'osa',
    },
    apps: [
      { id: 'task_management' },
      { id: 'dossier_portfolio' },
      { id: 'dfr' },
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
    ],
  };

  const customMetadataOverrides: CustomMetadataOverrides = {
    task_management: { target: 'self', isInternalPath: true },
    dossier_portfolio: { target: 'self', isInternalPath: true },
    dqa_workload_admin: { target: 'self', isInternalPath: true },
    workload_admin: { target: 'self', isInternalPath: true },
    file_info: { target: 'self', isInternalPath: true },
    create_form: { isRelativePath: true },
    form_editor: { isRelativePath: true },
    opus: {
      urlTransform: ({ resolvedUrl }) => {
        return `${resolvedUrl}?id=111`;
      },
      isRelativePath: true,
    },
    seql_verification: { isRelativePath: true },
  };

  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const spanRef = useRef(null);

  const handleTransformSuccess = (stats: StatEntity) => {
    console.log('handleTransformSuccess: ', stats);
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
