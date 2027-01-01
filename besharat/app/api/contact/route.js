
import { NextResponse } from "next/server";
import { sendEmail } from "@/helpers/email";

export const runtime = "nodejs";

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });

export async function POST(request) {
  try {
    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !phone || !subject || !message) {
      return NextResponse.redirect(
        new URL("/contact?error=1", request.url),
        303
      );
    }

    if (
      name.length > 100 ||
      phone.length > 30 ||
      subject.length > 150 ||
      message.length > 3000 ||
      !/^09\d{9}$/.test(phone)
    ) {
      return NextResponse.redirect(
        new URL("/contact?error=1", request.url),
        303
      );
    }

    const html = `
      <div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;text-align:right;line-height:2.2;color:#020621;padding:20px">

        <div style="background:#020621;color:#D4AF37;padding:20px;border-radius:10px">
          <h2 style="margin:0">پیام جدید از فرم تماس آموزشگاه بشارت</h2>
        </div>

        <div style="padding:20px;border:1px solid #D4AF37;border-radius:10px;margin-top:15px">

          <p><strong>نام و نام خانوادگی:</strong> ${escapeHtml(name)}</p>

          <p><strong>شماره تماس:</strong> ${escapeHtml(phone)}</p>

          <p><strong>موضوع پیام:</strong> ${escapeHtml(subject)}</p>

          <hr style="border:0;border-top:1px solid #ddd" />

          <p><strong>متن پیام:</strong></p>

          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>

        </div>

        <p style="color:#777;font-size:12px;margin-top:20px">
          این پیام از طریق فرم تماس وب‌سایت آموزشگاه بین‌المللی بشارت ارسال شده است.
        </p>

      </div>
    `;

    const sent = await sendEmail(
      process.env.EMAIL_USERNAME,
      process.env.PERSONAL_EMAIL,
      `پیام جدید از سایت بشارت: ${subject}`,
      html
    );

    if (!sent) {
      return NextResponse.redirect(
        new URL("/contact?error=1", request.url),
        303
      );
    }

    return NextResponse.redirect(
      new URL("/contact?sent=1", request.url),
      303
    );

  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.redirect(
      new URL("/contact?error=1", request.url),
      303
    );
  }
}
