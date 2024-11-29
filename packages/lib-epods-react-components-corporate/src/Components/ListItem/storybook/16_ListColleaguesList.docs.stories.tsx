import { Item } from '@epo/epods-react-components/lib/Components/ItemList/components/Item';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { EventBadge, EventBadgeDay, EventBadgeMonth } from '../../CalendarBadge';
import { Avatar } from '../../Avatar';

export default {
  title: 'Navigation/ListItem/Lists',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const ColleaguesList = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      description: 'Hey! I am using Design System',
      title: 'Andrew Bostock',
      image: <Avatar src="https://picsum.photos/id/433/72" size="large" />,
    },
    {
      description: 'Contact message',
      title: 'Andrew Bostock',
      image: <Avatar src="https://picsum.photos/id/433/72" size="large" />,
    },
    {
      description: <span className="text-success">Available</span>,
      title: 'Andrew Bostock',
      image: <Avatar src="https://picsum.photos/id/433/72" size="large" />,
    },
    {
      description: <span className="text-danger">In a call</span>,
      title: 'Andrew Bostock',
      image: <Avatar src="https://picsum.photos/id/433/72" size="large" />,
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
                simpleIcon={false}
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
                imageClassName={`mb-0 h-auto bg-transparent ${css({
                  aspectRatio: '1/1',
                })}`}
              />
              {index < items.length - 1 && <hr className="m-0  border-0 border-top" />}
            </>
          );
        })}
      </div>
    </div>
  );
};
