/**
 * Email Utilities (Placeholder)
 * For future email notification features
 */

/**
 * Send email (placeholder - requires email service integration)
 */
export async function sendEmail(
  to: string,
  subject: string,
  body: string
): Promise<boolean> {
  // Placeholder implementation
  // In production, integrate with email service (SendGrid, AWS SES, etc.)
  console.log(`[Email] To: ${to}, Subject: ${subject}`);
  console.log(`[Email] Body: ${body}`);
  return true;
}

/**
 * Send design report via email
 */
export async function sendDesignReport(
  email: string,
  designName: string,
  reportBuffer: Buffer
): Promise<boolean> {
  // Placeholder - would attach PDF and send
  return sendEmail(
    email,
    `Elevator Design Report: ${designName}`,
    'Please find your elevator design report attached.'
  );
}

