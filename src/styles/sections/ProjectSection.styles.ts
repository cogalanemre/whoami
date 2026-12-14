import { THEME_STYLE } from '@/theme/theme';

export const projectSectionStyles = {
  SECTION: {
    ...THEME_STYLE.SECTION,
  },
  CONTAINER: {
    display: 'grid',
    gridTemplateColumns: {
      xs: '1fr',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(3, minmax(0, 1fr))',
    },
    gap: 4,
  },
  ITEM: {
    minWidth: 0,
  },
  MESSAGE: {
    gridColumn: '1 / -1',
    width: '100%',
    textAlign: 'center',
  },
} as const; 