import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useAlignActionStore } from '@/entities/canvas';
import { HEADER_LEFT, HEADER_RIGHT, SliderHeader } from './SliderHeader';

vi.mock('@/shared/lib', async (importOriginal) => {
  const actual = (await importOriginal()) as object;
  return {
    ...actual,
    useIsMobile: vi.fn(() => false),
  };
});

describe('SliderHeader', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders all action icons', () => {
    render(<SliderHeader />);

    HEADER_RIGHT.forEach(({ group }) => {
      group.forEach(({ icon }) => {
        expect(icon.displayName).toBeDefined();
        expect(screen.getByTestId(icon.displayName!)).toBeInTheDocument();
      });
    });

    HEADER_LEFT.forEach(({ group }) => {
      group.forEach(({ icon }) => {
        expect(icon.displayName).toBeDefined();
        expect(screen.getByTestId(icon.displayName!)).toBeInTheDocument();
      });
    });
  });

  it('changes useAlignActionStore state on icon click', async () => {
    render(<SliderHeader />);

    const iconDisplayNames = HEADER_LEFT.map(({ group }) => {
      return group.map(({ icon }) => {
        return icon.displayName!;
      });
    });

    fireEvent.click(screen.getByTestId(iconDisplayNames[0][0])); // BringToFront

    await waitFor(() => {
      const alignmentAction = useAlignActionStore.getState().action;
      expect(alignmentAction).toEqual('BringToFront');
    });
  });
});
