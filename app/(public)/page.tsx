'use client'

import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import Image from 'next/image'

/**
 * Home Page (SSG with client-side i18n)
 * Landing page with hero section and feature highlights
 */
export default function HomePage() {
  const { t } = useTranslation()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center">
        <Image
          src="/icons/graduation-cap-faculty.svg"
          alt=""
          width={120}
          height={120}
          className="mx-auto mb-6"
          priority
        />
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
          {t('homeHeroTitle')}
        </h1>
        <p className="mb-8 text-lg text-gray-600 sm:text-xl">
          {t('homeHeroSubtitle')}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/community-courses/"
            className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            {t('getStarted')}
          </Link>
          <Link
            href="/how-it-works/"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            {t('learnMore')}
          </Link>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          <FeatureCard
            title={t('homeFeature1Title', { defaultValue: 'Personalized Paths' })}
            description={t('homeFeature1Description', {
              defaultValue:
                'Get customized learning roadmaps based on your goals and current knowledge.',
            })}
          />
          <FeatureCard
            title={t('homeFeature2Title', { defaultValue: 'University Courses' })}
            description={t('homeFeature2Description', {
              defaultValue:
                'Access comprehensive materials from top universities worldwide.',
            })}
          />
          <FeatureCard
            title={t('homeFeature3Title', { defaultValue: 'Track Progress' })}
            description={t('homeFeature3Description', {
              defaultValue:
                'Monitor your learning journey and celebrate your achievements.',
            })}
          />
        </div>
      </div>
    </main>
  )
}

function FeatureCard({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-gray-200 p-6 text-start">
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  )
}
