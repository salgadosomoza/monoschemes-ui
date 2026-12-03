import { Children, createContext, Fragment, useContext, type ReactNode } from 'react';
import { Divider } from '../Divider';
import { Inline } from '../Inline';
import { Stack } from '../Stack';
import { Text } from '../Text';
import './List.css';

const ShowDivider = createContext(false);

export interface ListProps {
  as?: 'ul' | 'ol';
  children: ReactNode;
}

function listRows(children: ReactNode, parentKey = ''): { key: string; row: ReactNode }[] {
  return Children.toArray(children).flatMap((row, index) => {
    const childKey = typeof row === 'object' && 'key' in row ? row.key : index;
    const key = `${parentKey}/${childKey}`;
    return typeof row === 'object' && 'type' in row && row.type === Fragment
      ? listRows((row.props as { children: ReactNode }).children, key)
      : [{ key, row }];
  });
}

export function List({ as: Element = 'ul', children }: ListProps) {
  const rows = listRows(children);
  return (
    <Element className="component-list" role="list">
      {rows.map(({ key, row }, index) => (
        <ShowDivider.Provider key={key} value={index < rows.length - 1}>
          {row}
        </ShowDivider.Provider>
      ))}
    </Element>
  );
}

export interface ListItemProps {
  title: string;
  description?: string;
  meta?: ReactNode;
  action?: ReactNode;
  href?: string;
}

export function ListItem({ title, description, meta, action, href }: ListItemProps) {
  const showDivider = useContext(ShowDivider);
  const content = (
    <Inline gap="md" justify="between" wrap={false}>
      <Stack gap="xs" className="component-list__text">
        <Text style="body-1">{title}</Text>
        {description && <Text style="body-2">{description}</Text>}
      </Stack>
      {meta != null && <Text as="div" style="body-2" align="right">{meta}</Text>}
    </Inline>
  );

  return (
    <li>
      <Inline className="component-list__row" gap="md" wrap={false}>
        {href === undefined
          ? <div className="component-list__content">{content}</div>
          : <a className="component-list__content" href={href}>{content}</a>}
        {action}
      </Inline>
      {showDivider && <Divider decorative />}
    </li>
  );
}
