import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Text.css';

export type TextStyle =
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'subtitle-1' | 'subtitle-2'
  | 'body-1' | 'body-2'
  | 'caption' | 'overline' | 'display-1' | 'display-2' | 'display-3' | 'display';
export type TextTone = 'default' | 'strong' | 'secondary' | 'muted' | 'error';
export type TextAlign = 'left' | 'center' | 'right';

export interface TextProps extends Omit<HTMLAttributes<HTMLElement>, 'style'> {
  /** Typography style mapped to Figma variants. This prop does not accept CSS styles. */
  style?: TextStyle;
  /** Content rendered inside the element. */
  children: ReactNode;
  /** Semantic text color. Defaults to default. */
  tone?: TextTone;
  /** @deprecated Use tone for semantic colors. Retained for custom CSS colors. */
  color?: string;
  /** Horizontal text alignment. Defaults to left. */
  align?: TextAlign;
  /** Fills the available width and removes the style max-width. */
  fullWidth?: boolean;
  /** HTML tag override. Defaults to the semantic tag for each style. */
  as?: ElementType;
  /** Additional class for composing the text style. */
  className?: string;
}

const DEFAULT_TAG: Record<TextStyle, ElementType> = {
  'h1':         'h1',
  'h2':         'h2',
  'h3':         'h3',
  'h4':         'h4',
  'h5':         'h5',
  'h6':         'h6',
  'subtitle-1': 'p',
  'subtitle-2': 'p',
  'body-1':     'p',
  'body-2':     'p',
  'caption':    'span',
  'overline':   'span',
  'display-1':  'span',
  'display-2':  'span',
  'display-3':  'span',
  'display':    'span',
};

// Library builds preserve NODE_ENV for the consuming app's bundler.
declare const process: { env: { NODE_ENV?: string } } | undefined;
let warnedAboutDisplayAlias = false;
let warnedAboutColor = false;

export function Text({
  style = 'body-1',
  children,
  color,
  tone,
  align = 'left',
  fullWidth = false,
  as,
  className,
  ...attributes
}: TextProps) {
  if (style === 'display' && import.meta.env?.DEV && !warnedAboutDisplayAlias) {
    warnedAboutDisplayAlias = true;
    // Keep the one-time development migration notice for the deprecated public alias.
    // eslint-disable-next-line no-console
    console.warn('Text style "display" is deprecated; use "display-1" instead.');
  }
  if (color !== undefined && !warnedAboutColor && (
    import.meta.env?.DEV ||
    (typeof process !== 'undefined' && process.env.NODE_ENV === 'development')
  )) {
    warnedAboutColor = true;
    // eslint-disable-next-line no-console
    console.warn('Text prop "color" is deprecated; use "tone" for semantic colors.');
  }

  const Tag = as ?? DEFAULT_TAG[style];

  return (
    <Tag
      {...attributes}
      className={['text', className].filter(Boolean).join(' ')}
      data-style={style}
      data-tone={tone ?? 'default'}
      data-align={align}
      data-full-width={fullWidth || undefined}
      style={tone === undefined && color ? { color } : undefined}
    >
      {children}
    </Tag>
  );
}
