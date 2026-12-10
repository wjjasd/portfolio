'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'

interface IntroVideoProps {
  /** YouTube 영상 ID (일부공개) */
  videoId: string
  title: string
  /** 파일명처럼 보이는 첫 줄 (예: intro.mp4 · 4:17) */
  label: string
  desc: string
  playLabel: string
  closeLabel: string
  youtubeLabel: string
  newTabLabel: string
}

// Hero 소개 영상. 썸네일은 작게 둬서 LCP 후보가 되지 않게 하고(ADR ③-2),
// YouTube iframe은 클릭해서 모달을 열 때만 붙인다 — 첫 로드에 외부 스크립트 0개. 닫으면 iframe을 떼어 재생도 멈춘다.
export default function IntroVideo({
  videoId,
  title,
  label,
  desc,
  playLabel,
  closeLabel,
  youtubeLabel,
  newTabLabel,
}: IntroVideoProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="intro-video"
        aria-haspopup="dialog"
        aria-label={playLabel}
        onClick={() => {
          setOpen(true)
          ref.current?.showModal()
        }}
      >
        <span className="iv-thumb">
          <Image src="/intro/fde_intro_thumb.jpg" alt="" width={192} height={108} sizes="192px" />
          <span className="iv-play" aria-hidden="true">
            ▶
          </span>
        </span>
        <span className="iv-text">
          <span className="iv-label">{label}</span>
          <span className="iv-desc">{desc}</span>
        </span>
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        className="term-dialog intro-dialog"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div className="m-head">
          <p className="m-caption">{title}</p>
          <a
            className="m-close"
            href={`https://youtu.be/${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {youtubeLabel} ↗<span className="sr-only"> {newTabLabel}</span>
          </a>
          <form method="dialog">
            <button type="submit" className="m-close" aria-label={closeLabel}>
              <span aria-hidden="true">esc ✕</span>
            </button>
          </form>
        </div>
        <div className="iv-frame">
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
      </dialog>
    </>
  )
}
