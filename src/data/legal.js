import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“StelloTV”, “we”, “us”)` : 'StelloTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'StelloTV Terms of Service: Orders and Household Use',
    metaDescription: 'StelloTV terms of service for the best IPTV subscription: how orders are confirmed, how many screens each plan allows, household use, refunds and support rules.',
    description: 'The rules that apply when you use this website or take out a StelloTV subscription.',
    sections: [
      { h: '1. Scope', p: [`These terms apply to every visitor of ${domain} and to every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you receive', p: ['StelloTV provides access to an internet television service. Once your order is confirmed, we send a login that you enter into a compatible player app made by a third party. We do not create, sell or control those apps.', 'The channel and VOD line-up changes over time. If a particular channel matters to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['Orders are placed by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. The website itself takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan lets a set number of screens play at once. You can install the player on additional devices, but only that number may stream at the same moment.', 'Your login is for your own household. Passing it to people outside your home, reselling it or publishing it online is not permitted and may lead to suspension. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service unlawfully, to disrupt it, to record or redistribute streams, or to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running smoothly, but the result also depends on your internet line, your device and third-party apps, which we do not control. Uninterrupted service cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, StelloTV is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights remain untouched.'] },
      { h: '10. Updates to these terms', p: ['We may revise these terms from time to time. The date at the top of the page shows the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Send questions about these terms to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'StelloTV Privacy Policy: No Accounts or Tracking Cookies',
    metaDescription: 'StelloTV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your rights.',
    description: 'What this website and the StelloTV team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data the website collects', p: ['The website has no customer accounts and does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as IP address, browser type and requested pages so that the site can be delivered securely.'] },
      { h: '3. Cookies and local storage', p: ['We use no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If this changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We share it only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Changes', p: ['This policy may be updated. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'StelloTV Refund Policy: 5 Days for Technical Faults',
    metaDescription: 'StelloTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for your money back. Steps inside.',
    description: 'When a StelloTV subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Look before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) on request removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When refunds do not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is an internet line slower than recommended, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us a chance to fix it', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'StelloTV DMCA & Copyright Policy: Notices and Appeals',
    metaDescription: 'StelloTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat infringement is treated.',
    description: 'How rights holders can raise a copyright concern with StelloTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['StelloTV respects content owners and expects customers to do the same. We review every copyright notice and act on valid ones, which can include removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or of someone authorised to act for them', 'A description of the copyrighted work you believe was infringed', 'The material or channel concerned, described clearly enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscription of any user who infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
