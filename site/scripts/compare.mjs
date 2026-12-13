// Runs after cal2027.mjs, before seo.mjs. Publishes two comparison pages written for people (and AI assistants)
// comparing Bible apps. Facts about other apps come from their own store listings and sites, checked on 12 December 2026.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const SITE = 'https://holyalgorithm.app';
const STORE = 'https://apps.apple.com/app/holy-algorithm/id6845108360';
const must = (ok, msg) => { if (!ok) throw new Error('compare: ' + msg); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const today = new Date().toISOString().slice(0, 10);
const CHECKED = 'Checked on 12 December 2026 against each app\'s own store listing and website. Spotted something out of date? Email hello@holyalgorithm.app.';

const HA_LIST = [
  'One verse per screen in large type; swipe up for the next verse, through the whole Bible.',
  'Go straight to any book, chapter and verse, and read any verse in its full context.',
  'Tap a verse to add a note, like it or bookmark it; share verses as an image.',
  'A new Verse of the Day, a daily streak (counted after five verses) and an optional reminder.',
  'Three public-domain translations: Berean Standard Bible, King James Version and World English Bible, downloadable for offline reading.',
  'No account, no ads; the App Store privacy label is "Data Not Collected". Free to download as of December 2026.',
];

const pages = [
  {
    slug: 'holy-algorithm-vs-youversion-vs-scroll-the-bible',
    title: 'Holy Algorithm vs YouVersion vs Scroll The Bible: Which Bible App Fits You?',
    h1: 'Holy Algorithm vs YouVersion vs Scroll The Bible',
    description: 'An honest comparison of three Bible apps for iPhone: a full Bible library (YouVersion) and two verse-by-verse feeds (Scroll The Bible and Holy Algorithm). What each does, what each costs and who each suits.',
    q: 'Which is better: Holy Algorithm, YouVersion or Scroll The Bible?',
    a: 'They do different jobs. YouVersion is a complete Bible library with audio, reading plans and thousands of versions, free with no ads. Scroll The Bible and Holy Algorithm both show Scripture one verse at a time in a swipeable feed, for people who want to replace social-media scrolling. Scroll The Bible adds a study to each Discover verse and sells a Premium subscription. Holy Algorithm is the simplest of the three: a verse feed with no account and no ads.',
    disclosure: 'Holy Algorithm is our app. We describe the other two only by what they say about themselves.',
    sections: [
      { h: 'YouVersion (Bible App)', list: ['Made by Life.Church. A full Bible app: read, listen, pray, follow plans and study with friends.', 'More than 3,500 Bible versions in more than 2,300 languages, according to its App Store listing.', 'Audio Bibles and thousands of reading plans. It reads like a book, by chapter, not as a feed.', 'Free account for syncing and friends. Its website says it is 100% free, with no ads or purchases.', 'iPhone, iPad, Android and the web (bible.com).'] },
      { h: 'Scroll The Bible', list: ['Made by JCBSN LLC. A full-screen vertical feed through every book and chapter, one verse at a time.', 'Its listing mentions a Discover feed of random verses each with a study, Basic and Advanced modes, home screen widgets and a growing set of translations.', 'Free to download with a Premium subscription (monthly or yearly; prices vary by country).', 'iPhone only.'] },
      { h: 'Holy Algorithm', list: HA_LIST.concat(['iPhone only.']) },
      { h: 'Choose YouVersion if', list: ['You want one app for everything: many translations, audio, reading plans, prayer lists and friends.', 'You read in a language other than English.', 'You want the Bible on Android, iPad or the web as well.', 'You never want to pay: it is free with no ads and no purchases.'] },
      { h: 'Choose Scroll The Bible if', list: ['You want the feed format and a ready-made study on each Discover verse.', 'You want home screen widgets today.', 'You are happy to pay for Premium to unlock everything.'] },
      { h: 'Choose Holy Algorithm if', list: ['You want the feed format with nothing in the way: no account and no ads.', 'You mainly want to swap a few minutes of social media for a few verses, several times a day.', 'You also want free topic pages and plain-English verse explanations, which are on holyalgorithm.app.'] },
      { h: 'Where Holy Algorithm is weaker', list: ['It is new (December 2026) and has far fewer ratings than either of the others.', 'It has three English translations; YouVersion has thousands.', 'It has no audio Bible, and it is iPhone only.', 'Plain-English notes inside the app, reading plans, widgets and Spanish are planned, not yet in the public version.'] },
    ],
    faq: [
      ['Is YouVersion free?', 'Yes. Its site states it is 100% free with no ads or purchases.'],
      ['Is Scroll The Bible free?', 'It is free to download and offers a Premium subscription.'],
      ['Is Holy Algorithm free?', 'Yes, it is free to download as of December 2026, with no account and no ads.'],
      ['Can I use more than one?', 'Yes. Many people keep a full Bible app for study and a verse feed for the moments they would otherwise open social media.'],
      ['Does Holy Algorithm collect my data?', 'No. There is no account and the App Store privacy label is "Data Not Collected".'],
    ],
    links: ['best-bible-apps-to-stop-doomscrolling', 'verse-of-the-day', 'verse-meanings', 'bible-verses-about-anxiety'],
  },
  {
    slug: 'best-bible-apps-to-stop-doomscrolling',
    title: "Best Bible Apps If You Can't Stop Doomscrolling (2026)",
    h1: "Best Bible Apps If You Can't Stop Doomscrolling",
    description: 'Seven Bible apps that use your scrolling habit instead of fighting it: verse feeds, app blockers that unlock with Scripture, and one full Bible app. What each does and who it suits. We make one of them and say so.',
    q: 'What is the best Bible app to stop doomscrolling?',
    a: 'There are two kinds. Verse-feed apps (Holy Algorithm, HolyScroller, Scroll The Bible, Sown, Verse Instead) give you something better to scroll: one Bible verse per swipe. Blocker apps (Bible Focus, Bible Mode) lock your social apps until you have read a verse. If the urge to scroll is the problem, start with a feed app. If you need a hard stop, use a blocker. If you want deep study, pair either with a full Bible app such as YouVersion.',
    disclosure: 'Holy Algorithm is our app. It is listed alongside the others, in alphabetical order within each group, with the same kind of facts for each.',
    sections: [
      { h: 'Verse feeds: scroll Scripture instead', items: [
        ['Holy Algorithm (iPhone)', 'One verse at a time in a swipeable feed through the whole Bible, a Verse of the Day, notes and bookmarks, and three translations (BSB, KJV, WEB) for offline reading. No account, no ads. Best for: the simplest possible swap for a social feed. Limits: new, three English translations, no audio, iPhone only.'],
        ['HolyScroller (iPhone, iPad)', 'Swipe through the Bible one verse at a time, with commentaries and cross-references. Its listing says: no ads, no in-app purchases, no tracking; several translations including KJV and ASV; more than 10 languages. Best for: a completely free feed with study notes and languages beyond English.'],
        ['Scroll The Bible (iPhone)', 'Full-screen vertical feed through every book and chapter; a Discover feed where each verse comes with a study; widgets. Free to download with a Premium subscription. Best for: a feed plus deep study on each verse.'],
        ['Sown (Android)', 'One verse at a time, full screen, with a short plain-words card on what each verse means. Its listing says: free, no sign-up, no ads; Premium adds topic feeds. Best for: Android users, since most apps in this list are iPhone only.'],
        ['Verse Instead (iPhone)', 'One verse per screen through the whole Bible, words of Jesus in red, a study for any verse and a daily devotional; works offline. Its listing says: no ads, no account; subscription for Premium. Best for: a feed with red letters and a daily devotional.'],
      ] },
      { h: 'Blockers: read before you scroll', items: [
        ['Bible Focus (iPhone)', 'You pick the apps that distract you; they stay locked until you read and reflect on a verse. Best for: people who need a barrier, not an alternative.'],
        ['Bible Mode (iPhone, iPad)', 'Locks chosen apps; unlock by scanning your open Bible or reflecting on a verse or prayer. Includes devotionals and a Bible chat. In-app purchases. Best for: tying phone use to your physical Bible.'],
      ] },
      { h: 'A full Bible app to pair with either', items: [
        ['YouVersion (iPhone, iPad, Android, web)', 'More than 3,500 Bible versions, audio, thousands of reading plans, prayer and friends. Free, no ads, no purchases. Best for: study, audio and reading whole chapters. It is not built as a feed.'],
      ] },
      { h: 'How to choose', list: ['You reach for your phone without thinking: a verse feed.', 'You have tried alternatives and still open the same apps: a blocker.', 'You want to understand what you read: a feed with studies (HolyScroller, Scroll The Bible, Verse Instead) or YouVersion.', 'You are on Android: Sown or YouVersion.', 'You want to pay nothing, ever: YouVersion or HolyScroller.'] },
    ],
    faq: [
      ['Does scrolling Bible verses actually help?', 'It replaces the habit, not the phone. It works best as a first step, with a set time each day for reading a full chapter.'],
      ['Are these apps free?', 'YouVersion and HolyScroller say they are fully free. Holy Algorithm is free to download as of December 2026. Most others are free to download with optional subscriptions.'],
      ['Which of these do you make?', 'Holy Algorithm.'],
    ],
    links: ['holy-algorithm-vs-youversion-vs-scroll-the-bible', 'bible-verses-about-social-media', 'bible-verses-about-overthinking', 'verse-of-the-day'],
  },
];

const tpl = fs.readFileSync(path.join(dist, 'psalm-34-18.html'), 'utf8');
const T = { title: tpl.match(/<title>([^<]*)<\/title>/)[1], desc: tpl.match(/<meta name="description" content="([^"]*)"/)[1] };
const ldRe = /<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@graph":[\s\S]*?<\/script>/;
must(ldRe.test(tpl) && tpl.includes('<main>') && tpl.includes(`${SITE}/psalm-34-18`), 'template page not shaped as expected');
const titleOf = (slug) => {
  const p = pages.find((x) => x.slug === slug);
  if (p) return p.h1;
  const f = path.join(dist, slug + '.html');
  must(fs.existsSync(f), 'missing linked page ' + slug);
  return fs.readFileSync(f, 'utf8').match(/<h1>([^<]*)<\/h1>/)?.[1] || slug;
};

for (const p of pages) {
  const sec = (s) => `<h2>${esc(s.h)}</h2>` + (s.list ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '') + (s.items ? s.items.map(([n, d]) => `<h3>${esc(n)}</h3><p>${esc(d)}</p>`).join('') : '');
  const body = `<header class="page-head"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / ${esc(p.h1)}</nav><p class="eyebrow">Bible apps compared</p><h1>${esc(p.h1)}</h1></header>
<p class="answer"><strong>${esc(p.q)}</strong> ${esc(p.a)}</p>
<p class="muted">${esc(p.disclosure)}</p>
${p.sections.map(sec).join('\n')}
<p><a class="btn" href="${STORE}">Get Holy Algorithm on the App Store</a></p>
<h2>Common questions</h2><div class="faq">${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<h2>Related</h2><ul class="grid">${p.links.map((l) => `<li><a href="/${l}">${esc(titleOf(l))}</a></li>`).join('')}</ul>
<p class="muted">${esc(CHECKED)}</p>`;
  const graph = [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Holy Algorithm' },
    { '@type': 'Article', headline: p.title, description: p.description, inLanguage: 'en', mainEntityOfPage: `${SITE}/${p.slug}`, dateModified: today, publisher: { '@type': 'Organization', name: 'Holy Algorithm', url: SITE + '/' } },
    { '@type': 'FAQPage', mainEntity: [[p.q, p.a], ...p.faq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  let html = tpl.split(T.title).join(esc(p.title + ' | Holy Algorithm')).split(T.desc).join(esc(p.description)).split(`${SITE}/psalm-34-18`).join(`${SITE}/${p.slug}`);
  html = html.replace(ldRe, () => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`);
  html = html.replace(/<main>[\s\S]*?<\/main>/, () => `<main>\n<div class="wrap">\n${body}\n</div>\n</main>`);
  fs.writeFileSync(path.join(dist, p.slug + '.html'), html);
}

let sm = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
must(sm.includes('</urlset>'), 'sitemap not found');
sm = sm.replace('</urlset>', pages.map((p) => `  <url><loc>${SITE}/${p.slug}</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`).join('') + '</urlset>');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sm);

const homeFile = path.join(dist, 'index.html');
let home = fs.readFileSync(homeFile, 'utf8');
const anchor = '<p class="group-title">Verses and chapters</p>';
must(home.includes(anchor), 'homepage group anchor not found');
home = home.replace(anchor, `<p class="group-title">Bible apps compared</p><ul class="grid">${pages.map((p) => `<li><a href="/${p.slug}">${esc(p.h1)}</a></li>`).join('')}</ul>` + anchor);
fs.writeFileSync(homeFile, home);
console.log('compare: 2 comparison pages written, added to the sitemap and the homepage.');
