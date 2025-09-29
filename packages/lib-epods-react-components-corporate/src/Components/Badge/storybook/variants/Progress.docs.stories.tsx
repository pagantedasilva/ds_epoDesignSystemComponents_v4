import React from 'react';
import { Badge } from '../..';
import { useStyletron } from '../../../../Themes';

export default {
  title: 'Information/Badge/Variants',
  component: Badge,
};

export const StatusBadge = () => {
  const [css] = useStyletron();
  const themes: Array<'grey' | 'yellow' | 'green' | 'red' | 'white' | 'blue'> = [
    'blue',
    'green',
    'yellow',
    'red',
    'grey',
    'white',
  ];

  const themeMapping = {
    blue: 'info',
    green: 'success',
    yellow: 'warning',
    red: 'danger',
    grey: 'dark',
    white: 'light',
  };

  return (
    <div>
      <div>
        {themes.map((theme) => {
          const themeText = themeMapping[theme];
          return (
            <div
              key={theme}
              className={`${css({
                gap: '48px',
                backgroundColor: theme === 'white' ? '#3a3e47' : 'transparent',
                color: theme === 'white' ? 'white' : 'black',
                padding: theme === 'white' ? '5px 0' : '0',
              })} d-flex flex-row align-items-center mb-s pl-s`}
            >
              {/* Dot (notification) */}
              <div className="d-flex align-items-center">
                <Badge theme={theme} />
                <span className={`pl-xs text-${themeText}`}>Text</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
