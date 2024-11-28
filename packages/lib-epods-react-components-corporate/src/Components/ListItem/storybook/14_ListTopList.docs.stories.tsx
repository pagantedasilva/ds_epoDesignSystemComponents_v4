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

export const TopList = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Headline',
      image: <img src="https://picsum.photos/100/100" />,
      description: (
        <div className="text-ellipsis-2">
          Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant
          malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus
          posuere ad quam.
        </div>
      ),
    },
    {
      title: 'Headline',
      image: <img src="https://picsum.photos/100/100" />,
      description: (
        <div className="text-ellipsis-2">
          Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant
          malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus
          posuere ad quam.
        </div>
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
                image={item.image}
                disableResponsiveness
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 px-m ${css({
                  ':hover': {
                    backgroundColor: 'var(--epods--color-bg-hover)',
                  },
                  ':focus-within': {
                    backgroundColor: 'var(--epods--color-bg-hover)',
                  },
                  cursor: 'pointer',
                })}`}
                imageClassName={css({
                  aspectRatio: '1/1 !important',
                  height: '80px !important',
                })}
              />
            </>
          );
        })}
      </div>
    </div>
  );
};
