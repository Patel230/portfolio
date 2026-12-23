import { shallowRef } from 'vue'

/**
 * The page now on screen, replaced each time one mounts. On a page change that is once the old
 * page has faded out, which takes longer on a busy device, so wait for this and not for a timer.
 */
export const mountedPage = shallowRef({ path: '' })
