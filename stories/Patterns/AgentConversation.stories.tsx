import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AgentStatus, AgentThread, ApprovalRequest, Composer, Container, Image, Message, Text, ToolCall } from '../../src/components';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';

const meta = { title: 'Patterns/Agent conversation', parameters: patternParameters('3024-3178') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Conversation({ mobile = false }: { mobile?: boolean }) {
  return (
    <AgentThread layout="dedicated" title="Assistant">
      <Message role="agent" time="09:15">
        <ToolCall name="Search the web" summary="Flats under €1,400" state="done" result="12 results" />
        <p>I found 12 flats under €1,400 that allow pets. The three cheapest are on Carrer de Verdi, Torrent de l’Olla and Carrer del Progrés.</p>
      </Message>
      <Message role="user" time="09:15">Write to the owner of the one on Carrer de Verdi and ask for a visit this week.</Message>
      <Message role="agent" time="09:15">
        <p>Here is the message. I’ll send it as soon as you allow it.</p>
        <ApprovalRequest title="Send this message to the owner?" description="The agent wants to use Email · Send. Nothing is sent until you allow it." preview="Hi, I’m interested in the flat on Carrer de Verdi. Is it still available for a visit this week?" />
      </Message>
      <AgentStatus state="approval" />
      <Composer showHint={!mobile} />
    </AgentThread>
  );
}

export const Desktop: Story = { render: () => <Conversation />, globals: desktopViewport };
export const Mobile: Story = {
  render: () => <Conversation mobile />,
  globals: mobileViewport,
  parameters: patternParameters('3025-3822'),
};
function ConversationPanel() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: open ? 'minmax(0, 1fr) 400px' : '1fr', minHeight: 600 }}>
      <Container>
        <Text as="h1" style="h4">Flats in Gràcia</Text>
        <Text style="body-2">12 results under €1,400 · pets allowed</Text>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--gap-md)' }}>
          {['Carrer de Verdi, 12', 'Torrent de l’Olla, 88', 'Carrer del Progrés, 5'].map(address => (
            <article key={address}><Image width="100%" /><Text as="h2" style="subtitle-2">{address}</Text></article>
          ))}
        </div>
      </Container>
      <AgentThread layout="panel" open={open} onClose={() => setOpen(false)}>
        <Message role="user">Which of these has a balcony?</Message>
        <ToolCall name="Search the web" summary="Looking at the listings" state="running" />
        <Message role="agent">Checking the listings on this page.</Message>
        <AgentStatus state="tool" />
        <Composer busy />
      </AgentThread>
    </div>
  );
}

export const Panel: Story = { render: () => <ConversationPanel />, globals: desktopViewport };
