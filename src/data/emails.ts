export interface Email {
  id: string;
  subject: string;
  sender: string;
  preview: string;
  date: string;
  isRead: boolean;
  hasAttachments: boolean;
}

export type EmailCategory =
  | "urgent"
  | "less_urgent"
  | "fyi_cc"
  | "invoice"
  | "trash";

export interface EmailClassification {
  id: string;
  category: EmailCategory;
  reason: string;
}

export const MOCK_CLASSIFICATIONS: EmailClassification[] = [
  { id: "1", category: "fyi_cc", reason: "Interne aankondiging, geen actie vereist" },
  { id: "2", category: "trash", reason: "Reclame van restaurant" },
  { id: "3", category: "trash", reason: "Promotionele email van Microsoft" },
  { id: "4", category: "fyi_cc", reason: "Zakelijk gesprek waar je in CC staat" },
  { id: "5", category: "less_urgent", reason: "Intern gesprek met CEO, ter info" },
  { id: "6", category: "less_urgent", reason: "Doorgestuurd bericht, lage prioriteit" },
  { id: "7", category: "fyi_cc", reason: "IT-vraag opgelost, geen actie nodig" },
  { id: "8", category: "fyi_cc", reason: "Interessante AI presentatie, bewaren voor later" },
];

export const SAMPLE_EMAILS: Email[] = [
  {
    id: "1",
    subject: "Interne verhuizing 1 april",
    sender: "Receptie@smitzoon.com",
    preview:
      "Op 1 april vindt er een interne verhuizing plaats in Weesp, waarbij enkele afdelingen...",
    date: "2026-03-11",
    isRead: false,
    hasAttachments: true,
  },
  {
    id: "2",
    subject: "Vier Pasen bij HAUT met onze Franse Paasbrunch",
    sender: "barbrasseriehaut@campaigns.formitable.com",
    preview:
      "Geen zin om met Pasen zelf uren in de keuken te staan? Laat het dit jaar aan ons over.",
    date: "2026-03-11",
    isRead: false,
    hasAttachments: false,
  },
  {
    id: "3",
    subject: "Simplify how you collect data for SharePoint",
    sender: "powerapps@communication.microsoft.com",
    preview: "Make your data-input process easier with Power Apps.",
    date: "2026-03-10",
    isRead: true,
    hasAttachments: false,
  },
  {
    id: "4",
    subject: "Re: re start news orders",
    sender: "saissergio@gmail.com",
    preview:
      "Dear Melek. Good luck on your trip. Well noted, I know this will be expensive the transport fee.",
    date: "2026-03-10",
    isRead: true,
    hasAttachments: false,
  },
  {
    id: "5",
    subject: "Re: Boyden",
    sender: "Marc.Smit@smitzoon.com",
    preview: "Ja, Muno, maar getallen kloppen echt wel.",
    date: "2026-03-10",
    isRead: true,
    hasAttachments: false,
  },
  {
    id: "6",
    subject: "Fw: Boyden",
    sender: "Marc.Smit@smitzoon.com",
    preview:
      "Forwarded from Chris Carlisle at opuscf.com regarding executive search",
    date: "2026-03-10",
    isRead: true,
    hasAttachments: true,
  },
  {
    id: "7",
    subject: "Re: Familieoffice",
    sender: "Wiebe.vanHuizen@smitzoon.com",
    preview:
      "Ahh, kan het zijn dat je met een verkeerd account een verbinding maakt?",
    date: "2026-03-10",
    isRead: true,
    hasAttachments: false,
  },
  {
    id: "8",
    subject: "Fw: Presentatie AI Use Cases + vervolgstappen",
    sender: "Wiebe.vanHuizen@smitzoon.com",
    preview:
      "FYI - Presentatie over AI Use Cases van Martin Gerritsen van intwo.cloud",
    date: "2026-03-10",
    isRead: true,
    hasAttachments: true,
  },
];
