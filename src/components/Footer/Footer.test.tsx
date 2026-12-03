import { render, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer, FooterColumn } from './index';
import { Link } from '../Link';

describe('Footer', () => {
  it('omits the top row and divider when the default footer has no brand or columns', () => {
    const { container } = render(<Footer legal="Legal notice" columns={null} />);

    expect(container.querySelector('.footer__top')).toBeNull();
    expect(container.querySelector('.footer__divider')).toBeNull();
    expect(container.querySelector('.footer__bottom')?.textContent).toBe('Legal notice');
  });

  it('does not render brand, columns, or divider in minimal variant', () => {
    const { container } = render(
      <Footer
        variant="minimal"
        brandName="Hidden brand"
        brandDescription="Hidden description"
        legal="Legal notice"
        columns={<FooterColumn heading="Hidden column"><Link label="Hidden link" href="#" /></FooterColumn>}
        meta={<span>Meta</span>}
      />,
    );

    expect(within(container).getByText('Legal notice')).toBeTruthy();
    expect(within(container).getByText('Meta')).toBeTruthy();
    expect(within(container).queryByText('Hidden brand')).toBeNull();
    expect(within(container).queryByText('Hidden description')).toBeNull();
    expect(within(container).queryByText('Hidden column')).toBeNull();
    expect(within(container).queryByText('Hidden link')).toBeNull();
    expect(container.querySelector('.footer__divider')).toBeNull();
  });
});
