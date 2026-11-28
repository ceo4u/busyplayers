/**
 * server/utils/mailer.ts
 *
 * Resend-powered transactional email utility for Busy Players.
 */

import { Resend } from 'resend';

const FROM_ADDRESS = 'Busy Players <noreply@busyplayers.com>';
const BASE_URL = 'https://busyplayers.com';

// Lazy singleton — reads env dynamically so tests and late dotenv loading work cleanly.
let _resend: Resend | null = null;
function getResend(): Resend {
  if (!_resend) {
    const apiKey = process.env.RESEND_API_KEY ?? '';
    if (!apiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set.');
    }
    _resend = new Resend(apiKey);
  }
  return _resend;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shouldSkipDelivery(toEmail: string): boolean {
  // Never send hard-bounce synthetic RFC 2606 .test addresses against the live verified domain.
  return toEmail.toLowerCase().endsWith('.test');
}

async function sendEmail(payload: { to: string; subject: string; html: string }, kind: string): Promise<void> {
  if (shouldSkipDelivery(payload.to)) {
    return;
  }

  const { data, error } = await getResend().emails.send({
    from: FROM_ADDRESS,
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  });

  if (error) {
    throw new Error(`Resend API error (${error.name}): ${error.message}`);
  }

  console.log(`[mailer] ${kind} email queued for ${payload.to} (id: ${data?.id ?? 'unknown'})`);
}

/* ─── Welcome Email ─────────────────────────────────────────────── */

export async function sendWelcomeEmail(
  toEmail: string,
  fullName: string,
  username: string
): Promise<void> {
  const rawFirstName = fullName.trim().split(/\s+/)[0] || fullName.trim();
  const safeUsername = encodeURIComponent(username);
  const profileUrl = `${BASE_URL}/u/${safeUsername}`;
  const deskUrl = `${BASE_URL}/desk`;

  const html = buildWelcomeHtml({
    firstName: escapeHtml(rawFirstName),
    fullName: escapeHtml(fullName.trim()),
    username: escapeHtml(username),
    profileUrl: escapeHtml(profileUrl),
    deskUrl,
  });

  await sendEmail(
    {
      to: toEmail,
      subject: `Welcome to the Clubhouse, ${rawFirstName}! 🏆`,
      html,
    },
    'Welcome'
  );
}

/* ─── OTP Verification Email ────────────────────────────────────── */

export async function sendOtpEmail(
  toEmail: string,
  fullName: string,
  otp: string
): Promise<void> {
  const rawFirstName = fullName.trim().split(/\s+/)[0] || fullName.trim();
  const safeOtp = escapeHtml(otp);
  const safeFirstName = escapeHtml(rawFirstName);

  const html = renderClubhouseEmailLayout({
    title: 'Verify Your Email — Busy Players',
    heroHeading: 'Verify your account<br/>to enter the Clubhouse.',
    heroSubheading: `One quick security step before claiming your profile, ${safeFirstName}.`,
    footerNote: 'If you did not request this verification code, you can safely ignore this email.',
    bodyHtml: `
              <p style="margin:0 0 20px;font-size:16px;color:#111827;line-height:1.6;">
                Hey <strong>${safeFirstName}</strong>,<br/><br/>
                Your Busy Players verification code is: <strong>${safeOtp}</strong>. It expires in 10 minutes.
              </p>

              <!-- OTP Code Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="margin-bottom:24px;">
                <tr>
                  <td align="center"
                      style="background-color:#FAF8F5;border:1px solid #E5E0D8;
                             border-radius:12px;padding:28px 20px;">
                    <p style="margin:0 0 8px;font-size:11px;font-weight:700;
                               color:#4B5563;text-transform:uppercase;letter-spacing:1.4px;">
                      6-Digit Verification Code
                    </p>
                    <p style="margin:0;font-family:'Courier New',Courier,monospace;
                               font-size:38px;font-weight:800;letter-spacing:10px;
                               color:#0284C7;line-height:1.1;">
                      ${safeOtp}
                    </p>
                    <p style="margin:12px 0 0;font-size:13px;color:#4B5563;">
                      Expires in <strong style="color:#111827;">10 minutes</strong>
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13.5px;color:#4B5563;line-height:1.6;">
                Enter this code on the verification screen to activate your account and unlock
                your <strong style="color:#111827;">250 Board Credits</strong> welcome bonus.
              </p>
    `,
  });

  await sendEmail(
    {
      to: toEmail,
      subject: `Your Busy Players verification code: ${otp}`,
      html,
    },
    'OTP'
  );
}

/* ─── Shared Clubhouse Layout & Welcome Body ───────────────────── */

function renderClubhouseEmailLayout(opts: {
  title: string;
  heroHeading: string;
  heroSubheading: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  return /* html */ `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${opts.title}</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF8F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background-color:#FAF8F5;padding:40px 16px;">
    <tr>
      <td align="center">

        <!-- Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
               style="max-width:560px;background-color:#FFFFFF;border-radius:16px;
                      border:1px solid #E5E0D8;
                      box-shadow:0 4px 24px rgba(0,0,0,0.06);overflow:hidden;">

          <!-- ── HERO HEADER ── -->
          <tr>
            <td style="background-color:#0B0F17;padding:36px 40px 32px;">
              <!-- Logo wordmark -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding-right:10px;vertical-align:middle;">
                    <div style="width:36px;height:36px;background-color:#0284C7;
                                border-radius:8px;display:inline-block;
                                text-align:center;line-height:36px;
                                font-size:16px;font-weight:900;color:#FFFFFF;
                                letter-spacing:-0.5px;">BP</div>
                  </td>
                  <td style="vertical-align:middle;">
                    <span style="font-size:20px;font-weight:800;color:#FFFFFF;
                                 letter-spacing:-0.5px;">BUSY<span style="color:#0284C7;">PLAYERS</span></span>
                  </td>
                </tr>
              </table>

              <p style="margin:28px 0 6px;font-size:28px;font-weight:800;
                        color:#FFFFFF;line-height:1.2;letter-spacing:-0.5px;">
                ${opts.heroHeading}
              </p>
              <p style="margin:0;font-size:15px;color:#94A3B8;line-height:1.5;">
                ${opts.heroSubheading}
              </p>
            </td>
          </tr>

          <!-- ── BODY ── -->
          <tr>
            <td style="padding:36px 40px 32px;">
              ${opts.bodyHtml}
            </td>
          </tr>

          <!-- ── FOOTER ── -->
          <tr>
            <td style="background-color:#FAF8F5;border-top:1px solid #E5E0D8;
                        padding:24px 40px;">
              <p style="margin:0 0 8px;font-size:13px;font-weight:700;
                         color:#111827;text-align:center;letter-spacing:1.5px;
                         text-transform:uppercase;">
                Train &bull; Trade &bull; Connect &bull; Perform
              </p>
              <p style="margin:0;font-size:12px;color:#9CA3AF;text-align:center;
                         line-height:1.6;">
                ${opts.footerNote}<br/>
                &copy; 2026 Busy Players, Inc. &mdash;
                <a href="${BASE_URL}" style="color:#0284C7;text-decoration:none;">busyplayers.com</a>
              </p>
            </td>
          </tr>

        </table>
        <!-- /Card -->

      </td>
    </tr>
  </table>

</body>
</html>`;
}

interface WelcomeTemplateData {
  firstName: string;
  fullName: string;
  username: string;
  profileUrl: string;
  deskUrl: string;
}

function buildWelcomeHtml(d: WelcomeTemplateData): string {
  return renderClubhouseEmailLayout({
    title: 'Welcome to Busy Players',
    heroHeading: "You're officially<br/>on the board. 🏆",
    heroSubheading: `Welcome to the Busy Players recruiting network, ${d.firstName}.`,
    footerNote: "You're receiving this because you created a Busy Players account.",
    bodyHtml: `
              <!-- Greeting -->
              <p style="margin:0 0 20px;font-size:16px;color:#111827;line-height:1.6;">
                Hey <strong>${d.fullName}</strong>,<br/><br/>
                Your Busy Players profile is now live and visible to coaches, recruiters,
                and academies across 46 sports.
              </p>

              <!-- Profile live pill -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="margin-bottom:24px;">
                <tr>
                  <td style="background-color:#FAF8F5;border:1px solid #E5E0D8;
                              border-radius:10px;padding:16px 20px;">
                    <p style="margin:0 0 4px;font-size:12px;font-weight:600;
                               color:#0284C7;text-transform:uppercase;letter-spacing:0.8px;">
                      Your Profile Handle
                    </p>
                    <p style="margin:0;font-size:17px;font-weight:700;color:#111827;">
                      @${d.username}
                    </p>
                    <p style="margin:4px 0 0;font-size:13px;color:#4B5563;">
                      <a href="${d.profileUrl}"
                         style="color:#0284C7;text-decoration:none;">${d.profileUrl}</a>
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Credits highlight -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="margin-bottom:28px;">
                <tr>
                  <td style="background:linear-gradient(135deg,#0284C7 0%,#0369A1 100%);
                              border-radius:10px;padding:20px 24px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding-right:14px;vertical-align:middle;">
                          <div style="width:44px;height:44px;background:rgba(255,255,255,0.15);
                                      border-radius:10px;text-align:center;line-height:44px;
                                      font-size:22px;">🎖️</div>
                        </td>
                        <td style="vertical-align:middle;">
                          <p style="margin:0;font-size:13px;font-weight:600;
                                     color:rgba(255,255,255,0.8);text-transform:uppercase;
                                     letter-spacing:0.6px;">Welcome Bonus</p>
                          <p style="margin:2px 0 0;font-size:18px;font-weight:800;color:#FFFFFF;">
                            250 Board Credits
                          </p>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:12px 0 0;font-size:13px;color:rgba(255,255,255,0.8);
                               line-height:1.5;">
                      We've credited <strong style="color:#FFFFFF;">250 Board Credits</strong>
                      to your account to kickstart your recruiting journey. Use them to unlock
                      premium features, boost your profile visibility, and connect with coaches
                      directly.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- What's next -->
              <p style="margin:0 0 14px;font-size:14px;font-weight:700;
                         color:#111827;text-transform:uppercase;letter-spacing:0.5px;">
                Next Steps
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="margin-bottom:28px;">
                ${[
                  ['🏅', 'Complete your profile', 'Add your sport, level, city, and country to get discovered.'],
                  ['🤝', 'Connect with coaches', 'Browse 176K+ verified coaches across 46 sports.'],
                  ['📋', 'Browse recruiting needs', 'Find active roster openings that match your profile.'],
                ].map(([icon, title, desc]) => `
                <tr>
                  <td style="padding-bottom:12px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="width:32px;vertical-align:top;padding-top:2px;font-size:16px;">
                          ${icon}
                        </td>
                        <td style="vertical-align:top;padding-left:8px;">
                          <p style="margin:0;font-size:14px;font-weight:700;color:#111827;">
                            ${title}
                          </p>
                          <p style="margin:2px 0 0;font-size:13px;color:#4B5563;">${desc}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>`).join('')}
              </table>

              <!-- CTA button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="margin-bottom:8px;">
                <tr>
                  <td align="center">
                    <a href="${d.deskUrl}"
                       style="display:inline-block;background-color:#0B0F17;
                              color:#FFFFFF;text-decoration:none;
                              font-size:15px;font-weight:700;
                              padding:14px 40px;border-radius:8px;
                              letter-spacing:0.2px;">
                      Complete Your Profile &rarr;
                    </a>
                  </td>
                </tr>
              </table>
    `,
  });
}
