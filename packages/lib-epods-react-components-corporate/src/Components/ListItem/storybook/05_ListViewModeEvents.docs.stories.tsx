import { Item } from '@epo/epods-react-components/lib/Components/ItemList/components/Item';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Navigation/ListItem/Lists/Views Mode',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const Events = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Report on e-GCC meeting',
      description:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.',
      image: <img src="https://picsum.photos/180/100" />,
      breadCrumbs: ['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6', 'Level 7'],
      tags: ['2021', 'Tag 2', 'Tag 3', 'Tag 4', 'Tag 5'],
      calendar: new Date('2024-12-30'),
      registration: true,
      locations: ['Location 01', 'Location 02'],
    },
    {
      title: 'Report on e-GCC meeting',
      description:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.',
      image: <img src="https://picsum.photos/180/100" />,
      breadCrumbs: ['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6', 'Level 7'],
      tags: ['2021', 'Tag 2', 'Tag 3', 'Tag 4', 'Tag 5'],
      calendar: new Date('2024-05-25'),
      registration: false,
      locations: ['Location 01', 'Location 02'],
    },
  ];

  return (
    <div className={`d-flex align-items-stretch p-relative`}>
      <div className={`border-top border-bottom`} style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                title={item.title}
                description={item.description}
                image={item.image}
                calendar={item.calendar}
                registration={item.registration}
                type={'Event'}
                locationTags={item.locations}
                breadCrumbs={item.breadCrumbs}
                tags={item.tags}
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 ${css({
                  cursor: 'pointer',
                })}`}
              />
              {index < items.length - 1 && <hr className="m-0" />}
            </>
          );
        })}
      </div>
    </div>
  );
};
