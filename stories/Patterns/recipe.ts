const library = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';

export function patternParameters(node: string) {
  return { layout: 'fullscreen', design: { type: 'figma', url: library + node } };
}

export const desktopViewport = { viewport: { value: '1440-1000', isRotated: false } };
export const mobileViewport = { viewport: { value: '375-812', isRotated: false } };
