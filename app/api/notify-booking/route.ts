import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const adminEmail =
      process.env.ADMIN_NOTIFICATION_EMAIL || "bookings@thegrowtech.in";

    // 📩 সুন্দর ইমেইল টেমপ্লেট (Digital Solutions ব্যাজ সহ)
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #0b1120; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto;">
        <div style="display: inline-block; background: rgba(168, 85, 247, 0.15); border: 1px solid #a855f7; color: #d8b4fe; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 999px; letter-spacing: 0.5px; margin-bottom: 12px;">
          🌐 GROW TECH DIGITAL SOLUTIONS
        </div>
        <h2 style="color: #38bdf8; margin-top: 0;">🚀 New Digital Project Booking Alert!</h2>
        <p style="color: #94a3b8; font-size: 14px;">Someone just submitted a project request on <strong>digitalsolutions.thegrowtech.in</strong>.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px; background: #1e293b; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Client Name</td>
            <td style="padding: 10px 14px; color: #ffffff; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.name || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">WhatsApp Phone</td>
            <td style="padding: 10px 14px; color: #38bdf8; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.phone || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Email</td>
            <td style="padding: 10px 14px; color: #ffffff; font-size: 13px; border-bottom: 1px solid #334155;">${data.email || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Requested Service</td>
            <td style="padding: 10px 14px; color: #a855f7; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.service ? String(data.service).toUpperCase() : "GENERAL"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Selected Package</td>
            <td style="padding: 10px 14px; color: #ffffff; font-size: 13px; border-bottom: 1px solid #334155;">${data.packageName || "Custom"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px;">Budget / Price</td>
            <td style="padding: 10px 14px; color: #4ade80; font-weight: bold; font-size: 13px;">${data.price || "Discussion"}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 12px; background: rgba(56, 189, 248, 0.1); border-left: 4px solid #38bdf8; font-size: 12px; color: #cbd5e1;">
          ⚡ <strong>Grow Tech Digital Team:</strong> Check Supabase records and contact the client promptly.
        </div>
      </div>
    `;

    // 🚀 Resend দিয়ে ইমেইল পাঠানো
    if (process.env.RESEND_API_KEY) {
      const { error } = await resend.emails.send({
        from: "Grow Tech Digital <noreply@thegrowtech.in>",
        to: [adminEmail],
        subject: `🌐 [Digital Solutions] New Booking: ${data.name || "Client"} (${data.service || "Project"})`,
        html: emailHtml,
      });

      if (error) {
        console.error("Resend Email Error:", error);
        return NextResponse.json(
          { error: "Failed to send email notification" },
          { status: 500 },
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking Notification System Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
