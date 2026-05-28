import React from 'react';
import { BaseProvider } from 'baseui';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { CAROUSEL_TYPE } from '../../Carousel/types';
import { CarouselHero } from '../index';
import { CarouselHeroBase } from '../components/CarouselHeroBase';

/** Local wrapper so `rerender` keeps the same Styletron + theme tree (see clamp test) */
const carouselTestStyletron = new Styletron({ prefix: 'epo_' });

const CarouselTestProviders = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <StyletronProvider value={carouselTestStyletron}>
    <BaseProvider theme={Theme}>{children}</BaseProvider>
  </StyletronProvider>
);

const clickNextArrow = () => {
  const icon = screen.getByTestId('navigate_next-icon');
  const btn = icon.closest('button');
  if (!btn) throw new Error('Next card button not found');
  btn.click();
};

const clickPrevArrow = () => {
  const icon = screen.getByTestId('navigate_before-icon');
  const btn = icon.closest('button');
  if (!btn) throw new Error('Previous card button not found');
  btn.click();
};

const expectTabCurrent = (labelSnippet: RegExp, current: boolean) => {
  const nav = screen.getByTestId('epo-carousel-hero-navigator');
  const tab = within(nav).getByRole('button', { name: labelSnippet });
  expect(tab.getAttribute('aria-current')).toBe(current ? 'true' : 'false');
};

const mockCards = [
  { id: '1', label: 'Card with title one', src: () => <div>Card 1</div> },
  { id: '2', label: 'Card with title two', src: () => <div>Card 2</div> },
  { id: '3', label: 'Card with title three', src: () => <div>Card 3</div> },
  { id: '4', label: 'Card with title four', src: () => <div>Card 4</div> },
];

describe('CarouselHero component', () => {
  afterEach(() => {
    cleanup();
    jest.useRealTimers();
  });

  test('is rendered', () => {
    const CarouselHeroWithTheme = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    const { getByTestId } = render(<CarouselHeroWithTheme />);
    expect(getByTestId('epo-carousel-hero')).toMatchSnapshot();
  });

  test('uses inverted nav buttons by default', () => {
    const CarouselHeroInverted = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    const { unmount } = render(<CarouselHeroInverted />);

    const prev = screen.getByTestId('navigate_before-icon').closest('button');
    const next = screen.getByTestId('navigate_next-icon').closest('button');
    expect(prev).not.toBeNull();
    expect(next).not.toBeNull();
    expect(prev!.getAttribute('theme')).toBe('inverted');
    expect(next!.getAttribute('theme')).toBe('inverted');
    unmount();
  });

  test('uses default nav buttons; when type is default', () => {
    const CarouselHeroDefaultType = wrappedWithTheme(<CarouselHero cards={mockCards} type={CAROUSEL_TYPE.DEFAULT} />);
    render(<CarouselHeroDefaultType />);

    const prevPrimary = screen.getByTestId('navigate_before-icon').closest('button');
    const nextPrimary = screen.getByTestId('navigate_next-icon').closest('button');
    expect(prevPrimary!.getAttribute('theme')).toBe('primary');
    expect(nextPrimary!.getAttribute('theme')).toBe('primary');
  });

  test('forwards ref to the root carousel hero element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const CarouselHeroWithTheme = wrappedWithTheme(<CarouselHero ref={ref} cards={mockCards} />);
    render(<CarouselHeroWithTheme />);

    const root = ref.current;
    expect(root).not.toBeNull();
    expect(root?.dataset.testid).toBe('epo-carousel-hero');
  });
});

describe('CarouselHero autoplay', () => {
  const twoCards = mockCards.slice(0, 2);

  afterEach(() => {
    cleanup();
    jest.useRealTimers();
  });

  test('autoplay advances active card when not paused', async () => {
    jest.useFakeTimers();
    const Hero = wrappedWithTheme(<CarouselHero cards={twoCards} autoplayInterval={100} />);
    render(<Hero />);

    expectTabCurrent(/Go to card 1, Card with title one/, true);

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expectTabCurrent(/Go to card 2, Card with title two/, true);
    });
  });

  test('does not autoplay when only one card', async () => {
    jest.useFakeTimers();
    const oneCard = [mockCards[0]];
    const Hero = wrappedWithTheme(<CarouselHero cards={oneCard} autoplayInterval={100} />);
    render(<Hero />);

    await act(async () => {
      jest.advanceTimersByTime(500);
    });

    expectTabCurrent(/Go to card 1, Card with title one/, true);
  });

  test('does not advance autoplay after Stop rotation is clicked', async () => {
    jest.useFakeTimers();
    const Hero = wrappedWithTheme(<CarouselHero cards={twoCards} autoplayInterval={100} />);
    render(<Hero />);

    await act(async () => {
      screen.getByRole('button', { name: 'Stop rotation' }).click();
    });

    await act(async () => {
      jest.advanceTimersByTime(300);
    });

    expectTabCurrent(/Go to card 1, Card with title one/, true);
  });

  test('clamps active index when cards list shrinks', async () => {
    const { rerender } = render(
      <CarouselTestProviders>
        <CarouselHero cards={mockCards} />
      </CarouselTestProviders>
    );

    await act(async () => {
      within(screen.getByTestId('epo-carousel-hero-navigator'))
        .getByRole('button', { name: /Go to card 4, Card with title four/ })
        .click();
    });

    await waitFor(() => {
      expectTabCurrent(/Go to card 4, Card with title four/, true);
    });

    rerender(
      <CarouselTestProviders>
        <CarouselHero cards={twoCards} />
      </CarouselTestProviders>
    );

    await waitFor(() => {
      expectTabCurrent(/Go to card 2, Card with title two/, true);
    });
  });
});

describe('CarouselHero navigation', () => {
  afterEach(cleanup);

  test('activates card when navigator tab is clicked', async () => {
    const Hero = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    render(<Hero />);

    await act(async () => {
      within(screen.getByTestId('epo-carousel-hero-navigator'))
        .getByRole('button', { name: /Go to card 3, Card with title three/ })
        .click();
    });

    await waitFor(() => {
      expectTabCurrent(/Go to card 3, Card with title three/, true);
    });

    expect(screen.getByText('Card 3')).toBeTruthy();
  });

  test('moves to next card when next arrow is clicked', async () => {
    const Hero = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    render(<Hero />);

    expectTabCurrent(/Go to card 1, Card with title one/, true);

    await act(async () => {
      clickNextArrow();
    });

    await waitFor(() => {
      expectTabCurrent(/Go to card 2, Card with title two/, true);
    });

    expect(screen.getByText('Card 2')).toBeTruthy();
  });

  test('moves from first to last card when previous arrow is clicked (circular behaviour)', async () => {
    const Hero = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    render(<Hero />);

    await act(async () => {
      clickPrevArrow();
    });

    await waitFor(() => {
      expectTabCurrent(/Go to card 4, Card with title four/, true);
    });

    expect(screen.getByText('Card 4')).toBeTruthy();
  });

  test('moves from last to first card when next arrow is clicked (circular behaviour)', async () => {
    const Hero = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    render(<Hero />);

    await act(async () => {
      clickPrevArrow();
    });

    await waitFor(() => {
      expectTabCurrent(/Go to card 4, Card with title four/, true);
    });

    await act(async () => {
      clickNextArrow();
    });
    await waitFor(() => {
      expectTabCurrent(/Go to card 1, Card with title one/, true);
    });
    expect(screen.getByText('Card 1')).toBeTruthy();
  });
});

describe('CarouselHeroBase inactive card preload', () => {
  afterEach(cleanup);

  test('renders inactive cards inside the hidden preload layer only', () => {
    render(<CarouselHeroBase cards={mockCards} activeCard={0} animationDuration={0} />);

    const preload = screen.getByTestId('epo-carousel-hero-preload');
    expect(preload.hasAttribute('aria-hidden')).toBe(true);
    expect(preload).toHaveAttribute('inert');

    expect(within(preload).queryByText('Card 2')).not.toBeNull();
    expect(within(preload).queryByText('Card 3')).not.toBeNull();
    expect(within(preload).queryByText('Card 4')).not.toBeNull();
    expect(within(preload).queryByText('Card 1')).toBeNull();

    expect(document.body.contains(screen.getByText('Card 1'))).toBe(true);
  });

  test('moves the active card out of the preload layer when activeCard changes', () => {
    const { rerender } = render(<CarouselHeroBase cards={mockCards} activeCard={0} animationDuration={0} />);

    const preload = () => screen.getByTestId('epo-carousel-hero-preload');

    expect(within(preload()).queryByText('Card 1')).toBeNull();

    rerender(<CarouselHeroBase cards={mockCards} activeCard={1} animationDuration={0} />);

    expect(within(preload()).queryByText('Card 1')).not.toBeNull();
    expect(within(preload()).queryByText('Card 2')).toBeNull();
    expect(document.body.contains(screen.getByText('Card 2'))).toBe(true);
  });

  test('renders no preload children when there is only one card', () => {
    const oneCard = [mockCards[0]];
    render(<CarouselHeroBase cards={oneCard} activeCard={0} animationDuration={0} />);

    const preload = screen.getByTestId('epo-carousel-hero-preload');

    expect(preload.children).toHaveLength(0);
    expect(document.body.contains(screen.getByText('Card 1'))).toBe(true);
  });
});

describe('CarouselHero inactive card preload (integration)', () => {
  afterEach(cleanup);

  test('keeps inactive cards in preload while first card is active', () => {
    const Hero = wrappedWithTheme(<CarouselHero cards={mockCards} />);
    render(<Hero />);

    const preload = screen.getByTestId('epo-carousel-hero-preload');
    expect(within(preload).queryByText('Card 2')).not.toBeNull();
    expect(within(preload).queryByText('Card 1')).toBeNull();
  });
});
