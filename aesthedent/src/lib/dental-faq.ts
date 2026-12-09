/**
 * Dental FAQ copy, shared by the accordion and the page's FAQPage structured
 * data so the two can never drift apart.
 */
export interface DentalFaqItem {
  id: string;
  q: string;
  a: string;
}

export const DENTAL_FAQ_ITEMS: DentalFaqItem[] = [
  {
    id: "checkup-freq",
    q: "How often should I get a check-up?",
    a: "A check-up every six months is a common interval for keeping teeth and gums healthy. We will recommend a schedule for you after examining your teeth and gums.",
  },
  {
    id: "root-canal-pain",
    q: "Is a root canal painful?",
    a: "Modern techniques and local anaesthesia are used to keep treatment comfortable. We will explain the procedure and aftercare before we begin.",
  },
  {
    id: "whitening-duration",
    q: "How long does whitening last?",
    a: "Longevity varies with your diet and daily oral care. We will explain what to expect for your teeth at consultation.",
  },
];
