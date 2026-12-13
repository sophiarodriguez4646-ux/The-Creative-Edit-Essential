/**
 * Integration-ready Enquiry Submission Handler
 *
 * Designed for drop-in backend connection (e.g., Express `POST /api/enquiries`,
 * Formspree, Resend, or CRM webhook). When no server endpoint is configured via
 * `VITE_ENQUIRY_ENDPOINT`, submissions are validated, persisted locally in
 * browser storage for immediate user feedback, and returned cleanly.
 */

export interface EnquiryPayload {
  fullName: string;
  email: string;
  businessName: string;
  projectType: string;
  budget: string;
  details: string;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: string;
  submittedAt: string;
  deliveryMode: 'api' | 'local-archive';
}

export interface EnquiryValidationErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  details?: string;
}

const STORAGE_KEY = 'alina_moreau_enquiries_v1';

export function validateEnquiry(payload: EnquiryPayload): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload.email.trim()) {
    errors.email = 'Please provide an email address so Alina can reply.';
  } else if (!emailPattern.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@brand.com).';
  }

  if (!payload.projectType.trim()) {
    errors.projectType = 'Please select the project type you have in mind.';
  }

  if (!payload.details.trim() || payload.details.trim().length < 15) {
    errors.details = 'Please share a brief overview of your project (at least 15 characters).';
  }

  return errors;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryRecord> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        source: 'alinamoreau-web',
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Enquiry service returned ${response.status}`);
    }

    const record: EnquiryRecord = {
      ...payload,
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      deliveryMode: 'api',
    };
    return record;
  }

  // Simulate realistic async handoff while archiving cleanly in localStorage
  await new Promise((resolve) => setTimeout(resolve, 480));

  const record: EnquiryRecord = {
    ...payload,
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    deliveryMode: 'local-archive',
  };

  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const existing: EnquiryRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
  } catch {
    // Ignore storage quota / private mode restrictions gracefully
  }

  return record;
}
