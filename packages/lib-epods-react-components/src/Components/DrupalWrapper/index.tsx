import React from 'react';

import { useStyletron } from '../../Themes';
import { Breadcrumbs } from '../Breadcrumbs';
import { Button } from '../Button';
import { ButtonGroup } from '../Button-group';
import { MIcon } from '../Icon';


const DrupalHeader = () => {
    const [selected, setSelected] = React.useState<any>([1]);
    const [css] = useStyletron();

    const onClickHandle = (_event, index) => {
        if (index == 0) {
            location.href = "https://designsystem.internal.epo.org/corporate-home"
        }
    };

    return (<header className={"align-items-center d-flex " + css({
        borderBottom: '4px solid var(--epods--color-text-button-secondary-active)',
        height: '79px',
        minHeight: '79px',
        backgroundColor: '#F6F7F8'
    })}>
        <img src="https://designsystem.internal.epo.org/themes/custom/epo_intranet/logo.svg" className={"ml-s2 " + css({ height: '56px' })} />
        <h1 className="h4 d-inline-block mr-l text-semibold ml-m2 my-0">DESIGN SYSTEM</h1>
        <ButtonGroup className="d-inline-block" theme="toggle" selected={selected} onClick={onClickHandle}>
            <Button className="text-regular">Corporate</Button>
            <Button className="text-regular">Neutral</Button>
        </ButtonGroup>
    </header>)
}

const DrupalNavButton = ({ icon, label, isSelected = false, linkto }) => {
    const [css] = useStyletron();

    const onClickHandler = () => {
        location.href = linkto //https://designsystem.internal.epo.org/about
    }

    return (
        <Button isSelected={isSelected} theme="minimal"
            className="w-100 d-block force-square-width-based text-center"
            onClick={onClickHandler}
            overrides={{
                BaseButton: {
                    style: ($isSelected) => {
                        return {
                            borderRadius: '0',
                            background: isSelected ? 'var(--epods--color-text-button-secondary-active)' : 'var(--epods--color-bg)',
                            color: isSelected ? 'var(--epods--color-text-inverted)' : 'var(--epods--color-text-button-secondary-active)',
                            ':hover': {
                                background: 'var(--epods--color-text-button-secondary-active)',
                                color: isSelected ? 'var(--epods--color-text-button-secondary-active)' : 'var(--epods--color-text-inverted)',
                            }
                        }
                    }
                }
            }}>
            <div>
                <MIcon icon={icon} size='medium' />
                <div className={css({ fontSize: '9px', lineHeight: '1.2em' })}>
                    {label}
                </div>
            </div>
        </Button>)
}

const DrupalAside = ({ active }: any) => {
    const [css] = useStyletron();

    return (<aside className={"bg h-100 d-flex flex-column overflow-hidden " + css({
        width: '76px'
    })}>
        <div className={"c6 text-center text-inverted " + css({
            backgroundColor: 'var(--epods--color-text-button-secondary-active)',
            fontSize: '13px'
        })}>Neutral</div>
        <div className={"flex-grow-1 overflow-auto " + css({
            "::-webkit-scrollbar": {
                display: "none"
            }
        })}>
            <DrupalNavButton icon="home" label="Home" linkto="https://designsystem.internal.epo.org" />
            <DrupalNavButton icon="components_patterns" label="Components & patterns" isSelected={active == "components"} linkto="https://designsystem.internal.epo.org/neutral-components" />
            <DrupalNavButton icon="foundations" label="Guidelines" isSelected={active == "guidelines"} linkto="https://designsystem.internal.epo.org/neutral-guidelines" />
            <DrupalNavButton icon="accessibility" label="Ergonomics" isSelected={active == "accessibility"} linkto="https://designsystem.internal.epo.org/ergonomics" />
            <DrupalNavButton icon="resources_support" label="Resources & support" isSelected={active == "resources"} linkto="https://designsystem.internal.epo.org/resources-and-support" />
            <DrupalNavButton icon="info" label="About" isSelected={active == "about"} linkto="https://designsystem.internal.epo.org/about" />
        </div>
    </aside>)
}

export const DrupalWrapper = React.forwardRef((props: { active?: "components" | "guidelines" | "accessibility" | "resources" | "about", children?: any }, ref: any) => {
    const [css] = useStyletron();

    return (
        <div id="drupal-wrapper" className="bg text-primary d-flex flex-column overflow-hidden vh-100">
            <DrupalHeader />
            <div className="d-flex flex-grow-1 overflow-hidden">
                <DrupalAside active={props.active} />
                <main className={"flex-grow-1 px-l py-m overflow-auto " + css({
                    backgroundColor: '#F6F7F8'
                })}>
                    <Breadcrumbs items={[
                        { home: true, href: 'javascript:void(0)' },
                        { label: 'Current wrapped page' }]} />
                    <h2 className="display1 mt-s">Current wrapped page</h2>
                    {props.children}
                </main>
            </div>
        </div>
    );
});

