import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/showcaseData';
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppChatUrl,
} from '../utils/whatsappWidget';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      data-testid="faq-section"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-slate-800/80 bg-[#090D16] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
              Clear Answers Before You Start
            </p>
            <h2
              id="faq-heading"
              className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Everything small business owners ask about our ₹999 build process, 48-hour delivery timeline, hosting, and post-launch support.
            </p>

            <div className="mt-6 rounded-xl border border-slate-800 bg-[#0C111C] p-5">
              <p className="text-xs font-semibold text-white">
                Still unsure which plan fits your shop?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Message our team directly on WhatsApp—preview your site design before you commit.
              </p>
              <a
                href={buildWhatsAppChatUrl(
                  DEFAULT_WHATSAPP_NUMBER,
                  'Hi Bharathweb! I have a question before starting my ₹999 website.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FACC15] hover:text-[#FDE047] transition-colors"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openId === item.id;
              const buttonId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  data-spotlight-card="true"
                  className={`spotlight-card rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#FACC15]/50 bg-[#0F1523]'
                      : 'border-slate-800 bg-[#0C111C] hover:border-slate-700'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <span className="block font-mono text-[11px] font-semibold text-[#FACC15]">
                          {String(index + 1).padStart(2, '0')} · {item.topic}
                        </span>
                        <span className="block font-display text-base font-bold text-white sm:text-lg">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FACC15]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="border-t border-slate-800/80 px-5 pb-5 pt-3 sm:px-6"
                  >
                    <p className="max-w-prose text-sm leading-relaxed text-slate-300">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
