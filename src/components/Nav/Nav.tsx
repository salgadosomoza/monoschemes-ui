import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import type { ReactNode } from 'react';
import { NavItem } from '../NavItem';
import './Nav.css';

export interface NavProps {
  labels?: Partial<Labels['nav']>;
  /** Any number of NavItem components or other navigation elements. */
  children?: ReactNode;
  'aria-label'?: string;
}

export function Nav({ labels, children, 'aria-label': ariaLabel }: NavProps) {
  const copy = useLabels('nav', labels);
  return (
    <nav className="nav" aria-label={ariaLabel ?? copy.nav}>
      {children ?? (
        <>
          <NavItem label="Works" href="#works" />
          <NavItem label="About" href="#about" />
          <NavItem label="Other projects" href="#other-projects" />
        </>
      )}
    </nav>
  );
}
