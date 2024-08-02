import React from 'react';
import { useStyletron } from '../../Themes';
import { DrupalAside } from './components/DrupalAside';
import { DrupalHeader } from './components/DrupalHeader';
import { DrupalWrapperProps } from './types';

export const DrupalWrapper = React.forwardRef((props: DrupalWrapperProps, ref: any) => {
  const [css] = useStyletron();

  return (
    <div
      id="drupal-wrapper"
      ref={ref}
      data-testid="epo-drupal-wrapper"
      className="bg text-primary d-flex flex-column overflow-hidden vh-100"
    >
      <DrupalHeader />
      <div className="d-flex flex-grow-1 overflow-hidden">
        <DrupalAside active={props.active} sideNavigation={props.sideNavigation} />
        <main
          className={
            'flex-grow-1 overflow-auto ' +
            css({
              backgroundColor: '#F6F7F8',
              paddingLeft: '36px',
              paddingRight: '36px',
            })
          }
        >
          {props.children}
        </main>
      </div>
    </div>
  );
});
