import React from 'react';
import { useStyletron } from 'styletron-react';
import { Button } from '../../Button';
import { MegaMenu, TMegaMenuItem } from '..';
import MobileMegaMenu from '../Components/Mobile';
import { itemsLevel2, itemsLevel3, InFocus } from './mockData';
export default {
  title: 'Navigation/Megamenu',
  argTypes: {},
};

type HeadingProps = {
  mobileView?: boolean;
};

export const Heading = ({ mobileView = false }: HeadingProps) => {
  return (
    <div>
      <h3 className={`mx-0 mt-0 ${mobileView ? 'mb-s' : 'mb-m'}`}>Searching for patents</h3>
      <p className={`mx-0 mt-0 ${mobileView ? 'mb-m1' : 'mb-m2'}`}>Access our patent databases and search tools.</p>
      <Button theme="secondary" size="small">
        Overview page
      </Button>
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
      containerClassname={containerClassname}
      inFocusContainer={<InFocus />}
      inFocusClassname={css({ maxWidth: '992px' })}
      items={itemsLevel3}
    />
  );
};

export const MobileMegaMenuLevel3Sample = () => {
  return (
    <div className="d-flex justify-content-center">
      <div style={{ width: '600px' }}>
        <MobileMegaMenu items={itemsLevel3} heading={<Heading mobileView />} />
      </div>
    </div>
  );
};
