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
