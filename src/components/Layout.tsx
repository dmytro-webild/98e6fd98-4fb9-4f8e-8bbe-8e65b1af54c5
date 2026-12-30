import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="أثاث طرابلس"
          navItems={[
            { name: "الرئيسية", href: "#hero" },
            { name: "الكاتالوج", href: "#catalogue" },
            { name: "من نحن", href: "#about" },
            { name: "الأسئلة الشائعة", href: "#faq-plus-accordion" },
          ]}
          menuText="القائمة"
          closeText="إغلاق"
          cta={{
            text: "تواصل معنا",
            href: "#contact-plum-form"
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/98e6fd98-4fb9-4f8e-8bbe-8e65b1af54c5-1798611985132.svg"
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="أثاث طرابلس"
          phone="+00 000 000 000"
          email="hello@example.com"
          address={[]}
          columns={[
            {
              title: "الأقسام",
              links: [
                {
                  text: "غرف النوم",
                  href: "#catalogue"
                },
                {
                  text: "الصالونات",
                  href: "#catalogue"
                },
                {
                  text: "السفر",
                  href: "#catalogue"
                },
                {
                  text: "المطابخ",
                  href: "#catalogue"
                },
                {
                  text: "المكاتب",
                  href: "#catalogue"
                }
              ]
            },
            {
              title: "المعرض",
              links: [
                {
                  text: "عن المعرض",
                  href: "#about"
                },
                {
                  text: "الأسئلة الشائعة",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "تواصل معنا",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "تابعنا",
              links: [
                {
                  text: "واتساب",
                  href: "https://wa.me/218XXXXXXXXX"
                },
                {
                  text: "فيسبوك",
                  href: "#"
                },
                {
                  text: "إنستغرام",
                  href: "#"
                }
              ]
            }
          ]}
          legal="جميع الحقوق محفوظة © أثاث طرابلس 2026."
          toTopText="العودة للأعلى"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/98e6fd98-4fb9-4f8e-8bbe-8e65b1af54c5-1798611985132.svg"
        />
      </footer>
    </div>
  );
}
