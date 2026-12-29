import Image from "next/image";
import { Header } from "@/components/header";
import { Brand } from "@/components/brand";
import { navigation } from "@/components/navigation";
import { ServiceIcon, type ServiceKind } from "@/components/service-icon";

const services: { title: string; description: string; kind: ServiceKind; id?: string }[] = [
  { title: "Кредитование бизнеса", description: "Подбор финансирования оборотного капитала, развития и инвестиционных проектов.", kind: "credit" },
  { title: "Факторинг", description: "Финансирование поставок и управление дебиторской задолженностью.", kind: "factoring" },
  { title: "Лизинг", description: "Подбор решений для приобретения оборудования, транспорта и недвижимости.", kind: "leasing" },
  { title: "Потребительские кредиты", description: "Подбор кредитных решений для личных целей и крупных покупок.", kind: "personal" },
  { title: "Частное финансирование", description: "Структурирование сделок и поиск капитала под индивидуальные задачи.", kind: "capital" },
  { title: "Проблемные активы", description: "Сопровождение покупки и продажи проблемных активов, оценка и структурирование сделок.", kind: "assets", id: "assets" },
];

const articles = [
  { category: "Управление капиталом", title: "Как бизнесу управлять оборотным капиталом", description: "Практический разбор финансовых инструментов, которые помогают поддерживать ликвидность, снижать финансовые риски и обеспечивать устойчивый рост бизнеса.", image: "/images/working-capital.webp", alt: "Стеклянный фасад современного делового здания" },
  { category: "Финансирование бизнеса", title: "Факторинг: когда он выгоднее кредита", description: "В каких ситуациях факторинг становится более эффективным инструментом, чем классическое кредитование, и как оценить его выгоду для бизнеса.", image: "/images/factoring.webp", alt: "Промышленное оборудование и манометр" },
  { category: "Активы", title: "Рынок проблемных активов", description: "Текущие тенденции, ключевые факторы и возможности рынка проблемных активов в России.", image: "/images/distressed-assets.webp", alt: "Газета с материалами о финансовых рынках" },
];

type Article = (typeof articles)[number];
function ArticlePreview({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`article-preview${featured ? " article-preview--featured" : ""}`}>
      <div className="article-image">
        <Image src={article.image} alt={article.alt} fill sizes="(max-width: 760px) 100vw, 45vw" unoptimized />
      </div>
      <p className="article-category">{article.category}</p>
      <h3>{article.title}</h3>
      <p className="article-description">{article.description}</p>
      <p className="article-status">В подготовке</p>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <Header />
      <main id="main">
        <section className="hero container-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title"><span>Финансирование.</span><span>Капитал.</span><span>Активы.</span></h1>
            <p>Финансовые решения для бизнеса<br className="desktop-break" /> и частного капитала.</p>
            <a className="button hero-cta" href="#contact">Обсудить задачу</a>
          </div>
          <div className="hero-image">
            <Image src="/images/architecture-hero.webp" alt="Современный деловой квартал со стеклянными и каменными фасадами" fill sizes="(max-width: 900px) 100vw, 55vw" unoptimized priority />
          </div>
        </section>
        <section id="services" className="section container-width" aria-labelledby="services-title">
          <h2 id="services-title" className="section-heading">Финансовые решения</h2>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service" id={service.id} key={service.kind}>
                <ServiceIcon kind={service.kind} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="analytics" className="section analytics-section container-width" aria-labelledby="analytics-title">
          <h2 id="analytics-title" className="section-heading">Аналитика</h2>
          <div className="analytics-grid">
            <ArticlePreview article={articles[0]} featured />
            <div className="analytics-secondary">
              {articles.slice(1).map((article) => <ArticlePreview article={article} key={article.title} />)}
            </div>
          </div>
        </section>
        <section id="about" className="contact-band" aria-labelledby="contact-title">
          <div id="contact" className="contact-inner container-width">
            <div>
              <h2 id="contact-title">Обсудим вашу финансовую задачу</h2>
              <p>Расскажите о целях и задачах — подберём подходящие инструменты и сопроводим сделку.</p>
            </div>
            <div className="contact-status">Форма заявки будет подключена позже</div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner container-width">
          <Brand compact />
          <nav aria-label="Навигация в подвале" className="footer-nav">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.name}</a>)}
          </nav>
          <small>© {new Date().getFullYear()} OLNOO Finance. Все права защищены.</small>
        </div>
      </footer>
    </>
  );
}
