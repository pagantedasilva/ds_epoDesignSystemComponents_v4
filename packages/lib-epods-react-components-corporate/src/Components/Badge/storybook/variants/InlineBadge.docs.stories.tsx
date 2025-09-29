import React from 'react';
import { Badge } from '../..';
import { useStyletron } from '../../../../Themes';

export default {
  title: 'Information/Badge/Variants',
  component: Badge,
};

export const InlineBadge = () => {
  const [css] = useStyletron();
  const themes: Array<'blue' | 'grey' | 'yellow' | 'green' | 'red' | 'white'> = [
    'blue',
    'grey',
    'yellow',
    'green',
    'red',
    'white',
  ];
  return (
    <div>
      {/* Header Row */}
      <div className={`pl-s d-flex flex-row mb-s`}>
        <div className={`d-flex justify-content-start ${css({ minWidth: 'calc(120px + 48px + 120px)' })}`}>
          <h5 className="m-0 p-0">1 rem</h5>
        </div>
        <div className={css({ minWidth: '48px', flexShrink: 0 })} />
        <div className={`d-flex justify-content-start ${css({ minWidth: 'calc(120px + 48px + 120px)' })}`}>
          <h5 className="m-0 p-0">0.875rem</h5>
        </div>
      </div>

      <div>
        {themes.map((theme) => (
          <div
            key={theme}
            className={`pl-s d-flex flex-row align-items-center mb-s ${css({
              gap: '48px',
              backgroundColor: theme === 'white' ? '#404955' : 'transparent',
              color: theme === 'white' ? 'white' : 'black',
              padding: theme === 'white' ? '5px 0' : '0',
            })}`}
          >
            {/* Dot (notification) - 1rem */}
            <div className={`d-flex align-items-center ${css({ minWidth: '120px' })}`}>
              <Badge theme={theme} />
              <span className={css({ fontSize: '20px', marginLeft: '1rem' })}>List item</span>
            </div>
            {/* Number - 1rem */}
            <div className={`d-flex align-items-center ${css({ minWidth: '120px' })}`}>
              <span className={css({ fontSize: '20px', marginRight: '1rem' })}>List item</span>
              <Badge theme={theme}>{'4'}</Badge>
            </div>
            {/* Dot (notification) - 0.875rem */}
            <div className={`d-flex align-items-center ${css({ minWidth: '120px' })}`}>
              <Badge theme={theme} />
              <span className={css({ fontSize: '16px', marginLeft: '0.875rem' })}>List item</span>
            </div>
            {/* Number - 0.875rem */}
            <div className={`d-flex align-items-center ${css({ minWidth: '120px' })}`}>
              <span className={css({ fontSize: '16px', marginRight: '0.875rem' })}>List item</span>
              <Badge theme={theme}>{'4'}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
