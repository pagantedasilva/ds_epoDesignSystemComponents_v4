import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { AppSwitcher } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Drawer } from '../../Drawer';
import { Popover } from '../../Popover';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { ProjectData } from '../types';
import TestIcon from './test-icon.svg';
import apps from './pwb-nav-data';

export default {
  title: 'EPO/AppSwitcher',
  component: AppSwitcher,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/UI-kit-3.1---Current?node-id=7772-3385&p=f&t=s3HJcHaxW90chEnl-0',
    },
  },
};

export const PlaygroundLite = (args) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [isOpenPPG, setIsOpenPPG] = React.useState<boolean>(false);
  const spanRefPPG = React.useRef(null);

  const spanRef = React.useRef(null);

  const onUserStateChange = (newUserData) => {
    console.log(newUserData);
  };

  return (
    <div className="p-m">
      <div className="d-flex">
        <Button className="mr-l ml-l" onClick={() => setOpenDrawer(true)}>
          Open AppSwitcher drawer
        </Button>
        <Popover
          isOpen={isOpenPPG}
          focusLock
          mountNode={spanRefPPG.current || undefined}
          onClickOutside={() => setIsOpenPPG(false)}
          onClick={() => setIsOpenPPG(!isOpenPPG)}
          onEsc={() => setIsOpenPPG(false)}
          inverted
          content={
            <div>
              <AppSwitcher
                {...args}
                onStateChange={(newUserData) => onUserStateChange(newUserData)}
                dragOverlayZIndex={1142}
              ></AppSwitcher>
            </div>
          }
        >
          <Button className="mr-l ml-l" onClick={() => setOpenDrawer(true)}>
            Open AppSwitcher popover
          </Button>
        </Popover>
        <Button
          className="mr-l ml-l"
          onClick={() => localStorage.removeItem(args.localStorageKey || 'ds-app-switcher')}
        >
          Reset persistency
        </Button>
      </div>
      <AppSwitcher {...args} onStateChange={(newUserData) => onUserStateChange(newUserData)}></AppSwitcher>
      <Drawer
        noLateralMargins
        mountNode={spanRef?.current || undefined}
        maintitle={
          <>
            <p className="h3 pl-m mt-xs mb-0 pb-m border-bottom">Apps and services</p>
          </>
        }
        showBackdrop
        anchor="right"
        size="auto"
        isOpen={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
      >
        <AppSwitcher
          {...args}
          onStateChange={(newUserData) => onUserStateChange(newUserData)}
          dragOverlayZIndex={1042}
        ></AppSwitcher>
      </Drawer>
      <div ref={spanRef}></div>
    </div>
  );
};

export const CustomApplicationList = (args) => {
  const projects: ProjectData[] = [
    {
      id: 1,
      label: 'Ansera',
      icon: 'ansera_logo',
      url: 'https://batavia.internal.epo.org/ansera/app/#/application/',
      iconSource: 'ICON',
    },
    {
      id: 2,
      label: 'Added matter check',
      icon: 'added_matter_check',
      url: 'https://batavia.internal.epo.org/123check/123check-ui-master/',
      iconSource: 'ICON',
    },
    {
      id: 3,
      label: 'BMCD',
      icon: 'BMCD_logo',
      url: '',
      iconSource: 'ICON',
    },
    {
      id: 4,
      label: 'Classera',
      icon: 'classera_logo',
      url: 'https://batavia.internal.epo.org/ansera/app/?app-mode=classification#/application/',
      iconSource: 'ICON',
    },
    {
      id: 5,
      label: 'DFR',
      icon: 'dfr',
      url: 'https://batavia.internal.epo.org/digital-file-repository/digital-file-repository-frontend-prod/',
      iconSource: 'ICON',
    },
    {
      id: 6,
      label: 'OPUS',
      icon: 'OPUS_logo',
      url: '',
      iconSource: 'ICON',
    },
    {
      id: 7,
      label: 'Task manager',
      icon: 'task_management_logo',
      url: 'https://batavia.internal.epo.org/inbox-prod/inbox/tasks',
      iconSource: 'ICON',
    },
    {
      id: 8,
      label: 'Dossier portfolio',
      icon: 'dossier_portfolio_logo',
      url: 'https://batavia.internal.epo.org/inbox-prod/inbox/dossier-portfolio',
      iconSource: 'ICON',
    },
    {
      id: 9,
      label: 'CKT',
      icon: `CKTLogo`,
      url: 'https://ckt.internal.epo.org/dashboard/index.htm',
      iconSource: 'SVG',
    },
    {
      id: 10,
      label: 'Service desk',
      icon: `EPOServicePortalLogo`,
      url: 'https://epoprod.service-now.com/sp',
      iconSource: 'SVG',
    },
    {
      id: 11,
      label: 'Smart way 2',
      icon: `Smartway2Logo`,
      url: 'https://epo.smartway2book.com/scheduler.aspx',
      iconSource: 'SVG',
    },
    {
      id: 12,
      label: 'Success Factors',
      icon: `SuccesFactorsLogo`,
      url: 'https://performancemanager5.successfactors.eu/saml2/Login?company=EPO&RelayState=/login%3Fcompany%3DEPO',
      iconSource: 'SVG',
    },
    {
      id: 13,
      label: 'EPyQUE',
      icon: `EPyQUELogo`,
      url: 'https://epyque.internal.epo.org/epyque/hub/',
      iconSource: 'SVG',
    },
    {
      id: 14,
      label: 'Custom icon project',
      icon: 'TestIcon',
      url: '',
      iconSource: 'SVG',
    },
  ];

  const SVG_ICONS: Record<string, string> = {
    TestIcon: TestIcon,
  };
  return (
    <div>
      <AppSwitcher applications={projects} iconography={SVG_ICONS} {...args}></AppSwitcher>
    </div>
  );
};

interface Link {
  url: string;
  isExternal: boolean;
}

interface Links {
  defaultLink: Link;
  remoteLink: Link;
  showOnRemote: boolean;
}

interface Page {
  readonly id: string;
  readonly label: string;
  readonly links: Links | null;
  readonly icon: string | null;
  readonly isExternal: boolean;
  readonly category: number;
  readonly order: number;
  readonly subMenu?: Page[] | null;
}

// new icons for applications see https://git.epo.org/design-system/DS-management/issues/2572
const appIconMap = {
  task_management: 'list',
  dossier_portfolio: 'dossier_portfolio_logo',
  dfr: 'dfr',
  seql_verification: 'dna',
  create_form: 'description',
  form_editor: 'form_drafter_logo', // new
  opus: 'OPUS_logo', // new
  // bulk_actions
  transfer_of_rights: 'BMCD_logo', // new
  change_of_representation: 'BMCD_logo', // new
  manage_client_data: 'BMCD_logo', // new
  // formalities
  formalities_epup: 'formalities_officer_fill', // new
  formalities_pctro: 'formalities_officer_fill', // new
  formalities_pctipea: 'formalities_officer_fill', // new
  dqa_workload_admin: 'sampling_pool', // new
  workload_admin: 'group_filled', // new
};

const mapAppSwitcherData = (data) => {
  let idCounter = 1; // To ensure unique IDs

  const extractUrl = (links) => {
    if (!links) return null; // Handle null case
    if (links.showOnRemote && links.remoteLink?.url)
      return {
        url: links.remoteLink.url,
        useExternalNavigation: !links.remoteLink?.isExternal,
      };
    return {
      url: links.defaultLink?.url,
      useExternalNavigation: !links.defaultLink?.isExternal,
    };
  };

  const mappedProjects = data.flatMap((item) => {
    if (item.subMenu?.length) {
      // Only map the submenu items, excluding the parent
      return item.subMenu.map((sub) => ({
        key: sub.id,
        id: idCounter++,
        label: sub.label,
        icon: appIconMap[sub.id] || sub.icon || item.icon || '', // Inherit parent icon if missing
        url: extractUrl(sub.links)?.url ?? '',
        useExternalNavigation: extractUrl(sub.links)?.useExternalNavigation,
        iconSource: sub.icon || item.icon ? 'ICON' : 'SVG',
      }));
    }

    return [
      {
        key: item.id,
        id: idCounter++,
        label: item.label,
        icon: appIconMap[item.id] || item.icon || '',
        url: extractUrl(item.links)?.url ?? '',
        useExternalNavigation: extractUrl(item.links)?.useExternalNavigation,
        iconSource: item.icon ? 'ICON' : 'SVG',
      },
    ];
  });

  return mappedProjects;
};

export const PWBAppSwitcherWrapper = ({ pages = apps, ...rest }) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const spanRef = React.useRef(null);

  const projects: ProjectData[] = mapAppSwitcherData(pages);

  const onUserStateChange = (newUserData) => {
    console.log(newUserData);
  };

  // event handlers
  const handleOnClick = (event, id: string) => {
    console.log('handleOnClick: ', { id, event });
    const isInternalApp = projects.filter((app) => String(app.id) === id)?.[0]?.useExternalNavigation;
    if (isInternalApp) {
      console.log('The internal link is clicked');
    }
  };

  const handleOnKeyDown = (event, id: string) => {
    console.log('handleOnKeyDown: ', { id, event });
  };

  const handleOnTouchStart = (event: any, id: string) => {
    console.log('handleOnTouchStart: ', { id, event });
  };

  const eventHandlers = {
    onClick: handleOnClick,
    onTouchStart: handleOnTouchStart,
    onKeyDown: handleOnKeyDown,
  };

  return (
    <>
      <Button className="mr-l ml-l" onClick={() => setOpenDrawer(true)}>
        Open AppSwitcher popover
      </Button>
      <Drawer
        noLateralMargins
        mountNode={spanRef?.current || undefined}
        maintitle={
          <>
            <p className="h3 pl-m mt-xs mb-0 pb-m border-bottom">PWB Apps and services</p>
          </>
        }
        overrides={{
          DrawerContainer: {
            style: {
              maxWidth: '40.5rem',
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
        <AppSwitcher
          onStateChange={(newUserData) => onUserStateChange(newUserData)}
          applications={projects}
          eventHandlers={eventHandlers}
          {...rest}
          dragOverlayZIndex={1142}
        />
      </Drawer>
      <div ref={spanRef}></div>
    </>
  );
};
