import React from 'react';
import { ListItem } from '..';
import ListItemProps from '../types';

//import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/ListItem',
  component: ListItem,
  argTypes: {
    image: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    /* eventP: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    }, */
    title: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    description: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    date: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    type: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    likes: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    locationTags: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    breadCrumbs: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    registration: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    tags: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    calendar: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    arrow: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    download: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    languages: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    /* simpleIcon: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    }, */
    actionsIcon: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    },
    /* header: {
      defaultValue: true,
      control: {
        type: 'boolean',
      },
    }, */
  },
};

export const PlaygroundLite = ({ ...args }: ListItemProps) => {
  const _image = args.image ? <img src="https://picsum.photos/180/100" /> : undefined;
  const _eventP = args.eventP ? 'hola' : undefined;
  const _title = args.title ? 'Title of the item' : undefined;
  const _description = args.description
    ? 'Lorem ipsum dolor sit amet consectetur adipiscing elit pellentesque venenatis lacinia, donec massa habitant malesuada platea molestie porta mollis consequat cum suspendisse, primis taciti nisl justo vivamus faucibus posuere ad quam.'
    : undefined;
  const _date = args.date ? '12.12.2024' : undefined;
  const _type = args.type ? 'News' : undefined;
  const _likes = args.likes ? 5 : undefined;
  const _locationTags = args.locationTags ? ['Location 01', 'Location 02'] : undefined;
  const _breadCrumbs = args.breadCrumbs ? [{ label: 'Home' }, { label: 'Current' }] : undefined;
  const _registration = args.registration ? true : undefined;
  const _tags = args.tags ? [{ label: 'Tag 01' }, { label: 'Tag 02' }] : undefined;
  const _calendar = args.calendar ? new Date('2024-05-12') : undefined;
  const _arrow = args.arrow ? true : undefined;
  const _download = args.download ? true : undefined;
  const _languages = args.languages ? ['English'] : undefined;
  const _simpleIcon = args.simpleIcon ? 'warning' : undefined;
  const _actionsIcon = args.actionsIcon ? [{ icon: 'apps', action: null }] : undefined;
  const _header = args.header ? 'hola' : undefined;

  return (
    <div className="p-m">
      <ListItem
        image={_image}
        eventP={_eventP}
        title={_title}
        description={_description}
        date={_date}
        type={_type}
        likes={_likes}
        locationTags={_locationTags}
        breadCrumbs={_breadCrumbs}
        registration={_registration}
        tags={_tags}
        calendar={_calendar}
        arrow={_arrow}
        download={_download}
        languages={_languages}
        simpleIcon={_simpleIcon}
        actionsIcon={_actionsIcon}
        header={_header}
        floatingActions
      />
    </div>
  );
};
