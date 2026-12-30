import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import CatalogGrid from "@/components/sections/catalog/CatalogGrid";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="أثاث يليق ببيتك"
          script="طرابلس"
          labelLeft="أثاث طرابلس"
          labelRight="لمسات دافئة"
          marquee={[
            "دفء الخشب",
            "خطوط هادئة",
            "تصميم عصري"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/luxury-modern-living-room-with-elegant-decor-generated-by-ai_188544-21290.jpg?_wi=1"
          imageAlt="modern luxury living room"
          cta={{
            text: "تصفح الكاتالوج",
            href: "#statement"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "خامات طبيعية",
              description: "أخشاب وأقمشة مختارة بعناية.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-luxury-wooden-sofa_74190-1830.jpg",
              imageAlt: "brown wooden sofa chair"
            },
            {
              title: "تصاميم متناسقة",
              description: "قطع تكمل بعضها في كل غرفة.",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-modern-living-room-with-elegant-decor-generated-by-ai_188544-21290.jpg?_wi=2",
              imageAlt: "modern luxury living room"
            },
            {
              title: "طلب مباشر",
              description: "اختر قطعتك وتواصل معنا عبر واتساب.",
              imageSrc: "https://img.b2bpic.net/free-photo/sofa_1203-2906.jpg",
              imageAlt: "living room decor with candles"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/sofa-with-shadows-living-room_23-2148806364.jpg"
          imageAlt="Sofa with shadows in the living room"
          cta={{
            text: "تصفح الأقسام",
            href: "#statement"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="الكاتالوج"
          title="اختر حسب الغرفة بين خمسة أقسام تضم غرف نوم، صالونات، سفر، مطابخ ومكاتب"
          description="تشكيلة متكاملة لتأثيث منزلك بالكامل، تجمع بين هدوء غرف النوم، دفء الصالونات، طاولات السفر العائلية، عملية المطابخ الخشبية وتنظيم المكاتب."
        />
      </div>

      <div id="catalogue" data-webild-section="CatalogGrid" data-webild-section-id="CatalogGrid-1" data-section="catalogue">
        <CatalogGrid />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="من نحن"
          label="معرض أثاث منزلي في طرابلس"
          placeTitle="أثاث طرابلس"
          description="في أثاث طرابلس، نقدم تشكيلة من الأثاث المنزلي في طرابلس تجمع بين دفء الخشب وبساطة التصميم."
          note="مساحات دافئة وخطوط واضحة"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-light-beige-fabric-sofa-with-warm-cozy-morning-light-from-big-window-home-interior-background_609648-61.jpg",
              imageAlt: "Close up light beige fabric sofa with warm cozy morning light from big window home interior background"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mid-century-modern-armchair-sunlight_23-2152007071.jpg",
              imageAlt: "Mid-century modern armchair in sunlight"
            }
          ]}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="قبل أن تطلب"
          script="أسئلة شائعة"
          items={[
            {
              title: "كيف أطلب قطعة أثاث؟",
              description: "تواصل معنا عبر واتساب مع اسم المنتج وسنرد عليك بالتفاصيل."
            },
            {
              title: "هل يوجد دفع إلكتروني؟",
              description: "لا، يتم التنسيق والطلب مباشرة عبر واتساب."
            },
            {
              title: "ما الأقسام المتوفرة في المعرض؟",
              description: "غرف نوم، صالونات، سفر، مطابخ، ومكاتب."
            },
            {
              title: "أين يقع المعرض؟",
              description: "نقع في طرابلس، ليبيا."
            }
          ]}
          cta={{
            text: "لديك سؤال آخر؟",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="تواصل معنا"
          script="أهلاً"
          options={[
            "الاستفسار عن الأثاث والمقاسات",
            "الخامات والألوان المتوفرة",
            "تأثيث غرفة أو منزل كامل",
            "زيارة المعرض في طرابلس"
          ]}
          submitText="أرسل رسالتك"
          labels={{
            name: "الاسم",
            email: "البريد الإلكتروني",
            enquiry: "نوع الاستفسار",
            message: "الرسالة",
            sending: "جارٍ الإرسال",
            sent: "تم الإرسال",
            error: "لم تُرسل الرسالة، يرجى المحاولة مرة أخرى",
            thanks: "شكراً لتواصلك مع أثاث طرابلس، سنرد عليك في أقرب وقت."
          }}
        />
      </div>
    </>
  );
}
