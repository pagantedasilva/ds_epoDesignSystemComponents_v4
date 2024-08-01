import React from 'react';
import { useStyletron } from '../../../Themes';
import { SideNavItem, TActiveURL, TSideNavigation } from '../types';
import { DrupalNavButton } from './DrupalNavButton';
import { DrupalSideNav } from './DrupalSideNav';

export const DrupalAside = ({ active, sideNavigation }: { active: TActiveURL; sideNavigation?: TSideNavigation }) => {
  const [css] = useStyletron();

  return (
    <nav className={'h-100 d-flex'}>
      <div
        className={
          'bg h-100 d-flex flex-column overflow-hidden ' +
          css({
            width: '76px',
          })
        }
      >
        <div
          className={
            'c6 text-center text-inverted ' +
            css({
              backgroundColor: 'var(--epods--color-text-button-secondary-active)',
              fontSize: '13px',
            })
          }
        >
          Neutral
        </div>
        <div
          className={
            'flex-grow-1 overflow-auto ' +
            css({
              '::-webkit-scrollbar': {
                display: 'none',
              },
            })
          }
        >
          <DrupalNavButton icon="home" label="Home" linkTo="https://designsystem.internal.epo.org" />
          <DrupalNavButton
            icon="components_patterns"
            label="Components & patterns"
            isSelected={active == 'components'}
            linkTo="https://designsystem.internal.epo.org/neutral-components"
          />
          <DrupalNavButton
            icon="foundations"
            label="Guidelines"
            isSelected={active == 'guidelines'}
            linkTo="https://designsystem.internal.epo.org/neutral-guidelines"
          />
          <DrupalNavButton
            icon="accessibility"
            label="Ergonomics"
            isSelected={active == 'accessibility'}
            linkTo="https://designsystem.internal.epo.org/ergonomics"
          />
          <DrupalNavButton
            icon="resources_support"
            label="Resources & support"
            isSelected={active == 'resources'}
            linkTo="https://designsystem.internal.epo.org/resources-and-support"
          />
          <DrupalNavButton
            icon="info"
            label="About"
            isSelected={active == 'about'}
            linkTo="https://designsystem.internal.epo.org/about"
          />
          <DrupalNavButton
            icon="show_chart"
            label="Analytics"
            isSelected={active == 'analytics'}
            linkTo="https://pages.git.epo.org/design-system/ds_analytics/"
          />
        </div>
      </div>
      {active == 'analytics' && sideNavigation && <DrupalSideNav sideNavigation={sideNavigation} root="Analytics" />}
    </nav>
  );
};
