import Image from "next/image";
import Head from "next/head";

const ArchitecturalDrafting = () => {
    return (
        <div className="text-[#1A1A2E] container mx-auto bg-white p-6">
            <Head>
                <title>نقشه‌کشی معماری چیست؟ انواع نقشه، نرم‌افزار و بازار کار | آموزشگاه بشارت</title>
                <meta
                    name="description"
                    content="نقشه‌کشی معماری چیست و از کجا شروع کنیم؟ آشنایی با انواع نقشه، مقیاس، نرم‌افزارهای AutoCAD و Revit، مراحل یادگیری و بازار کار به زبان ساده."
                />
                <meta
                    name="keywords"
                    content="نقشه‌کشی معماری, نقشه‌کشی معماری چیست, آموزش نقشه‌کشی معماری, انواع نقشه معماری, نرم‌افزار نقشه‌کشی, مقیاس نقشه, بازار کار نقشه‌کشی"
                />
            </Head>

            <div className="w-full md:w-2/3 rounded-2xl flex justify-center m-auto mb-3">
                <Image
                    src="/assets/maghalat/architecture.webp"
                    alt="نقشه‌کشی معماری و ترسیم پلان ساختمان"
                    width={800}
                    height={400}
                    className="w-full h-auto rounded-2xl"
                />
            </div>

            <h1 className="text-3xl font-extrabold flex justify-center text-center mb-6 text-[#D4AF37]">
                نقشه‌کشی معماری چیست؟ راهنمای کامل از صفر
            </h1>

            <p className="text-justify leading-8 mb-4 px-4">
                پیش از آنکه نخستین آجر یک ساختمان گذاشته شود، همه‌چیز روی نقشه شکل می‌گیرد؛ از جای دیوارها و پنجره‌ها تا ارتفاع سقف و مسیر پله. نقشه‌کشی معماری زبان مشترکی است که ایده معمار را به ساختمانی واقعی تبدیل می‌کند.
            </p>

            <p className="text-justify leading-8 mb-4 px-4">
                در این مقاله با مفهوم نقشه‌کشی معماری، انواع نقشه‌ها، مقیاس‌ها، نرم‌افزارها، مراحل یادگیری و بازار کار آن آشنا می‌شوید.
            </p>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                نقشه‌کشی معماری چیست؟
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                نقشه‌کشی معماری (Architectural Drafting) یعنی نمایش دقیق طرح یک ساختمان با خط، نماد، اندازه و مقیاس. این نقشه‌ها به کارفرما، مهندس و مجری نشان می‌دهند که ساختمان چه شکلی دارد و چگونه باید ساخته شود.
            </p>

            <p className="text-justify leading-8 mb-4 px-4">
                نقشه خوب سه ویژگی دارد: دقیق است، خوانا است و از استاندارد مشخصی پیروی می‌کند. یک اندازه اشتباه یا علامت مبهم می‌تواند در کارگاه به دوباره‌کاری و هزینه اضافی منجر شود.
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border-r-4 border-[#D4AF37]">
                <p className="text-justify leading-8 text-[#000080] font-semibold">
                    چرا نقشه‌کشی معماری اهمیت دارد؟
                </p>
                <p className="text-justify leading-8 mt-2 text-[#1A1A2E]">
                    نقشه معماری به تمام افراد حاضر در یک پروژه ساختمانی کمک می‌کند برداشت مشترکی از طرح داشته باشند. بدون نقشه دقیق، اجرای درست ابعاد، محل فضاها، بازشوها و جزئیات ساختمان بسیار دشوار خواهد بود.
                </p>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                تفاوت معماری و نقشه‌کشی معماری
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                معماری و نقشه‌کشی معماری دو حوزه مرتبط هستند، اما وظایف و خروجی‌های متفاوتی دارند. معماری بیشتر بر طراحی فضا و حل مسائل مربوط به ساختمان تمرکز می‌کند، در حالی که نقشه‌کشی معماری وظیفه نمایش دقیق و استاندارد طرح را بر عهده دارد.
            </p>

            <div className="overflow-x-auto mx-4 my-6 rounded-2xl border border-[#E8E8F0]">
                <table className="w-full min-w-[500px] text-right border-collapse">
                    <thead>
                        <tr className="bg-[#000080] text-white">
                            <th className="p-4 border border-white/10">معماری</th>
                            <th className="p-4 border border-white/10">نقشه‌کشی معماری</th>
                        </tr>
                    </thead>
                    <tbody className="leading-8">
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0]">طراحی فضا، عملکرد و زیبایی ساختمان</td>
                            <td className="p-4 border border-[#E8E8F0]">ترسیم دقیق طرح برای ارائه و اجرا</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0]">تمرکز بر ایده و حل مسئله فضایی</td>
                            <td className="p-4 border border-[#E8E8F0]">تمرکز بر دقت، استاندارد و جزئیات</td>
                        </tr>
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0]">معمولاً نیازمند تحصیلات دانشگاهی</td>
                            <td className="p-4 border border-[#E8E8F0]">قابل یادگیری در دوره‌های مهارتی</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0]">خروجی: طرح و مفهوم کلی</td>
                            <td className="p-4 border border-[#E8E8F0]">خروجی: نقشه‌های قابل خواندن و اجرا</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p className="text-justify leading-8 mb-4 px-4">
                نکته مهم این است که مسئولیت طراحی و امضای رسمی نقشه‌های ساختمانی بر عهده مهندسان دارای صلاحیت قانونی است و نقشه‌کش در کنار آن‌ها فعالیت می‌کند. یادگیری نقشه‌کشی به‌تنهایی مجوز امضای رسمی نقشه‌های ساختمانی را ایجاد نمی‌کند.
            </p>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                انواع نقشه‌های معماری
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                برای نمایش کامل یک ساختمان، معمولاً به چند نوع نقشه نیاز است. هر نقشه بخش مشخصی از ساختمان را نشان می‌دهد و اطلاعات متفاوتی را در اختیار مهندسان و مجریان قرار می‌دهد.
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border border-[#E8E8F0]">
                <ul className="list-disc list-inside leading-10 px-2 text-[#1A1A2E]">
                    <li>
                        <span className="font-bold text-[#000080]">سایت‌پلان (Site Plan):</span>
                        موقعیت ساختمان در زمین، دسترسی‌ها، محوطه و جهت شمال را نمایش می‌دهد.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">پلان (Plan):</span>
                        برش افقی ساختمان و نمای آن از بالا است و دیوارها، درها، پنجره‌ها و فضاها را نشان می‌دهد.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">نما (Elevation):</span>
                        تصویر روبه‌روی هر ضلع بیرونی ساختمان را نمایش می‌دهد.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">برش یا مقطع (Section):</span>
                        برش عمودی برای نمایش ارتفاع‌ها، سقف‌ها و پله است.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">پلان بام:</span>
                        شیب‌بندی و محل آبروهای بام را مشخص می‌کند.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">جزئیات اجرایی یا دیتیل (Detail):</span>
                        اتصال‌ها و مصالح را در ابعاد بزرگ‌تر نمایش می‌دهد.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">پرسپکتیو و مدل سه‌بعدی:</span>
                        طرح را به شکلی قابل درک برای کارفرما نمایش می‌دهد.
                    </li>
                </ul>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                مقیاس در نقشه‌کشی معماری
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                مقیاس، نسبت اندازه روی نقشه به اندازه واقعی است. در مقیاس ۱:۱۰۰ هر یک سانتی‌متر روی کاغذ برابر با ۱۰۰ سانتی‌متر، یعنی یک متر، در واقعیت است. انتخاب مقیاس مناسب باعث می‌شود نقشه هم خوانا باشد و هم تمام جزئیات موردنیاز را نمایش دهد.
            </p>

            <div className="overflow-x-auto mx-4 my-6 rounded-2xl border border-[#E8E8F0]">
                <table className="w-full min-w-[450px] text-right border-collapse">
                    <thead>
                        <tr className="bg-[#000080] text-white">
                            <th className="p-4 border border-white/10">مقیاس</th>
                            <th className="p-4 border border-white/10">کاربرد رایج</th>
                        </tr>
                    </thead>
                    <tbody className="leading-8">
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0] font-bold">۱:۵۰۰ یا ۱:۲۰۰</td>
                            <td className="p-4 border border-[#E8E8F0]">سایت‌پلان و جانمایی ساختمان</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0] font-bold">۱:۱۰۰</td>
                            <td className="p-4 border border-[#E8E8F0]">پلان، نما و برش در مرحله طراحی</td>
                        </tr>
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0] font-bold">۱:۵۰</td>
                            <td className="p-4 border border-[#E8E8F0]">نقشه‌های اجرایی</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0] font-bold">۱:۲۰ تا ۱:۵</td>
                            <td className="p-4 border border-[#E8E8F0]">جزئیات و دیتیل‌ها</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="bg-gradient-to-r from-[#D4AF37]/10 to-transparent rounded-2xl p-6 mx-4 my-6 border-r-4 border-[#D4AF37]">
                <p className="text-justify leading-8 text-[#000080] font-bold">
                    یک مثال ساده از محاسبه مقیاس
                </p>
                <p className="text-justify leading-8 mt-2 text-[#1A1A2E]">
                    فرض کنید طول یک دیوار در واقعیت ۵ متر باشد. در مقیاس ۱:۱۰۰ این دیوار باید با طول ۵ سانتی‌متر و در مقیاس ۱:۵۰ با طول ۱۰ سانتی‌متر روی نقشه ترسیم شود.
                </p>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                اصول مهم نقشه‌کشی معماری
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                یک نقشه معماری استاندارد باید به‌گونه‌ای ترسیم شود که تمام افراد بتوانند اطلاعات آن را به‌درستی بخوانند و تفسیر کنند. برای رسیدن به این هدف، رعایت چند اصل ضروری است:
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border border-[#E8E8F0]">
                <ul className="list-disc list-inside leading-10 px-2 text-[#1A1A2E]">
                    <li>
                        <span className="font-bold text-[#000080]">ضخامت خطوط:</span>
                        عناصر برش‌خورده مانند دیوار با خط ضخیم‌تر و عناصر دورتر با خط نازک‌تر نشان داده می‌شوند.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">نوع خطوط:</span>
                        خط‌چین معمولاً برای اجزای پنهان یا بالای سطح برش و خط‌نقطه برای محورها به کار می‌رود.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">اندازه‌گذاری:</span>
                        اندازه‌ها باید کامل، خوانا و بدون تکرار غیرضروری باشند.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">کدهای ارتفاعی:</span>
                        تراز کف‌ها و سقف‌ها نسبت به یک سطح مبنا مشخص می‌شود.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">نمادها:</span>
                        درها، پنجره‌ها، پله و جهت شمال با علائم شناخته‌شده ترسیم می‌شوند.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">شیت‌بندی:</span>
                        نقشه‌ها با کادر، جدول مشخصات، شماره و مقیاس مرتب می‌شوند.
                    </li>
                </ul>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                بهترین نرم‌افزارهای نقشه‌کشی معماری
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                امروزه بخش زیادی از نقشه‌های معماری با نرم‌افزارهای تخصصی تهیه می‌شوند. هر نرم‌افزار کاربرد مشخصی دارد و انتخاب آن به نوع پروژه و مهارت موردنیاز بستگی دارد.
            </p>

            <div className="overflow-x-auto mx-4 my-6 rounded-2xl border border-[#E8E8F0]">
                <table className="w-full min-w-[480px] text-right border-collapse">
                    <thead>
                        <tr className="bg-[#000080] text-white">
                            <th className="p-4 border border-white/10">نرم‌افزار</th>
                            <th className="p-4 border border-white/10">کاربرد اصلی</th>
                        </tr>
                    </thead>
                    <tbody className="leading-8">
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0] font-bold">AutoCAD</td>
                            <td className="p-4 border border-[#E8E8F0]">ترسیم دقیق نقشه‌های دوبعدی</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0] font-bold">Revit</td>
                            <td className="p-4 border border-[#E8E8F0]">مدل‌سازی اطلاعات ساختمان (BIM) و تهیه نقشه از مدل</td>
                        </tr>
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0] font-bold">SketchUp</td>
                            <td className="p-4 border border-[#E8E8F0]">مدل‌سازی سریع سه‌بعدی و نمایش ایده</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0] font-bold">3ds Max</td>
                            <td className="p-4 border border-[#E8E8F0]">مدل‌سازی و رندر واقع‌گرایانه</td>
                        </tr>
                        <tr className="bg-[#F8F9FA]">
                            <td className="p-4 border border-[#E8E8F0] font-bold">Lumion</td>
                            <td className="p-4 border border-[#E8E8F0]">رندر، انیمیشن و فضاسازی</td>
                        </tr>
                        <tr>
                            <td className="p-4 border border-[#E8E8F0] font-bold">Photoshop</td>
                            <td className="p-4 border border-[#E8E8F0]">پرداخت نهایی و شیت‌بندی ارائه</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p className="text-justify leading-8 mb-4 px-4">
                برای شروع، لازم نیست همه این نرم‌افزارها را یاد بگیرید. AutoCAD نقطه شروع رایجی است و پس از آن می‌توانید متناسب با هدف خود سراغ Revit یا نرم‌افزارهای سه‌بعدی بروید.
            </p>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                تفاوت AutoCAD و Revit چیست؟
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                AutoCAD و Revit هر دو در پروژه‌های معماری کاربرد دارند، اما روش کار آن‌ها متفاوت است. در AutoCAD معمولاً هر نقشه را با خط و شکل ترسیم می‌کنید. در Revit یک مدل هوشمند از ساختمان می‌سازید و پلان، نما و برش از همان مدل به دست می‌آید.
            </p>

            <p className="text-justify leading-8 mb-4 px-4">
                به همین دلیل، با تغییر مدل در Revit، نماهای مرتبط نیز به‌روزرسانی می‌شوند. این ویژگی به هماهنگی اطلاعات پروژه کمک می‌کند و در پروژه‌های ساختمانی بزرگ اهمیت زیادی دارد.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-4 my-6">
                <div className="bg-[#000080] text-white rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-[#D4AF37] mb-3">AutoCAD</h3>
                    <p className="leading-8">
                        مناسب برای ترسیم دقیق نقشه‌های دوبعدی، اندازه‌گذاری، جزئیات و تهیه نقشه‌های اجرایی.
                    </p>
                </div>
                <div className="bg-[#F8F9FA] border border-[#D4AF37]/40 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-[#000080] mb-3">Revit</h3>
                    <p className="leading-8">
                        مناسب برای مدل‌سازی اطلاعات ساختمان، هماهنگی اجزای پروژه و استخراج خودکار نماها و برش‌ها.
                    </p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                نقشه‌کشی دستی یا کامپیوتری؟
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                امروزه بیشتر نقشه‌های حرفه‌ای با کامپیوتر تهیه می‌شوند، زیرا ویرایش، تکثیر و اشتراک‌گذاری آن‌ها آسان‌تر است. با این حال، نقشه‌کشی دستی هنوز ارزشمند است؛ درک مقیاس، تناسب و تجسم فضایی را تقویت می‌کند و برای اسکیس و ثبت سریع ایده‌ها کاربرد دارد.
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border-r-4 border-[#D4AF37]">
                <p className="text-justify leading-8 text-[#000080] font-semibold">
                    آیا باید نقشه‌کشی دستی را هم یاد بگیریم؟
                </p>
                <p className="text-justify leading-8 mt-2">
                    بله. حتی اگر قصد دارید تمام نقشه‌های خود را با نرم‌افزار تهیه کنید، آشنایی با اصول ترسیم دستی به درک بهتر فضا، تناسبات و ارتباط اجزای ساختمان کمک می‌کند.
                </p>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                آموزش نقشه‌کشی معماری را از کجا شروع کنیم؟
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                اگر به نقشه‌کشی معماری علاقه دارید و می‌خواهید این مهارت را از صفر یاد بگیرید، بهتر است مسیر یادگیری خود را مرحله‌به‌مرحله پیش ببرید. شروع اصولی باعث می‌شود مفاهیم پایه را به‌درستی یاد بگیرید و در ادامه راحت‌تر با نرم‌افزارهای تخصصی کار کنید.
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border border-[#E8E8F0]">
                <ol className="list-decimal list-inside leading-10 px-2 text-[#1A1A2E]">
                    <li>
                        <span className="font-bold text-[#000080]">مبانی را یاد بگیرید:</span>
                        با خطوط، مقیاس، اندازه‌گذاری و علائم نقشه آشنا شوید.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">نقشه‌خوانی کنید:</span>
                        چند نقشه واقعی را بررسی کنید و ارتباط پلان، نما و برش را بیابید.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">یک نرم‌افزار را خوب بیاموزید:</span>
                        با AutoCAD شروع کنید و دستورهای پایه را روزانه تمرین کنید.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">فضای واقعی را برداشت کنید:</span>
                        اتاق یا خانه خود را متر بزنید و پلان آن را بکشید.
                    </li>
                    <li>
                        <span className="font-bold text-[#000080]">نمونه‌کار بسازید:</span>
                        پلان، نما، برش و مدل سه‌بعدی یک خانه کوچک را کامل و شیت‌بندی کنید.
                    </li>
                </ol>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                بازار کار نقشه‌کشی معماری
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                نقشه‌کشی معماری یکی از مهارت‌های کاربردی در صنعت ساختمان و طراحی است. افرادی که در این زمینه مهارت کافی داشته باشند، می‌توانند در پروژه‌های مختلف ساختمانی و طراحی فعالیت کنند.
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border border-[#E8E8F0]">
                <h3 className="text-xl font-bold text-[#000080] mb-3">
                    فرصت‌های شغلی نقشه‌کشی معماری
                </h3>
                <ul className="list-disc list-inside leading-10 px-2 text-[#1A1A2E]">
                    <li>دفترهای معماری و مهندسی</li>
                    <li>شرکت‌های ساختمانی و پیمانکاری</li>
                    <li>طراحی داخلی، دکوراسیون و کابینت</li>
                    <li>مدل‌سازی سه‌بعدی و رندر</li>
                    <li>تهیه نقشه‌های ازبیلت (وضع موجود)</li>
                    <li>پروژه‌های آزاد و دورکاری</li>
                </ul>
            </div>

            <p className="text-justify leading-8 mb-4 px-4">
                میزان درآمد به مهارت نرم‌افزاری، سرعت، دقت، نمونه‌کار و سابقه بستگی دارد. تسلط بر Revit، شناخت جزئیات اجرایی و آشنایی با مقررات ملی ساختمان می‌تواند فرصت‌های بهتری پیش روی شما بگذارد.
            </p>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                اشتباهات رایج تازه‌کارها
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                افرادی که به‌تازگی یادگیری نقشه‌کشی معماری را شروع کرده‌اند، ممکن است در ابتدا با اشتباهاتی روبه‌رو شوند. شناخت این موارد به شما کمک می‌کند از همان ابتدا اصولی‌تر کار کنید.
            </p>

            <div className="bg-[#F8F9FA] rounded-2xl p-6 mx-4 my-6 border-r-4 border-[#D4AF37]">
                <ul className="list-disc list-inside leading-10 px-2 text-[#1A1A2E]">
                    <li>ترسیم بدون توجه به مقیاس و واحد</li>
                    <li>استفاده از یک ضخامت برای همه خطوط</li>
                    <li>ناهماهنگی میان پلان، نما و برش</li>
                    <li>اندازه‌گذاری ناقص یا شلوغ</li>
                    <li>بی‌نظمی در لایه‌بندی فایل</li>
                    <li>شروع هم‌زمان چند نرم‌افزار</li>
                </ul>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                سؤالات متداول درباره نقشه‌کشی معماری
            </h2>

            <div className="space-y-4 mx-4 my-6">
                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8E8F0]">
                    <h3 className="font-bold text-[#000080] mb-2">
                        آیا برای یادگیری نقشه‌کشی باید رشته معماری خوانده باشم؟
                    </h3>
                    <p className="text-justify leading-8">
                        خیر. بسیاری از دوره‌های مهارتی از پایه شروع می‌شوند. دقت، حوصله و تمرین از مدرک اولیه مهم‌تر است.
                    </p>
                </div>

                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8E8F0]">
                    <h3 className="font-bold text-[#000080] mb-2">
                        آیا نقشه‌کشی به ریاضی قوی نیاز دارد؟
                    </h3>
                    <p className="text-justify leading-8">
                        برای شروع، چهار عمل اصلی، نسبت‌ها و هندسه پایه کافی است.
                    </p>
                </div>

                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8E8F0]">
                    <h3 className="font-bold text-[#000080] mb-2">
                        یادگیری نقشه‌کشی معماری چقدر زمان می‌برد؟
                    </h3>
                    <p className="text-justify leading-8">
                        به میزان تمرین و هدف شما بستگی دارد. دستورهای پایه را زودتر می‌آموزید، اما رسیدن به مهارت حرفه‌ای به چند ماه تمرین و انجام پروژه نیاز دارد.
                    </p>
                </div>

                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8E8F0]">
                    <h3 className="font-bold text-[#000080] mb-2">
                        اول AutoCAD یاد بگیرم یا Revit؟
                    </h3>
                    <p className="text-justify leading-8">
                        برای درک اصول ترسیم، AutoCAD شروع مناسبی است. اگر هدف شما کار با مدل‌سازی اطلاعات ساختمان است، پس از آشنایی با مبانی سراغ Revit بروید.
                    </p>
                </div>

                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8E8F0]">
                    <h3 className="font-bold text-[#000080] mb-2">
                        آیا نقشه‌کش می‌تواند نقشه ساختمان را امضا کند؟
                    </h3>
                    <p className="text-justify leading-8">
                        امضای رسمی نقشه نیازمند صلاحیت قانونی و پروانه حرفه‌ای مرتبط است و گذراندن دوره نقشه‌کشی به‌تنهایی این اختیار را ایجاد نمی‌کند.
                    </p>
                </div>

                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8E8F0]">
                    <h3 className="font-bold text-[#000080] mb-2">
                        آیا هوش مصنوعی جای نقشه‌کش را می‌گیرد؟
                    </h3>
                    <p className="text-justify leading-8">
                        هوش مصنوعی می‌تواند در ایده‌پردازی، رندر و کارهای تکراری کمک کند، اما کنترل دقت، هماهنگی نقشه‌ها و انطباق با شرایط پروژه همچنان به نیروی متخصص نیاز دارد.
                    </p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 px-4">
                جمع‌بندی
            </h2>

            <p className="text-justify leading-8 mb-4 px-4">
                نقشه‌کشی معماری پلی میان ایده و اجراست. با یادگیری اصول ترسیم، تسلط بر یک نرم‌افزار و ساخت نمونه‌کار می‌توانید این مهارت را به مسیری شغلی تبدیل کنید.
            </p>

            <div className="bg-[#D4AF37]/10 rounded-2xl p-8 mx-4 my-8 text-center border border-[#D4AF37]/30">
                <p className="text-xl leading-10 text-[#000080] font-bold">
                    نقشه‌کشی معماری؛ جایی که ایده‌های ذهنی به طرح‌هایی دقیق و قابل اجرا تبدیل می‌شوند.
                </p>
            </div>

            <p className="text-justify leading-8 mb-4 px-4">
                آموزشگاه بین‌المللی بشارت در کنار آموزش کامپیوتر و حسابداری، در زمینه نقشه‌کشی نیز فعالیت می‌کند. برای آگاهی از سرفصل‌ها، زمان‌بندی و شرایط ثبت‌نام دوره‌های نقشه‌کشی با مشاوران آموزشگاه تماس بگیرید.
            </p>

        </div>
    );
};

export default ArchitecturalDrafting;