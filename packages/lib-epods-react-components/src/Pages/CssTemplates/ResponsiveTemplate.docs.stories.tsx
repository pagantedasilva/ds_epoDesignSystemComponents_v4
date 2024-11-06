import React, { useState } from 'react';
import { ResponsiveLayout, ResponsiveLayoutProps } from './ResponsiveLayout/index';
import { Button } from '../../Components/Button';
import { Link } from '../../Components/Link';

export default {
  title: 'CssFramework/Layout/Templates',
  component: ResponsiveLayout,
  argTypes: {
    headerTitle: {
      name: 'string',
      defaultValue: 'This is a title',
      description: 'Title displayed in the header of the layout.',
      control: { type: 'text' },
    },
    sideBarContent: {
      name: 'object',
      defaultValue: <p className="p-m">This is the sidebar</p>,
      description: 'Content to display in the sidebar.',
      control: { type: 'object' },
    },
    primaryContent: {
      name: 'object',
      defaultValue: <p className="p-m">This is the primary content</p>,
      description: 'Primary content to display in the main section.',
      control: { type: 'object' },
    },
    secondaryContent: {
      name: 'object',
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
            <hr />
            <p className="text-semibold">
              Check the full code of this example in{' '}
              <Link
                target="_blank"
                href="https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components/src/Pages/CssTemplates"
              >
                GitHub
              </Link>
            </p>
          </div>
        }
        primaryContent={
          <div style={{ height: '4000px' }} className="border border-dashed border-light">
            <p className="mt-0 ">This is the primary content</p>
            <Button className="d-sm-block d-ls-none" onClick={() => setContent('sideContent')}>
              Move to secondary content
            </Button>
          </div>
        }
        secondaryContent={
          <div style={{ height: '4000px' }} className="border border-dashed border-light">
            <p className="mt-0 ">This is the secondary content</p>
            <Button className="d-sm-block d-ls-none" onClick={() => setContent('content')}>
              Move to primary content
            </Button>
          </div>
        }
        changeContent={content}
      />
    </div>
  );
};

export const ResponsiveTemplate = Template.bind({});
ResponsiveTemplate.args = {};
