export interface SendEmailBody {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}