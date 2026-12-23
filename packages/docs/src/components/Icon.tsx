const paths = {
  copy: 'M6.5 6.5V4a1.5 1.5 0 0 1 1.5-1.5h6A1.5 1.5 0 0 1 15.5 4v6a1.5 1.5 0 0 1-1.5 1.5h-2.5M4 6.5h6A1.5 1.5 0 0 1 11.5 8v6a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V8A1.5 1.5 0 0 1 4 6.5Z',
  done: 'm4 9.5 3.5 3.5L14 5.5',
  up: 'm5 11 4-4 4 4',
}

/**
 * Props for the Icon component.
 */
export interface IconProps {
  /**
   * Which icon to draw.
   */
  readonly name: keyof typeof paths
}

/**
 * Renders an icon in the color of the text around it. It is hidden from
 * screen readers, so the control it belongs to needs a name.
 *
 * @param props - The icon to draw.
 */
export function Icon({ name }: IconProps) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
