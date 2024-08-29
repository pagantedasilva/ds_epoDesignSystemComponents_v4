import React, { useState } from 'react';
import { isConstructorDeclaration } from 'typescript';
import { Button } from '../../lib-epods-react-components/src/Components/Button';
import { useStyletron } from '../../lib-epods-react-components/src/Themes';
import { WbIncandescent } from '../../lib-epods-react-components/src/Icons/WbIncandescent';
import { WbSunny } from '../../lib-epods-react-components/src/Icons/WbSunny';

export const ThemeSwitcherPG = ({ children, story }: any) => {
  const [value, setValue] = useState(false);
  const [css]: any = useStyletron();

  React.useEffect(() => {
    const themeSwitcherControls = document.querySelectorAll('#theme-switcher-control');
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      let targetClass = '';
      targetClass = event.matches ? 'dark' : 'light';
      themeSwitcherControls.forEach(function (_target) {
        _target.setAttribute('class', targetClass);
      });
      setValue(event.matches);
    });
  });

  const handleChange = (newStatus: boolean, e: any) => {
    const target = e.target.closest('#theme-switcher-control');
    const targetClasses = target.getAttribute('class');
    let targetClass;
    if (targetClasses === null || !value) {
      targetClass = 'dark';
    } else {
      const classesWithSwitchedThemeValue = targetClasses.includes('light')
        ? targetClasses.replace('light', 'dark')
        : targetClasses.replace('dark', 'light');
      targetClass = classesWithSwitchedThemeValue;
    }
    target && target.setAttribute('class', targetClass);
    setValue(newStatus);
  };

  return (
    <div id="theme-switcher-control">
      <div
        className={'bg-body text-primary position-relative'}
        style={{
          height: '100%',
          minHeight: '160px',
          padding: '16px',
          marginRight: '75px',
          borderRight: '1px solid var(--epods--color-border-light)',
        }}
      >
        <div
          id="epods-theme-switcher-indicator"
          className="float-right position-absolute light"
          style={{ top: '25px', right: '-67px', zIndex: 9 }}
        >
          <Button
            title="theme switcher"
            aria-label="theme switcher"
            theme="secondary"
            className={
              'bg ' +
              css({
                minHeight: '32px !important',
                maxHeight: '32px !important',
                minWidth: '42px !important',
                maxWidth: '42px !important',
              })
            }
            startEnhancer={value ? <WbIncandescent size="small" /> : <WbSunny size="small" />}
            onClick={(e) => {
              handleChange(!value, e);
            }}
          />
        </div>
        <div className="clearfix"></div>
        {children}
      </div>
    </div>
  );
};
