import { type ContactForm, type Newsletter } from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for contact forms and newsletters
export interface IStorage {
  saveContactForm(form: ContactForm): Promise<ContactForm & { id: string }>;
  saveNewsletterSubscription(newsletter: Newsletter): Promise<Newsletter & { id: string }>;
}

export class MemStorage implements IStorage {
  private contactForms: Map<string, ContactForm & { id: string }>;
  private newsletters: Map<string, Newsletter & { id: string }>;

  constructor() {
    this.contactForms = new Map();
    this.newsletters = new Map();
  }

  async saveContactForm(form: ContactForm): Promise<ContactForm & { id: string }> {
    const id = randomUUID();
    const savedForm = { ...form, id };
    this.contactForms.set(id, savedForm);
    return savedForm;
  }

  async saveNewsletterSubscription(newsletter: Newsletter): Promise<Newsletter & { id: string }> {
    const id = randomUUID();
    const savedNewsletter = { ...newsletter, id };
    this.newsletters.set(id, savedNewsletter);
    return savedNewsletter;
  }
}

export const storage = new MemStorage();
