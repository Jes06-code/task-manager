import { CONFIRM_ON_DELETE } from '../config'

export function confirmAction(message) {
  if (!CONFIRM_ON_DELETE) return true
  return window.confirm(message)
}
