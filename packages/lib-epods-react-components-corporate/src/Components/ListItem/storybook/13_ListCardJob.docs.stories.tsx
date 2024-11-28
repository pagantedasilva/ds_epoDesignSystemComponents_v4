import { Item } from '@epo/epods-react-components/lib/Components/ItemList/components/Item';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export default {
  title: 'Navigation/ListItem/Lists',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const DashboardCardJob = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Report on e-GCC meeting',
      description: (
        <Implode
          separator={<MIcon icon="dot_view" size="11px" color="var(--epods--color-text-disabled)" />}
          className="flex-wrap pl-s mt-s"
          listClassName="flex-wrap d-flex align-items-center text-semibold c6 text-muted"
        >
          <div>DG1</div>
          <div className="d-flex align-items-center">
            <MIcon icon="location_on" size="14px" color="var(--epods--color-text-disabled)" />
            <div className="ml-xs">The Hague</div>
          </div>
          <div className="d-flex align-items-center">
            <MIcon icon="location_on" size="14px" color="var(--epods--color-text-disabled)" />
            <div className="ml-xs">Munich</div>
          </div>
          <div>Job group 6</div>
          <div>Call for interest</div>
          <div>Closure 4.10.2021</div>
        </Implode>
      ),
    },
    {
      title: 'Report on e-GCC meeting',
      description: (
        <Implode
          separator={<MIcon icon="dot_view" size="11px" color="var(--epods--color-text-disabled)" />}
          className="flex-wrap pl-s"
          listClassName="flex-wrap d-flex align-items-center text-semibold c6 text-muted"
        >
          <div>DG1</div>
          <div className="d-flex align-items-center">
            <MIcon icon="location_on" size="14px" color="var(--epods--color-text-disabled)" />
            <div className="ml-xs">The Hague</div>
          </div>
          <div className="d-flex align-items-center">
            <MIcon icon="location_on" size="14px" color="var(--epods--color-text-disabled)" />
            <div className="ml-xs">Munich</div>
          </div>
          <div>Job group 6</div>
          <div>Call for interest</div>
          <div>Closure 4.10.2021</div>
        </Implode>
      ),
    },
  ];

  return (
    <div className={`d-flex align-items-stretch p-relative`}>
      <div className={``} style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                title={item.title}
                description={item.description}
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                simpleIcon={false}
                className={`border-0 m-0 px-m ${css({
                  ':hover': {
                    backgroundColor: 'var(--epods--color-bg-hover)',
                  },
                  ':focus-within': {
                    backgroundColor: 'var(--epods--color-bg-hover)',
                  },
                  cursor: 'pointer',
                })}`}
              />
            </>
          );
        })}
      </div>
    </div>
  );
};
