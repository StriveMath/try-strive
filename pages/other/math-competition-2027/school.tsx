import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import styles from '@/styles/MathCompetitionStudents.module.css'
import schoolStyles from '@/styles/MathCompetitionSchools.module.css'
import s27 from '@/styles/MathCompetition2027.module.css'

const REGISTER_URL = 'mailto:lauren@strivemath.com?subject=Strive%20Mathematics%20Competition%20Entry&body=Dear%20Strive%20Team%2C%0D%0A%0D%0AI%20would%20like%20to%20enter%20my%20school%20to%20Strive%27s%20Mathematics%20Competition%20on%2027%20February%202027.%0D%0A%0D%0ASchool%20Name%3A%0D%0ASchool%20Contact%20Person%3A%0D%0ASchool%20Contact%20Details%3A'

const benefits = [
  ['A', 'Fully online', 'No venue, paper, or invigilation setup required. Students join from their own homes on their own devices.'],
  ['B', 'School recognition', 'Winning school and top 3 performers per school will be announced.'],
  ['C', 'School overview results', 'At Strive, we believe in celebrating growth, not just numbers. After the competition, every student receives a personalised feedback packet, an in-depth report, and a certificate to honour their hard work.'],
]

const processSteps = [
  ['Register the school', <>Confirm participation and share your school contact details via email.</>],
  ['Share student signup', <><strong>Our Part:</strong> The Strive Team will send you all the event details and materials.<br /><strong>Your Part:</strong> We ask schools to share the competition details and signup page with eligible families (Grade 4 to IB) so students can register individually.</>],
  ['Compete online', <>Students join the online competition. No venue, paper, or invigilation setup is required from the schools — Strive takes care of it all.</>],
  ['Celebrate results', <>Winners are recognised by grade and by school. Strive will reach out directly with your school&apos;s results.</>],
]

const photos = [
  ['/images/math-competition-2026/photo-online-meet-clean.png', 'Student joining the online competition on a video call'],
  ['/images/math-competition-2026/photo-worksheet-platform.png', 'Strive worksheet platform with visual math questions'],
  ['/images/math-competition-2026/photo-school-trophy.png', 'Students celebrating school competition recognition with a trophy'],
]

const competitionFacts = [
  ['Date', 'Sat 27 Feb'],
  ['Time', '10:00am SGT'],
  ['Duration', '1.5 hours'],
  ['Format', 'Fully online'],
  ['Grades', '4 to IB'],
]

const winnerPosts = [
  {
    href: 'https://www.instagram.com/p/C8L9wDWIKPl/',
    src: '/images/math-competition-2026/winner-instagram-post.png',
    alt: 'Instagram post announcing UWCSEA East as a previous Strive mathematics competition winner',
    label: 'View the winners announcement on Instagram',
  },
  {
    href: 'https://www.thechillmom.com/2024/06/uwcsea-east-wins-inter-schools-mathematics-competition-in-singapore/',
    src: '/images/math-competition-2026/winner-chill-mom-story.png',
    alt: 'The Chill Mom article about UWCSEA East winning the inter-schools mathematics competition',
    label: 'Read the winners story on The Chill Mom',
  },
]

export default function MathCompetitionSchool2027() {
  return (
    <>
      <Head>
        <title>School Signup · 2027 Strive Math Competition</title>
        <meta
          name="description"
          content="Register your school for the 2027 Strive Math Competition on Saturday 27 February 2027, a fully online mathematics competition for international schools in Singapore, from Grade 4 to IB."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* Top bar (courses / Try a class) is hidden on this page only — remove `hidden` to show it again */}
      <Nav hidden />

      <main className={`${styles.page} ${schoolStyles.page} ${s27.page}`}>
        <section className={s27.heroBand}>
          <div className={s27.heroSymbols} aria-hidden="true"><span>÷</span><span>π</span><span>+</span></div>
          <div className={`${styles.hero} ${s27.hero}`}>
            <div className={styles.heroCopy}>
              <span className={s27.heroEyebrow}>Singapore-Wide Interschools</span>
              <h1 className={`${styles.heroTitle} ${s27.heroTitle}`}>
                <span className={`${styles.heroTitleLine} ${s27.heroTitleLine}`}>2027 Strive</span>
                <span className={`${styles.heroTitleLine} ${s27.heroTitleLine}`}>Math Competition</span>
              </h1>
              <p className={s27.heroLead}>A friendly interschools competition that tests mathematics mastery &amp; critical thinking through visual code &amp; innovative problems. Students, it&apos;s time to sharpen your skills, embrace problem-solving, and bring math to life through code!</p>

              <div className={schoolStyles.heroActions}>
                <a className={styles.primaryButton} href={REGISTER_URL}>Register your school →</a>
                <Link className={`${schoolStyles.studentSignupLink} ${s27.studentLink}`} href="/other/math-competition-2027/students">Are you a student? Sign up here</Link>
              </div>
            </div>

            <div className={`${styles.heroVisual} ${s27.heroVisual}`}>
              <Image
                src="/images/math-competition-2026/competition-hero-report.png"
                alt="Online math competition worksheet with a student performance report"
                width={1672}
                height={941}
                priority
              />
            </div>
          </div>

          <dl className={s27.factsRow} aria-label="Competition facts">
            {competitionFacts.map(([label, value]) => (
              <div className={s27.factCard} key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${styles.section} ${schoolStyles.aboutPanel} ${s27.afterHero}`}>
          <div className={styles.sectionHeader}>
            <div className={schoolStyles.aboutTitle}>
              <span className={styles.eyebrow}>About Strive&apos;s competitions</span>
              <h2>Simple for schools, meaningful for students.</h2>
            </div>
            <p>Strive Math is a Singapore-based math education provider that runs online competitions through its own Worksheet platform. We handle the competition setup, student experience, parent communication, and post-competition feedback so schools can focus on getting their students involved.</p>
          </div>
          <div className={schoolStyles.benefitGrid}>
            {benefits.map(([letter, title, description]) => (
              <article className={schoolStyles.card} key={title}>
                <span className={schoolStyles.cardLetter}>{letter}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${schoolStyles.processSection}`}>
          <h2>How to compete</h2>
          <table className={styles.processTable} aria-label="School competition process">
            <tbody>
              {processSteps.map(([title, description], index) => (
                <tr key={title as string}>
                  <th scope="row"><span>{index + 1}</span>{title}</th>
                  <td>{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={schoolStyles.sectionCta}>
            <a className={styles.primaryButton} href={REGISTER_URL}>Register your school</a>
          </div>
        </section>

        <section className={`${styles.section} ${styles.photoStrip} ${schoolStyles.photoSection}`} aria-label="Competition photos" tabIndex={0}>
          {photos.map(([src, alt]) => <Image src={src} alt={alt} width={1448} height={1086} key={src} />)}
        </section>

        <section className={`${styles.section} ${styles.winnersPanel} ${schoolStyles.winnersPanel}`}>
          <h2>Previous Competition Winners</h2>
          <p className={styles.winnerSubtitle}>Explore publications from Strive&apos;s Mathematics Competition previous winner!</p>
          <div className={styles.winnerPostGrid}>
            {winnerPosts.map(post => (
              <a className={styles.winnerPost} href={post.href} target="_blank" rel="noopener noreferrer" aria-label={post.label} key={post.href}>
                <Image src={post.src} alt={post.alt} width={1280} height={720} />
              </a>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.faqSection}`}>
          <h2>FAQs</h2>
          <div className={styles.faq}>
            <details><summary>Does the school need to host the competition?</summary><p>No. The competition is run fully by Strive. All the school needs to do is share the sign up details with their school community.</p></details>
            <details><summary>Which grades can take part?</summary><p>Students from Grade 4 all the way up to IB can take part. Every student sits a test matched to their grade.</p></details>
            <details><summary>Can students sign up before the school registers?</summary><p>The intended flow is school signup first, then student signup. This keeps school-level recognition clean.</p></details>
            <details><summary>What will schools receive after the competition?</summary><ul><li>In addition to the announcement of the winning school, each participating school will receive a list of their top-performing students along with a few detailed student performance reports.</li></ul></details>
            <details><summary>Do parents need to attend the talk?</summary><p>The parent talk is completely optional. Held after the competition, this session will discuss math education in the digital age, the core philosophy behind our competition design, and an overview of how the students performed.</p></details>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
