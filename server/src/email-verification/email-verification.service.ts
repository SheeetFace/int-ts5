import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';

@Injectable()
export class EmailVerificationService {
  async sendVerificationEmail(to: string, token: string): Promise<void> {
    const link = `${process.env.APP_URL}/api/auth/verify?token=${token}`;
    const user = process.env.GMAIL_USER!;

    const oauth2 = new google.auth.OAuth2(
      process.env.GMAIL_CLIENT_ID,
      process.env.GMAIL_CLIENT_SECRET,
    );
    oauth2.setCredentials({ refresh_token: process.env.GMAIL_REFRESH_TOKEN });

    const gmail = google.gmail({ version: 'v1', auth: oauth2 });

    const html = `<p>Click this link <a href="${link}">here</a> to verify your email.</p>`;
    const raw = [
      `From: ${user}`,
      `To: ${to}`,
      'Subject: Verify your e-mail',
      'MIME-Version: 1.0',
      'Content-Type: text/html; charset="UTF-8"',
      '',
      html,
    ].join('\r\n');

    await gmail.users.messages.send({
      userId: 'me',
      requestBody: { raw: Buffer.from(raw).toString('base64url') },
    });
  }
}