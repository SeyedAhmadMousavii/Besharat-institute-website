
import { NextResponse } from "next/server";
import { emailConsultationRequest } from "@/helpers/email";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const data = await request.json();

    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const topic = String(data.topic || "").trim();
    const message = String(data.message || "").trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "لطفاً فیلدهای ضروری را تکمیل کنید.",
        },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      phone.length > 30 ||
      topic.length > 150 ||
      message.length > 3000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "طول اطلاعات واردشده بیش از حد مجاز است.",
        },
        { status: 400 }
      );
    }

    const result = await emailConsultationRequest({
      name,
      phone,
      topic,
      message,
    });

    if (!result) {
      return NextResponse.json(
        {
          success: false,
          message: "ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "درخواست مشاوره شما با موفقیت ثبت شد.",
    });
  } catch (error) {
    console.error("Consultation API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "خطایی رخ داد. لطفاً دوباره تلاش کنید.",
      },
      { status: 500 }
    );
  }
}
