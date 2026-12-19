import posthog from 'posthog-js';

export function trackEmailSignupSubmitted(): void {
  if (import.meta.env.PROD) {
    posthog.capture('email_signup_submitted');
  }
}
