import React, { useState } from 'react';
import { ResponsiveLayout, ResponsiveLayoutProps } from './ResponsiveLayout/index';
import { Button } from '../../Components/index';

export default {
  title: 'CssTemplate/ResponsiveTemplate',
  component: ResponsiveLayout,
  argTypes: {
    headerTitle: {
      type: { name: 'string' },
      defaultValue: 'This is a title',
      description: 'Title displayed in the header of the layout.',
      control: { type: 'text' },
    },
    sideBarContent: {
      type: { name: 'object' },
      defaultValue: <p className="p-m">This is the sidebar</p>,
      description: 'Content to display in the sidebar.',
      control: { type: 'object' },
    },
    primaryContent: {
      type: { name: 'object' },
      defaultValue: <p className="p-m">This is the primary content</p>,
      description: 'Primary content to display in the main section.',
      control: { type: 'object' },
    },
    secondaryContent: {
      type: { name: 'object' },
      defaultValue: <p className="p-m">This is the secondary content</p>,
      description: 'Secondary content to display in the side section.',
      control: { type: 'object' },
    },
  },
};

const Template = () => {
  const [content, setContent] = useState<'content' | 'sideContent'>('content');

  return (
    <div>
      <ResponsiveLayout
        headerTitle="This is a title"
        sideBarContent={
          <div style={{ height: '4000px' }}>
            <p className="mt-0 ">This is the sidebar</p>
          </div>
        }
        primaryContent={
          <div style={{ height: '4000px' }}>
            <p className="mt-0 ">This is the primary content</p>
            <Button onClick={() => setContent('sideContent')}>Move to secondary content</Button>
          </div>
        }
        secondaryContent={
          <div style={{ height: '4000px' }}>
            <p className="mt-0 ">This is the secondary content</p>
            <Button onClick={() => setContent('content')}>Move to primary content</Button>
          </div>
        }
        changeContent={content}
      />
    </div>
  );
};

export const ResponsiveTemplate = Template.bind({});
ResponsiveTemplate.args = {};
