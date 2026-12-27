/// <reference types="vite/client" />
import type { GoGurtApi } from '../../shared/types'

declare global {
  interface Window { gogurt: GoGurtApi }
}
