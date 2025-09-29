import React from 'react';
import { StyleObject, useStyletron } from '../../../Themes';
import { DisplayIndicator } from '../../../Utilities/';

export default {
  title: 'Foundations/Typography',
  args: {
    story: 'prod',
  },
};

const marginBoxStyles = (heading, smallValue, largeValue = smallValue) => {
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '50px',
    height: `var(--epods--margin-bottom-${heading})`,
    backgroundColor: 'var(--epods--color-corporate-error)',
    ':after': {
      content: `"${smallValue}"`,
      display: 'block',
      fontFamily: 'var(--epods--font-base)',
      fontSize: 'var(--epods--font-size-tiny)',
      color: 'var(--epods--color-corporate-neutral-white)',
    },
    '@media screen and (min-width: 992px)': {
      ':after': {
        content: `"${largeValue}"`,
      },
    },
  } as StyleObject;
};

export const Headings = () => {
  return (
    <DisplayIndicator>
      <div>
        <div className="display-h1">Heading Level 1</div>
        <div className="display-h2">Heading Level 2</div>
        <div className="display-h3">Heading Level 3</div>
        <div className="display-h4">Heading Level 4</div>
        <div className="display-h5">Heading Level 5</div>
        <div className="display-h6">Heading Level 6</div>
      </div>
    </DisplayIndicator>
  );
};

export const OtherSpecifications = () => {
  return (
    <DisplayIndicator>
      <div>
        <div className="display-lead">Lead text</div>
        <div className="display-p">Paragraph text - regular size</div>
        <div className="display-small">Paragraph text - small size</div>
        <div className="display-tiny">Paragraph text - tiny size</div>
        <div className="display-list">List - Odered and Unordered</div>
        <div className="display-card">Card text</div>
        <div className="display-link" style={{ color: '#0262CA' }}>
          Link text
        </div>
        <div className="display-c5">C5 text</div>
        <div className="display-c5s">C5s text</div>
        <div className="display-c6">C6 text</div>
      </div>
    </DisplayIndicator>
  );
};

export const MarginBottom = () => {
  const [css] = useStyletron();
  return (
    <DisplayIndicator className="d-flex">
      <div className="mx-m">
        <div>
          <div className="display-h1 m-0">Heading Level 1</div>
          <div className={`display-tiny m-0 ${css(marginBoxStyles('h1', '24px', '48px'))}`}></div>
        </div>
        <div>
          <div className="display-h2 m-0">Heading Level 2</div>
          <div className={`display-tiny m-0 ${css(marginBoxStyles('h2', '16px', '24px'))}`}></div>
        </div>
        <div>
          <div className="display-h3 m-0">Heading Level 3</div>
          <div className={`display-tiny m-0 ${css(marginBoxStyles('h3', '12px', '16px'))}`}></div>
        </div>
        <div>
          <div className="display-h4 m-0">Heading Level 4</div>
          <div className={`display-tiny m-0 ${css(marginBoxStyles('h4', '12px', '18px'))}`}></div>
        </div>
        <div>
          <div className="display-h5 m-0">Heading Level 5</div>
          <div className={`display-tiny m-0 ${css(marginBoxStyles('h5', '8px', '16px'))}`}></div>
        </div>
        <div>
          <div className="display-h6 m-0">Heading Level 6</div>
          <div className={`display-tiny m-0 ${css(marginBoxStyles('h6', '4px', '14px'))}`}></div>
        </div>
      </div>

      <div>
        <div>
          <div className="display-lead m-0">Lead text</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('lead', '24px'))}`}></div>
        </div>
        <div>
          <div className="display-p m-0">Paragraph text - regular size</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('p', '24px'))}`}></div>
        </div>
        <div>
          <div className="display-small m-0">Paragraph text - small size</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('small', '20px'))}`}></div>
        </div>
        <div>
          <div className="display-tiny m-0">Paragraph text - tiny size</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('tiny', '20px'))}`}></div>
        </div>
        <div>
          <div className="display-list m-0">List - Odered and Unordered</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('list', '8px/24px'))}`}></div>
        </div>
        <div>
          <div className="display-card m-0">Card text</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('card', '8px'))}`}></div>
        </div>
        <div className="display-link m-0" style={{ color: '#0262CA' }}>
          Link text
        </div>
        <div className={`display-tiny mb-xs ${css(marginBoxStyles('link', '24px'))}`}></div>
        <div>
          <div className="display-c5 m-0">C5 text</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('c5', '22px'))}`}></div>
        </div>
        <div>
          <div className="display-c5s m-0">C5s text</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('c5s', '20px'))}`}></div>
        </div>
        <div>
          <div className="display-c6 m-0">C6 text</div>
          <div className={`display-tiny mb-xs ${css(marginBoxStyles('c6', '18px'))}`}></div>
        </div>
      </div>
    </DisplayIndicator>
  );
};
