import { approachSteps } from './approach'
import { principles, weddingIntro } from './about'
import { eventTypes } from './enquiry'
import { navigation } from './navigation'
import { services } from './services'
import { site } from '../config/site'

/** A heading in two parts; `accent` is shown in the lighter plum italic. */
export interface AccentTitle {
  lead: string
  accent: string
}

/**
 * English copy. Longer lists live in their own files (about.ts, services.ts…).
 * Every key here must also exist in ml.ts — TypeScript reports any that is missing.
 */
export const en = {
  tagline: site.tagline as string,
  place: {
    city: site.location.city as string,
    cityOfficial: site.location.cityOfficial as string,
    region: site.location.region as string,
  },
  whatsappMessage: 'Hello Sanskriti, I would like to talk about planning an event.',
  emailSubject: 'Event enquiry',
  common: {
    skip: 'Skip to content',
    backToTop: `${site.legalName} — back to top`,
    menu: 'Menu',
    close: 'Close',
    whatsappUs: 'WhatsApp Us',
    callUs: 'Call Us',
    call: 'Call',
  },
  navigation,
  hero: {
    name: site.name as string,
    lines: ['Your Moment.', 'Perfectly', 'Planned.'],
    caption: ['Planning', 'Design', 'Coordination'],
    intro:
      'From intimate celebrations to grand weddings, Sanskriti brings together planning, design and seamless event coordination to create celebrations worth remembering.',
    primary: 'Plan Your Event',
    secondary: 'Explore Our Services',
  },
  about: {
    ...weddingIntro,
    title: { lead: 'A temple wedding is', accent: 'more than a ceremony.' } as AccentTitle,
    focus: 'Our focus',
    /** Optional bullet points under the introduction. Used on the Malayalam page. */
    highlights: [] as string[],
    principles,
  },
  services: {
    eyebrow: 'Our Services',
    title: { lead: 'Everything your celebration needs,', accent: 'in one place.' } as AccentTitle,
    intro:
      'Choose complete wedding planning, or only the services you need — for weddings at Guruvayur and other temples across Kerala, and for events of your own.',
    featuredLabel: 'End-to-end',
    featuredLink: 'Start planning',
    individual: 'Or choose individual services',
    items: services,
  },
  approach: {
    eyebrowShort: 'Our Approach',
    eyebrow: 'Why Sanskriti · Our Approach',
    title: { lead: 'Thoughtful from the first conversation', accent: 'to the final moment.' } as AccentTitle,
    intro:
      'Every celebration is different, so our planning begins with you. This is the approach we bring to each wedding and event — four stages that keep every detail considered and every moving piece in step.',
    steps: approachSteps,
  },
  gallery: {
    eyebrow: 'Weddings & Events',
    title: { lead: 'Celebrations,', accent: 'beautifully considered.' } as AccentTitle,
    intro:
      'Ceremonies, rituals and the quiet moments in between — each shaped by its setting, its traditions and the people at its heart.',
    placeholderNote:
      'Imagery shown is for visual inspiration. Photographs from Sanskriti celebrations will be added here.',
    swipe: 'Swipe to explore',
  },
  cta: {
    title: { lead: 'Let’s Create Something', accent: 'Beautiful.' } as AccentTitle,
    intro: 'Tell us about your wedding or event, and let’s start planning a celebration that feels uniquely yours.',
  },
  contact: {
    eyebrow: 'Contact',
    title: { lead: 'Start planning', accent: 'with Sanskriti.' } as AccentTitle,
    intro:
      'Share a few details about your wedding or event — the date, the place and the kind of celebration you have in mind — and we will get back to you to talk it through.',
    whatsappValue: 'Message us directly',
    callLabel: 'Call us',
    emailLabel: 'Email',
    locationLabel: 'Location',
  },
  form: {
    title: 'Send us an enquiry',
    note: 'Your details open in WhatsApp, ready for you to review and send. Nothing is stored on this website.',
    optional: '(optional)',
    name: 'Your name',
    eventType: 'Event type',
    eventTypes,
    date: 'Date or month',
    datePlaceholder: 'e.g. January 2027',
    location: 'Location',
    locationPlaceholder: 'City or venue',
    message: 'Tell us about your celebration',
    messagePlaceholder: 'Guest count, ceremonies, the feel you have in mind…',
    submit: 'Continue on WhatsApp',
    or: 'Or',
    call: 'call us',
    email: 'email us',
    /** Labels used inside the WhatsApp message the form composes. */
    compose: {
      greeting: 'Hello Sanskriti, I would like to enquire about an event.',
      name: 'Name',
      event: 'Event',
      date: 'Date',
      location: 'Location',
    },
  },
  chooser: {
    whatsapp: { eyebrow: 'WhatsApp', title: 'Choose a number to message', action: 'Message' },
    call: { eyebrow: 'Call', title: 'Choose a number to call', action: 'Call' },
    note: 'All three numbers reach the Sanskriti team.',
  },
}

export type SiteCopy = typeof en
