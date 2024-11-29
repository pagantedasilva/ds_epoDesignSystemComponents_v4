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

export const News = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      date: '2024.03.2322',
      title: 'Report on e-GCC meeting',
      likes: 5,
      description:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.',
      image: <img src="https://picsum.photos/180/100" />,
      breadCrumbs: [
        {
          label: 'Level 1',
          action: () => {
            alert('Click!');
          },
        },
        {
          label: 'Level 2',
          action: () => {
            alert('Click!');
          },
        },
        {
          label: 'Level 3',
          action: () => {
            alert('Click!');
          },
        },
        {
          label: 'Level 4',
        },
      ],
      tags: [
        {
          label: '2021',
          action: () => {
            alert('Click!');
          },
        },
        { label: 'Tag 2' },
        { label: 'Tag 3' },
        { label: 'Tag 4' },
        { label: 'Tag 5' },
      ],
    },
    {
      date: '2024.03.2322',
      title: 'Report on e-GCC meeting',
      likes: 4,
      description:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.',
      image: <img src="https://picsum.photos/180/100" />,
      breadCrumbs: [
        {
          label: 'Level 1',
          action: () => {
            alert('Click!');
          },
        },
        {
          label: 'Level 2',
          action: () => {
            alert('Click!');
          },
        },
        {
          label: 'Level 3',
          action: () => {
            alert('Click!');
          },
        },
        {
          label: 'Level 4',
        },
      ],
      tags: [
        {
          label: '2021',
          action: () => {
            alert('Click!');
          },
        },
        { label: 'Tag 2' },
        { label: 'Tag 3' },
        { label: 'Tag 4' },
        { label: 'Tag 5' },
      ],
    },
  ];

  return (
    <div className={`d-flex align-items-stretch p-relative`}>
      <div className={`border-top border-bottom`} style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                date={item.date}
                title={item.title}
                description={item.description}
                image={item.image}
                likes={item.likes}
                type={'News'}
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
              {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
            </>
          );
        })}
      </div>
    </div>
  );
};
