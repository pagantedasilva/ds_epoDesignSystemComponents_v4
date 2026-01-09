import { UniqueIdentifier } from '@dnd-kit/core';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import React, { ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import meta from '../../meta-data.json';
import { AppCard } from './components/AppCard';
import { MultipleContainers } from './components/MultipleContainers';
import { EPO_APPS } from './EPOApps';
import { ISmartProps, ProjectData } from './types';
import { MIcon as Icon, isDSIcon } from '../Icon';

// Multicolored Icons
import CKTLogo from './logos/CKT.svg';
import ConceptManagerLogo from './logos/ConceptManager.svg';
import EPOServicePortalLogo from './logos/EPOServicePortal.svg';
import EPyQUE from './logos/EPyQUE.svg';
import EspaceNetLogo from './logos/EspaceNet.svg';
import Intranet from './logos/Intranet.svg';
import LandingPageLogo from './logos/LandingPage.svg';
import SLSLogo from './logos/SLS.svg';
import Smartway2Logo from './logos/Smartway2.svg';
import SuccessFactorsLogo from './logos/SuccessFactors.svg';
import Temporary from './logos/Temporary.svg';
import WSALogo from './logos/WSA.svg';
import { useCardEventHandlerContext } from './hooks/useCardEventHandlerContext';

const SVG_ICONS: Record<string, string> = {
  CKTLogo: CKTLogo,
  ConceptManagerLogo: ConceptManagerLogo,
  EPOServicePortalLogo: EPOServicePortalLogo,
  EPyQUELogo: EPyQUE,
  EspaceNetLogo: EspaceNetLogo,
  IntranetLogo: Intranet,
  LandingPageLogo: LandingPageLogo,
  SLSLogo: SLSLogo,
  Smartway2Logo: Smartway2Logo,
  SuccesFactorsLogo: SuccessFactorsLogo,
  TemporaryLogo: Temporary,
  WSALogo: WSALogo,
};

export const View = (props: ISmartProps) => {
  const {
    isDraggable,
    onStateChange,
    localStorageKey = 'ds-app-switcher',
    applications = EPO_APPS,
    hasLocalStoragePersistency = false,
    iconography = {},
    dragOverlayZIndex = 1,
  } = props;
  const SWITCHER_STORAGE_KEY = localStorageKey;
  const [projectCards, setProjectCards] = useState<ReactNode[]>([]);
  const [projects, setProjects] = useState<ProjectData[]>(applications);
  const [items, setItems] = useState<{ projects: Array<string | number> }>({ projects: [] });
  const didMount = useRef(false);
  const { cardEventHandlerMap, emitEvent } = useCardEventHandlerContext(applications.map((app) => String(app.id)));

  const iconMap: Record<string, string> = { ...SVG_ICONS, ...iconography };

  useEffect(() => {
    // Checking for saved data on initial render call
    if (hasLocalStoragePersistency) {
      const appSwitcherData = localStorage.getItem(SWITCHER_STORAGE_KEY);
      if (!didMount.current && appSwitcherData && appSwitcherData?.length > 0) {
        setProjects(JSON.parse(appSwitcherData));
        didMount.current = true;
      }
    }
    setProjectCards(
      projects.map((project: ProjectData) => (
        <AppCard
          key={project.id}
          project={project}
          icon={SetupIcon(project, iconMap)}
          cardEventHandlers={cardEventHandlerMap[String(project.id)] ?? {}}
          emitEvent={emitEvent}
        />
      ))
    );
    setItems({ projects: transformToSimpleArray(projects) });
  }, [projects, hasLocalStoragePersistency]);

  return (
    <div data-epo={`epo-appSwitcher-${meta.version}`}>
      {isDraggable ? (
        <MultipleContainers
          dragOverlayZIndex={dragOverlayZIndex}
          columns={4}
          strategy={rectSortingStrategy}
          items={items}
          wrapperStyle={() => ({
            width: 92,
            height: 116,
            borderRadius: 4,
          })}
          minimal
          vertical
          onStateChange={(newState) => {
            const newProjects = updateUserData(newState.projects, projects);

            onStateChange?.(newProjects?.length > 0 ? newProjects : projects);

            if (newProjects?.length > 0 && hasLocalStoragePersistency) {
              localStorage.setItem(SWITCHER_STORAGE_KEY, JSON.stringify(newProjects));
            }
          }}
        >
          {projectCards}
        </MultipleContainers>
      ) : (
        <FocusManager enableLooping whitelistSelector="section" direction={ArrowDirection.LeftRight}>
          <div className="epods-switcher-no-drag" data-testid="epo-appSwitcher-non-drag">
            {projectCards.map((project: ReactNode) => {
              return project;
            })}
          </div>
        </FocusManager>
      )}
    </div>
  );
};

const updateUserData = (newState: UniqueIdentifier[], projectsState: ProjectData[]): ProjectData[] => {
  const projectsMap = new Map(projectsState.map((obj) => [obj.id, obj]));
  return simpleArrayToProjectObject(newState, projectsMap);
};

const simpleArrayToProjectObject = (
  simpleArray: UniqueIdentifier[],
  projectsMap: Map<UniqueIdentifier, ProjectData>
): ProjectData[] => {
  return simpleArray.map((id) => projectsMap.get(id)!);
};

const transformToSimpleArray = (projectArray: ProjectData[]): Array<string | number> => {
  return projectArray.map((project) => project.id);
};

const SetupIcon = (project: ProjectData, iconMap: Record<string, string>): ReactNode => {
  const { label, iconSource } = project;

  const hasIcon = isDSIcon(project.icon);

  let icon = project.icon ?? '';

  if (!iconMap[icon] && !hasIcon) {
    icon = 'temporary_icon';
  }

  switch (iconSource) {
    case 'ICON':
      return (
        <Icon icon={icon} size="large" className="epods-switcher-logo-icon" data-testid="epods-switcher-logo-icon" />
      );
    case 'SVG':
      return <img src={iconMap[icon]} alt={`${label} icon`} className="epods-switcher-logo-image" />;
    default:
      return (
        <Icon
          icon="temporary_icon"
          size="large"
          className="epods-switcher-logo-icon"
          data-testid="epods-switcher-logo-icon"
        />
      );
  }
};
