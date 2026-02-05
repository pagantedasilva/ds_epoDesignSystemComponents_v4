import React from 'react';

export default {
  title: 'CssFramework/Layout',
  parameters: {
    docs: {
      page: () => (
        <div className="">
          <Grid />
        </div>
      ),
    },
  },
};

export const Grid = () => {
  return (
    <main role="main" className="p-m w-lg-16-24 mx-auto">
      <h1 className="bd-title" id="content">
        Grid system
      </h1>
      <p className="bd-lead">
        Use our powerful mobile-first flexbox grid to build layouts of all shapes and sizes thanks to a twelve column
        system, five default responsive tiers, Sass variables and mixins, and dozens of predefined classes.
      </p>
      <p>
        For comprehensive documentation, usage guidelines, and additional examples, visit the{' '}
        <a
          href="https://designsystem.apps.epo.org/resources-and-support/getting-started/developers/css-framework/flex-grid/"
          target="_blank"
        >
          Flex grid page
        </a>{' '}
        on our DS website.
      </p>
    </main>
  );
};
