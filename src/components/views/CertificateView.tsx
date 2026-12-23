// Issuing certificates (/certificate/ and /certificate/zone/) and verifying them (…/verify/), in every language they
// are published in. The certificates themselves stay in English (published plan; decided 2026-10-23); their
// verification pages are translated (decided 2026-10-24).
import { Suspense } from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { CertificateTool } from '@/components/CertificateTool'
import { ZoneCertificateTool } from '@/components/ZoneCertificateTool'
import { CertificateVerifier } from '@/components/CertificateVerifier'
import { ZoneCertificateVerifier } from '@/components/ZoneCertificateVerifier'
import { PageHeader } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/CertificateView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/CertificateView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/CertificateView'
import { text as ko } from '@/i18n/pages/ko/CertificateView'
import { text as fr } from '@/i18n/pages/fr/CertificateView'
import { text as es } from '@/i18n/pages/es/CertificateView'
import { text as ja } from '@/i18n/pages/ja/CertificateView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function certificateMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/certificate/', locale) }
}

export function CertificateView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  return (
    <div className="wrap">
      <div className="no-print">
        <PageHeader tone="green" art="certificate" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.crumb }]}>
          <p className="max-w-[68ch]">
            {w.leadA}<Link href={href('/docs/certificates/')} className="tlink">{w.how}</Link>{w.leadEnd}
          </p>
          <p className="max-w-[68ch] mt-2">
            {w.journalsA}<Link href={href('/certificate/zone/')} className="tlink">{w.zoneLink}</Link>{w.journalsB}
          </p>
        </PageHeader>
      </div>
      <CertificateTool />
    </div>
  )
}

export function zoneCertificateMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.zoneTitle, description: w.zoneDescription, alternates: pageAlternates('/certificate/zone/', locale) }
}

export function ZoneCertificateView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  return (
    <div className="wrap">
      <div className="no-print">
        <PageHeader tone="green" art="certificate" locale={locale} title={w.zoneTitle} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.crumb, href: href('/certificate/') }, { label: w.zoneCrumb }]}>
          <p className="max-w-[68ch]">
            {w.zoneLead}<Link href={href('/docs/certificates/#zone-certificates')} className="tlink">{w.zoneHow}</Link>{w.leadEnd}
          </p>
        </PageHeader>
      </div>
      <Suspense fallback={null}>
        <ZoneCertificateTool />
      </Suspense>
    </div>
  )
}

export function verifyCertificateMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.verifyTitle, description: w.verifyDescription, alternates: pageAlternates('/certificate/verify/', locale) }
}

export function VerifyCertificateView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  return (
    <div className="wrap">
      <PageHeader tone="green" art="verify" locale={locale} title={w.verifyTitle} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.crumb, href: href('/certificate/') }, { label: w.verifyCrumb }]}>
        <p className="max-w-[65ch]">{w.verifyLead}</p>
      </PageHeader>
      <Suspense fallback={null}>
        <CertificateVerifier />
      </Suspense>
    </div>
  )
}

export function verifyZoneCertificateMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.zoneVerifyTitle, description: w.zoneVerifyDescription, alternates: pageAlternates('/certificate/zone/verify/', locale) }
}

export function VerifyZoneCertificateView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  return (
    <div className="wrap">
      <PageHeader tone="green" art="verify" locale={locale} title={w.zoneVerifyTitle} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.crumb, href: href('/certificate/') }, { label: w.zoneCrumb, href: href('/certificate/zone/') }, { label: w.verifyCrumb }]}>
        <p className="max-w-[65ch]">{w.zoneVerifyLead}</p>
      </PageHeader>
      <Suspense fallback={null}>
        <ZoneCertificateVerifier />
      </Suspense>
    </div>
  )
}
