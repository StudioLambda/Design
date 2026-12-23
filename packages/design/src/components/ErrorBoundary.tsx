'use client'

import {
  Component,
  useImperativeHandle,
  useRef,
  ViewTransition,
  type ComponentProps,
  type ErrorInfo,
  type ReactNode,
  type RefObject,
} from 'react'
import { RetryContext } from 'design:components/RetryContext'
import revealStyles from './Reveal.module.css'

/**
 * Props for the ErrorBoundary component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: ErrorBoundaryProps = { fallback: 'Not loaded.', children: <Article /> }
 * const view = <ErrorBoundary {...props} />
 */
export interface ErrorBoundaryProps extends ComponentProps<'div'> {
  /**
   * What to show in place of content that failed. Say what happened, and
   * put a Button with the `--retry` command in it when trying again can
   * help. It is announced to screen readers as an alert.
   *
   * @example
   * const fallback = <Button command="--retry">Try again</Button>
   * const view = <ErrorBoundary fallback={fallback}><Article /></ErrorBoundary>
   */
  readonly fallback: ReactNode

  /**
   * Called with each error that is caught, to report it. Only a client
   * component can pass it. To report every error of an app in one place,
   * use the `onCaughtError` option of the React root.
   *
   * @example
   * const view = <ErrorBoundary fallback="Not loaded." onCatch={report}><Article /></ErrorBoundary>
   */
  readonly onCatch?: (error: unknown, info: ErrorInfo) => void
}

/**
 * Props for the Catcher component.
 */
interface CatcherProps extends Pick<ErrorBoundaryProps, 'fallback' | 'onCatch' | 'children'> {
  /**
   * The element that stays in place when the content and the fallback
   * swap, and receives the focus that the swap would lose.
   */
  readonly container: RefObject<HTMLElement | null>
}

/**
 * Catches errors and swaps the content for the fallback. Only a class
 * can catch an error in React.
 */
class Catcher extends Component<CatcherProps, { readonly hasFailed: boolean }> {
  state = { hasFailed: false }

  static getDerivedStateFromError() {
    return { hasFailed: true }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    this.props.onCatch?.(error, info)
  }

  /**
   * Remembers what has focus just before the DOM changes.
   */
  getSnapshotBeforeUpdate() {
    return document.activeElement
  }

  /**
   * Moves focus to the container if the change removed the element that
   * had it. Otherwise the browser drops it on the body, and a keyboard
   * starts again from the top of the page.
   */
  componentDidUpdate(_props: CatcherProps, _state: unknown, focused: Element | null) {
    if (focused?.isConnected === false) {
      this.props.container.current?.focus({ preventScroll: true })
    }
  }

  retry = () => {
    this.setState({ hasFailed: false })
  }

  render() {
    if (!this.state.hasFailed) {
      return (
        <ViewTransition
          key="content"
          default="none"
          enter={revealStyles.enter}
          exit={revealStyles.leave}>
          {this.props.children}
        </ViewTransition>
      )
    }

    return (
      <RetryContext value={this.retry}>
        <ViewTransition
          key="fallback"
          default="none"
          enter={revealStyles.enter}
          exit={revealStyles.leave}>
          <div role="alert">{this.props.fallback}</div>
        </ViewTransition>
      </RetryContext>
    )
  }
}

/**
 * Shows a fallback when something inside it fails to render, or when an
 * action inside it rejects. The rest of the page keeps working. Errors
 * in event handlers do not reach it, as with any error boundary.
 *
 * The content and the fallback fade into each other as in Reveal, both on
 * a failure and on a new attempt. With a Reveal inside, every step is
 * animated: from the skeleton to the error, back to the skeleton, and to
 * the content. A failure in an urgent update swaps them at once.
 *
 * It renders a `div` that stays in place. When a failure or a new
 * attempt removes the element that had focus, focus moves to that `div`,
 * so a keyboard continues from there.
 *
 * It catches in the browser only. On the server, React sends the nearest
 * Suspense fallback and renders the content again in the browser, so put
 * a Suspense boundary around content that can fail there.
 *
 * A promise that was rejected stays rejected. Give the button an `action`
 * that replaces it, and the content renders again once that is done.
 *
 * @param props - Native `div` attributes, the fallback and the reporter.
 *
 * @example
 * const view = (
 *   <ErrorBoundary
 *     fallback={
 *       <Stack align="start">
 *         <Text>The article did not load.</Text>
 *         <Button command="--retry">Try again</Button>
 *       </Stack>
 *     }>
 *     <Article />
 *   </ErrorBoundary>
 * )
 */
export function ErrorBoundary({ fallback, onCatch, children, ref, ...props }: ErrorBoundaryProps) {
  const container = useRef<HTMLDivElement>(null)

  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(ref, () => container.current)

  return (
    <div tabIndex={-1} {...props} ref={container}>
      <Catcher fallback={fallback} onCatch={onCatch} container={container}>
        {children}
      </Catcher>
    </div>
  )
}
