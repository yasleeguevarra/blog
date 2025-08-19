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
        <p>My name is Yaslee GJ M. Guevarra, and I love to stay active with sports, relax by sleeping, and challenge myself by trying new things (even if I have a little doubt at first!). My go-to music is OPM, especially songs by Apo Hiking Society because their music is so easy to listen to. For food, you can't go wrong with sinigang, hot dogs, or anything that has cheese in it.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}