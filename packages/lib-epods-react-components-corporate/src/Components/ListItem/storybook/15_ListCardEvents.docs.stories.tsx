import { Item } from '@epo/epods-react-components/lib/Components/ItemList/components/Item';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { EventBadge, EventBadgeDay, EventBadgeMonth } from '../../CalendarBadge';

export default {
  title: 'Navigation/ListItem/Lists',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const CardEvents = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      date: '2024.03.2322',
      title: 'Headline',
      eventP: (
        <EventBadge className="align-self-start mr-m">
          <EventBadgeMonth>Jan</EventBadgeMonth>
          <EventBadgeDay>30</EventBadgeDay>
        </EventBadge>
      ),
      locations: ['Location 01', 'Location 02'],
    },
    {
      date: '2024.03.2322',
      title: 'Headline',
      eventP: (
        <EventBadge className="align-self-start mr-m">
          <EventBadgeMonth>Jan - Feb</EventBadgeMonth>
          <EventBadgeDay>27 - 30</EventBadgeDay>
        </EventBadge>
      ),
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
                date={item.date}
                eventP={item.eventP}
                locationTags={item.locations}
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
                  aspectRatio: '1/1',
                  height: '80px',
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
