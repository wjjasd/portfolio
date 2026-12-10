import type { ReactNode } from 'react'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import ImageDialog from '@/components/ImageDialog'
import IntroVideo from '@/components/IntroVideo'
import Glyph from '@/components/terminal/Glyph'
import PromptLine from '@/components/terminal/PromptLine'
import Spinner from '@/components/terminal/Spinner'
import MenuHotkeys from '@/components/terminal/MenuHotkeys'
import { reveal } from '@/components/terminal/OutputBlock'
import { CMD, SPIN_LABEL } from '@/components/terminal/commands'
import { experiences, calcTotalMonths } from '@/data/experience'

const FACTS = ['now', 'career', 'proof', 'impact', 'ops', 'cert'] as const
const STORY = ['story1', 'story2', 'story3'] as const
/** YouTube 일부공개 "개발자 양기정 소개 — 코딩 에이전트로 만들고 운영하기" (youtube-auto 생성기로 제작) */
const INTRO_VIDEO_ID = '4wsmv-hLIi0'

const richTags = {
  b: (chunks: ReactNode) => <b>{chunks}</b>,
  muted: (chunks: ReactNode) => <span className="text-fg-muted">{chunks}</span>,
  ok: (chunks: ReactNode) => <b className="text-success">{chunks}</b>,
}

export default async function Hero() {
  const t = await getTranslations('hero')
  const tTerm = await getTranslations('terminal')

  const totalMonths = calcTotalMonths(experiences)
  const career = { years: Math.floor(totalMonths / 12), months: totalMonths % 12 }

  const menu = [
    { href: '#projects', label: t('cta_projects'), external: false },
    { href: 'https://github.com/wjjasd', label: 'GitHub', external: true },
    { href: '#contact', label: t('cta_contact'), external: false },
  ]

  return (
    <section id="top" aria-labelledby="hero-name" className="pt-8 pb-12 md:pt-12 md:pb-[72px]">
      <div className="mx-auto max-w-[1040px] px-4 md:px-8">
        {/* LCP 앵커 (ADR ③-2): 애니메이션 대상 아님, 첫 페인트부터 opacity 1 */}
        <div className="rounded-lg border border-accent-line bg-surface px-5 py-6 md:p-8">
          <p className="text-sm text-fg-muted">
            <span className="text-accent">
              <Glyph name="spin-4" />
            </span>{' '}
            {tTerm('welcome')}
          </p>
          {/* 사진은 tagline보다 작게 유지 — LCP 요소가 이미지로 바뀌지 않도록 (ADR ③-2) */}
          <div className="mt-4 grid grid-cols-[80px_1fr] items-center gap-x-4 md:grid-cols-[152px_1fr] md:gap-x-8">
            <ImageDialog
              src="/profile.jpg"
              alt={t('profile_caption')}
              width={420}
              height={525}
              caption={t('profile_caption')}
              closeLabel={t('close')}
              triggerLabel={t('profile_zoom')}
              triggerClassName="avatar md:row-span-2"
              dialogClassName="max-w-[420px]"
            >
              <Image
                src="/profile.jpg"
                alt=""
                width={152}
                height={152}
                sizes="(min-width: 768px) 152px, 80px"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </ImageDialog>
            <h1 id="hero-name" className="min-w-0 leading-[1.1]">
              <span className="block text-[clamp(2.25rem,9vw,4.5rem)] font-bold tracking-[-0.02em] text-fg-strong">
                {t('name')}
              </span>
              <span className="mt-3 block text-base font-semibold tracking-[0.02em] text-accent">{t('role')}</span>
            </h1>
            <p className="col-span-2 mt-4 max-w-[34ch] text-lg leading-[1.6] text-fg md:col-span-1 md:col-start-2 md:max-w-none md:text-[1.375rem]">
              {t('tagline')}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <PromptLine cmd={CMD.hero} variant="hero" />
          <div className="facts">
            <Spinner label={SPIN_LABEL.thinking} elapsed="(1s)" start={600} cycle={600} iterations={1} intro />
            {FACTS.map((key, i) => (
              <p key={key} className="row" {...reveal(i)}>
                <span className="k">{t(`facts.${key}_k`)}</span>
                <span>{t.rich(`facts.${key}_v`, { ...richTags, ...career })}</span>
              </p>
            ))}
          </div>

          <div className="story">
            {STORY.map((key, i) => (
              <p key={key} {...reveal(FACTS.length + i)}>
                {t(key)}
              </p>
            ))}
          </div>

          <div {...reveal(FACTS.length + STORY.length)}>
            <IntroVideo
              videoId={INTRO_VIDEO_ID}
              title={t('intro.title')}
              label={t('intro.label')}
              desc={t('intro.desc')}
              playLabel={t('intro.play')}
              closeLabel={t('close')}
              youtubeLabel={t('intro.youtube')}
              newTabLabel={t('new_tab')}
            />
          </div>

          <nav className="menu" aria-label={t('menu_label')} {...reveal(FACTS.length + STORY.length + 1)}>
            <p className="menu-q">{t('menu_q')}</p>
            <ol>
              {menu.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-key={i + 1}
                    {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <span className="ptr" aria-hidden="true">
                      <Glyph name="prompt" />
                    </span>
                    <span className="num" aria-hidden="true">
                      {i + 1}.
                    </span>
                    {item.label}
                    {item.external && (
                      <>
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> {t('new_tab')}</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ol>
            <p className="menu-hint" aria-hidden="true">
              {t('menu_hint')}
            </p>
          </nav>
          <MenuHotkeys />
        </div>
      </div>
    </section>
  )
}
