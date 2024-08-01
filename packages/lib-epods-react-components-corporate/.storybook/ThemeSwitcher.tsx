import React, { useState } from 'react';
import { isConstructorDeclaration } from 'typescript';
import { Button } from '../../lib-epods-react-components/src/Components/Button';
import { useStyletron } from '../../lib-epods-react-components/src/Themes';
import { WbIncandescent } from '../../lib-epods-react-components/src/Icons/WbIncandescent';
import { WbSunny } from '../../lib-epods-react-components/src/Icons/WbSunny';

export const ThemeSwitcher = ({ children, story }: any) => {
  const [value, setValue] = useState(false);
  const [css]: any = useStyletron();

  React.useEffect(() => {
    //("story :: ", story.name.toString())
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
    if (targetClasses === null || value === false) {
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
      {/* dark theme only: <div className="dark"> + replace text-body with text-primary below */}
      {/*
			TO TEST:
			<div className={'bg-body text-primary position-relative ' + css({ height: '100%', padding: '16px', marginRight: '75px', borderRight: '1px solid var(--epods--color-border-light)' })}>
				<div className={"float-right position-absolute light " + css({ top: '50px', right: '-60px', zIndex: 9 })} ></div>
			*/}
      <div
        className={'bg-body text-primary position-relative h-100 p-s border-right border-light'}
        style={{ marginRight: '60px' }}
      >
        <div
          id="epods-theme-switcher-indicator"
          className="float-right position-absolute light"
          style={{ right: '-52px', zIndex: 9 }}
        >
          <Button
            title="theme switcher"
            aria-label="theme switcher"
            theme="tertiary"
            //shape="pill"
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
