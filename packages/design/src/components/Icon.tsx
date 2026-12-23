/**
 * Props for the Icon component.
 */
export interface IconProps {
  /**
   * The shape, as the `d` of an SVG path on a grid of 18 by 18.
   */
  readonly path: string
}

/**
 * Renders a decorative icon in the color of the text around it. It is
 * internal: every icon of the library has this size and this stroke.
 *
 * @param props - The shape.
 *
 * @example
 * const view = <Icon path="m4.5 4.5 9 9m0-9-9 9" />
 */
export function Icon({ path }: IconProps) {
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
      <path d={path} />
    </svg>
  )
}
