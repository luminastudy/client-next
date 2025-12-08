'use client'

import { useTranslation } from 'react-i18next'
import {
  PersonIcon,
  RocketIcon,
  CheckCircledIcon,
  TargetIcon,
} from '@radix-ui/react-icons'

/**
 * How It Works Page (SSG with client-side i18n)
 * Explains the platform's workflow to users
 */
export default function HowItWorksPage() {
  const { t } = useTranslation()

  const steps = [
    {
      icon: <PersonIcon width={32} height={32} />,
      titleKey: 'howItWorks.step1.title',
      descriptionKey: 'howItWorks.step1.description',
    },
    {
      icon: <RocketIcon width={32} height={32} />,
      titleKey: 'howItWorks.step2.title',
      descriptionKey: 'howItWorks.step2.description',
    },
    {
      icon: <CheckCircledIcon width={32} height={32} />,
      titleKey: 'howItWorks.step3.title',
      descriptionKey: 'howItWorks.step3.description',
    },
    {
      icon: <TargetIcon width={32} height={32} />,
      titleKey: 'howItWorks.step4.title',
      descriptionKey: 'howItWorks.step4.description',
    },
  ]

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          {t('howItWorks.title')}
        </h1>
        <p className="text-lg text-gray-600">{t('howItWorks.subtitle')}</p>
      </div>

      <div className="flex flex-col gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex gap-6 rounded-lg bg-white p-6 shadow-md"
          >
            <div className="flex-shrink-0 text-blue-600">{step.icon}</div>
            <div className="flex-1">
              <h2 className="mb-2 text-xl font-bold">
                {index + 1}. {t(step.titleKey)}
              </h2>
              <p className="text-gray-600">{t(step.descriptionKey)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          {t('howItWorks.cta.title')}
        </h2>
        <p className="text-gray-600">{t('howItWorks.cta.description')}</p>
      </div>
    </main>
  )
}
