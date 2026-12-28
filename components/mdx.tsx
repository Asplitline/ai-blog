import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Children, isValidElement, type ComponentProps } from 'react';
import { HeadingCopy } from '@/components/blog/heading-copy';

function Subheading({ children, ...props }: ComponentProps<'h3'>) {
  const parts = Children.toArray(children);
  // The stock heading wraps its children in an anchor. Keep project links separate.
  if (!parts.some((part) => isValidElement<{ href?: string }>(part) && part.props.href)) {
    return <defaultMdxComponents.h3 {...props}>{children}</defaultMdxComponents.h3>;
  }

  const details = parts.at(-1);
  const rated = typeof details === 'string' && /\d(?:\.\d+)?\s*\/\s*10\b/.test(details);
  return (
    <h3 {...props} className={`group flex scroll-m-28 items-center gap-1 ${props.className ?? ''}`}>
      <span className="min-w-0">
        {rated ? <>{parts.slice(0, -1)}<span className="project-rating">{details}</span></> : children}
      </span>
      {props.id && <HeadingCopy id={props.id} />}
    </h3>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    h3: Subheading,
    ...components,
  } satisfies MDXComponents;
}
