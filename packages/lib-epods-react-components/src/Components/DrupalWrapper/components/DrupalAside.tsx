import React from 'react';
import { useStyletron } from '../../../Themes';
import { TActiveURL, TSideNavigation } from '../types';
import { DrupalNavButton } from './DrupalNavButton';
import { DrupalSideNav } from './DrupalSideNav';
import { BASE_URL } from './constants';

export const DrupalAside = ({
  active,
  sideNavigation,
  analyticsURL,
}: {
  active: TActiveURL;
  sideNavigation?: TSideNavigation;
  analyticsURL?: string;
}) => {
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
          <DrupalNavButton icon="home" label="New home" linkTo={`${BASE_URL}`} />
          <DrupalNavButton
            icon="components_patterns"
            label="Components & patterns"
            isSelected={active == 'components'}
            linkTo={`${BASE_URL}/neutral-components`}
          />
          <DrupalNavButton
            icon="foundations"
            label="Guidelines"
            isSelected={active == 'guidelines'}
            linkTo={`${BASE_URL}/neutral-guidelines`}
          />
          <DrupalNavButton
            icon="accessibility"
            label="Ergonomics"
            isSelected={active == 'accessibility'}
            linkTo={`${BASE_URL}/ergonomics`}
          />
          <DrupalNavButton
            icon="resources_support"
            label="Resources & support"
            isSelected={active == 'resources'}
            linkTo={`${BASE_URL}/resources-and-support`}
          />
          <DrupalNavButton icon="info" label="About" isSelected={active == 'about'} linkTo={`${BASE_URL}/about`} />
          <DrupalNavButton
            icon="show_chart"
            label="Analytics"
            isSelected={active == 'analytics'}
            linkTo={analyticsURL}
          />
        </div>
      </div>
      {active == 'analytics' && sideNavigation && <DrupalSideNav sideNavigation={sideNavigation} root="Analytics" />}
    </nav>
  );
};
