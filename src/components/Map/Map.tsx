import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { Button } from '../Button';
import { MapCanvas } from './MapCanvas';
import './Map.css';

export type MapRatio = '16:9' | '4:3' | '1:1' | '21:9';

export interface MapProps {
  labels?: Partial<Labels['map']>;
  /** The map supplied by the chosen provider. */
  children?: ReactNode;
  /** Shape of the map viewport. */
  ratio?: MapRatio;
  /** Show provider-connected zoom controls. */
  showControls?: boolean;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  /** Provider attribution. Keep the provider's required attribution visible. */
  attribution?: ReactNode;
  /** Accessible name for this map region. */
  label: string;
}

function hasMapContent(children: ReactNode): boolean {
  return Children.toArray(children).some(child => {
    if (!isValidElement<{ children?: ReactNode }>(child) || child.type === MapCanvas) return false;
    return child.type === Fragment ? hasMapContent(child.props.children) : true;
  });
}

declare const process: { env: { NODE_ENV?: string } } | undefined;
let warnedAboutEmptyMap = false;

export function Map({
  labels,
  children,
  ratio = '16:9',
  showControls = true,
  onZoomIn,
  onZoomOut,
  attribution = undefined,
  label,
}: MapProps) {
  const copy = useLabels('map', labels);
  if (!warnedAboutEmptyMap && (
    import.meta.env?.DEV ||
    (typeof process !== 'undefined' && process.env.NODE_ENV === 'development')
  ) && !hasMapContent(children)) {
    warnedAboutEmptyMap = true;
    // eslint-disable-next-line no-console
    console.warn('Map without a marker or provider canvas');
  }

  const providerAttribution = attribution === undefined ? copy.attribution : attribution;
  return (
    <section className="map" data-ratio={ratio} role="region" aria-label={label}>
      <div className="map__canvas">{children ?? <MapCanvas />}</div>
      {showControls && (
        <div className="map__controls" aria-label={copy.controls}>
          <Button variant="secondary" size="md" iconOnly iconLeft="plus" label={copy.zoomIn} disabled={!onZoomIn} onClick={onZoomIn} />
          <Button variant="secondary" size="md" iconOnly iconLeft="minus" label={copy.zoomOut} disabled={!onZoomOut} onClick={onZoomOut} />
        </div>
      )}
      {providerAttribution !== null && <div className="map__attribution">{providerAttribution}</div>}
    </section>
  );
}
