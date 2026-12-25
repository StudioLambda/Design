import { Code } from 'docs:components/Code'
import { Frame } from 'docs:components/Frame'
import { Stage, type StageProps } from 'docs:components/Stage'

/**
 * Props for the Showcase component, with those of the Stage in it.
 */
export interface ShowcaseProps extends StageProps {
  /**
   * Name of the file that the code comes from.
   */
  readonly file: string

  /**
   * The code of what is on the stage.
   */
  readonly code: string
}

/**
 * Renders something on display and its code as one card, because the two
 * belong together. The stage has the color of the page, and the code has no
 * surface of its own, since it has the color of the card.
 *
 * @param props - What to display, and its code.
 */
export function Showcase({ file, code, ...stage }: ShowcaseProps) {
  return (
    <Frame>
      <Stage {...stage} />
      <Code file={file} code={code} />
    </Frame>
  )
}
