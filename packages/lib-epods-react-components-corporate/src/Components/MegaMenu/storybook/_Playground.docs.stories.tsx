import React from 'react';
import { useStyletron } from 'styletron-react';
import { Button } from '../../Button';
import { ListItem } from '../../ListItem';
import { Truncated } from '@epo/epods-react-components/lib/Components/Typography';
import { MegaMenu, TMegaMenuItem } from '..';
import MobileMegaMenu from '../Components/Mobile';
import { itemsLevel2, itemsLevel3 } from './mockData';
export default {
  title: 'Navigation/Megamenu',
  argTypes: {},
};

const items = [
  {
    title: 'Patent insight report on assistive robotics for people with special need',
    description: (
      <Truncated truncate={3} styles="C5s">
        Inventions for assistive robotics increased more than 20-fold in just two decades
      </Truncated>
    ),
    image: <img src="https://picsum.photos/180/100" />,
    simpleIcon: 'navigate_next',
  },
  {
    title: 'HTB Conference',
    description: (
      <Truncated truncate={3} styles="C5s">
        High-growth technology business (HTB) conference (15.03.2024)
      </Truncated>
    ),
    image: <img src="https://picsum.photos/180/100" />,
    simpleIcon: 'navigate_next',
  },
  {
    title: 'Filing options',
    description: (
      <Truncated truncate={3} styles="C5s">
        There are a number of options for filing European patent applications.
      </Truncated>
    ),
    image: <img src="https://picsum.photos/180/100" />,
    simpleIcon: 'navigate_next',
  },
];

export const Heading = () => {
  const [css] = useStyletron();

  return (
    <div>
      <h3
        className={css({
          marginTop: '0px',
          marginRight: '0px',
          marginBottom: 'var(--epods--space-inset-m)',
          marginLeft: '0px',
        })}
      >
        Searching for patents
      </h3>
      <p
        className={css({
          marginTop: '0px',
          marginRight: '0px',
          marginBottom: 'var(--epods--space-inset-m2)',
          marginLeft: '0px',
        })}
      >
        Access our patent databases and search tools.
      </p>
      <Button theme="secondary" size="small">
        Overview page
      </Button>
    </div>
  );
};

const InFocus = () => {
  const [css] = useStyletron();

  const items = [
    {
      title: 'Patent insight report on assistive robotics for people with special need',
      description: (
        <Truncated truncate={3} styles="C5s">
          Inventions for assistive robotics increased more than 20-fold in just two decades
        </Truncated>
      ),
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'navigate_next',
    },
    {
      title: 'HTB Conference',
      description: (
        <Truncated truncate={3} styles="C5s">
          High-growth technology business (HTB) conference (15.03.2024)
        </Truncated>
      ),
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'navigate_next',
    },
    {
      title: 'Filing options',
      description: (
        <Truncated truncate={3} styles="C5s">
          There are a number of options for filing European patent applications.
        </Truncated>
      ),
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'navigate_next',
    },
  ];

  const inFocusStyle = css({
    backgroundColor: 'var(--epods--color-corporate-cool-grey-94)',
    paddingTop: 'var(--epods--space-inset-xl2)',
    paddingRight: 'var(--epods--space-inset-l)',
    paddingBottom: 'var(--epods--space-inset-xl2)',
  });

  return (
    <div className={`pl-m2 d-flex flex-column ${inFocusStyle}`}>
      <h5 className="m-0">In focus:</h5>
      <div>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                title={item.title}
                description={item.description}
                image={item.image}
                simpleIcon={item.simpleIcon}
                className={`border-0 m-0 ${css({
                  cursor: 'pointer',
                  paddingTop: 'var(--epods--space-inset-m)',
                  paddingBottom: 'var(--epods--space-inset-m)',
                })}`}
                mainContentClassName="align-self-center"
                imageClassName={css({
                  height: '100px !important',
                })}
                rootClassName="align-items-center"
                key={item.title}
              />
              {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
            </>
          );
        })}
      </div>
    </div>
  );
};

export const MegaMenuForWebLevel1Sample = () => {
  const [css] = useStyletron();
  const containerClassname = css({ height: 'auto' });

  const itemsLevel1: TMegaMenuItem[] = [
    { id: 1, label: 'Technical information', link: 'javascript:void(0)' },
    { id: 2, label: 'Legal information', link: 'javascript:void(0)' },
    { id: 3, label: 'Business information', link: 'javascript:void(0)' },
    { id: 4, label: 'Data', link: 'javascript:void(0)' },
    { id: 5, label: 'Help resources', link: 'javascript:void(0)' },
  ];

  return (
    <MegaMenu
      heading={<Heading />}
      containerClassname={containerClassname}
      inFocusContainer={<InFocus />}
      items={itemsLevel1}
    />
  );
};

export const MegaMenuForWebLevel2Sample = () => {
  const [css] = useStyletron();

  const containerClassname = css({ height: 'auto' });

  return (
    <MegaMenu
      heading={<Heading />}
      containerClassname={containerClassname}
      inFocusContainer={<InFocus />}
      items={itemsLevel2}
    />
  );
};

export const MegaMenuForWebLevel3Sample = () => {
  const [css] = useStyletron();

  const containerClassname = css({ height: 'auto', width: 'auto' });

  return (
    <MegaMenu
      heading={<Heading />}
      level1ContainerClassname={css({ maxWidth: '495px' })}
      containerClassname={containerClassname}
      inFocusContainer={<InFocus />}
      inFocusClassname={css({ maxWidth: '992px' })}
      items={itemsLevel3}
    />
  );
};

export const MobileMegaMenuLevel3Sample = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '600px' }}>
        <MobileMegaMenu items={itemsLevel3} heading={<Heading />} />
      </div>
    </div>
  );
};
