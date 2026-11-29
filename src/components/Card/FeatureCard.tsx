import type { HTMLAttributeAnchorTarget } from 'react';
import { Icon, type IconName } from '../Icon';
import { Text } from '../Text';
import './Card.css';

export interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
  href?: string;
  target?: HTMLAttributeAnchorTarget;
}

export function FeatureCard({ icon, title, description, href, target }: FeatureCardProps) {
  const content = (
    <>
      <Icon className="feature-card__icon" name={icon} size={24} />
      <Text className="feature-card__title" style="h6" tone="default">{title}</Text>
      <Text className="feature-card__description" style="body-2" tone="secondary">
        {description}
      </Text>
    </>
  );

  if (href !== undefined) {
    return <a className="feature-card" href={href} target={target} rel={target === '_blank' ? 'noopener noreferrer' : undefined}>{content}</a>;
  }

  return <article className="feature-card">{content}</article>;
}
