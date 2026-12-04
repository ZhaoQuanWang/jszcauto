import {
  ClipboardCheck,
  ReceiptText,
  Wallet,
  Container,
  Ship,
  FileCheck2,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { useLanguage } from '@/i18n/LanguageContext'

const icons: LucideIcon[] = [ClipboardCheck, ReceiptText, Wallet, Container, Ship, FileCheck2]

export function Process() {
  const { t } = useLanguage()

  return (
    <section id="process" className="bg-[#f3f7fa]/70 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          desc={t.process.desc}
        />

        <div className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-brand-700/50 to-transparent lg:block" aria-hidden="true" />

          {t.process.steps.map((step, index) => {
            const Icon = icons[index] ?? ClipboardCheck
            return (
              <article
                key={index}
                className="group relative rounded-lg border border-slate-200 bg-white/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-200/50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-brand-600/40 bg-brand-500/10 text-brand-700 transition-colors group-hover:bg-brand-500/20">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <span className="text-4xl font-black leading-none text-brand-100 transition-colors group-hover:text-gold-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{step.desc}</p>
                {index < t.process.steps.length - 1 && (
                  <span className="absolute -bottom-3 left-1/2 hidden -translate-x-1/2 text-gold-500/80 lg:block" aria-hidden="true">◆</span>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
