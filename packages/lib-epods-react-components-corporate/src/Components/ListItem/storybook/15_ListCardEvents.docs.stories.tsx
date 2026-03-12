import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { useStyletron } from '../../../Themes';
import { EventDate } from '../../EventDate';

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
      eventP: <EventDate variant="simple" type="date" month="JAN" date="30" className="align-self-start mr-m" />,
      locations: ['Location 01', 'Location 02'],
    },
    {
      date: '2024.03.2322',
      title: 'Headline',
      eventP: (
        <EventDate
          variant="simple"
          type="month-range"
          startMonth="JAN"
          endMonth="FEB"
          startDate="27"
          endDate="30"
          className="align-self-start mr-m"
        />
      ),
      locations: ['Location 01', 'Location 02'],
    },
  ];

  return (
    <div className="d-flex align-items-stretch p-relative">
      <div className="border-top border-bottom" style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <ListItem
              title={item.title}
              date={item.date}
              eventP={item.eventP}
              locationTags={item.locations}
              disableResponsiveness
              onKeyDown={(e) => handleKeyDown(e, index, items.length)}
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
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
