import Layout from './Layout';
import Seo from './Seo';

export default function TextPage({ title, description, path, updated, sections }) {
  return (
    <Layout>
      <Seo title={`${title} | AgeFlow`} description={description} path={path} />
      <article className="mx-auto max-w-2xl leading-relaxed">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
        {sections.map(([heading, body]) => (
          <section key={heading} className="mt-8">
            <h2 className="text-xl font-bold text-slate-900">{heading}</h2>
            <p className="mt-2">{body}</p>
          </section>
        ))}
      </article>
    </Layout>
  );
}
