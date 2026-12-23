/**
 * The styles of the library from its source, in place of its stylesheet
 * during development. It has those of every component, as the published
 * file does. Without them, a client component shows unstyled until its
 * script loads.
 */
import 'design:styles/index.css'

import.meta.glob('design:components/*.module.css', { eager: true })
