const library = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';

export function patternParameters(node: string) {
  return { layout: 'fullscreen', design: { type: 'figma', url: library + node } };
}

export const desktopViewport = { viewport: { value: '1440-1000', isRotated: false } };
export const mobileViewport = { viewport: { value: '375-812', isRotated: false } };

export function potteryParameters(node: string) {
  return {
    ...patternParameters(node),
    viewport: {
      options: {
        '1440-1000': { name: 'Desktop (1440px)', styles: { width: '1440px', height: '1000px' } },
        '768-1024': { name: 'Tablet (768px)', styles: { width: '768px', height: '1024px' } },
        '375-812': { name: 'Mobile (375px)', styles: { width: '375px', height: '812px' } },
      },
    },
  };
}
