
import nodemailer from "nodemailer";

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

export const genMailTemplate = async (data) => {
  const lines = [];

  if (data.name) lines.push(`<p>نام: ${escapeHTML(data.name)}</p>`);
  if (data.email) lines.push(`<p>ایمیل: ${escapeHTML(data.email)}</p>`);
  if (data.phone) lines.push(`<p>شماره تماس: ${escapeHTML(data.phone)}</p>`);
  if (data.houseNumber) lines.push(`<p>شماره منزل: ${escapeHTML(data.houseNumber)}</p>`);
  if (data.natinalCode) lines.push(`<p>کد ملی: ${escapeHTML(data.natinalCode)}</p>`);
  if (data.description) lines.push(`<p>توضیحات: ${escapeHTML(data.description)}</p>`);
  if (data.prop) lines.push(`<p>حساب درخواستی: ${escapeHTML(data.prop)}</p>`);

  return lines.join("\n");
};

export const genTransporter = () => {
  const username = process.env.EMAIL_USERNAME;
  const password = process.env.EMAIL_PASSWORD;

  if (!username || !password) {
    throw new Error("Email environment variables are not configured.");
  }

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: username,
      pass: password,
    },
  });
};

export const sendEmail = async (fromMail, toMail, title, body) => {
  try {
    if (!fromMail || !toMail) {
      throw new Error("Sender or recipient email is missing.");
    }

    const transporter = genTransporter();

    await transporter.verify();

    const result = await transporter.sendMail({
      from: {
        name: "آموزشگاه بین‌المللی بشارت",
        address: fromMail,
      },
      to: toMail,
      subject: title,
      html: body,
    });

    console.log("Email sent successfully:", result.messageId);

    return true;
  } catch (error) {
    console.error("Email sending error:", {
      message: error.message,
      code: error.code,
      response: error.response,
    });

    return false;
  }
};

// گزارش سفارش

export const emailOrderReport = async (data) => {
  const title = "گزارش سفارش";
  const templ = await genMailTemplate(data);

  return sendEmail(
    process.env.EMAIL_USERNAME,
    process.env.PERSONAL_EMAIL,
    title,
    templ
  );
};

// درخواست استخدام

export const emailHireReport = async (data) => {
  const title = "درخواست استخدام";
  const templ = await genMailTemplate(data);

  return sendEmail(
    process.env.EMAIL_USERNAME,
    process.env.PERSONAL_EMAIL,
    title,
    templ
  );
};

// درخواست وام

export const emailLoanRequest = async (data) => {
  const title = "درخواست وام";
  const templ = await genMailTemplate(data);

  return sendEmail(
    process.env.EMAIL_USERNAME,
    process.env.PERSONAL_EMAIL,
    title,
    templ
  );
};

// درخواست حساب پراپ

export const emailPropAccountRequest = async (data) => {
  const title = "درخواست دریافت حساب پراپ";
  const templ = await genMailTemplate(data);

  return sendEmail(
    process.env.EMAIL_USERNAME,
    process.env.PERSONAL_EMAIL,
    title,
    templ
  );
};

// ثبت نظر و ارزیابی کارآموز

export const emailCourseFeedback = async (data) => {
  const title = `ارزیابی کارآموز درباره دوره ${data.course}`;

  const sections = [
    {
      key: "teacher",
      title: "ارزیابی استاد دوره",
    },
    {
      key: "staff",
      title: "ارزیابی پرسنل آموزشگاه",
    },
    {
      key: "management",
      title: "ارزیابی مدیریت آموزشگاه",
    },
    {
      key: "environment",
      title: "ارزیابی فضای آموزشگاه",
    },
  ];

  const renderEvaluation = (section) => {
    const evaluation = data.evaluations[section.key];

    return `
      <div style="
        margin-top:20px;
        padding:18px;
        background:#f7f7f7;
        border-right:4px solid #D4AF37;
        border-radius:10px;
      ">
        <h3 style="color:#000080;margin-top:0">
          ${section.title}
        </h3>

        <p>
          <strong>امتیاز:</strong>
          <span style="color:#D4AF37;font-weight:bold;font-size:18px">
            ${"★".repeat(evaluation.rating)}${"☆".repeat(5 - evaluation.rating)}
          </span>
          (${evaluation.rating} از ۵)
        </p>

        <p><strong>توضیحات و پیشنهاد:</strong></p>

        <p style="white-space:pre-wrap;line-height:2">
          ${
            evaluation.comment
              ? escapeHTML(evaluation.comment)
              : "توضیحی ثبت نشده است."
          }
        </p>
      </div>
    `;
  };

  const templ = `
    <div dir="rtl" style="
      font-family:Tahoma,Arial,sans-serif;
      line-height:2;
      color:#020621;
      padding:20px;
    ">

      <h2 style="
        color:#020621;
        border-bottom:2px solid #D4AF37;
        padding-bottom:12px;
      ">
        ارزیابی و نظرسنجی کارآموز
      </h2>

      <h3 style="color:#000080">
        اطلاعات کارآموز
      </h3>

      <table style="
        width:100%;
        border-collapse:collapse;
        text-align:right;
      ">
        <tr>
          <td style="padding:10px;background:#f5f5f5;font-weight:bold;width:35%">
            نام و نام خانوادگی
          </td>
          <td style="padding:10px">
            ${escapeHTML(data.name)}
          </td>
        </tr>

        <tr>
          <td style="padding:10px;background:#f5f5f5;font-weight:bold">
            شماره تماس
          </td>
          <td style="padding:10px">
            ${escapeHTML(data.phone)}
          </td>
        </tr>

        <tr>
          <td style="padding:10px;background:#f5f5f5;font-weight:bold">
            دوره آموزشی
          </td>
          <td style="padding:10px">
            ${escapeHTML(data.course)}
          </td>
        </tr>

        <tr>
          <td style="padding:10px;background:#f5f5f5;font-weight:bold">
            نام استاد
          </td>
          <td style="padding:10px">
            ${escapeHTML(data.teacher)}
          </td>
        </tr>
      </table>

      <h3 style="
        color:#000080;
        margin-top:30px;
        border-bottom:1px solid #ddd;
        padding-bottom:8px;
      ">
        نتایج ارزیابی
      </h3>

      ${sections.map(renderEvaluation).join("")}

      <div style="
        margin-top:30px;
        padding-top:15px;
        border-top:1px solid #ddd;
        color:#777;
        font-size:12px;
      ">
        این پیام از طریق فرم ارزیابی وب‌سایت آموزشگاه بین‌المللی بشارت ارسال شده است.
      </div>

    </div>
  `;

  return sendEmail(
    process.env.EMAIL_USERNAME,
    process.env.PERSONAL_EMAIL,
    title,
    templ
  );
};




// اطلاع‌رسانی به کاربران

export const emailHireNotification = async (data) => {
  const title = "ثبت درخواست استخدام";

  const templ = `
    <div dir="rtl">
      کاربر گرامی،
      <p>درخواست استخدام شما با موفقیت ثبت شد.</p>
    </div>
  `;

  return sendEmail(
    process.env.EMAIL_USERNAME,
    data.email,
    title,
    templ
  );
};

export const emailOrderNotification = async (data) => {
  const title = "ثبت سفارش";

  const templ = `
    <div dir="rtl">
      کاربر گرامی،
      <p>سفارش شما با موفقیت ثبت شد.</p>
    </div>
  `;

  return sendEmail(
    process.env.EMAIL_USERNAME,
    data.email,
    title,
    templ
  );
};

export const emailLoanNotification = async (data) => {
  const title = "ثبت درخواست وام";

  const templ = `
    <div dir="rtl">
      کاربر گرامی،
      <p>درخواست وام شما با موفقیت ثبت شد.</p>
    </div>
  `;

  return sendEmail(
    process.env.EMAIL_USERNAME,
    data.email,
    title,
    templ
  );
};

export const emailPropAccountNotification = async (data) => {
  const title = "ثبت درخواست حساب پراپ";

  const templ = `
    <div dir="rtl">
      کاربر گرامی،
      <p>درخواست شما برای دریافت حساب پراپ با موفقیت ثبت شد.</p>
    </div>
  `;

  return sendEmail(
    process.env.EMAIL_USERNAME,
    data.email,
    title,
    templ
  );
};

// درخواست مشاوره

export const emailConsultationRequest = async (data) => {
  const title = "درخواست مشاوره جدید";

  const templ = `
    <div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:2;color:#020621;padding:20px">
      <h2 style="color:#020621;border-bottom:2px solid #D4AF37;padding-bottom:12px">
        درخواست مشاوره جدید
      </h2>

      <p><strong>نام و نام خانوادگی:</strong> ${escapeHTML(data.name)}</p>
      <p><strong>شماره تماس:</strong> ${escapeHTML(data.phone)}</p>

      ${
        data.topic
          ? `<p><strong>موضوع مشاوره:</strong> ${escapeHTML(data.topic)}</p>`
          : ""
      }

      <div style="margin-top:20px;padding:15px;background:#f7f7f7;border-right:4px solid #D4AF37;border-radius:8px">
        <strong>توضیحات و سؤال کاربر:</strong>
        <p style="white-space:pre-wrap">${escapeHTML(data.message)}</p>
      </div>

      <p style="margin-top:25px;color:#777;font-size:12px">
        این درخواست از طریق فرم مشاوره وب‌سایت آموزشگاه بین‌المللی بشارت ارسال شده است.
      </p>
    </div>
  `;

  return sendEmail(
    process.env.EMAIL_USERNAME,
    process.env.PERSONAL_EMAIL,
    title,
    templ
  );
};
