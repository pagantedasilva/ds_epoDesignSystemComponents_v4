import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Avatar } from '..';
import { overrides as customOverrides } from '../overrides';

// Avatar name variations

describe('Avatar name variations - with one name ("Zavatar")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name="Zavatar"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AvatarComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with initial Z', () => {
    const { container } = render(<AvatarComponent />);
    expect(container.querySelector("div[aria-label='Zavatar'][name='Zavatar']")).toBeInTheDocument();
    expect(screen.getByText('Z', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar name variations - with two names ("Avatar Component")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name="Avatar Component"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AvatarComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with initials AC', () => {
    const { container } = render(<AvatarComponent />);
    expect(container.querySelector("div[aria-label='Avatar Component'][name='Avatar Component']")).toBeInTheDocument();
    expect(screen.getByText('AC', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar name variations - with three names ("Avatar Middle Component")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name="Avatar Middle Component"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AvatarComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with initials AC', () => {
    const { container } = render(<AvatarComponent />);
    expect(
      container.querySelector("div[aria-label='Avatar Component'][name='Avatar Middle Component']")
    ).toBeInTheDocument();
    expect(screen.getByText('AC', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar name variations - with double-barrelled name ("Avatar Barrelled-Component")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name="Avatar Barrelled-Component"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AvatarComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with initials AB', () => {
    const { container } = render(<AvatarComponent />);
    expect(
      container.querySelector("div[aria-label='Avatar Barrelled-Component'][name='Avatar Barrelled-Component']")
    ).toBeInTheDocument();
    expect(screen.getByText('AB', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar name variations - name with apostrophe ("Avatar O\'Brien")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name="Avatar O'Brien"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AvatarComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with initials "AO"', () => {
    const { container } = render(<AvatarComponent />);
    expect(container.querySelector('div[aria-label="Avatar O\'Brien"][name="Avatar O\'Brien"]')).toBeInTheDocument();
    expect(screen.getByText('AO', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar name variations - with one letter name ("R")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name="R"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AvatarComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with initials R', () => {
    const { container } = render(<AvatarComponent />);
    expect(container.querySelector("div[aria-label='R'][name='R']")).toBeInTheDocument();
    expect(screen.getByText('R', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar name variations - with empty name ("")', () => {
  const AvatarComponent = wrappedWithTheme(<Avatar name=""></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered with no initials', () => {
    const { container } = render(<AvatarComponent />);
    expect(container.querySelector("div[aria-label=''][name='']")).toBeInTheDocument();
    expect(screen.getByText('', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

// Avatar Style Variations

describe('Avatar style variations - with name and size', () => {
  const expectedAttr = {
    backgroundColor: 'var(--epods--avatar-background)',
    width: 'var(--epods--avartar-x-large-size)',
    minWidth: 'var(--epods--avartar-x-large-size)',
    maxWidth: 'var(--epods--avartar-x-large-size)',
    height: 'var(--epods--avartar-x-large-size)',
    minHeight: 'var(--epods--avartar-x-large-size)',
    maxHeight: 'var(--epods--avartar-x-large-size)',
    borderBottomLeftRadius: '50%',
    borderBottomRightRadius: '50%',
    borderTopLeftRadius: '50%',
    borderTopRightRadius: '50%',
  };

  const AvatarComponent = wrappedWithTheme(<Avatar name="Florinel Maierean" size="x-large"></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered with defined attributes', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[aria-label='Florinel Maierean'][name='Florinel Maierean']");

    expect(baseComponent).toBeInTheDocument();
    expect(screen.getByText('FM', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();

    expect(baseComponent).toHaveStyle('background-color: ' + expectedAttr.backgroundColor);
    expect(baseComponent).toHaveStyle('width: ' + expectedAttr.width);
    expect(baseComponent).toHaveStyle('min-width: ' + expectedAttr.minWidth);
    expect(baseComponent).toHaveStyle('max-width: ' + expectedAttr.maxWidth);
    expect(baseComponent).toHaveStyle('height: ' + expectedAttr.height);
    expect(baseComponent).toHaveStyle('min-height: ' + expectedAttr.minHeight);
    expect(baseComponent).toHaveStyle('max-height: ' + expectedAttr.maxHeight);
    expect(baseComponent).toHaveStyle('border-bottom-left-radius: ' + expectedAttr.borderBottomLeftRadius);
    expect(baseComponent).toHaveStyle('border-bottom-right-radius: ' + expectedAttr.borderBottomRightRadius);
    expect(baseComponent).toHaveStyle('border-top-right-radius: ' + expectedAttr.borderTopRightRadius);
    expect(baseComponent).toHaveStyle('border-top-left-radius: ' + expectedAttr.borderTopLeftRadius);
  });
});

describe('Avatar style variations - with name, size and src', () => {
  const expectedAttr = {
    backgroundColor: 'var(--epods--avatar-background)',
    width: '200px',
    minWidth: '200px',
    maxWidth: '200px',
    height: '200px',
    minHeight: '200px',
    maxHeight: '200px',
    borderBottomLeftRadius: '50%',
    borderBottomRightRadius: '50%',
    borderTopLeftRadius: '50%',
    borderTopRightRadius: '50%',
  };

  const validSrc = 'https://picsum.photos/130';

  const AvatarComponent = wrappedWithTheme(<Avatar name={'Florinel Maierean'} size={'200px'} src={validSrc}></Avatar>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered with defined attributes', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[name='Florinel Maierean']");
    const imgComponent = container.querySelector("img[alt='Florinel Maierean']");

    expect(baseComponent).toBeInTheDocument();
    expect(imgComponent).toBeInTheDocument();

    expect(imgComponent).toHaveAttribute('src', validSrc);
    expect(baseComponent).toHaveStyle('background-color: ' + expectedAttr.backgroundColor);
    expect(baseComponent).toHaveStyle('width: ' + expectedAttr.width);
    expect(baseComponent).toHaveStyle('min-width: ' + expectedAttr.minWidth);
    expect(baseComponent).toHaveStyle('max-width: ' + expectedAttr.maxWidth);
    expect(baseComponent).toHaveStyle('height: ' + expectedAttr.height);
    expect(baseComponent).toHaveStyle('min-height: ' + expectedAttr.minHeight);
    expect(baseComponent).toHaveStyle('max-height: ' + expectedAttr.maxHeight);
    expect(baseComponent).toHaveStyle('border-bottom-left-radius: ' + expectedAttr.borderBottomLeftRadius);
    expect(baseComponent).toHaveStyle('border-bottom-right-radius: ' + expectedAttr.borderBottomRightRadius);
    expect(baseComponent).toHaveStyle('border-top-right-radius: ' + expectedAttr.borderTopRightRadius);
    expect(baseComponent).toHaveStyle('border-top-left-radius: ' + expectedAttr.borderTopLeftRadius);
  });
});

describe('Avatar style variations - overriding Root style', () => {
  const expectedAttr = {
    backgroundColor: 'var(--epods--color-bg-primary)',
    width: '200px',
    minWidth: '200px',
    maxWidth: '400px',
    height: '200px',
    minHeight: '200px',
    maxHeight: '400px',
  };

  const AvatarComponent = wrappedWithTheme(
    <Avatar
      name={'Example Avatar'}
      overrides={{
        Root: {
          style: {
            expectedAttr,
          },
        },
      }}
    ></Avatar>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered with defined attributes', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[aria-label='Example Avatar'][name='Example Avatar']");

    expect(baseComponent).toBeInTheDocument();
    expect(screen.getByText('EA', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
    expect(baseComponent).toHaveStyle('background-color: ' + expectedAttr.backgroundColor);
    expect(baseComponent).toHaveStyle('border-bottom-left-radius: 50%');
    expect(baseComponent).toHaveStyle('border-bottom-right-radius: 50%');
    expect(baseComponent).toHaveStyle('border-top-right-radius: 50%');
    expect(baseComponent).toHaveStyle('border-top-left-radius: 50%');
  });
});

describe('Avatar style variations - overriding Root, Avatar and Initials style', () => {
  const AvatarComponent = wrappedWithTheme(
    <Avatar
      name={'Florinel Maierean'}
      overrides={{
        Root: {
          style: {
            theme: {
              avatar: {
                background: 'var(--epods--color-bg-primary)',
                size: '200px',
              },
            },
            size: '200px',
          },
        },
        Avatar: {
          style: {
            theme: {
              avatar: {
                size: '200px',
                background: 'var(--epods--color-bg-primary)',
              },
            },
            size: '200px',
            didImageFailToLoad: 'var(--epods--color-bg-primary)',
          },
        },
        Initials: {
          style: {
            theme: {
              fontFamily: 'serif',
            },
            size: '200px',
          },
        },
      }}
    ></Avatar>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[aria-label='Florinel Maierean'][name='Florinel Maierean']");

    expect(baseComponent).toBeInTheDocument();
    expect(screen.getByText('FM', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar style variations - overriding Root, Avatar and Initials style (without size for style)', () => {
  const AvatarComponent = wrappedWithTheme(
    <Avatar
      name={'Florinel Maierean'}
      overrides={{
        Root: {
          style: {
            theme: {
              avatar: {
                background: 'var(--epods--color-bg-primary)',
                size: '200px',
              },
            },
          },
        },
        Avatar: {
          style: {
            theme: {
              avatar: {
                background: 'var(--epods--color-bg-primary)',
              },
            },
          },
        },
        Initials: {
          style: {
            theme: {
              avatar: {
                fontFamily: 'serif',
              },
            },
          },
        },
      }}
    ></Avatar>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[aria-label='Florinel Maierean'][name='Florinel Maierean']");

    expect(baseComponent).toBeInTheDocument();
    expect(screen.getByText('FM', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar style variations - Style for Root with theme', () => {
  const AvatarComponent = wrappedWithTheme(
    <Avatar
      name={'Florinel Maierean'}
      overrides={{
        Root: {
          style: {
            theme: {
              avatar: {
                background: 'var(--epods--color-bg-primary)',
                size: '200px',
              },
            },
          },
        },
      }}
    ></Avatar>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[aria-label='Florinel Maierean'][name='Florinel Maierean']");

    expect(baseComponent).toBeInTheDocument();
    expect(screen.getByText('FM', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe('Avatar style variations - Style for Root without theme or size', () => {
  const AvatarComponent = wrappedWithTheme(
    <Avatar
      name={'Florinel Maierean'}
      overrides={{
        Root: {
          style: {},
        },
      }}
    ></Avatar>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<AvatarComponent />);
    const baseComponent = container.querySelector("div[aria-label='Florinel Maierean'][name='Florinel Maierean']");

    expect(baseComponent).toBeInTheDocument();
    expect(screen.getByText('FM', { selector: "div[aria-hidden='true']" })).toBeInTheDocument();
  });
});

// Overrides - Calling Style default functions for Root, Avatar, Initials

describe('Overrides - Calling Style default functions for Root, Avatar', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  // xtest('Root Style with size undefined', () => {
  // 	const rootExpAns = {
  // 		backgroundColor: 'var(--epods--avatar-background)',
  // 		width: '200px',
  // 		minWidth: '200px',
  // 		maxWidth: '200px',
  // 		height: '200px',
  // 		minHeight: '200px',
  // 		maxHeight: '200px',
  // 	};

  // 	const overridesCust = customOverrides({
  // 		size: undefined,
  // 		name: 'test',
  // 	});

  // 	const rootArgs = {
  // 		$theme: {
  // 			avatar: {
  // 				background: 'var(--epods--avatar-background)',
  // 				size: '200px',
  // 			},
  // 		},
  // 		$size: undefined,
  // 	};

  //const rootAns = overridesCust.Root.style(rootArgs);

  //expect(rootAns).toEqual(rootExpAns);
  // });

  xtest('Avatar Style with size and didImageFailToLoad undefined', () => {
    const avatarExpAns = {
      width: 'var(--epods--avartar-default-size)',
      minWidth: 'var(--epods--avartar-default-size)',
      maxWidth: 'var(--epods--avartar-default-size)',
      height: 'var(--epods--avartar-default-size)',
      minHeight: 'var(--epods--avartar-default-size)',
      maxHeight: 'var(--epods--avartar-default-size)',
    };

    const overridesCust = customOverrides({
      size: undefined,
      name: 'test',
    });

    const avatarArgs = {
      $theme: {
        avatar: {
          background: 'var(--epods--avatar-background)',
          size: 'var(--epods--avartar-default-size)',
        },
      },
      $size: undefined,
      $didImageFailToLoad: undefined,
    };

    const avatarAns = overridesCust.Avatar.style(avatarArgs);

    expect(avatarAns).toEqual(avatarExpAns);
  });

  test('Avatar Style with size undefined but didImageFailToLoad defined', () => {
    const avatarExpAns = {
      width: 'var(--epods--avartar-default-size)',
      minWidth: 'var(--epods--avartar-default-size)',
      maxWidth: 'var(--epods--avartar-default-size)',
      height: 'var(--epods--avartar-default-size)',
      minHeight: 'var(--epods--avartar-default-size)',
      maxHeight: 'var(--epods--avartar-default-size)',
      backgroundColor: 'var(--epods--avatar-background)',
    };

    const overridesCust = customOverrides({
      size: undefined,
      name: 'test',
    });

    const avatarArgs = {
      $theme: {
        avatar: {
          background: 'var(--epods--avatar-background)',
          size: 'var(--epods--avartar-default-size)',
        },
      },
      $size: undefined,
      $didImageFailToLoad: 'var(--epods--theme-avatar-background)',
    };

    const avatarAns = overridesCust.Avatar.style(avatarArgs);

    expect(avatarAns).toEqual(avatarExpAns);
  });
});
