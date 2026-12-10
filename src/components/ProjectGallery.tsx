'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface GalleryItem {
  type: 'image' | 'video'
  src: string
  alt: string
  loop?: boolean
}

// GIF 대신 쓰는 반복 영상. preload="none"이라 닫힌 모달(display:none)에서는 받지 않고,
// 화면에 보일 때만 재생한다. 동작 줄이기 설정이면 자동 재생하지 않는다.
// 컨트롤은 항상 둔다 — 5초 넘게 움직이는 콘텐츠는 멈출 수 있어야 한다(WCAG 2.2.2).
function LoopVideo({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([entry]) => {
      // 자동 재생이 막히거나(NotAllowedError) 곧바로 pause되면(AbortError) 거부된다 — 컨트롤로 직접 재생하면 된다
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <video ref={ref} src={src} muted loop playsInline controls preload="none" aria-label={alt} />
  )
}

interface ProjectGalleryProps {
  items: GalleryItem[]
  labels: { prev: string; next: string }
}

// 모달 안 미디어 뷰어. 한 장씩만 렌더하고 전환은 CSS fade
export default function ProjectGallery({ items, labels }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0)
  const current = items[index]
  const many = items.length > 1
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length)

  return (
    <figure
      className="viewer"
      onKeyDown={(e) => {
        if (!many) return
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
    >
      <div className="v-frame" key={current.src}>
        {current.type === 'video' && current.loop ? (
          <LoopVideo src={current.src} alt={current.alt} />
        ) : current.type === 'video' ? (
          <video src={current.src} controls preload="none" aria-label={current.alt} />
        ) : (
          // 닫힌 dialog는 display:none이라 lazy 이미지는 모달을 열 때 받는다
          <Image src={current.src} alt={current.alt} fill sizes="(max-width: 760px) 100vw, 720px" />
        )}
      </div>
      <figcaption className="v-bar">
        {many && (
          <button type="button" className="m-close" onClick={() => go(-1)} aria-label={labels.prev}>
            <span aria-hidden="true">←</span>
          </button>
        )}
        <span className="v-cap">
          <span className="text-fg-dim" aria-hidden={!many}>
            {index + 1}/{items.length}
          </span>{' '}
          {current.alt}
        </span>
        {many && (
          <button type="button" className="m-close" onClick={() => go(1)} aria-label={labels.next}>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </figcaption>
    </figure>
  )
}
