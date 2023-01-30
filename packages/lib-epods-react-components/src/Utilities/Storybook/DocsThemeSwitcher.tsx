import React from "react";
import { WbIncandescent } from '../../Icons/WbIncandescent';
import { WbSunny } from '../../Icons/WbSunny';
import { Brush } from '../../Icons/Brush'; // ALL
import { Button, ButtonProps } from '../../Components/Button';
import { BaseProvider, Theme, useStyletron } from '../../Themes/';



export const ThemeSwitcher = ({ ...props }: any) => {
    const [value, setValue] = React.useState("light");
    const [css]: any = useStyletron();

    React.useEffect(() => {
        //("story :: ", story.name.toString())
        const themeSwitcherControls = document.querySelectorAll('[data-themeswitcher="theme-switcher-control"]');
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
            //let targetClass = (event.matches) ? "dark" : "inherit";
            let targetClass = (event.matches) ? "dark" : "light";
            themeSwitcherControls.forEach(function (_target) {
                let targetClasses = _target.getAttribute('class') || "";
                let _targetClass = targetClasses + ' ' + targetClass
                _target.setAttribute('class', _targetClass);
            });
            setValue(targetClass);
        })
    });

    const handleChange = (newStatus: any, e: any) => {
        const target = e.target.closest('[data-themeswitcher="theme-switcher-control"');
        const targetClasses = target.getAttribute('class');
        let targetClass;

        if (targetClasses && targetClasses.includes(" light")) {
            targetClass = targetClasses.replace(' light', ' dark');
            setValue("dark");
        } else if (targetClasses && targetClasses.includes(" dark")) {
            targetClass = targetClasses.replace(' dark', ' light');
            setValue("light");
            /* targetClass = targetClasses.replace(' dark', ' inherit');
            setValue("inherit");
        } else if (targetClasses && targetClasses.includes(" inherit")) {
            targetClass = targetClasses.replace(' inherit', ' light');
            setValue("light"); */
        } else {
            targetClass = targetClasses + ' light';
            setValue("light");
        }
        target && target.setAttribute('class', targetClass);
    };

    return (
        <Button
            aria-label="theme switcher"
            theme="toggle-phantom"
            size={props.size}
            //shape="pill"
            className={props.className}
            startEnhancer={
                /* value == "inherit"
                    ? <Brush size="small" color="inherit" />
                    : */ value == "light"
                        ? <WbSunny size="small" color="inherit" />
                        : <WbIncandescent size="small" color="inherit" />
            }

            onClick={(e) => {
                handleChange(!value, e);
            }}
        />
    );
};