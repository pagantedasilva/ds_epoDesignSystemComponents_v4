import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Avatar } from '..';
import { debug } from 'console';
import { overrides as customOverrides } from '../overrides';


describe('Avatar component', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar name="Avatar component"></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('AC')).toBeInTheDocument();
	});
});

describe('Avatar component with empty name', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar name=""></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('')).toBeInTheDocument();
	});
});

describe('Avatar component with one letter name', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar name="R"></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('R')).toBeInTheDocument();
	});
});

describe('Custom Style Avatar component', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar
			name={'Florinel Maierean'}
			overrides={{
				Root: {
					style: {
						backgroundColor: 'var(--epods--color-bg-primary)',
						width: '200px',
						minWidth: '200px',
						maxWidth: '400px',
						height: '200px',
						minHeight: '200px',
						maxHeight: '400px',
					},
				},
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});

describe('Costum Sized Avatar component', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar
			name={'Florinel Maierean'}
			size={'300px'}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});


describe('Custom Style with All Overrides Props Avatar component', () => {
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
							}
						},
						size: '200px'
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								size: '200px',
								background: 'var(--epods--color-bg-primary)'
							}
						},
						size: '200px',
						didImageFailToLoad: 'var(--epods--color-bg-primary)'
					}
				},
				Initials: {
					style: {
						theme: {
							fontFamily: 'serif'
						},
						size: '200px'
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});



describe('Custom 2 Style with All Overrides Props Avatar component', () => {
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
							}
						}
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								background: 'var(--epods--color-bg-primary)'
							}
						}
					}
				},
				Initials: {
					style: {
						theme: {
							avatar: {
								fontFamily: 'serif'
							}
						}
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});





describe('Custom 3 Style with All Overrides Props Avatar component', () => {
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
							}
						}
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								size: '200px',
								background: 'var(--epods--color-bg-primary)'
							}
						}
					}
				},
				Initials: {
					style: {
						theme: {
							avatar: {
								fontFamily: 'serif'
							}
						}
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});




describe('Style for Root - with theme', () => {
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
							}
						}
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);
	});
});

describe('Style for Root - with size', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar
			name={'Florinel Maierean'}
			overrides={{
				Root: {
					style: {
						size: '200px'
					}
				},
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);
	});
});

describe('Style for Root - with theme and size', () => {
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
							}
						},
						size: '200px'
					}
				},
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);
	});
});

describe('Style for Root - without theme or size', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar
			name={'Florinel Maierean'}
			overrides={{
				Root: {
					style: {
					}
				},
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});

describe('Style for Root - with theme', () => {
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
							}
						}
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								size: '200px',
								background: 'var(--epods--color-bg-primary)'
							}
						},
						size: '200px',
						didImageFailToLoad: 'var(--epods--color-bg-primary)'
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);
	});
});

describe('Style for Root - with size', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar
			name={'Florinel Maierean'}
			overrides={{
				Root: {
					style: {
						size: '200px'
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								size: '200px',
								background: 'var(--epods--color-bg-primary)'
							}
						},
						size: '200px',
						didImageFailToLoad: 'var(--epods--color-bg-primary)'
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);
	});
});

describe('Style for Root - with theme and size', () => {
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
							}
						},
						size: '200px'
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								size: '200px',
								background: 'var(--epods--color-bg-primary)'
							}
						},
						size: '200px',
						didImageFailToLoad: 'var(--epods--color-bg-primary)'
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);
	});
});

describe('Style for Root - without theme or size', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar
			name={'Florinel Maierean'}
			overrides={{
				Root: {
					style: {
					}
				},
				Avatar: {
					style: {
						theme: {
							avatar: {
								size: '200px',
								background: 'var(--epods--color-bg-primary)'
							}
						},
						size: '200px',
						didImageFailToLoad: 'var(--epods--color-bg-primary)'
					}
				}
			}}
		></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('FM')).toBeInTheDocument();
	});
});