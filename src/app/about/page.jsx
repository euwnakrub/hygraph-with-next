import { getAboutPage } from "@/lib/action";

export default async function AboutPage() {
  const { title, content } = await getAboutPage();

  return (
    <div>
      <h1 className="page-title">{title}</h1>
      <section className="page-content">
        <div dangerouslySetInnerHTML={{ __html: content.html }}></div>
      </section>
    </div>
  );
}
