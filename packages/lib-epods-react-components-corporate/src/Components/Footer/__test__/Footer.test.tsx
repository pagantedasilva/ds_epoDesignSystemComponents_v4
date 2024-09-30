import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Footer } from '../index';
import {
  PreFooterContainer,
  ExpandableColumn,
  ExpandableColumnItem,
  HeadingsSecondColumn,
  HeadingsSecondColumnItem,
  SoMeCombosColumn,
  SoMeCombo,
  FooterContainer,
  FooterContainerItem,
} from '../footerSubcomponents';

expect.extend(toHaveNoViolations);

describe('Footer Component', () => {
  afterEach(cleanup);

  it('renders children', () => {
    render(<Footer>Test Children</Footer>);
    const childrenElement = screen.getByText(/Test Children/i);
    expect(childrenElement).toBeInTheDocument();
  });

  it('forwards ref to the footer element', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Footer ref={ref}>Test Children</Footer>);
    expect(ref.current).not.toBeNull();
    expect(ref.current?.tagName).toBe('FOOTER');
  });

  it('renders PreFooterContainer with children', () => {
    render(
      <PreFooterContainer>
        <div>PreFooter Content</div>
      </PreFooterContainer>
    );
    const preFooterElement = screen.getByText(/PreFooter Content/i);
    expect(preFooterElement).toBeInTheDocument();
  });

  it('renders ExpandableColumn with heading and children', () => {
    render(
      <ExpandableColumn heading="Expandable Heading">
        <div>Expandable Content</div>
      </ExpandableColumn>
    );
    const headingElement = screen.getByText(/Expandable Heading/i);
    const contentElement = screen.getByText(/Expandable Content/i);
    expect(headingElement).toBeInTheDocument();
    expect(contentElement).toBeInTheDocument();
  });

  it('renders FooterContainer with children', () => {
    render(
      <FooterContainer>
        <div>Footer Container Content</div>
      </FooterContainer>
    );
    const footerContainerElement = screen.getByText(/Footer Container Content/i);
    expect(footerContainerElement).toBeInTheDocument();
  });

  it('has no a11y violations', async () => {
    const { container } = render(<Footer>Test Children</Footer>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});