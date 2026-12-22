import { useCallback, useRef, useState } from 'react'
import VideoModal from './VideoModal'

/** YouTube id of "Watch our story": Timothy on why JP Muia exists. */
export const STORY_VIDEO_ID = 'pxgpPCxtQh8'
export const STORY_VIDEO_POSTER = `https://i.ytimg.com/vi/${STORY_VIDEO_ID}/hqdefault.jpg`

/**
 * Owns the open state and focus-return target for the story video modal.
 * Spread `triggerProps` on the button that opens it and render `modal` once.
 */
export function useStoryVideo() {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => setIsOpen(false), [])

  return {
    triggerProps: {
      ref: triggerRef,
      type: 'button' as const,
      'aria-haspopup': 'dialog' as const,
      onClick: () => setIsOpen(true),
    },
    modal: <VideoModal isOpen={isOpen} onClose={close} videoId={STORY_VIDEO_ID} triggerRef={triggerRef} />,
  }
}
