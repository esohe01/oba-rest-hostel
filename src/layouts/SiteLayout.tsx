import { useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { BotpressWebchat } from '../components/BotpressWebchat'

export function SiteLayout() {
  const location = useLocation()

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    if (location.hash) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const isHome = location.pathname === '/'
    const targets = isHome
      ? Array.from(document.querySelectorAll<HTMLElement>('.homepage [data-home-reveal]'))
      : Array.from(document.querySelectorAll<HTMLElement>([
        '.site-main .page-banner .eyebrow',
        '.site-main .page-banner h1',
        '.site-main .page-banner__description',
        '.site-main .section-heading > *',
        '.site-main .room-category-section__intro > *',
        '.site-main .room-category-card',
        '.site-main .room-detail__back',
        '.site-main .room-gallery__main',
        '.site-main .room-gallery__thumbs > *',
        '.site-main .room-detail__copy > *',
        '.site-main .facility-card',
        '.site-main .guest-info__details > *',
        '.site-main .faq-list > details',
        '.site-main .contact-grid__intro > *',
        '.site-main .contact-card > *',
        '.site-main .contact-followup__inner > *',
        '.site-main .page-disclaimer__inner > *',
        '.site-main .room-not-found .content-container > *',
        '.site-main .illustration-slot',
      ].join(', ')))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' })

    const delayForRole: Record<string, number> = { eyebrow: 0, headline: 65, copy: 180, image: 0, room: 0 }
    const siblingIndexes = new Map<Element, number>()
    targets.forEach((target, index) => {
      target.classList.add('scroll-reveal')
      if (isHome) {
        const role = target.dataset.homeReveal ?? 'copy'
        const itemIndex = Number(target.dataset.homeRevealIndex ?? 0)
        const delay = role === 'room' ? itemIndex * 85 : delayForRole[role] ?? (index % 4) * 70
        target.style.setProperty('--home-reveal-delay', `${delay}ms`)
      } else {
        if (target.matches('h1, h2, h3')) target.classList.add('scroll-reveal--headline')
        if (target.matches('.room-gallery__main, .illustration-slot')) target.classList.add('scroll-reveal--media')

        const parent = target.parentElement
        const siblingIndex = parent ? siblingIndexes.get(parent) ?? 0 : 0
        if (parent) siblingIndexes.set(parent, siblingIndex + 1)
        target.style.setProperty('--scroll-reveal-delay', `${Math.min(siblingIndex * 70, 210)}ms`)
      }
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" key={location.pathname} className="site-main">
        <Outlet />
      </main>
      <SiteFooter />
      <BotpressWebchat />
    </div>
  )
}
