import React, { KeyboardEventHandler, ReactNode } from 'react';
import { isVisible } from 'element-is-visible';

export enum ArrowDirection {
	LeftRight,
	UpDown,
}

export type FocusManagerProps = {
	whitelistSelector?: string;
	direction?: ArrowDirection;
	includeHidden?: boolean;
	enableLooping?: boolean;
	children?: ReactNode;
};

export interface FocusManager {
	/** Moves focus to the next focusable or tabbable element in the focus scope. */
	focusNext(): HTMLElement | null;
	/** Moves focus to the previous focusable or tabbable element in the focus scope. */
	focusPrevious(): HTMLElement | null;
	focusFirst(): HTMLElement | null;
	focusLast(): HTMLElement | null;
}

const FocusContext = React.createContext<FocusManager | null>(null);

interface FocusScopeProps {
	/** The contents of the focus scope. */
	children: React.ReactNode;
	whitelistSelector?: string;
	includeHidden?: boolean;
}

function FocusScope(props: FocusScopeProps) {
	const { children, whitelistSelector, includeHidden } = props;
	const startRef = React.useRef<HTMLSpanElement>(null);
	const endRef = React.useRef<HTMLSpanElement>(null);
	const scopeRef = React.useRef<HTMLElement[]>([]);

	React.useLayoutEffect(() => {
		if (!startRef.current) return;

		// Find all rendered nodes between the sentinels and add them to the scope.
		let node = startRef.current.nextSibling;
		const nodes: HTMLElement[] = [];
		while (node && node !== endRef.current) {
			if (node instanceof HTMLElement) {
				nodes.push(node);
			 }
			node = node.nextSibling;
		}
		scopeRef.current = nodes;
	}, [children, startRef, scopeRef]);

	// Memoize the focus manager so that its identity remains stable
	const focusManager = React.useMemo(
		() => createFocusManagerForScope(scopeRef, { whitelistSelector, includeHidden }),
		[whitelistSelector, includeHidden, scopeRef]
	);

	return (
		<FocusContext.Provider value={focusManager}>
			<span hidden ref={startRef} />
			{children}
			<span hidden ref={endRef} />
		</FocusContext.Provider>
	);
}

function createFocusManagerForScope(
	scopeRef: React.RefObject<HTMLElement[]>,
	props: FocusManagerProps
): FocusManager {
	return {
		focusNext() {
			const scope = scopeRef.current;
			const node = document.activeElement;
			if (!scope || scope.length === 0 || !node) return null;

			for (const curScope of scope) {
				const walker = getFocusableTreeWalker(curScope, props);
				walker.currentNode = node;
				const nextNode = walker.nextNode() as HTMLElement;
				if (nextNode) {
					nextNode.focus();
					return nextNode;
				}
			}
			return null;
		},
		focusPrevious() {
			const scope = scopeRef.current;
			const node = document.activeElement;
			if (!scope || scope.length === 0 || !node) return null;

			const walker = getFocusableTreeWalker(scope[0], props);
			walker.currentNode = node;
			const previousNode = walker.previousNode() as HTMLElement;
			if (previousNode) previousNode.focus();
			return previousNode;
		},
		focusFirst() {
			const scope = scopeRef.current;
			const node = document.activeElement;
			if (!scope || scope.length === 0 || !node) return null;

			const walker = getFocusableTreeWalker(scope[0], props);
			walker.currentNode = node;
			let previousNode = walker.previousNode() as HTMLElement;
			if (!previousNode) return null;
			let lastPreviousNode = previousNode;
			while (previousNode) {
				lastPreviousNode = previousNode;
				previousNode = walker.previousNode() as HTMLElement;
			}
			if (lastPreviousNode) {
				lastPreviousNode.focus();
				return lastPreviousNode;
			}
			return null;
		},
		focusLast() {
			const scope = scopeRef.current;
			const node = document.activeElement;
			if (!scope || scope.length === 0 || !node) return null;

			const walker = getFocusableTreeWalker(scope[scope.length - 1], props);
			walker.currentNode = node;
			let nextNode = walker.nextNode() as HTMLElement;
			if (!nextNode) return null;
			let lastNextNode = nextNode;
			while (nextNode) {
				lastNextNode = nextNode;
				nextNode = walker.nextNode() as HTMLElement;
			}
			if (lastNextNode) {
				lastNextNode.focus();
			}
			return lastNextNode;
		},
	};
}

const focusableElements = [
	'input:not([disabled]):not([type=hidden])',
	'select:not([disabled])',
	'textarea:not([disabled])',
	'button:not([disabled])',
	'a[href]',
	'area[href]',
	'summary',
	'iframe',
	'object',
	'embed',
	'audio[controls]',
	'video[controls]',
	'[contenteditable]',
];
const FOCUSABLE_ELEMENT_SELECTOR =
	focusableElements.join(':not([hidden]),') + ',[tabindex]:not([disabled]):not([hidden])';

focusableElements.push('[tabindex]:not([tabindex="-1"]):not([disabled])');

export function getFocusableTreeWalker(root: HTMLElement, props: FocusManagerProps) {
	const selector = FOCUSABLE_ELEMENT_SELECTOR;
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
		acceptNode(node) {
			if (node === document.activeElement) return NodeFilter.FILTER_SKIP;
			if (props.whitelistSelector && !(node as HTMLElement).matches(props.whitelistSelector))
				return NodeFilter.FILTER_SKIP;
			if (!(node as HTMLElement).matches(selector)) return NodeFilter.FILTER_SKIP;
			if (props.includeHidden) return NodeFilter.FILTER_ACCEPT;
			const isNodeVisible = isVisible(node as HTMLElement);
			if (!isNodeVisible) return NodeFilter.FILTER_SKIP;
			return NodeFilter.FILTER_ACCEPT;
		},
	});
	return walker;
}

/**
 * Returns a FocusManager interface for the parent FocusScope.
 */
export function useFocusManager(): FocusManager {
  const context = React.useContext(FocusContext);
  if (!context) {
    throw new Error("useFocusManager must be used within a FocusManager");
  }
  return context;
}

interface WrappedChildProps {
	child: React.ReactElement;
	direction: ArrowDirection;
	enableLooping: boolean;
}

const WrappedChild: React.FC<WrappedChildProps> = React.memo(({ child, direction, enableLooping }) => {
	const focusManager = useFocusManager();

	const onKeyDown = React.useCallback((event: React.KeyboardEvent) => {
		switch (event.key) {
			case 'ArrowRight':
				if (direction === ArrowDirection.LeftRight) {
					event.preventDefault();
					const nextElement = focusManager.focusNext();
					if (enableLooping && !nextElement) {
						focusManager.focusFirst();
					}
				}
				break;
			case 'ArrowDown':
				if (direction === ArrowDirection.UpDown) {
					event.preventDefault();
					const nextElement = focusManager.focusNext();
					if (enableLooping && !nextElement) {
						focusManager.focusFirst();
					}
				}
				break;
			case 'ArrowLeft':
				if (direction === ArrowDirection.LeftRight) {
					event.preventDefault();
					const previousElement = focusManager.focusPrevious();
					if (enableLooping && !previousElement) {
						focusManager.focusLast();
					}
				}
				break;
			case 'ArrowUp':
				if (direction === ArrowDirection.UpDown) {
					event.preventDefault();
					const previousElement = focusManager.focusPrevious();
					if (enableLooping && !previousElement) {
						focusManager.focusLast();
					}
				}
				break;
			case 'Home':
				event.preventDefault();
				focusManager.focusFirst();
				break;
			case 'End':
				event.preventDefault();
				focusManager.focusLast();
				break;
			default:
				break;
		}
	}, [direction, enableLooping, focusManager]);

	return React.cloneElement(child, { onKeyDown });
});

export const FocusManager: React.FC<FocusManagerProps> = ({
	children,
	whitelistSelector,
	direction = ArrowDirection.LeftRight,
	includeHidden,
	enableLooping = false,
}) => {
	if (!children) {
		if (process.env.NODE_ENV === 'development') {
			throw new Error('FocusManager requires children');
		}
		return null;
	}

	return (
		<FocusScope whitelistSelector={whitelistSelector} includeHidden={includeHidden}>
			{React.Children.map(children, (child) => (
				<WrappedChild
					child={child as React.ReactElement}
					direction={direction}
					enableLooping={enableLooping}
				/>
			))}
		</FocusScope>
	);
};
