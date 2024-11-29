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

export const Video = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const Video = () => {
    return (
      <div
        style={{ width: '100%' }}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <video style={{ width: '100%' }} controls>
          <source src="mov_bbb.mp4" type="video/mp4" />
          <source src="mov_bbb.ogg" type="video/ogg" />
          Your browser does not support HTML video.
        </video>
      </div>
    );
  };

  const items = [
    {
      title: 'Report on e-GCC meeting',
      description:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.',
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
      tags: [{ label: '2021' }, { label: 'Tag 2' }, { label: 'Tag 3' }, { label: 'Tag 4' }, { label: 'Tag 5' }],
      languages: ['English'],
      image: <Video />,
      floatingActions: [
        {
          icon: 'arrow_forward',
          action: () => {
            alert('click!');
          },
        },
      ],
    },
    {
      title: 'Report on e-GCC meeting',
      description:
        'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.',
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
      tags: [{ label: '2021' }, { label: 'Tag 2' }, { label: 'Tag 3' }, { label: 'Tag 4' }, { label: 'Tag 5' }],
      languages: ['English'],
      image: <Video />,
      floatingActions: [
        {
          icon: 'arrow_forward',
          action: () => {
            alert('click!');
          },
        },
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
                title={item.title}
                description={item.description}
                type={'Video'}
                languages={item.languages}
                image={item.image}
                breadCrumbs={item.breadCrumbs}
                tags={item.tags}
                actionsIcon={item.floatingActions}
                floatingActions
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 ${css({
                  cursor: 'pointer',
                })}`}
                imageClassName={css({
                  aspectRatio: '18 / 9 !important',
                })}
              />
              {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
            </>
          );
        })}
      </div>
    </div>
  );
};
