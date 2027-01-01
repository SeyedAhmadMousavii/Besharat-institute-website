
"use client";

import React, { useEffect, useState } from "react";
import Head from "next/head";
import CourseCard from "./courseCard.jsx";

const courseCategories = [
  {
    label: "فناوری اطلاعات",
    value: "it",
    courses: [
      { id: 1, image: "/assets/coursesBanner/icdl.webp", title: "ICDL", price: "12,887,833 تومان", href: "/IntroCourse/icdl", teacher: "سیداحمد موسوی" },
      { id: 2, image: "/assets/coursesBanner/preliminarily-web.webp", title: "طراحی وب مقدماتی", price: "23,734,276 تومان", href: "/IntroCourse/webP", teacher: "سیداحمد موسوی" },
      { id: 3, image: "/assets/coursesBanner/complimentary-web.webp", title: "طراحی وب تکمیلی", price: "28,251,529 تومان", href: "/IntroCourse/webC", teacher: "سیداحمد موسوی" },
      { id: 5, image: "/assets/coursesBanner/photoshop.webp", title: "Photoshop", price: "17,647,216 تومان", href: "/IntroCourse/photoshop", teacher: "ساناز فراهانی" },
      { id: 6, image: "/assets/coursesBanner/premier.webp", title: "Premiere", price: "12,658,280 تومان", href: "/IntroCourse/premiere", teacher: "ساناز فراهانی" },
      { id: 7, image: "/assets/coursesBanner/corel.webp", title: "Corel", price: "11,830,636 تومان", href: "/IntroCourse/corel", teacher: "ساناز فراهانی" },
      { id: 26, image: "/assets/coursesBanner/ttcICDL.webp", title: "ICDL تربیت مدرس", price: "--- تومان", href: "/IntroCourse/ttcICDL", teacher: "ساناز فراهانی" },
      { id: 28, image: "/assets/coursesBanner/OAU.webp", title: "کاربر اتوماسیون اداری", price: "--- تومان", href: "/IntroCourse/OAU", teacher: "ساناز فراهانی" },
      { id: 31, image: "/assets/coursesBanner/admin.webp", title: "تولید محتوا", price: "--- تومان", href: "/IntroCourse/adminPage", teacher: "ساناز فراهانی" },
    ],
  },
  {
    label: "حسابداری",
    value: "accounting",
    courses: [
      { id: 8, image: "/assets/coursesBanner/preliminarily-accounting.webp", title: "حسابدار", price: "18,144,000 تومان", href: "/IntroCourse/accountingPage", teacher: "سیدحسین قزل ایاغ" },
      { id: 9, image: "/assets/coursesBanner/assist-accounter.webp", title: "کمک حسابدار", price: "18,480,000 تومان", href: "/IntroCourse/assistAccounting", teacher: "سیدحسین قزل ایاغ" },
      { id: 10, image: "/assets/coursesBanner/salary.webp", title: "حسابداری حقوق و دستمزد", price: "9,676,800 تومان", href: "/IntroCourse/salary", teacher: "سیدحسین قزل ایاغ" },
      { id: 11, image: "/assets/coursesBanner/bahaye-tamam.webp", title: "حسابداری بهای تمام‌شده", price: "18,144,000 تومان", href: "/IntroCourse/CostAccounting", teacher: "سیدحسین قزل ایاغ" },
      { id: 12, image: "/assets/coursesBanner/assist-mali.webp", title: "کمک متصدی تنظیم اسناد مالی", price: "19,008,138 تومان", href: "/IntroCourse/assistFinancial", teacher: "سیدحسین قزل ایاغ" },
      { id: 13, image: "/assets/coursesBanner/Holoo.webp", title: "کار با نرم‌افزار هلو", price: "18,000,000 تومان", href: "/IntroCourse/Holoo", teacher: "سیدحسین قزل ایاغ" },
      { id: 14, image: "/assets/coursesBanner/Excel .webp", title: "Excel تخصصی", price: "9,600,000 تومان", href: "/IntroCourse/Excel", teacher: "سیدحسین قزل ایاغ" },
      { id: 30, image: "/assets/coursesBanner/ttcAccounting.webp", title: "تربیت مدرس حسابداری", price: "--- تومان", href: "/IntroCourse/ttcAccounting", teacher: "ساناز فراهانی" },
      { id: 27, image: "/assets/coursesBanner/storagePage.webp", title: "انبارداری", price: "18,144,000 تومان", href: "/IntroCourse/storegePage", teacher: "ساناز فراهانی" },
    ],
  },
  {
    label: "معماری",
    value: "architecture",
    courses: [
      { id: 17, image: "/assets/coursesBanner/v-ray.webp", title: "V-Ray", price: "--- تومان", href: "/IntroCourse/Vray", teacher: "ساناز فراهانی" },
      { id: 18, image: "/assets/coursesBanner/3dMax.webp", title: "3D MAX", price: "19,051,200 تومان", href: "/IntroCourse/3dmax", teacher: "ساناز فراهانی" },
      { id: 19, image: "/assets/coursesBanner/Autocad.webp", title: "AutoCAD", price: "17,102,647 تومان", href: "/IntroCourse/Autocad", teacher: "ساناز فراهانی" },
      { id: 43, image: "/assets/coursesBanner/revit.webp", title: "Revit", price: "17,102,647 تومان", href: "/IntroCourse/revit", teacher: "ساناز فراهانی" },
      { id: 44, image: "/assets/coursesBanner/sketchup.webp", title: "sketchup", price: "17,102,647 تومان", href: "/IntroCourse/sketchup", teacher: "ساناز فراهانی" },
    ],
  },
  {
    label: "مدیریت ارشد کسب‌وکار (MBA) / توسعه فردی",
    value: "business-development",
    courses: [
      { id: 20, image: "/assets/coursesBanner/مدیر ارشد .webp", title: "MBA", price: "43,092,000 تومان", href: "/IntroCourse/MBA", teacher: "ساناز فراهانی" },
      { id: 33, image: "/assets/coursesBanner/توسعه فردی .webp", title: "توسعه فردی", price: "43,092,000 تومان", href: "/IntroCourse/coaching", teacher: "ساناز فراهانی" },
      { id: 34, image: "/assets/coursesBanner/پداگوژی .webp", title: "پداگوژی", price: "10,886,400 تومان", href: "/IntroCourse/pedagogy", teacher: "ساناز فراهانی" },
      {
  id: 35,
  image: "/assets/coursesBanner/digitalMarketing.webp",
  title: "دیجیتال مارکتینگ",
  price: "--- تومان",
  href: "/IntroCourse/digitalMarketing",
  teacher: "ساناز فراهانی",
},
{
  id: 36,
  image: "/assets/coursesBanner/internationalTrade.webp",
  title: "مهارت‌های بازرگانی و تجارت بین‌الملل",
  price: "--- تومان",
  href: "/IntroCourse/internationalTrade",
  teacher: "ساناز فراهانی",
},
    ],
  },
  {
    label: "تحلیلگری بازارهای مالی بین‌المللی",
    value: "financial-markets",
    courses: [
      { id: 15, image: "/assets/coursesBanner/digitalCurrency.webp", title: "تحلیلگر بازارهای مالی بین‌الملل", price: "37,800,000 تومان", href: "/IntroCourse/cryptocurrency", teacher: "ایلیا درخشان" },
      { id: 16, image: "/assets/coursesBanner/تحلیلگر تکنیکال .webp", title: "تحلیلگر تکنیکال", price: "41,763,617 تومان", href: "/IntroCourse/cryptocurrency2", teacher: "ایلیا درخشان" },
      { id: 29, image: "/assets/coursesBanner/ttcCrypto.webp", title: "تربیت مدرس ارز دیجیتال", price: "--- تومان", href: "/IntroCourse/ttcCrypto", teacher: "ساناز فراهانی" },
      { id: 40, image: "/assets/coursesBanner/cryptoTradingCourse.webp", title: "معاملگری ارزهای دیجیتال", price: "--- تومان", href: "/IntroCourse/cryptoTradingCourse", teacher: "ساناز فراهانی" },
      { id: 41, image: "/assets/coursesBanner/FinancialAnalysisCourse.webp", title: "تحلیلگری بنیادی فاندامنتال", price: "--- تومان", href: "/IntroCourse/FinancialAnalysisCourse", teacher: "ساناز فراهانی" },
      { id: 42, image: "/assets/coursesBanner/stockTrading.webp", title: "معاملگری بورس بین الملل ", price: "--- تومان", href: "/IntroCourse/stockTrading", teacher: "ساناز فراهانی" },
    ],
  },
  {
    label: "هوش مصنوعی",
    value: "ai",
    courses: [
      { id: 4, image: "/assets/coursesBanner/AI.webp", title: "هوش مصنوعی", price: "23,707,110 تومان", href: "/IntroCourse/AI", teacher: "ساناز فراهانی" },
      { id: 44, image: "/assets/coursesBanner/AITools.webp", title: "ابزارهای هوش مصنوعی", price: "23,707,110 تومان", href: "/IntroCourse/AITools", teacher: "ساناز فراهانی" },
    ],
  },
];

const departmentInfo = {
  it: {
    englishTitle: "Information Technology & Communication Department (ICT)",
    whyTitle: "چرا دپارتمان فناوری اطلاعات؟",
    intro: "فناوری اطلاعات و ارتباطات یکی از مهم‌ترین ارکان تحول دنیای امروز است. توسعه اینترنت، نرم‌افزارها، شبکه‌های کامپیوتری، امنیت اطلاعات و خدمات دیجیتال، شیوه فعالیت کسب‌وکارها و زندگی افراد را به‌طور اساسی تغییر داده است. امروزه تقریباً تمام سازمان‌ها و کسب‌وکارها برای مدیریت اطلاعات، ارتباطات و توسعه فعالیت‌های خود به فناوری اطلاعات وابسته هستند. دپارتمان فناوری اطلاعات و ارتباطات آموزشگاه بین‌المللی بشارت با هدف تربیت نیروی انسانی متخصص و توانمند، مجموعه‌ای از آموزش‌های کاربردی و تخصصی را در حوزه کامپیوتر، برنامه‌نویسی، طراحی وب، شبکه، امنیت اطلاعات و فناوری‌های نوین ارائه می‌کند. هدف این دپارتمان، تبدیل دانش فناوری به مهارت‌های عملی و آماده‌سازی فراگیران برای ورود به بازار کار و فعالیت در فضای دیجیتال است.",
    groups: [
      { title: "مهارت‌های پایه کامپیوتر و ICDL", items: ["مهارت‌های هفت‌گانه کامپیوتر", "کار با سیستم‌عامل Windows", "نرم‌افزارهای Microsoft Office", "Word، Excel و PowerPoint", "مدیریت اطلاعات و فایل‌ها", "اینترنت و مهارت‌های دیجیتال"] },
      { title: "برنامه‌نویسی و توسعه نرم‌افزار", items: ["برنامه‌نویسی مقدماتی و پیشرفته", "Python", "C و C++", "Java", "برنامه‌نویسی کاربردی", "طراحی و توسعه نرم‌افزار"] },
      { title: "طراحی وب و تجارت الکترونیک", items: ["طراحی وب‌سایت", "HTML و CSS", "JavaScript", "طراحی سایت با WordPress", "فروشگاه اینترنتی", "راه‌اندازی کسب‌وکارهای آنلاین"] },
      { title: "شبکه و زیرساخت", items: ["مبانی شبکه‌های کامپیوتری", "مدیریت شبکه", "مفاهیم سرور", "زیرساخت‌های فناوری اطلاعات", "مجازی‌سازی", "مدیریت سیستم‌های کامپیوتری"] },
      { title: "امنیت اطلاعات و سایبری", items: ["مبانی امنیت اطلاعات", "امنیت شبکه", "اصول حفاظت از داده‌ها", "آشنایی با تهدیدات سایبری", "مبانی امنیت سیستم‌ها"] },
      { title: "تحلیل داده و هوش تجاری", items: ["مبانی تحلیل داده", "Excel پیشرفته", "Power BI", "مصورسازی داده‌ها", "گزارش‌سازی مدیریتی", "تحلیل اطلاعات کسب‌وکار"] },
    ],
    jobs: "کارشناس فناوری اطلاعات، برنامه‌نویس، طراح وب، کارشناس شبکه، تحلیلگر داده، کارشناس پشتیبانی سیستم‌ها و متخصص خدمات دیجیتال",
    slogan: "فناوری را یاد بگیرید، مهارت بسازید و آینده شغلی خود را توسعه دهید.",
  },

  accounting: {
    englishTitle: "Accounting & Finance Department",
    whyTitle: "چرا دپارتمان حسابداری؟",
    intro: "حسابداری زبان مالی کسب‌وکارهاست. هیچ سازمان، شرکت یا مجموعه اقتصادی بدون سیستم دقیق ثبت، طبقه‌بندی، تحلیل و گزارش اطلاعات مالی نمی‌تواند عملکرد خود را به‌درستی ارزیابی و مدیریت کند. با گسترش فعالیت‌های اقتصادی، توسعه شرکت‌ها و پیچیده‌تر شدن قوانین مالیاتی و بیمه‌ای، نیاز به حسابداران متخصص و کارشناسان امور مالی بیش از گذشته اهمیت پیدا کرده است. دپارتمان حسابداری و امور مالی آموزشگاه بین‌المللی بشارت با هدف آموزش مهارت‌های تخصصی مالی و تربیت نیروی انسانی کارآمد، آموزش‌هایی را در زمینه حسابداری، حسابداری مالی، حسابداری صنعتی، مالیات، حقوق و دستمزد، امور بیمه و نرم‌افزارهای مالی ارائه می‌کند. در این دپارتمان تلاش می‌شود فراگیران علاوه بر یادگیری مفاهیم نظری، با فرآیندهای واقعی حسابداری و الزامات مالی کسب‌وکارها آشنا شوند.",
    groups: [
      { title: "حسابداری مقدماتی و کاربردی", items: ["اصول و مفاهیم حسابداری", "معادله حسابداری", "ثبت اسناد و رویدادهای مالی", "دفتر روزنامه و کل", "تهیه صورت‌های مالی", "حسابداری شرکت‌ها"] },
      { title: "حسابداری مالی و صنعتی", items: ["حسابداری مالی", "حسابداری بهای تمام‌شده", "حسابداری صنعتی", "تجزیه و تحلیل صورت‌های مالی", "مدیریت هزینه‌ها", "بودجه‌بندی و کنترل مالی"] },
      { title: "حسابداری مالیاتی", items: ["مبانی قوانین مالیاتی", "مالیات‌های مستقیم", "مالیات بر ارزش افزوده", "تنظیم اظهارنامه مالیاتی", "سامانه مؤدیان", "صورتحساب الکترونیکی", "آشنایی با فرآیندهای مالیاتی شرکت‌ها"] },
      { title: "حقوق و دستمزد و امور بیمه", items: ["محاسبه حقوق و دستمزد", "قوانین کار", "محاسبه مزایا و کسورات", "بیمه تأمین اجتماعی", "تهیه لیست بیمه", "محاسبات سنوات و عیدی"] },
      { title: "نرم‌افزارهای حسابداری", items: ["نرم‌افزارهای حسابداری کاربردی", "ثبت و مدیریت اسناد مالی", "تهیه گزارش‌های مالی", "مدیریت حساب‌های دریافتنی و پرداختنی", "انبارداری و حسابداری انبار", "Excel ویژه حسابداران"] },
      { title: "حسابداری و مدیریت مالی کسب‌وکار", items: ["مدیریت جریان نقدی", "برنامه‌ریزی مالی", "تحلیل عملکرد مالی", "مدیریت سرمایه در گردش", "کنترل هزینه‌ها", "تصمیم‌گیری مالی"] },
    ],
    jobs: "حسابدار، کمک‌حسابدار، کارشناس امور مالی، کارشناس حقوق و دستمزد، کارشناس مالیاتی، مسئول حسابداری شرکت‌ها و کارشناس تحلیل مالی",
    slogan: "حسابداری را حرفه‌ای بیاموزید و به یکی از نیروهای کلیدی هر کسب‌وکار تبدیل شوید.",
  },

  "business-development": {
    englishTitle: "Master of Business Administration (MBA) & Personal Development Department",
    whyTitle: "چرا دپارتمان مدیریت ارشد کسب‌وکار (MBA) و توسعه فردی؟",
    intro: "در دنیای رقابتی امروز، موفقیت تنها به ایده، سرمایه یا تحصیلات دانشگاهی محدود نمی‌شود. اداره یک کسب‌وکار به دانش مدیریت، برنامه‌ریزی استراتژیک، بازاریابی و تحلیل مالی نیاز دارد. در کنار آن، خودشناسی، ارتباط مؤثر، مدیریت احساسات و تصمیم‌گیری صحیح، پایه پیشرفت در زندگی و کار هستند. این دو حوزه مکمل یکدیگرند: کسی که خود را بهتر می‌شناسد و مدیریت می‌کند، در هدایت تیم، سازمان و کسب‌وکار نیز تواناتر است. دپارتمان مدیریت ارشد کسب‌وکار (MBA) و توسعه فردی آموزشگاه بین‌المللی بشارت با همین نگاه، آموزش مهارت‌های فردی و ارتباطی را در کنار دانش تخصصی مدیریت، کارآفرینی و تجارت ارائه می‌کند. هدف ما تربیت مدیران، کارآفرینان و کارشناسانی است که با شناخت ظرفیت‌های خود، آگاهانه در مسیر رشد فردی و حرفه‌ای حرکت کنند.",
    groups: [
      { title: "خودشناسی و توسعه فردی", items: ["خودشناسی و کشف توانمندی‌ها", "افزایش عزت‌نفس و اعتمادبه‌نفس", "هدف‌گذاری فردی و برنامه‌ریزی برای موفقیت", "مدیریت باورها و نگرش‌ها"] },
      { title: "هوش هیجانی و مدیریت احساسات", items: ["مبانی هوش هیجانی و خودآگاهی هیجانی", "مدیریت احساسات و خشم", "کنترل استرس", "همدلی و درک دیگران"] },
      { title: "مهارت‌های ارتباطی", items: ["اصول ارتباط مؤثر و ارتباطات بین‌فردی", "فن بیان و سخنوری", "زبان بدن و شنیدن فعال", "مذاکره و متقاعدسازی"] },
      { title: "مدیریت زمان و بهره‌وری فردی", items: ["مدیریت زمان و اولویت‌بندی فعالیت‌ها", "برنامه‌ریزی روزانه و هفتگی", "افزایش تمرکز و مدیریت اهمال‌کاری", "ایجاد عادت‌های سازنده"] },
      { title: "مهارت‌های زندگی", items: ["حل مسئله و تصمیم‌گیری آگاهانه", "تفکر انتقادی", "مدیریت تعارض", "تاب‌آوری و سازگاری با تغییرات"] },
      { title: "کوچینگ، مسیر شغلی و مهارت‌های حرفه‌ای", items: ["آشنایی با اصول کوچینگ", "کشف استعدادها و طراحی مسیر شغلی", "برنامه‌ریزی پیشرفت حرفه‌ای", "مهارت‌های مصاحبه شغلی و توسعه برند شخصی", "کار تیمی، مسئولیت‌پذیری و رهبری فردی", "خلاقیت، نوآوری و رفتار حرفه‌ای در محیط کار"] },
      { title: "مدیریت، رهبری و استراتژی سازمانی", items: ["اصول و مبانی مدیریت سازمان", "رهبری و تصمیم‌گیری سازمانی", "برنامه‌ریزی و تدوین استراتژی", "تحلیل محیط کسب‌وکار و رقبا", "مدیریت عملکرد، تغییر و نوآوری", "توسعه بازار و طراحی برنامه رشد سازمان"] },
      { title: "مدیریت منابع انسانی", items: ["اصول مدیریت منابع انسانی", "جذب، مصاحبه و استخدام", "آموزش و توسعه کارکنان", "ارزیابی عملکرد", "قوانین کار، روابط و ارتباطات سازمانی"] },
      { title: "بازاریابی و فروش", items: ["اصول بازاریابی و استراتژی‌های فروش", "رفتار مصرف‌کننده و تحقیقات بازار", "بازاریابی دیجیتال", "مدیریت ارتباط با مشتری (CRM)", "برندینگ و توسعه برند"] },
      { title: "کارآفرینی و راه‌اندازی کسب‌وکار", items: ["ایده‌پردازی، فرصت‌شناسی و اعتبارسنجی ایده", "طراحی مدل کسب‌وکار", "تدوین طرح کسب‌وکار", "مدیریت استارتاپ", "توسعه و مقیاس‌پذیری کسب‌وکار"] },
      { title: "مدیریت مالی و اقتصادی", items: ["اصول مدیریت مالی و بودجه‌بندی", "تحلیل صورت‌های مالی", "مدیریت جریان نقدی", "ارزیابی اقتصادی پروژه‌ها", "مدیریت هزینه و سودآوری"] },
      { title: "مدیریت پروژه", items: ["مبانی و استانداردهای مدیریت پروژه", "برنامه‌ریزی و کنترل پروژه", "مدیریت منابع، زمان و هزینه", "مدیریت ریسک پروژه"] },
      { title: "تجارت و کسب‌وکار بین‌المللی", items: ["مبانی تجارت بین‌الملل", "صادرات و واردات", "بازاریابی و توسعه بازارهای بین‌المللی", "مذاکرات تجاری و مدیریت روابط تجاری خارجی"] },
    ],
    jobs: "فراگیران این دپارتمان مهارت‌های فردی و اجتماعی خود را تقویت می‌کنند، ارتباطات مؤثرتری می‌سازند و تصمیم‌های آگاهانه‌تری می‌گیرند. آنان همچنین می‌توانند در مسیرهای شغلی مدیریت ارشد کسب‌وکار (MBA)، مدیریت فروش، بازاریابی، منابع انسانی، مدیریت پروژه، مشاوره کسب‌وکار، کارآفرینی و توسعه سازمانی فعالیت کنند.",
    slogan: "روی توانمندی‌های خود سرمایه‌گذاری کنید، مدیریت را بیاموزید و کسب‌وکار خود را هوشمندانه بسازید.",
  },

  "financial-markets": {
    englishTitle: "International Financial Markets Analysis Department (Forex & Cryptocurrency)",
    whyTitle: "چرا دپارتمان تحلیلگری بازارهای مالی بین‌المللی؟",
    intro: "فعالیت در بازارهای مالی تنها به داشتن سرمایه یا دنبال کردن اخبار محدود نمی‌شود. توانایی تحلیل بازار، شناخت ابزارهای معاملاتی، مدیریت ریسک، کنترل هیجانات و تصمیم‌گیری بر پایه داده، از مهم‌ترین مهارت‌های یک تحلیلگر حرفه‌ای هستند. بازارهای فارکس و ارز دیجیتال نوسان و ریسک بالایی دارند. ورود به آن‌ها بدون آموزش و برنامه مشخص می‌تواند به تصمیم‌های هیجانی و زیان‌های سنگین منجر شود. دپارتمان تحلیلگری بازارهای مالی بین‌المللی آموزشگاه بین‌المللی بشارت با رویکردی کاربردی و تحلیلی، زمینه یادگیری مفاهیم فارکس، ارزهای دیجیتال، تحلیل تکنیکال، تحلیل فاندامنتال و مدیریت سرمایه را فراهم می‌کند. هدف این دپارتمان، تربیت تحلیلگرانی است که بازار را اصولی بررسی کنند، ریسک را بشناسند و آگاهانه و مسئولانه تصمیم بگیرند.",
    groups: [
      { title: "مبانی بازارهای مالی بین‌المللی", items: ["آشنایی با ساختار بازارهای مالی", "شناخت انواع بازارها و دارایی‌ها", "مفاهیم عرضه، تقاضا و نقدشوندگی", "آشنایی با انواع سفارش‌ها", "شناخت اصطلاحات معاملاتی", "آشنایی با قوانین و ریسک‌های بازار"] },
      { title: "بازار فارکس (Forex)", items: ["مبانی بازار تبادل ارز", "شناخت جفت‌ارزها", "مفاهیم پیپ، لات و اسپرد", "آشنایی با اهرم و مارجین", "ساعات و جلسات معاملاتی", "کار با پلتفرم‌های معاملاتی"] },
      { title: "ارزهای دیجیتال (Cryptocurrency)", items: ["مبانی بلاک‌چین", "شناخت بیت‌کوین، اتریوم و آلت‌کوین‌ها", "آشنایی با انواع کیف پول", "آشنایی با صرافی‌های متمرکز و غیرمتمرکز", "امنیت دارایی‌های دیجیتال", "شناسایی پروژه‌های پرریسک و کلاهبرداری‌ها"] },
      { title: "تحلیل تکنیکال", items: ["نمودارخوانی و الگوهای شمعی", "شناخت روند و ساختار بازار", "سطوح حمایت و مقاومت", "الگوهای قیمتی", "اندیکاتورها و اسیلاتورها", "تحلیل چند بازه زمانی"] },
      { title: "تحلیل فاندامنتال و اقتصادی", items: ["شاخص‌های مهم اقتصاد کلان", "نرخ بهره و سیاست بانک‌های مرکزی", "کار با تقویم اقتصادی", "تحلیل اثر اخبار بر بازار", "ارزیابی پروژه‌های ارز دیجیتال", "آشنایی با داده‌های درون‌زنجیره‌ای"] },
      { title: "مدیریت سرمایه و روان‌شناسی معامله‌گری", items: ["اصول مدیریت ریسک", "تعیین حجم معامله و حد ضرر", "نسبت ریسک به بازده", "کنترل ترس و طمع", "انضباط معاملاتی", "پیشگیری از معاملات هیجانی"] },
      { title: "استراتژی و تحلیلگری حرفه‌ای", items: ["طراحی برنامه معاملاتی", "آزمون استراتژی با داده‌های گذشته", "تمرین در حساب آزمایشی", "ثبت و ارزیابی معاملات", "تهیه گزارش تحلیلی", "اخلاق حرفه‌ای در تحلیلگری"] },
    ],
    jobs: "شرکت‌کنندگان در این دپارتمان می‌توانند نمودارها و داده‌های اقتصادی را بهتر تحلیل کنند، ریسک معاملات را بسنجند، برنامه معاملاتی تدوین کنند و گزارش‌های تحلیلی بنویسند. این مهارت‌ها پایه‌ای برای فعالیت در زمینه تحلیل بازار، تولید محتوای مالی و پژوهش بازارهای مالی است.",
    slogan: "بزرگ‌ترین سرمایه شما در بازارهای مالی، دانش، انضباط و مدیریت ریسک است.",
    riskWarning: "هشدار ریسک: فعالیت در بازارهای فارکس و ارز دیجیتال با احتمال از دست رفتن بخشی یا تمام سرمایه همراه است. این آموزش‌ها توصیه سرمایه‌گذاری یا تضمین سود نیستند.",
  },

  ai: {
    englishTitle: "Artificial Intelligence Department (AI)",
    whyTitle: "چرا دپارتمان هوش مصنوعی؟",
    intro: "هوش مصنوعی یکی از مهم‌ترین فناوری‌های تحول‌آفرین عصر حاضر است که در حال تغییر ساختار صنایع، کسب‌وکارها، آموزش، پزشکی، بازاریابی، تولید محتوا و بسیاری از فعالیت‌های انسانی است. فناوری‌های مبتنی بر هوش مصنوعی این امکان را فراهم کرده‌اند که بسیاری از فرآیندهای پیچیده با سرعت و دقت بیشتری انجام شوند. از تحلیل داده‌ها و پردازش زبان طبیعی گرفته تا تولید تصویر، ویدئو، صدا و اتوماسیون فعالیت‌های سازمانی، هوش مصنوعی فرصت‌های جدیدی برای یادگیری، اشتغال و کارآفرینی ایجاد کرده است. دپارتمان هوش مصنوعی آموزشگاه بین‌المللی بشارت با هدف آشنایی تخصصی و کاربردی فراگیران با فناوری‌های نوین، آموزش‌هایی را در زمینه ابزارهای هوش مصنوعی، پرامپت‌نویسی، یادگیری ماشین، تحلیل داده، تولید محتوای هوشمند و اتوماسیون ارائه می‌کند.",
    groups: [
      { title: "مبانی و کاربردهای هوش مصنوعی", items: ["آشنایی با هوش مصنوعی", "تاریخچه و مفاهیم AI", "کاربردهای هوش مصنوعی در صنایع", "هوش مصنوعی مولد", "آشنایی با مدل‌های زبانی بزرگ", "اصول استفاده مسئولانه از AI"] },
      { title: "ابزارهای هوش مصنوعی و دستیارهای هوشمند", items: ["کار با ChatGPT", "آشنایی با Claude", "ابزارهای هوشمند Google", "ابزارهای تولید تصویر", "ابزارهای تولید و ویرایش ویدئو", "دستیارهای هوشمند کسب‌وکار"] },
      { title: "مهندسی پرامپت", items: ["اصول پرامپت‌نویسی", "طراحی دستورهای حرفه‌ای", "پرامپت‌نویسی برای تولید محتوا", "پرامپت‌نویسی تخصصی", "طراحی گردش کار با هوش مصنوعی", "ارزیابی و بهینه‌سازی خروجی مدل‌ها"] },
      { title: "هوش مصنوعی در تولید محتوا و دیجیتال مارکتینگ", items: ["تولید محتوای متنی", "تولید تصویر با AI", "تولید ویدئو با AI", "طراحی تبلیغات هوشمند", "تولید محتوای شبکه‌های اجتماعی", "بازاریابی مبتنی بر هوش مصنوعی"] },
      { title: "برنامه‌نویسی و توسعه هوش مصنوعی", items: ["مبانی Python", "مفاهیم یادگیری ماشین", "یادگیری عمیق", "پردازش زبان طبیعی", "بینایی ماشین", "طراحی پروژه‌های هوش مصنوعی"] },
      { title: "هوش مصنوعی در کسب‌وکار و مدیریت", items: ["اتوماسیون فرآیندهای سازمانی", "تحلیل داده‌های کسب‌وکار", "هوش مصنوعی در بازاریابی", "دستیارهای هوشمند سازمانی", "افزایش بهره‌وری با AI", "کاربرد هوش مصنوعی در تصمیم‌گیری"] },
      { title: "تولید محتوای چندرسانه‌ای با هوش مصنوعی", items: ["طراحی گرافیک با AI", "تولید تصاویر تبلیغاتی", "ساخت ویدئوهای حرفه‌ای", "تولید و ویرایش صدا", "ساخت آواتارهای دیجیتال", "متحرک‌سازی تصاویر و شخصیت‌ها"] },
    ],
    jobs: "تولید محتوای هوشمند، مهندسی پرامپت، تحلیل داده، توسعه راهکارهای هوش مصنوعی، اتوماسیون کسب‌وکار و بازاریابی دیجیتال",
    slogan: "آینده متعلق به کسانی است که فناوری را می‌شناسند و از آن هوشمندانه استفاده می‌کنند.",
  },

  architecture: {
    englishTitle: "Architecture & Design Department",
    whyTitle: "چرا دپارتمان معماری؟",
    intro: "معماری تلفیقی از هنر، علم، خلاقیت و دانش فنی است. طراحی فضاهای زندگی و کار، علاوه بر زیبایی‌شناسی، به شناخت اصول فنی، سازه‌ای، عملکردی، محیطی و نیازهای انسانی وابسته است. با توسعه شهرها، گسترش صنعت ساختمان و پیشرفت فناوری‌های طراحی، نیاز به معماران، طراحان و متخصصانی که بتوانند ایده‌های خلاقانه را به طرح‌های اجرایی تبدیل کنند، بیش از گذشته اهمیت پیدا کرده است. دپارتمان معماری و طراحی آموزشگاه بین‌المللی بشارت با هدف آموزش مهارت‌های تخصصی در زمینه طراحی معماری، نقشه‌کشی، مدل‌سازی سه‌بعدی، طراحی داخلی و نرم‌افزارهای تخصصی، بستری برای رشد توانایی‌های هنری و فنی علاقه‌مندان فراهم می‌کند.",
    groups: [
      { title: "مبانی معماری و طراحی", items: ["مبانی هنرهای تجسمی", "اصول و مبانی طراحی معماری", "شناخت فضا و فرم", "ترکیب‌بندی و تناسبات", "مبانی رنگ و نور", "اسکیس و طراحی دستی"] },
      { title: "نقشه‌کشی و ترسیم فنی", items: ["نقشه‌کشی ساختمان", "اصول ترسیم فنی", "پلان، نما و مقطع", "جزئیات اجرایی ساختمان", "نقشه‌خوانی", "آشنایی با نقشه‌های معماری و ساختمانی"] },
      { title: "نرم‌افزارهای تخصصی معماری", items: ["AutoCAD", "Revit", "SketchUp", "3ds Max", "V-Ray", "نرم‌افزارهای رندرینگ و ارائه معماری"] },
      { title: "طراحی داخلی و دکوراسیون", items: ["اصول طراحی داخلی", "طراحی فضاهای مسکونی", "طراحی فضاهای اداری و تجاری", "طراحی مبلمان", "نورپردازی داخلی", "انتخاب متریال و مصالح", "رنگ‌شناسی در طراحی داخلی"] },
      { title: "مدل‌سازی سه‌بعدی و رندرینگ", items: ["مدل‌سازی سه‌بعدی", "طراحی حجم", "نورپردازی سه‌بعدی", "متریال‌سازی", "رندرینگ حرفه‌ای", "ارائه و پرزنت پروژه‌های معماری"] },
      { title: "طراحی و مستندسازی پروژه‌های ساختمانی", items: ["آشنایی با فرآیند طراحی ساختمان", "نقشه‌های فاز یک و فاز دو", "جزئیات اجرایی", "آشنایی با مصالح ساختمانی", "اصول مستندسازی پروژه", "مبانی متره و برآورد"] },
      { title: "طراحی دیجیتال و فناوری‌های نوین معماری", items: ["طراحی پارامتریک", "مدل‌سازی اطلاعات ساختمان (BIM)", "کاربرد هوش مصنوعی در معماری", "طراحی مفهومی با ابزارهای دیجیتال", "ارائه هوشمند پروژه‌های معماری"] },
    ],
    jobs: "طراحی معماری، نقشه‌کشی، طراحی داخلی، مدل‌سازی سه‌بعدی، رندرینگ، ترسیم فنی و همکاری با دفاتر معماری و شرکت‌های ساختمانی",
    slogan: "ایده‌های خود را به طرح تبدیل کنید و با دانش و خلاقیت، فضاهای آینده را بسازید.",
  },
};

const DEFAULT_TAB = "it";

function getValidTab(value) {
  return courseCategories.some((category) => category.value === value)
    ? value
    : DEFAULT_TAB;
}

function DepartmentIntroduction({ info }) {
  if (!info) return null;

  return (
    <div className="mb-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(16,27,69,0.06)]">
      <div className="border-b border-slate-100 bg-gradient-to-l from-[#000080] to-[#192958] px-5 py-7 text-white sm:px-8 sm:py-9">
        <span className="inline-flex rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 font-fa text-xs font-bold text-[#E6C45A]">
          دپارتمان تخصصی بشارت
        </span>

        <h2 className="mt-4 font-fa text-xl font-extrabold leading-9 sm:text-2xl">
          {info.englishTitle}
        </h2>

        <div className="mt-3 h-1 w-16 rounded-full bg-[#D4AF37]" />
      </div>

      <div className="p-5 sm:p-8">
        <section className="mb-9">
          <h3 className="mb-3 flex items-center gap-2 font-fa text-lg font-extrabold text-[#000080]">
            <span className="h-6 w-1 rounded-full bg-[#D4AF37]" />
            {info.whyTitle}
          </h3>

          <p className="font-fa text-sm leading-9 text-slate-600 sm:text-base sm:leading-10">
            {info.intro}
          </p>
        </section>

        <section>
          <div className="mb-5">
            <h3 className="font-fa text-lg font-extrabold text-[#000080]">
              گروه‌های آموزشی
            </h3>
            <p className="mt-2 font-fa text-sm leading-7 text-slate-500">
              زمینه‌های تخصصی و مهارت‌هایی که در این دپارتمان ارائه می‌شوند.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {info.groups.map((group, index) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-lg hover:shadow-[#000080]/5"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#000080] font-fa text-sm font-extrabold text-[#E6C45A]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h4 className="font-fa text-sm font-extrabold leading-7 text-[#000080]">
                    {group.title}
                  </h4>
                </div>

                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-fa text-xs leading-6 text-slate-600 sm:text-sm"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-9 rounded-2xl border border-[#D4AF37]/25 bg-[#FBF9F1] p-5 sm:p-6">
          <h3 className="mb-3 font-fa text-base font-extrabold text-[#000080]">
            فرصت‌های شغلی و دستاوردهای آموزشی
          </h3>

          <p className="font-fa text-sm leading-8 text-slate-600">
            فراگیران این دپارتمان می‌توانند در مسیرهای زیر فعالیت کنند:
          </p>

          <p className="mt-2 font-fa text-sm font-semibold leading-8 text-[#000080]">
            {info.jobs}
          </p>
        </section>

        <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#000080] px-5 py-4">
          <div className="h-8 w-1 shrink-0 rounded-full bg-[#D4AF37]" />
          <p className="font-fa text-sm font-bold leading-8 text-white">
            {info.slogan}
          </p>
        </div>

        {info.riskWarning && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="font-fa text-xs font-semibold leading-7 text-red-800 sm:text-sm">
              {info.riskWarning}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  const [activeTab, setActiveTab] = useState(DEFAULT_TAB);
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  useEffect(() => {
    const syncTabFromUrl = () => {
      const hashValue = window.location.hash.slice(1);
      const queryValue = new URLSearchParams(window.location.search).get("tab");
      setActiveTab(getValidTab(hashValue || queryValue));
    };

    syncTabFromUrl();
    window.addEventListener("hashchange", syncTabFromUrl);
    window.addEventListener("popstate", syncTabFromUrl);

    return () => {
      window.removeEventListener("hashchange", syncTabFromUrl);
      window.removeEventListener("popstate", syncTabFromUrl);
    };
  }, []);

  useEffect(() => {
    if (!showModal) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowModal(false);
        setSelectedCourse("");
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [showModal]);

  const selectTab = (value) => {
    setActiveTab(value);

    if (typeof window !== "undefined") {
      const nextUrl =
        window.location.pathname +
        window.location.search +
        "#" +
        value;

      window.history.pushState({}, "", nextUrl);
    }
  };

  const activeCategory =
    courseCategories.find((category) => category.value === activeTab) ||
    courseCategories[0];

  const openRegistrationModal = (title) => {
    setSelectedCourse(title);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCourse("");
  };

  return (
    <>
      <Head>
        <title>دوره‌های آموزشی | آموزشگاه بشارت</title>
        <meta
          name="description"
          content="مشاهده دوره‌های تخصصی فناوری اطلاعات، حسابداری، معماری، مدیریت ارشد کسب‌وکار و توسعه فردی، تحلیلگری بازارهای مالی بین‌المللی و هوش مصنوعی در آموزشگاه بشارت."
        />
        <meta
          name="keywords"
          content="دوره آموزشی, فناوری اطلاعات, حسابداری, معماری, مدیریت ارشد کسب و کار, توسعه فردی, تحلیلگری بازارهای مالی, فارکس, ارز دیجیتال, هوش مصنوعی, بشارت"
        />
      </Head>

      <main className="min-h-screen w-full bg-[#F5F6FA] px-3 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <header className="mb-7 text-center">
            <span className="mb-3 inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 font-fa text-xs font-bold text-[#987719]">
              آموزشگاه بشارت
            </span>

            <h1 className="font-fa text-2xl font-extrabold tracking-tight text-[#000080] sm:text-3xl">
              دپارتمان‌ها
            </h1>

            <p className="mx-auto mt-3 max-w-2xl font-fa text-sm leading-7 text-slate-500 sm:text-base">
              مسیر یادگیری موردنظرتان را انتخاب کنید و با دپارتمان‌های تخصصی و دوره‌های آموزشی هر حوزه آشنا شوید.
            </p>
          </header>

          <div
            className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_8px_30px_rgba(16,27,69,0.06)] md:grid-cols-6 md:gap-3"
            role="tablist"
            aria-label="دسته‌بندی دوره‌ها"
          >
            {courseCategories.map((category) => {
              const isActive = activeTab === category.value;

              return (
                <button
                  key={category.value}
                  id={"tab-" + category.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={"panel-" + category.value}
                  onClick={() => selectTab(category.value)}
                  className={
                    "min-h-[56px] rounded-xl px-1 py-2 text-center font-fa text-xs font-bold leading-5 transition-all duration-200 sm:px-2 sm:text-sm " +
                    (isActive
                      ? "bg-[#000080] text-white shadow-lg shadow-[#000080]/20 ring-2 ring-[#D4AF37]/70"
                      : "bg-slate-50 text-slate-600 hover:bg-[#D4AF37]/10 hover:text-[#000080]")
                  }
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <DepartmentIntroduction
              info={departmentInfo[activeCategory.value]}
            />
          </div>

          <section
            id={"panel-" + activeCategory.value}
            role="tabpanel"
            aria-labelledby={"tab-" + activeCategory.value}
            className="mt-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-fa text-lg font-extrabold text-[#000080] sm:text-xl">
                  دوره‌های {activeCategory.label}
                </h2>

                <p className="mt-1 font-fa text-xs text-slate-500 sm:text-sm">
                  {activeCategory.courses.length} دوره برای انتخاب شما
                </p>
              </div>

              <span className="rounded-full bg-white px-3 py-1.5 font-fa text-xs font-semibold text-slate-500 shadow-sm ring-1 ring-slate-200">
                آموزش تخصصی و مهارتی
              </span>
            </div>

            <div className="flex flex-wrap items-stretch justify-center gap-x-7 gap-y-9 sm:gap-x-16 sm:gap-y-10">
              {activeCategory.courses.map((course) => (
                <div
                  key={course.id}
                  className="w-full min-w-0 max-w-[340px] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] xl:w-[calc(25%-1.5rem)]"
                >
                  <CourseCard
                    title={course.title}
                    href={course.href}
                    price={course.price}
                    image={course.image}
                    teacher={course.teacher}
                    id={course.id}
                    onButtonClick={() =>
                      openRegistrationModal(course.title)
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 overflow-hidden rounded-3xl bg-[#000080] px-6 py-9 text-center shadow-xl sm:px-10 sm:py-12">
            <span className="font-fa text-xs font-bold tracking-widest text-[#E6C45A]">
              BESHARAT INTERNATIONAL ACADEMY
            </span>

            <h2 className="mt-4 font-fa text-xl font-extrabold text-white sm:text-2xl">
              آموزشگاه بین‌المللی بشارت مسیر یادگیری، مهارت و پیشرفت
            </h2>

            <p className="mx-auto mt-5 max-w-4xl font-fa text-sm leading-9 text-slate-200 sm:text-base">
              در آموزشگاه بین‌المللی بشارت، آموزش را ابزاری برای توانمندسازی
              افراد و ایجاد فرصت‌های جدید می‌دانیم. دپارتمان‌های تخصصی بشارت
              با هدف توسعه دانش، ارتقای مهارت‌های کاربردی و آماده‌سازی
              علاقه‌مندان برای حضور مؤثر در بازار کار و فضای کسب‌وکار طراحی
              شده‌اند. ما تلاش می‌کنیم با ارائه آموزش‌های متنوع و متناسب با
              تحولات روز، بستری برای رشد فردی، توسعه حرفه‌ای و پیشرفت اقتصادی
              فراهم کنیم.
            </p>

            <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#D4AF37]" />

            <p className="mt-5 font-fa text-base font-extrabold text-[#E6C45A] sm:text-lg">
              بشارت دانش امروز، مهارت فردا، فرصت‌های جهانی.
            </p>
          </section>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
            <button
              type="button"
              aria-label="بستن پنجره"
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeModal}
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="registration-modal-title"
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.25)]"
            >
              <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8960F] p-5 text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                  <svg
                    className="h-8 w-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>

                <h3
                  id="registration-modal-title"
                  className="font-fa text-xl font-bold text-white"
                >
                  ثبت‌نام غیرفعال
                </h3>
              </div>

              <div className="p-6 text-center">
                <p className="mb-2 font-fa text-lg font-semibold text-[#1A1A2E]">
                  دوره {selectedCourse}
                </p>

                <p className="font-fa text-base leading-8 text-[#1A1A2E]">
                  در حال حاضر امکان ثبت‌نام به‌صورت آنلاین وجود ندارد.
                </p>

                <div className="mt-4 rounded-xl border border-[#E8E8F0] bg-[#F8F9FA] p-4">
                  <p className="font-fa text-sm font-medium text-[#000080]">
                    برای ثبت‌نام با شماره زیر تماس بگیرید:
                  </p>

                  <a
                    href="tel:09302758881"
                    dir="ltr"
                    className="mt-2 inline-block font-fa text-lg font-bold text-[#B8960F]"
                  >
                    ۰۹۳۰۲۷۵۸۸۸۱
                  </a>
                </div>
              </div>

              <div className="border-t border-[#E8E8F0] bg-[#F8F9FA] p-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full rounded-xl bg-[#D4AF37] py-3 font-fa font-bold text-white shadow-md transition-all hover:bg-[#B8960F] hover:shadow-lg"
                >
                  متوجه شدم
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
