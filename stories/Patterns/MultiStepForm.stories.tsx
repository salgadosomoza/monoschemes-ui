import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Container, FormCheckbox, FormDate, FormInput, FormSelect, InlineNotification, Stepper, Text, Inline, Stack } from '../../src/components';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';
import './recipe-layout.css';

const meta = { title: 'Patterns/Multi-step form', parameters: patternParameters('2718-3609') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const steps = [{ label: 'Details' }, { label: 'Client' }, { label: 'Budget' }, { label: 'Review' }];

function MultiStepForm() {
  const [current, setCurrent] = useState(1);
  const [client, setClient] = useState('Mar Sala Studio');
  const [email, setEmail] = useState('mar@marsala');
  const validEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} />
      <Container className="recipe-body recipe-body--form">
        <Stack gap="lg">
          <Text style="caption" tone="secondary">Step {current + 1} of {steps.length}</Text>
          <Text as="h1" style="h3" className="recipe-page-title">New project</Text>
          <Stepper steps={steps} current={current} />
          {current === 1 && !validEmail && <InlineNotification type="error" message="Check 1 field before you continue." />}
          <Stack as="form" gap="lg" onSubmit={event => {
            event.preventDefault();
            if (current !== 1 || validEmail) setCurrent(Math.min(current + 1, steps.length - 1));
          }}>
            <Text as="h2" style="h5">{current === 1 ? 'Client details' : steps[current].label}</Text>
            {current === 1 && (
              <>
                <div className="recipe-form">
                  <FormInput label="Client name" value={client} onChange={setClient} />
                  <FormInput label="Contact email" value={email} error={!validEmail} helperText={validEmail ? undefined : 'Enter a valid email, such as name@domain.com.'} onChange={setEmail} />
                  <FormSelect label="Project type" options={[{ value: 'web', label: 'Web' }, { value: 'design', label: 'Design' }]} />
                  <FormDate label="Start date" />
                </div>
                <fieldset className="recipe-form__fieldset">
                  <legend><Text as="span" style="caption">Website languages</Text></legend>
                  <Inline>
                    <FormCheckbox label="Spanish" />
                    <FormCheckbox label="English" />
                    <FormCheckbox label="French" />
                  </Inline>
                </fieldset>
              </>
            )}
            <Inline align="end" className="recipe-actions recipe-actions--stepper">
              <Button variant="tertiary" label="Back" disabled={current === 0} onClick={() => setCurrent(Math.max(current - 1, 0))} />
              <Button variant="secondary" label="Save draft" />
              <Button type="submit" label="Continue" disabled={current === steps.length - 1} />
            </Inline>
          </Stack>
        </Stack>
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <MultiStepForm />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const Mobile: Story = { ...Desktop, globals: mobileViewport };
