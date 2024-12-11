import React from 'react';
import { StyleObject, useStyletron } from '../../../Themes';

export default {
  title: 'Foundations/Typography/Headings',
  args: {
    story: 'prod',
  },
};

const marginBoxStyles = (heading, smallValue, largeValue = smallValue) => {
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '33px',
    height: `var(--epods--margin-bottom-${heading})`,
    // maxHeight: 'var(--epods--margin-bottom-h2)',
    backgroundColor: 'var(--epods--color-corporate-error)',
    ':after': {
      content: `"${smallValue}"`,
      display: 'block',
      fontFamily: 'var(--epods--font-base-semibold)',
      color: 'var(--epods--color-corporate-neutral-white)',
    },
    '@media screen and (min-width: 960px)': {
      ':after': {
        content: `"${largeValue}"`,
      },
    },
  } as StyleObject;
};

export const Headings = () => {
  return (
    <div>
      <div className="display-h1">Heading Level 1</div>
      <div className="display-h2">Heading Level 2</div>
      <div className="display-h3">Heading Level 3</div>
      <div className="display-h4">Heading Level 4</div>
      <div className="display-h5">Heading Level 5</div>
      <div className="display-h6">Heading Level 6</div>
    </div>
  );
};

export const MarginBottom = () => {
  const [css] = useStyletron();

  return (
    <div>
      <div>
        <div className="display-h1 m-0">Heading Level 1</div>
        <div className={`display-tiny m-0 ${css(marginBoxStyles('h1', '1.5', '3'))}`}></div>
      </div>
      <div>
        <div className="display-h2 m-0">Heading Level 2</div>
        <div className={`display-tiny m-0 ${css(marginBoxStyles('h2', '1', '1.5'))}`}></div>
      </div>
      <div>
        <div className="display-h3 m-0">Heading Level 3</div>
        <div className={`display-tiny m-0 ${css(marginBoxStyles('h3', '1', '0.75'))}`}></div>
      </div>
      <div>
        <div className="display-h4 m-0">Heading Level 4</div>
        <div className={`display-tiny m-0 ${css(marginBoxStyles('h4', '0.75'))}`}></div>
      </div>
      <div>
        <div className="display-h5 m-0">Heading Level 5</div>
        <div className={`display-tiny m-0 ${css(marginBoxStyles('h5', '0.50'))}`}></div>
      </div>
      <div>
        <div className="display-h6 m-0">Heading Level 6</div>
        <div className={`display-tiny m-0 ${css(marginBoxStyles('h6', '0.25'))}`}></div>
      </div>
    </div>
  );
};
