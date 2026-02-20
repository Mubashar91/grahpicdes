import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { HelpCircle, Shield, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

interface FAQ {
  question: string;
  answer: string;
  order: number;
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5001';
const TENANT_DB = import.meta.env.VITE_DATABASE || 'graphicdesign';
 
export const FAQ = () => {
  const { t, i18n } = useTranslation();
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const lang = i18n.language || 'en';
        const response = await fetch(`${API_BASE}/api/faq?lang=${lang}`, {
          headers: { 'X-Tenant-ID': TENANT_DB },
        });
        if (response.ok) {
          const data = await response.json();
          setFaqs(data.faqs || []);
        }
      } catch (error) {
        console.error('Failed to fetch FAQs:', error);
      }
    };
    fetchFaqs();
  }, [i18n.language]);
  return (
    <motion.section 
      id="faq"
      className="relative py-8 sm:py-10 md:py-12 lg:py-14 bg-gradient-to-b from-background via-muted/30 to-background z-80 overflow-hidden"
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.2, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-gold/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-gold/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="mb-10 sm:mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Badge - Centered */}
            <motion.div 
              className="flex justify-center mb-5 sm:mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
            >
              <div className="px-4 py-2 bg-gradient-to-br from-[hsl(270,80%,65%)] via-[hsl(260,85%,60%)] to-[hsl(220,90%,60%)] backdrop-blur-sm rounded-full text-sm font-semibold text-white flex items-center gap-2 border border-[hsl(270,80%,65%)]/20">
                <HelpCircle className="w-4 h-4" />
                <span>{t("faq.badge")}</span>
              </div>
            </motion.div>

            {/* Heading - Centered */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 text-[hsl(250,50%,20%)] dark:text-foreground px-2" style={{ textAlign: 'center' }}>
              {t("faq.titlePrefix")} <span className="bg-gradient-to-r from-[hsl(270,80%,65%)] to-[hsl(220,90%,60%)] bg-clip-text text-transparent">{t("faq.titleHighlight")}</span>
            </h2>
            {/* Description - Centered */}
            <p className="text-base sm:text-lg md:text-xl text-[hsl(220,60%,45%)] dark:text-[hsl(270,80%,85%)] max-w-2xl leading-relaxed px-2 text-center mx-auto">
              {t("faq.subtitle")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <AccordionItem 
                    value={`item-${index}`}
                    className="group bg-[hsl(250,100%,98%)] dark:bg-gradient-to-br dark:from-[hsl(250,50%,15%)] dark:via-[hsl(250,50%,18%)] dark:to-[hsl(250,50%,20%)] border-2 border-[hsl(250,40%,92%)] dark:border-[hsl(250,30%,35%)]/50 rounded-xl sm:rounded-2xl px-4 sm:px-6 md:px-8 hover:border-[hsl(270,80%,65%)] dark:hover:border-[hsl(270,80%,65%)] hover:shadow-lg transition-all duration-300 data-[state=open]:border-[hsl(270,80%,65%)] dark:data-[state=open]:border-[hsl(270,80%,65%)] data-[state=open]:shadow-xl"
                  >
                    <AccordionTrigger className="text-left text-base sm:text-lg md:text-xl font-semibold text-[hsl(250,50%,20%)] dark:text-white hover:text-[hsl(270,80%,65%)] dark:hover:text-[hsl(270,80%,75%)] py-5 sm:py-6 hover:no-underline group-hover:text-[hsl(270,80%,65%)] dark:group-hover:text-[hsl(270,80%,75%)] transition-colors">
                      <span className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[hsl(250,100%,98%)] dark:bg-[hsl(250,45%,20%)]/50 flex items-center justify-center text-[hsl(250,50%,20%)] dark:text-[hsl(270,80%,75%)] text-sm font-bold mt-0.5">
                          {index + 1}
                        </span>
                        <span className="flex-1">{faq.question}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm sm:text-base text-card-foreground dark:text-[hsl(270,80%,85%)] leading-relaxed pt-2 pb-5 sm:pb-6 pl-9 sm:pl-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>

          {/* Enhanced trust indicators */}
          <motion.div 
            className="mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <div className="p-5 sm:p-6 bg-[hsl(250,100%,98%)] dark:bg-gradient-to-br dark:from-[hsl(250,50%,15%)] dark:via-[hsl(250,50%,18%)] dark:to-[hsl(250,50%,20%)] border-2 border-[hsl(250,40%,92%)] dark:border-[hsl(250,30%,35%)]/50 rounded-xl sm:rounded-2xl group hover:border-[hsl(270,80%,65%)] dark:hover:border-[hsl(270,80%,65%)] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-[hsl(250,100%,98%)] dark:bg-[hsl(250,45%,20%)]/50 rounded-xl group-hover:bg-[hsl(250,95%,97%)] dark:group-hover:bg-[hsl(250,45%,22%)]/50 transition-colors">
                  <Shield className="w-6 h-6 text-[hsl(270,80%,65%)] dark:text-[hsl(270,80%,75%)]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[hsl(250,50%,20%)] dark:text-white mb-1.5">
                    {t("faq.trust1Title")}
                  </h3>
                  <p className="text-sm text-[hsl(220,60%,45%)] dark:text-[hsl(270,80%,85%)] leading-relaxed">
                    {t("faq.trust1Desc")}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-white dark:bg-gradient-to-br dark:from-[hsl(250,50%,15%)] dark:via-[hsl(250,50%,18%)] dark:to-[hsl(250,50%,20%)] border-2 border-[hsl(250,40%,92%)] dark:border-[hsl(250,30%,35%)]/50 rounded-xl sm:rounded-2xl group hover:border-[hsl(270,80%,65%)] dark:hover:border-[hsl(270,80%,65%)] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-[hsl(250,100%,98%)] dark:bg-[hsl(250,45%,20%)]/50 rounded-xl group-hover:bg-[hsl(250,95%,97%)] dark:group-hover:bg-[hsl(250,45%,22%)]/50 transition-colors">
                  <Zap className="w-6 h-6 text-[hsl(270,80%,65%)] dark:text-[hsl(270,80%,75%)]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[hsl(250,50%,20%)] dark:text-white mb-1.5">
                    {t("faq.trust2Title")}
                  </h3>
                  <p className="text-sm text-[hsl(220,60%,45%)] dark:text-[hsl(270,80%,85%)] leading-relaxed">
                    {t("faq.trust2Desc")}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Still have questions CTA */}
          <motion.div 
            className="mt-8 sm:mt-10 md:mt-12 p-6 sm:p-8 bg-[hsl(250,100%,98%)] dark:bg-gradient-to-br dark:from-[hsl(250,50%,15%)] dark:via-[hsl(250,50%,18%)] dark:to-[hsl(250,50%,20%)] border-2 border-[hsl(250,40%,92%)] dark:border-[hsl(250,30%,35%)]/50 rounded-xl sm:rounded-2xl text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            <p className="text-base sm:text-lg md:text-xl font-semibold text-[hsl(250,50%,20%)] dark:text-white mb-2">
              {t("faq.stillHaveQuestions")}
            </p>
            <p className="text-sm sm:text-base text-[hsl(220,60%,45%)] dark:text-[hsl(270,80%,85%)] mb-4 sm:mb-5">
              {t("faq.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-[hsl(270,80%,65%)] to-[hsl(220,90%,60%)] text-white font-semibold rounded-xl hover:from-[hsl(270,85%,70%)] hover:to-[hsl(220,95%,65%)] transition-all duration-300 hover:scale-105 border-0"
              >
                {t("faq.contactSupport")}
              </a>
              <a 
                href="#pricing" 
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-[hsl(270,80%,65%)] text-[hsl(270,80%,65%)] dark:text-[hsl(270,80%,75%)] font-semibold rounded-xl hover:bg-[hsl(270,80%,65%)]/10 transition-all duration-300"
              >
                {t("faq.viewPricing")}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};