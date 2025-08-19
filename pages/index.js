import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>My name is Yaslee GJ M. Guevarra, and I am 20 years old. I live in Mexico, Pampanga, and am a third-year student at the University of the Assumption taking up a Bachelor's Degree in Information Technology.

          My go-to music is OPM, especially songs by Apo Hiking Society because their music gives me peace of mind. My favorite foods are sinigang, sisig, lechon kawali, anything with cheese, and anything cooked by a Kapampangan.

          In five years, I see myself as a successful IT Business Analyst with a good career and a healthy family. In five years, I want my life to be settled, especially financially, so that I can give back for the sacrifices my parents made.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}