(function () {
'use strict';

const S = {
  back: ['Back', 'بازگشت'],
  title: ["cuhme's Tools", 'ابزارهای cuhme'],
  sub: ['Small tools that run entirely in your browser. No uploads, no accounts, no ads.', 'ابزارهای کوچیکی که کامل توی مرورگر خودت اجرا میشن. بدون آپلود، بدون اکانت، بدون تبلیغ.'],
  search: ['Search tools…', 'جستجوی ابزار…'],
  private: ['Everything runs on your device. Your files and text are never sent anywhere.', 'همه‌چیز روی دستگاه خودت اجرا میشه. فایل‌ها و متن‌هات هیچ‌جا فرستاده نمیشن.'],
  hubIntro: ['Pick a tool from the menu or start with one of these.', 'یه ابزار از منو انتخاب کن یا با یکی از اینا شروع کن.'],
  noResults: ['Nothing matches that search.', 'چیزی با این جستجو پیدا نشد.'],
  g_img: ['Images', 'تصویر'],
  g_dev: ['Developer', 'برنامه‌نویسی'],
  g_daily: ['Everyday', 'روزمره'],
  n_compress: ['Image compressor', 'فشرده‌ساز تصویر'],
  d_compress: ['Shrink photos and resize them. Pick the quality, drop the files, download.', 'حجم عکس‌ها رو کم کن و اندازه‌شون رو تغییر بده. کیفیت رو انتخاب کن، فایل‌ها رو بنداز، دانلود کن.'],
  k_compress: ['compress resize shrink optimize photo image jpg jpeg webp png size reduce فشرده کاهش حجم عکس تصویر تغییر اندازه', ''],
  n_convert: ['Format converter', 'مبدل فرمت'],
  d_convert: ['Convert between PNG, JPG and WebP, or turn an SVG into a PNG.', 'بین PNG و JPG و WebP تبدیل کن یا یه SVG رو به PNG تبدیل کن.'],
  k_convert: ['convert format png jpg jpeg webp svg raster image تبدیل فرمت عکس', ''],
  n_json: ['JSON and Base64', 'JSON و Base64'],
  d_json: ['Format, validate and minify JSON. Encode and decode Base64.', 'JSON رو مرتب، اعتبارسنجی و فشرده کن. Base64 رو کدگذاری و کدگشایی کن.'],
  k_json: ['json format validate minify pretty base64 encode decode beautify ساختار اعتبارسنجی بیس۶۴ کدگذاری', ''],
  n_qr: ['QR code', 'کد QR'],
  d_qr: ['Make QR codes for links, Wi-Fi and contacts, or scan one with your camera.', 'برای لینک، وای‌فای و مخاطب کد QR بساز یا با دوربین یکی رو اسکن کن.'],
  k_qr: ['qr code generator scanner camera wifi barcode کیوآر اسکن بارکد', ''],
  n_password: ['Password generator', 'رمز عبور ساز'],
  d_password: ['Strong random passwords with a strength meter.', 'رمز عبور قوی و تصادفی، همراه با نمایشگر قدرت.'],
  k_password: ['password generator strength random secure رمز عبور تصادفی قدرت', ''],
  n_prices: ['Price charts', 'نمودار قیمت'],
  d_prices: ['Free-market prices for the dollar, euro, tether, gold and coins. Always up to date, with history.', 'قیمت بازار آزاد دلار، یورو، تتر، طلا و سکه. همیشه به‌روز، با نمودار تاریخچه.'],
  k_prices: ['price chart dollar usd euro rial toman gold coin tether usdt exchange rate قیمت نمودار دلار یورو تتر طلا سکه ریال تومان', ''],
  gCur: ['Currency', 'ارز'],
  gGold: ['Gold and coins', 'طلا و سکه'],
  prUsd: ['Dollar', 'دلار'],
  prEur: ['Euro', 'یورو'],
  prUsdt: ['Tether', 'تتر'],
  prGold: ['Gold 18K (1 g)', 'طلا ۱۸ (گرم)'],
  prMes: ['Mesghal', 'مثقال طلا'],
  prCoin: ['Emami coin', 'سکه امامی'],
  prHalf: ['Half coin', 'نیم سکه'],
  prQuarter: ['Quarter coin', 'ربع سکه'],
  prToman: ['Toman', 'تومان'],
  prRial: ['Rial', 'ریال'],
  prAll: ['All', 'همه'],
  prHigh: ['High', 'بیشترین'],
  prLow: ['Low', 'کمترین'],
  prUpdated: ['Updated', 'آخرین بروزرسانی'],
  prLoading: ['Loading prices…', 'در حال دریافت قیمت…'],
  prFail: ['Could not load prices. Check your connection and try again.', 'قیمت‌ها دریافت نشد. اینترنتت رو چک کن و دوباره امتحان کن.'],
  prNote: ['Free-market prices from TGJU, collected by the open iran-market dataset every 30 minutes. For information only. Check before any trade.', 'قیمت‌های بازار آزاد از TGJU، جمع‌آوری‌شده توسط دیتاست باز iran-market هر ۳۰ دقیقه. فقط برای اطلاع. قبل از هر معامله بررسی کن.'],
  prStale: ['This price may be out of date.', 'ممکنه این قیمت قدیمی باشه.'],
  n_units: ['Unit converter', 'مبدل واحد'],
  d_units: ['Length, weight, temperature, area, volume, speed, time, data and more.', 'طول، وزن، دما، مساحت، حجم، سرعت، زمان، داده و بیشتر.'],
  k_units: ['unit converter length weight mass temperature area volume speed time data energy pressure مبدل واحد طول وزن دما', ''],
  n_date: ['Date converter', 'مبدل تاریخ'],
  d_date: ['Convert between Jalali (Shamsi) and Gregorian dates, with weekday and day of year.', 'بین تاریخ شمسی و میلادی تبدیل کن، همراه با روز هفته و روز سال.'],
  k_date: ['date converter jalali shamsi persian gregorian calendar nowruz تاریخ شمسی میلادی تبدیل تقویم نوروز جلالی', ''],
  dtJalali: ['Jalali (Shamsi)', 'شمسی (جلالی)'],
  dtGreg: ['Gregorian', 'میلادی'],
  dtYear: ['Year', 'سال'],
  dtMonth: ['Month', 'ماه'],
  dtDay: ['Day', 'روز'],
  dtToday: ['Today', 'امروز'],
  dtWeekday: ['Weekday', 'روز هفته'],
  dtDayOfYear: ['Day of year', 'روز سال'],
  dtLeft: ['Days left in year', 'روز مانده تا پایان سال'],
  dtLeap: ['Leap year', 'سال کبیسه'],
  dtYes: ['Yes', 'بله'],
  dtNo: ['No', 'نه'],
  dtInvalid: ['That date does not exist. Check the day and month.', 'این تاریخ وجود نداره. روز و ماه رو چک کن.'],
  dtRange: ['Jalali years 1200–1500 are supported.', 'سال‌های شمسی ۱۲۰۰ تا ۱۵۰۰ پشتیبانی میشن.'],
  n_focus: ['Focus timer', 'تایمر تمرکز'],
  d_focus: ['Pomodoro timer: 25 minutes of focus, 5 minutes of break, with a gentle chime.', 'تایمر پومودورو: ۲۵ دقیقه تمرکز، ۵ دقیقه استراحت، با زنگ ملایم.'],
  k_focus: ['pomodoro focus timer clock concentrate study work break پومودورو تمرکز تایمر ساعت مطالعه کار استراحت', ''],
  fcWhat: ['What are you focusing on?', 'الان فقط روی چی تمرکز می‌کنی؟'],
  fcFocus: ['Focus', 'تمرکز'],
  fcBreak: ['Break', 'استراحت'],
  fcStart: ['Start', 'شروع'],
  fcPause: ['Pause', 'مکث'],
  fcResume: ['Resume', 'ادامه'],
  fcReset: ['Reset', 'از اول'],
  fcSkip: ['Skip', 'رد کردن'],
  fcRounds: ['Focus rounds today', 'دورهای تمرکز امروز'],
  fcMin: ['min', 'دقیقه'],
  fcFocusDone: ['Focus round done. Time for a break.', 'دور تمرکز تموم شد. وقت استراحته.'],
  fcBreakDone: ['Break over. Back to focus.', 'استراحت تموم شد. برگردیم به تمرکز.'],
  fcNote: ['The timer keeps accurate time even if you switch tabs. Allow notifications to get pinged when a phase ends.', 'تایمر حتی اگه تب رو عوض کنی دقیق میمونه. برای اینکه آخر هر مرحله خبرت کنه، اجازه‌ی اعلان بده.'],
  n_words: ['Word counter', 'شمارش کلمه'],
  d_words: ['Count words, characters, sentences and reading time in Persian or English text.', 'تعداد کلمه، کاراکتر، جمله و زمان خوندن متن فارسی یا انگلیسی رو بشمار.'],
  k_words: ['word counter character count sentences reading time text شمارش کلمه کاراکتر جمله متن خواندن', ''],
  wcPh: ['Type or paste your text here…', 'متنت رو اینجا بنویس یا بچسبون…'],
  wcWords: ['Words', 'کلمه'],
  wcChars: ['Characters', 'کاراکتر'],
  wcCharsNo: ['Without spaces', 'بدون فاصله'],
  wcSent: ['Sentences', 'جمله'],
  wcPara: ['Paragraphs', 'پاراگراف'],
  wcLines: ['Lines', 'خط'],
  wcRead: ['Reading time', 'زمان خواندن'],
  wcSpeak: ['Speaking time', 'زمان گفتن'],
  wcTop: ['Most frequent words', 'پرکاربردترین کلمه‌ها'],
  wcNone: ['Write something to see the counts.', 'چیزی بنویس تا شمارش رو ببینی.'],
  wcCopyStats: ['Copy stats', 'کپی آمار'],
  wcMin: ['min', 'دقیقه'],
  wcSec: ['sec', 'ثانیه'],
  n_chatlink: ['WhatsApp & Telegram links', 'لینک واتساپ و تلگرام'],
  d_chatlink: ['Make a click-to-chat link for WhatsApp or Telegram from a phone number or username.', 'از شماره تلفن یا یوزرنیم، لینک چت مستقیم واتساپ یا تلگرام بساز.'],
  k_chatlink: ['whatsapp telegram link wa.me t.me chat phone number واتساپ تلگرام لینک چت شماره تلفن', ''],
  clPhone: ['Phone number or @username', 'شماره تلفن یا یوزرنیم@'],
  clPhonePh: ['0912 345 6789 or @username', '۰۹۱۲ ۳۴۵ ۶۷۸۹ یا یوزرنیم@'],
  clCountry: ['Country code', 'کد کشور'],
  clMsg: ['Prefilled message (optional)', 'پیام آماده (اختیاری)'],
  clMsgPh: ['Hi! I saw your site…', 'سلام! سایتت رو دیدم…'],
  clWa: ['WhatsApp link', 'لینک واتساپ'],
  clTg: ['Telegram link', 'لینک تلگرام'],
  clOpen: ['Open', 'باز کردن'],
  clBad: ['That number looks too short or too long. Check it and try again.', 'این شماره خیلی کوتاه یا بلنده. چکش کن و دوباره امتحان کن.'],
  clEmpty: ['Enter a phone number to make the links.', 'یه شماره تلفن وارد کن تا لینک‌ها ساخته بشن.'],
  clUserNote: ['Username links only work on Telegram.', 'لینک یوزرنیم فقط توی تلگرام کار می‌کنه.'],
  n_color: ['Color & palette', 'رنگ و پالت'],
  d_color: ['Pick a color, convert it to HEX, RGB, HSL and HSV, and get shades and matching colors.', 'یه رنگ انتخاب کن، به HEX و RGB و HSL و HSV تبدیلش کن و سایه‌ها و رنگ‌های هماهنگش رو بگیر.'],
  k_color: ['color picker palette hex rgb hsl hsv converter shades رنگ پالت مبدل سایه انتخابگر', ''],
  coPick: ['Pick a color', 'رنگ رو انتخاب کن'],
  coShades: ['Shades & tints', 'سایه‌ها و روشن‌ها'],
  coMatch: ['Matching colors', 'رنگ‌های هماهنگ'],
  coComp: ['Complementary', 'مکمل'],
  coAnalog: ['Analogous', 'مجاور'],
  coContrast: ['Contrast', 'کنتراست'],
  coOnWhite: ['on white', 'روی سفید'],
  coOnBlack: ['on black', 'روی مشکی'],
  coPass: ['AA pass', 'قبول AA'],
  coFail: ['AA fail', 'رد AA'],

  n_currency: ['Currency & gold converter', 'مبدل ارز و طلا'],
  d_currency: ['Convert dollars, euros, hryvnia, tether, gold, coins and many other currencies to toman and back, with live rates.', 'دلار، یورو، گریونا، تتر، طلا، سکه و کلی ارز دیگه رو با نرخ لحظه‌ای به تومن و برعکس تبدیل کن.'],
  k_currency: ['currency converter dollar euro hryvnia uah pound dirham lira ruble yuan yen tether gold coin toman rial exchange مبدل ارز دلار یورو گریونا اوکراین پوند درهم لیر روبل یوان ین تتر طلا سکه تومان ریال تبدیل'],
  cuAmount: ['Amount', 'مقدار'],
  cuResult: ['Result', 'نتیجه'],
  cuRate: ['Rate used', 'نرخ استفاده‌شده'],
  cuManual: ['Live rates could not load. Enter rates manually (value of 1 unit in toman):', 'نرخ لحظه‌ای دریافت نشد. نرخ‌ها رو دستی وارد کن (ارزش ۱ واحد به تومان):'],
  cuManualFrom: ['1 unit of From = … toman', '۱ واحد از = … تومان'],
  cuManualTo: ['1 unit of To = … toman', '۱ واحد به = … تومان'],
  cuRetry: ['Try again', 'دوباره امتحان کن'],
  cuMain: ['Main', 'اصلی'],
  cuOther: ['Other currencies', 'ارزهای دیگه'],
  cuExtraFail: ['Some currencies could not load. Enter their rate manually below; the main ones still work.', 'بعضی ارزها دریافت نشدن. نرخشون رو پایین دستی وارد کن؛ ارزهای اصلی کار می‌کنن.'],
  cuNote: ['Other currencies are converted through the free-market dollar rate and international exchange rates.', 'ارزهای دیگه با نرخ دلار بازار آزاد و نرخ‌های بین‌المللی تبدیل می‌شن.'],
  cuUAH: ['Ukrainian hryvnia', 'گریونا اوکراین'],
  cuGBP: ['British pound', 'پوند انگلیس'],
  cuAED: ['UAE dirham', 'درهم امارات'],
  cuTRY: ['Turkish lira', 'لیر ترکیه'],
  cuRUB: ['Russian ruble', 'روبل روسیه'],
  cuCNY: ['Chinese yuan', 'یوان چین'],
  cuJPY: ['Japanese yen', 'ین ژاپن'],
  cuCHF: ['Swiss franc', 'فرانک سوئیس'],
  cuCAD: ['Canadian dollar', 'دلار کانادا'],
  cuAUD: ['Australian dollar', 'دلار استرالیا'],
  cuINR: ['Indian rupee', 'روپیه هند'],
  cuIQD: ['Iraqi dinar', 'دینار عراق'],
  cuAFN: ['Afghan afghani', 'افغانی افغانستان'],
  cuGEL: ['Georgian lari', 'لاری گرجستان'],
  cuAMD: ['Armenian dram', 'درام ارمنستان'],
  cuAZN: ['Azerbaijani manat', 'منات آذربایجان'],
  cuKZT: ['Kazakh tenge', 'تنگه قزاقستان'],
  cuPKR: ['Pakistani rupee', 'روپیه پاکستان'],
  cuSAR: ['Saudi riyal', 'ریال عربستان'],
  cuQAR: ['Qatari riyal', 'ریال قطر'],
  cuKWD: ['Kuwaiti dinar', 'دینار کویت'],
  n_typing: ['Typing speed test', 'تست سرعت تایپ'],
  d_typing: ['Type the Persian or English text and see your speed and accuracy live.', 'متن فارسی یا انگلیسی رو تایپ کن و سرعت و دقتت رو زنده ببین.'],
  k_typing: ['typing speed test wpm accuracy keyboard persian english تایپ سرعت دقت کیبورد فارسی انگلیسی'],
  tyStart: ['Start typing to begin…', 'شروع کن به تایپ کردن…'],
  tyWpm: ['Speed (WPM)', 'سرعت (کلمه/دقیقه)'],
  tyAcc: ['Accuracy', 'دقت'],
  tyTime: ['Time left', 'زمان باقی‌مانده'],
  tyBest: ['Best', 'بهترین رکورد'],
  tyRestart: ['New text', 'متن جدید'],
  tyDone: ['Done! Your result:', 'تموم شد! نتیجه‌ت:'],
  tyFa: ['Persian', 'فارسی'],
  tyEn: ['English', 'انگلیسی'],
  tySec: ['sec', 'ثانیه'],
  n_age: ['Age calculator', 'محاسبه سن'],
  d_age: ['Enter your birthdate in Jalali or Gregorian and get your exact age and next birthday.', 'تاریخ تولدت رو شمسی یا میلادی وارد کن و سن دقیق و تولد بعدیت رو بگیر.'],
  k_age: ['age calculator birthday birthdate zodiac سن محاسبه تولد تاریخ تولد طالع'],
  agAge: ['Your age', 'سن تو'],
  agYears: ['years', 'سال'],
  agMonths: ['months', 'ماه'],
  agDays: ['days', 'روز'],
  agTotalDays: ['Total days lived', 'مجموع روزها'],
  agTotalWeeks: ['Total weeks', 'مجموع هفته‌ها'],
  agNext: ['Next birthday', 'تولد بعدی'],
  agInDays: ['in {n} days', '{n} روز دیگه'],
  agToday: ['Today! Happy birthday 🎉', 'امروزه! تولدت مبارک 🎉'],
  agTurning: ['turning {n}', '{n} ساله میشی'],
  agZodiac: ['Zodiac sign', 'نشان طالع‌بینی'],
  agFuture: ['That birthdate is in the future.', 'این تاریخ تولد توی آینده‌ست.'],
  n_random: ['Random picker', 'انتخاب تصادفی'],
  d_random: ['Pick a random name, spin the wheel of fortune, roll dice, or flip a coin.', 'یه اسم تصادفی انتخاب کن، گردونه‌ی شانس رو بچرخون، تاس بنداز یا سکه بنداز.'],
  k_random: ['random picker name dice coin flip lottery choose wheel of fortune spin تصادفی انتخاب قرعه تاس سکه اسم گردونه شانس چرخ'],
  rnNames: ['Names (one per line)', 'اسم‌ها (هر خط یه اسم)'],
  rnPick: ['Pick one', 'یکی رو انتخاب کن'],
  rnWinner: ['Winner', 'برنده'],
  rnEmpty: ['Write at least two names first.', 'اول حداقل دو تا اسم بنویس.'],
  rnDice: ['Dice', 'تاس'],
  rnRoll: ['Roll', 'بنداز'],
  rnTotal: ['Total', 'مجموع'],
  rnCoin: ['Coin', 'سکه'],
  rnFlip: ['Flip', 'بنداز'],
  rnHeads: ['Heads', 'شیر'],
  rnTails: ['Tails', 'خط'],
  rnNamesTab: ['Names', 'اسم‌ها'],
  rnWheel: ['Wheel', 'گردونه‌ی شانس'],
  rnWheelNames: ['Wheel options (one per line)', 'گزینه‌های گردونه (هر خط یه گزینه)'],
  rnSpin: ['Spin the wheel', 'بچرخونش'],
  rnRemoveWinner: ['Remove winner after spin', 'برنده رو بعدش حذف کن'],
  rnWheelEmpty: ['Write at least two options first.', 'اول حداقل دو تا گزینه بنویس.'],
  coHint: ['Click any swatch to copy its HEX code.', 'روی هر رنگ کلیک کن تا کد HEX کپی بشه.'],
  copy: ['Copy', 'کپی'],
  copied: ['Copied', 'کپی شد'],
  copyFail: ['Could not copy', 'کپی نشد'],
  clear: ['Clear', 'پاک کردن'],
  paste: ['Paste', 'چسباندن'],
  swap: ['Swap', 'جابه‌جایی'],
  input: ['Input', 'ورودی'],
  output: ['Output', 'خروجی'],
  generate: ['Generate', 'بساز'],
  compression: ['Compression', 'فشرده‌سازی'],
  lvBest: ['Best', 'بهترین'],
  lvBal: ['Balanced', 'متعادل'],
  lvSmall: ['Smallest', 'کوچک‌ترین'],
  lvNote: ['Balanced is right for most photos. Files keep their format.', 'حالت متعادل برای بیشتر عکس‌ها مناسبه. فرمت فایل‌ها عوض نمیشه.'],
  jpgNote: ['JPG has no transparency, so converting it to PNG or WebP keeps the background. It does not remove it.', 'JPG شفافیت نداره، برای همین تبدیلش به PNG یا WebP پس‌زمینه رو نگه می‌داره و حذفش نمی‌کنه.'],
  noGain: ['Already optimal', 'از قبل بهینه‌ست'],
  camera: ['Camera', 'دوربین'],
  sameFmt: ['Already in this format. Pick a different one.', 'همین الان توی این فرمته. یه فرمت دیگه انتخاب کن.'],
  pngNote: ['PNG is lossless, so there is no compression level. Lower the size to make it smaller, or switch it to WebP or JPG in the Format converter.', 'PNG بی‌افته، برای همین سطح فشرده‌سازی نداره. اندازه رو کم کن تا کوچیک‌تر بشه، یا توی مبدل فرمت به WebP یا JPG عوضش کن.'],
  format: ['Format', 'فرمت'],
  quality: ['Quality', 'کیفیت'],
  resize: ['Resize', 'تغییر اندازه'],
  rsOrig: ['Keep size', 'همون اندازه'],
  rsFit: ['Fit within', 'جا شدن در'],
  rsPct: ['Scale %', 'درصد'],
  maxW: ['Max width (px)', 'حداکثر عرض (px)'],
  maxH: ['Max height (px)', 'حداکثر ارتفاع (px)'],
  fitNote: ['The image keeps its proportions and is never enlarged. Leave one box empty to limit only the other.', 'نسبت تصویر حفظ میشه و بزرگ‌تر نمیشه. یکی از خونه‌ها رو خالی بذار تا فقط اون یکی محدود بشه.'],
  scale: ['Scale', 'مقیاس'],
  exifNote: ['Photo metadata such as location and camera info is removed.', 'متادیتای عکس مثل موقعیت و مشخصات دوربین حذف میشه.'],
  dropB: ['Choose images', 'تصویرها رو انتخاب کن'],
  dropT: ['or drag them here. You can also paste.', 'یا بکشون اینجا. میتونی پیست هم کنی.'],
  dropImg: ['JPG, PNG, WebP, GIF, BMP, AVIF. Many at once.', 'JPG و PNG و WebP و GIF و BMP و AVIF. چندتا با هم.'],
  dropConv: ['Images and SVG files. Many at once.', 'تصویر و فایل SVG. چندتا با هم.'],
  dlZip: ['Download all (.zip)', 'دانلود همه (ZIP)'],
  dl: ['Download', 'دانلود'],
  remove: ['Remove', 'حذف'],
  working: ['Working…', 'در حال پردازش…'],
  failed: ['Could not read this file', 'این فایل خونده نشد'],
  saved: ['saved', 'کمتر'],
  larger: ['larger', 'بزرگ‌تر'],
  sumFiles: ['files', 'فایل'],
  sumTotal: ['Total', 'مجموع'],
  convTo: ['Convert to', 'تبدیل به'],
  svgScale: ['SVG output size', 'اندازه خروجی SVG'],
  svgNote: ['SVG is vector, so you pick how large the image should be.', 'SVG برداریه، پس خودت انتخاب میکنی تصویر چقدر بزرگ باشه.'],
  bg: ['Background', 'پس‌زمینه'],
  bgNone: ['Transparent', 'شفاف'],
  bgWhite: ['White', 'سفید'],
  bgBlack: ['Black', 'مشکی'],
  bgNote: ['JPG cannot be transparent, so it always gets a white background unless you choose black.', 'JPG شفافیت نداره، پس همیشه پس‌زمینه سفید میگیره مگر اینکه مشکی انتخاب کنی.'],
  sortKeys: ['Sort keys', 'مرتب‌سازی کلیدها'],
  sample: ['Sample', 'نمونه'],
  minify: ['Minify', 'فشرده'],
  useAsInput: ['Use as input', 'استفاده به‌عنوان ورودی'],
  jsonPh: ['Paste JSON here…', 'JSON رو اینجا بچسبون…'],
  jEmpty: ['Paste some JSON to check it.', 'یه JSON بچسبون تا بررسی بشه.'],
  jValid: ['Valid JSON', 'JSON معتبره'],
  jInvalid: ['Invalid JSON', 'JSON نامعتبره'],
  jLine: ['line', 'خط'],
  jCol: ['column', 'ستون'],
  jBytes: ['bytes', 'بایت'],
  jKeys: ['keys', 'کلید'],
  jItems: ['items', 'آیتم'],
  jObject: ['object', 'آبجکت'],
  jArray: ['array', 'آرایه'],
  jDepth: ['depth', 'عمق'],
  encode: ['Encode', 'کدگذاری'],
  decode: ['Decode', 'کدگشایی'],
  urlSafe: ['URL-safe', 'امن برای URL'],
  fileToB64: ['File to Base64', 'فایل به Base64'],
  dlFile: ['Download file', 'دانلود فایل'],
  bEmpty: ['Type or paste text to convert.', 'متنی بنویس یا بچسبون تا تبدیل بشه.'],
  bOkEnc: ['Encoded as UTF-8', 'با UTF-8 کدگذاری شد'],
  bOkDec: ['Decoded', 'کدگشایی شد'],
  bBad: ['This is not valid Base64.', 'این Base64 معتبر نیست.'],
  bBinary: ['The data is binary, not text. Download it as a file.', 'داده باینریه نه متن. به‌صورت فایل دانلودش کن.'],
  bFile: ['Encoded file', 'فایل کدگذاری شد'],
  tPick: ['Picker and palette', 'انتخابگر و پالت'],
  tContrast: ['Contrast checker', 'بررسی کنتراست'],
  eyedrop: ['Pick from screen', 'برداشتن از صفحه'],
  scheme: ['Palette type', 'نوع پالت'],
  sComp: ['Complementary', 'مکمل'],
  sAnalog: ['Analogous', 'مجاور'],
  sTriad: ['Triadic', 'سه‌تایی'],
  sSplit: ['Split', 'مکمل شکسته'],
  sTetra: ['Tetradic', 'چهارتایی'],
  sMono: ['Shades', 'سایه‌ها'],
  sScale: ['Scale', 'طیف'],
  palHint: ['Click a swatch to copy its hex code.', 'روی یه رنگ کلیک کن تا کد hex کپی بشه.'],
  copyCss: ['Copy as CSS', 'کپی به‌صورت CSS'],
  copyJson: ['Copy as JSON', 'کپی به‌صورت JSON'],
  fg: ['Text color', 'رنگ متن'],
  bgc: ['Background color', 'رنگ پس‌زمینه'],
  fixIt: ['Suggest a passing text color', 'پیشنهاد رنگ متن مناسب'],
  gAA: ['AA normal text', 'AA متن معمولی'],
  gAAL: ['AA large text', 'AA متن بزرگ'],
  gAAA: ['AAA normal text', 'AAA متن معمولی'],
  gAAAL: ['AAA large text', 'AAA متن بزرگ'],
  gUI: ['UI components', 'اجزای رابط'],
  pass: ['Pass', 'قبول'],
  fail: ['Fail', 'رد'],
  vGreat: ['Excellent contrast', 'کنتراست عالی'],
  vGood: ['Good contrast', 'کنتراست خوب'],
  vOk: ['Fine for large text only', 'فقط برای متن بزرگ مناسبه'],
  vBad: ['Poor contrast, hard to read', 'کنتراست ضعیف، خوندنش سخته'],
  sampleL: ['Large sample text', 'متن نمونه بزرگ'],
  sampleN: ['This is how normal text looks with these two colors.', 'متن معمولی با این دو رنگ اینطوری دیده میشه.'],
  tGen: ['Generate', 'ساخت'],
  tScan: ['Scan', 'اسکن'],
  qText: ['Text or link', 'متن یا لینک'],
  qContact: ['Contact', 'مخاطب'],
  qContent: ['Content', 'محتوا'],
  qPh: ['Type a link or any text…', 'یه لینک یا هر متنی بنویس…'],
  wSsid: ['Network name', 'نام شبکه'],
  wPass: ['Password', 'رمز'],
  wOpen: ['None', 'بدون رمز'],
  wHidden: ['Hidden network', 'شبکه مخفی'],
  cName: ['Full name', 'نام کامل'],
  cPhone: ['Phone', 'تلفن'],
  cEmail: ['Email', 'ایمیل'],
  ecc: ['Error correction', 'تصحیح خطا'],
  size: ['Size', 'اندازه'],
  fgc: ['Code color', 'رنگ کد'],
  dlPng: ['Download PNG', 'دانلود PNG'],
  dlSvg: ['Download SVG', 'دانلود SVG'],
  copyImg: ['Copy image', 'کپی تصویر'],
  qOk: ['Ready. Version {v}, {n} modules.', 'آماده‌ست. نسخه {v}، {n} ماژول.'],
  qEmpty: ['Enter something to make a code.', 'چیزی وارد کن تا کد ساخته بشه.'],
  qTooLong: ['That is too long for a QR code. Shorten it or lower the error correction.', 'این برای کد QR خیلی بلنده. کوتاهش کن یا تصحیح خطا رو کمتر کن.'],
  qLowContrast: ['Low contrast. Scanners may fail, use a darker code on a lighter background.', 'کنتراست کمه. ممکنه اسکنر نخونه، کد تیره روی پس‌زمینه روشن بذار.'],
  camOff: ['Camera is off', 'دوربین خاموشه'],
  camStart: ['Start camera', 'روشن کردن دوربین'],
  camStop: ['Stop camera', 'خاموش کردن دوربین'],
  scanImg: ['Scan from image', 'اسکن از تصویر'],
  scanNote: ['Camera access needs your permission. Frames are processed on this device only.', 'دسترسی به دوربین نیاز به اجازه‌ی تو داره. تصویرها فقط روی همین دستگاه پردازش میشن.'],
  result: ['Result', 'نتیجه'],
  openLink: ['Open link', 'باز کردن لینک'],
  sIdle: ['Point the camera at a QR code.', 'دوربین رو روی یه کد QR بگیر.'],
  sFound: ['Code found', 'کد پیدا شد'],
  sNone: ['No QR code found in that image.', 'کد QR‌ای توی این تصویر پیدا نشد.'],
  sDenied: ['Could not open the camera. Check the permission or use an image instead.', 'دوربین باز نشد. دسترسی رو بررسی کن یا از تصویر استفاده کن.'],
  sLoading: ['Loading the scanner…', 'در حال بارگذاری اسکنر…'],
  yourText: ['Your text', 'متن تو'],
  phosphor: ['Phosphor color', 'رنگ فسفر'],
  font: ['Font', 'فونت'],
  fontSize: ['Font size', 'اندازه فونت'],
  glow: ['Glow', 'درخشش'],
  scanlines: ['Scanlines', 'خطوط اسکن'],
  vignette: ['Vignette', 'تیرگی لبه‌ها'],
  curve: ['Screen curve', 'انحنای صفحه'],
  cursor: ['Blinking cursor', 'مکان‌نمای چشمک‌زن'],
  flicker: ['Flicker', 'سوسو'],
  tImage: ['Image', 'تصویر'],
  cssNote: ['The live preview above uses exactly this code. Real screen curvature needs an image, CSS only fakes the rounded corners.', 'پیش‌نمایش بالا دقیقاً از همین کد استفاده می‌کنه. انحنای واقعی صفحه فقط توی تصویر ممکنه، CSS فقط گوشه‌ها رو گرد نشون میده.'],
  gType: ['Type', 'نوع'],
  gLinear: ['Linear', 'خطی'],
  gRadial: ['Radial', 'شعاعی'],
  gConic: ['Conic', 'مخروطی'],
  angle: ['Angle', 'زاویه'],
  stops: ['Color stops', 'نقاط رنگی'],
  addStop: ['Add stop', 'افزودن رنگ'],
  presets: ['Presets', 'پیش‌تنظیم‌ها'],
  random: ['Random gradient', 'گرادیان تصادفی'],
  addLayer: ['Add layer', 'افزودن لایه'],
  layer: ['Layer', 'لایه'],
  radius: ['Corner radius', 'گردی گوشه'],
  backdrop: ['Backdrop', 'پس‌زمینه'],
  bdLight: ['Light', 'روشن'],
  bdDark: ['Dark', 'تیره'],
  bdPink: ['Pink', 'صورتی'],
  inset: ['Inset', 'داخلی'],
  offX: ['X offset', 'جابه‌جایی X'],
  offY: ['Y offset', 'جابه‌جایی Y'],
  blur: ['Blur', 'محو'],
  spread: ['Spread', 'گسترش'],
  opacity: ['Opacity', 'شفافیت'],
  tPass: ['Password', 'رمز عبور'],
  tCheck: ['Check strength', 'بررسی قدرت'],
  length: ['Length', 'طول'],
  pLower: ['Lowercase (a-z)', 'حروف کوچک (a-z)'],
  pUpper: ['Uppercase (A-Z)', 'حروف بزرگ (A-Z)'],
  pDigits: ['Numbers (0-9)', 'عدد (0-9)'],
  pSymbols: ['Symbols (!@#$)', 'نماد (!@#$)'],
  pAmbig: ['Avoid look-alikes (l 1 I O 0)', 'بدون حروف شبیه هم (l 1 I O 0)'],
  words: ['Words', 'تعداد کلمه'],
  separator: ['Separator', 'جداکننده'],
  capitalize: ['Capitalize words', 'حرف اول بزرگ'],
  addNumber: ['Add a number', 'افزودن عدد'],
  typePw: ['Type a password to test', 'یه رمز بنویس تا بسنجمش'],
  show: ['Show', 'نمایش'],
  hide: ['Hide', 'پنهان'],
  checkNote: ['This is an estimate and runs only in this tab. Nothing you type is stored or sent. Do not rely on it for passwords you already use elsewhere.', 'این فقط یه تخمینه و فقط توی همین تب اجرا میشه. چیزی که تایپ میکنی ذخیره یا ارسال نمیشه. به رمزهایی که جای دیگه استفاده کردی اعتماد نکن.'],
  entropy: ['bits of entropy', 'بیت آنتروپی'],
  crack: ['Offline guessing time', 'زمان حدس زدن آفلاین'],
  sVeryWeak: ['Very weak', 'خیلی ضعیف'],
  sWeak: ['Weak', 'ضعیف'],
  sFair: ['Fair', 'متوسط'],
  sStrong: ['Strong', 'قوی'],
  sVeryStrong: ['Excellent', 'عالی'],
  common: ['This is a very common password.', 'این یه رمز خیلی رایجه.'],
  instant: ['instantly', 'آنی'],
  seconds: ['seconds', 'ثانیه'],
  minutes: ['minutes', 'دقیقه'],
  hours: ['hours', 'ساعت'],
  days: ['days', 'روز'],
  years: ['years', 'سال'],
  centuries: ['centuries', 'قرن'],
  forever: ['longer than the age of the universe', 'بیشتر از عمر جهان'],
  from: ['From', 'از'],
  to: ['To', 'به'],
  allUnits: ['All conversions', 'همه تبدیل‌ها'],
  c_length: ['Length', 'طول'],
  c_mass: ['Weight', 'وزن'],
  c_temp: ['Temperature', 'دما'],
  c_area: ['Area', 'مساحت'],
  c_volume: ['Volume', 'حجم'],
  c_speed: ['Speed', 'سرعت'],
  c_time: ['Time', 'زمان'],
  c_data: ['Data', 'داده'],
  c_energy: ['Energy', 'انرژی'],
  c_pressure: ['Pressure', 'فشار']
};

const L = { en: 0, fa: 1 };
let lang = 'fa';
try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'fa'; } catch (e) {}

const t = k => (S[k] ? S[k][L[lang]] || S[k][0] : k);
const $ = id => document.getElementById(id);
const qa = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICON = {
  prices: '<path d="M3 20V4"/><path d="M3 20h18"/><path d="m6 15 4-5 3 3 6-8"/>',
  compress: '<path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3"/><path d="m9 9 6 6M15 11v4h-4"/>',
  convert: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-5 4 4 3-3 4 4"/>',
  json: '<path d="M8 4C6 4 5.5 5 5.5 6.5v2C5.5 10 4.5 11 3 12c1.500 1 2.500 2 2.500 3.500v2C5.500 19 6 20 8 20M16 4c2 0 2.500 1 2.500 2.500v2c0 1.500 1 2.500 2.500 3.500-1.500 1-2.500 2-2.500 3.500v2c0 1.500-.5 2.500-2.500 2.500"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
  qr: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M14 14h2.500v2.500M20.500 14v.01M14 20.500h.01M17 20.500h3.500v-3"/>',
  color: '<path d="M12 3.500c-4.700 0-8.500 3.500-8.500 7.800 0 3.200 2.300 5.200 4.800 5.200h1.200c1 0 1.500.7 1.500 1.500 0 1.200.8 2 1.800 2 4.300 0 7.700-3.500 7.700-8 0-4.600-3.800-8.500-8.500-8.500z"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="12" cy="7.500" r="1" fill="currentColor"/><circle cx="16.500" cy="10" r="1" fill="currentColor"/>',
  gradient: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 15c4-1 6-6 9-6s5 3 9 2" opacity=".7"/><path d="M7 4v16M12 4v16M17 4v16" opacity=".35"/>',
  shadow: '<rect x="4" y="4" width="12" height="12" rx="3"/><path d="M19 8v9a2 2 0 0 1-2 2H8"/>',
  retro: '<rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 20h8M12 17v3"/><path d="m7 9 2.500 2L7 13M12 13h4"/>',
  password: '<rect x="4.500" y="10.500" width="15" height="10" rx="3"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/><circle cx="12" cy="15.500" r="1.200" fill="currentColor"/>',
  units: '<path d="M4 17 17 4l3 3L7 20z"/><path d="m8 13 2 2M11 10l2 2M14 7l2 2"/>',
  date: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8" cy="14" r=".9" fill="currentColor"/><circle cx="12" cy="14" r=".9" fill="currentColor"/><circle cx="16" cy="14" r=".9" fill="currentColor"/>',
  focus: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M9.5 2.5h5M12 2.5v3"/>',
  words: '<path d="M5 4h11l3 3v13H5z"/><path d="M16 4v3h3"/><path d="M8.5 12h7M8.5 15.5h5"/>',
  currency: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M15 9.2c-.6-1-1.7-1.4-3-1.4-1.7 0-3 .9-3 2.1 0 2.9 6 1.6 6 4 0 1.2-1.3 2.1-3 2.1-1.3 0-2.4-.5-3-1.5"/>',
  typing: '<rect x="3" y="7" width="18" height="10" rx="2.5"/><path d="M7 11h.01M11 11h.01M15 11h.01M17.5 11h.01M7 14.5h10"/>',
  age: '<path d="M4 20h16M6 20v-6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"/><path d="M12 12V9M12 6.5a1.8 1.8 0 1 0 0-.01M8.5 12V9.5M15.5 12V9.5"/>',
  random: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/>',
  chatlink: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="m8.5 10.5 2 2 4-4"/>'
};
const svgOf = id => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[id] + '</svg>';

const TOOLS = [
  { id: 'compress', g: 'img' },
  { id: 'convert', g: 'img' },
  { id: 'json', g: 'dev' },
  { id: 'qr', g: 'dev' },
  { id: 'prices', g: 'daily' },
  { id: 'password', g: 'daily' },
  { id: 'units', g: 'daily' },
  { id: 'date', g: 'daily' },
  { id: 'focus', g: 'daily' },
  { id: 'words', g: 'daily' },
  { id: 'chatlink', g: 'daily' },
  { id: 'color', g: 'img' },
  { id: 'currency', g: 'daily' },
  { id: 'typing', g: 'daily' },
  { id: 'age', g: 'daily' },
  { id: 'random', g: 'daily' }
];
const GROUPS = ['daily', 'img', 'dev'];

let toastTimer = 0;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast(t('copied'));
    return true;
  } catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      toast(ok ? t('copied') : t('copyFail'));
      return ok;
    } catch (e2) {
      toast(t('copyFail'));
      return false;
    }
  }
}

function saveBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function fmtBytes(n) {
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
  return (n / 1048576).toFixed(2) + ' MB';
}

function bindRange(id, outId, f, cb) {
  const el = $(id);
  const o = $(outId);
  const upd = () => { o.textContent = f ? f(el.value) : el.value; };
  el.addEventListener('input', () => { upd(); cb && cb(el.value); });
  upd();
}

let ddCount = 0;
function dropdown(sel) {
  const id = 'dd' + (++ddCount);
  const root = document.createElement('div');
  root.className = 'dd';
  root.innerHTML = '<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="dd-val"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><ul class="dd-menu" role="listbox" tabindex="-1"></ul>';
  sel.classList.add('dd-native');
  sel.tabIndex = -1;
  sel.setAttribute('aria-hidden', 'true');
  sel.parentNode.insertBefore(root, sel.nextSibling);
  const btn = root.querySelector('.dd-btn');
  const val = root.querySelector('.dd-val');
  const menu = root.querySelector('.dd-menu');
  const lab = sel.id && document.querySelector('label[for="' + sel.id + '"]');
  if (lab) { lab.addEventListener('click', e => { e.preventDefault(); btn.focus(); }); }
  let active = 0;
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const isOpen = () => root.classList.contains('open');
  function paint() {
    const opts = Array.from(sel.options);
    menu.innerHTML = opts.map((o, i) => '<li role="option" id="' + id + '-o' + i + '" data-i="' + i + '" class="dd-opt" aria-selected="' + (i === sel.selectedIndex) + '"><span>' + esc(o.textContent) + '</span>' + check + '</li>').join('');
    val.textContent = opts[sel.selectedIndex] ? opts[sel.selectedIndex].textContent : '';
  }
  function setActive(i) {
    const n = sel.options.length;
    active = Math.max(0, Math.min(n - 1, i));
    qa('.dd-opt', menu).forEach((el, k) => el.classList.toggle('active', k === active));
    const el = menu.children[active];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }
  function open() {
    if (isOpen()) return;
    const r = btn.getBoundingClientRect();
    const below = window.innerHeight - r.bottom;
    root.classList.toggle('up', below < Math.min(menu.scrollHeight, 268) + 16 && r.top > below);
    root.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    setActive(sel.selectedIndex);
    menu.focus({ preventScroll: true });
  }
  function close(refocus) {
    if (!isOpen()) return;
    root.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    if (refocus) btn.focus({ preventScroll: true });
  }
  function choose(i) {
    const changed = sel.selectedIndex !== i;
    sel.selectedIndex = i;
    paint();
    close(true);
    if (changed) sel.dispatchEvent(new Event('change', { bubbles: true }));
  }
  btn.addEventListener('mousedown', e => { if (isOpen()) e.preventDefault(); });
  btn.addEventListener('click', () => { isOpen() ? close(true) : open(); });
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
  menu.addEventListener('mousedown', e => e.preventDefault());
  menu.addEventListener('mouseover', e => { const li = e.target.closest('.dd-opt'); if (li) setActive(+li.dataset.i); });
  menu.addEventListener('click', e => { const li = e.target.closest('.dd-opt'); if (li) choose(+li.dataset.i); });
  menu.addEventListener('keydown', e => {
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive(active + 1); break;
      case 'ArrowUp': e.preventDefault(); setActive(active - 1); break;
      case 'Home': e.preventDefault(); setActive(0); break;
      case 'End': e.preventDefault(); setActive(sel.options.length - 1); break;
      case 'Enter':
      case ' ': e.preventDefault(); choose(active); break;
      case 'Escape': e.preventDefault(); close(true); break;
      case 'Tab': close(false); break;
    }
  });
  menu.addEventListener('blur', e => { if (!root.contains(e.relatedTarget)) close(false); });
  document.addEventListener('pointerdown', e => { if (!root.contains(e.target)) close(false); });
  hooks.leave.push(() => close(false));
  sel._dd = { refresh: paint };
  paint();
  return sel._dd;
}

const pillPlacers = [];
function pillify(box) {
  if (!window.ResizeObserver) return () => {};
  const pill = document.createElement('span');
  pill.className = 'pill';
  pill.setAttribute('aria-hidden', 'true');
  box.insertBefore(pill, box.firstChild);
  box.classList.add('has-pill');
  const place = () => {
    const on = box.querySelector('button.on');
    if (!on || !box.offsetWidth) { pill.style.opacity = '0'; return; }
    pill.style.width = on.offsetWidth + 'px';
    pill.style.height = on.offsetHeight + 'px';
    pill.style.transform = 'translate(' + on.offsetLeft + 'px,' + on.offsetTop + 'px)';
    pill.style.opacity = '1';
    if (!box.classList.contains('ready')) requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('ready')));
  };
  new ResizeObserver(place).observe(box);
  pillPlacers.push(place);
  place();
  return place;
}
function placePills() { pillPlacers.forEach(f => f()); }
if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePills);

function bindSeg(id, onChange) {
  const box = $(id);
  const place = pillify(box);
  const get = () => {
    const on = box.querySelector('button.on');
    return on ? on.dataset.v : null;
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    qa('button', box).forEach(x => x.classList.toggle('on', x === b));
    place();
    onChange && onChange(b.dataset.v);
  });
  return { get, set(v) { qa('button', box).forEach(x => x.classList.toggle('on', x.dataset.v === String(v))); place(); } };
}
function bindTabs(root, onTab) {
  const bar = root.querySelector('[data-tabs]');
  const place = pillify(bar);
  bar.addEventListener('click', e => {
    const b = e.target.closest('button[data-tab]');
    if (!b) return;
    qa('button', bar).forEach(x => x.classList.toggle('on', x === b));
    place();
    qa('[data-pane]', root).forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; });
    onTab && onTab(b.dataset.tab);
  });
}

function wireCopyButtons() {
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const src = $(b.dataset.copy);
    copyText(src.value !== undefined ? src.value : src.textContent);
  });
}

function wireDrop(dropId, inputId, onFiles) {
  const drop = $(dropId);
  const inp = $(inputId);
  inp.addEventListener('change', () => { onFiles(Array.from(inp.files)); inp.value = ''; });
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', e => onFiles(Array.from(e.dataTransfer.files)));
  drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
}

const hooks = { lang: [], enter: [], leave: [] };
const T = { S, t, $, qa, esc, ICON, svgOf, toast, copyText, saveBlob, fmtBytes, bindSeg, bindRange, bindTabs, wireDrop, dropdown, hooks, getLang: () => lang };
window.TT = T;

function applyStatic() {
  qa('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  qa('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); });
  qa('[data-t]').forEach(el => { el.title = t(el.dataset.t); el.setAttribute('aria-label', t(el.dataset.t)); });
  qa('[data-ic]').forEach(el => { el.innerHTML = svgOf(el.dataset.ic); });
}

function toolMatches(tool, q) {
  if (!q) return true;
  const hay = [S['n_' + tool.id][0], S['n_' + tool.id][1], S['d_' + tool.id][0], S['d_' + tool.id][1], S['k_' + tool.id][0]].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every(w => hay.includes(w));
}

let current = 'hub';
let query = '';

let menuHl = null;
let menuFirst = true;
function placeMenuHl() {
  const list = $('menu-list');
  if (!menuHl) {
    menuHl = document.createElement('span');
    menuHl.className = 'menu-hl';
    menuHl.setAttribute('aria-hidden', 'true');
  }
  if (menuHl.parentNode !== list) list.appendChild(menuHl);
  const on = list.querySelector('.menu-item.on');
  if (!on) { menuHl.style.opacity = '0'; return; }
  menuHl.style.height = on.offsetHeight + 'px';
  menuHl.style.transform = 'translateY(' + on.offsetTop + 'px)';
  menuHl.style.opacity = '1';
  if (!list.classList.contains('ready')) requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add('ready')));
}

function renderMenu() {
  const list = $('menu-list');
  const items = TOOLS.filter(x => toolMatches(x, query));
  let html = '';
  GROUPS.forEach(g => {
    const inG = items.filter(x => x.g === g);
    if (!inG.length) return;
    html += '<div class="menu-group">' + esc(t('g_' + g)) + '</div>';
    inG.forEach(x => {
      html += '<a class="menu-item' + (x.id === current ? ' on' : '') + '" title="' + esc(t('d_' + x.id)) + '" href="#' + x.id + '" data-id="' + x.id + '"><span class="mi-ic">' + svgOf(x.id) + '</span><span class="mi-t"><b>' + esc(t('n_' + x.id)) + '</b><small>' + esc(t('d_' + x.id)) + '</small></span></a>';
    });
  });
  list.innerHTML = html || '<div class="menu-empty">' + esc(t('noResults')) + '</div>';
  list.classList.toggle('intro', menuFirst);
  if (menuFirst) { menuFirst = false; setTimeout(() => list.classList.remove('intro'), 900); }
  placeMenuHl();
}
function renderHub() {
  $('hub-grid').innerHTML = GROUPS.flatMap(g => TOOLS.filter(x => x.g === g)).map(x => '<a class="hub-card" href="#' + x.id + '"><span class="mi-ic">' + svgOf(x.id) + '</span><h3>' + esc(t('n_' + x.id)) + '</h3><p>' + esc(t('d_' + x.id)) + '</p></a>').join('');
}

function show(id) {
  const prev = current;
  current = TOOLS.some(x => x.id === id) ? id : 'hub';
  if (prev !== current) hooks.leave.forEach(f => f(prev));
  qa('.view').forEach(v => { v.hidden = v.id !== 'v-' + current; });
  document.title = current === 'hub' ? t('title') : t('n_' + current) + ' · ' + t('title');
  renderMenu();
  hooks.enter.forEach(f => f(current));
  if (prev !== current && window.innerWidth <= 960) $('stage').scrollIntoView({ block: 'start' });
}

function applyLanguage(next) {
  lang = next;
  try { localStorage.setItem('lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  applyStatic();
  renderMenu();
  renderHub();
  document.title = current === 'hub' ? t('title') : t('n_' + current) + ' · ' + t('title');
  hooks.lang.forEach(f => f());
  placePills();
}

T.init = function () {
  wireCopyButtons();
  $('lang-toggle').addEventListener('click', () => { $('lang-toggle').blur(); applyLanguage(lang === 'en' ? 'fa' : 'en'); });
  const q = $('q');
  q.addEventListener('input', () => { query = q.value.trim(); renderMenu(); });
  q.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const first = TOOLS.find(x => toolMatches(x, query));
      if (first) { location.hash = first.id; q.blur(); }
    } else if (e.key === 'Escape') {
      q.value = ''; query = ''; renderMenu(); q.blur();
    } else if (e.key === 'ArrowDown') {
      const a = $('menu-list').querySelector('.menu-item');
      if (a) { e.preventDefault(); a.focus(); }
    }
  });
  $('menu-list').addEventListener('keydown', e => {
    const items = qa('.menu-item', $('menu-list'));
    const i = items.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowDown' && items[i + 1]) { e.preventDefault(); items[i + 1].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || q).focus(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); q.select(); }
  });
  window.addEventListener('hashchange', () => show(location.hash.slice(1)));
  applyLanguage(lang);
  show(location.hash.slice(1));
};
})();
(function () {
'use strict';
const { t, $, qa, esc, saveBlob, fmtBytes, bindSeg, bindRange, wireDrop, hooks } = window.TT;

const crcTable = (() => {
  const tbl = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    tbl[n] = c >>> 0;
  }
  return tbl;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

async function makeZip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  const u16 = n => new Uint8Array([n & 255, (n >>> 8) & 255]);
  const u32 = n => new Uint8Array([n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]);
  const cat = arr => { const o = new Uint8Array(arr.reduce((a, b) => a + b.length, 0)); let p = 0; arr.forEach(b => { o.set(b, p); p += b.length; }); return o; };
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = new Uint8Array(await f.blob.arrayBuffer());
    const crc = crc32(data);
    const local = cat([u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), name]);
    parts.push(local, data);
    central.push(cat([u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset), name]));
    offset += local.length + data.length;
  }
  const cd = cat(central);
  const end = cat([u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cd.length), u32(offset), u16(0)]);
  return new Blob([...parts, cd, end], { type: 'application/zip' });
}

const EXT = { jpeg: 'jpg', webp: 'webp', png: 'png' };
const MIME = { jpeg: 'image/jpeg', webp: 'image/webp', png: 'image/png' };

function canvasBlob(canvas, type, q) {
  return new Promise(res => canvas.toBlob(res, type, q));
}

function baseName(n) {
  const i = n.lastIndexOf('.');
  return (i > 0 ? n.slice(0, i) : n).replace(/[\\/:*?"<>|]/g, '_');
}

function uniqueName(name, used) {
  let out = name;
  let i = 1;
  while (used.has(out)) {
    const dot = name.lastIndexOf('.');
    out = name.slice(0, dot) + '-' + i + name.slice(dot);
    i++;
  }
  used.add(out);
  return out;
}

function makeList(cfg) {
  const list = $(cfg.list);
  const sum = $(cfg.sum);
  const items = [];
  let runId = 0;

  function row(it) {
    let sz;
    if (it.state === 'busy') sz = esc(t('working'));
    else if (it.state === 'skip') sz = esc(t('sameFmt'));
    else if (it.state === 'err') sz = esc(t('failed'));
    else {
      const d = it.file.size ? Math.round((1 - it.blob.size / it.file.size) * 100) : 0;
      const tag = !cfg.showSavings ? '' : it.blob === it.file ? '<b>' + esc(t('noGain')) + '</b>' : d >= 0 ? '<b><bdi dir="ltr">-' + d + '%</bdi> ' + esc(t('saved')) + '</b>' : '<b class="worse"><bdi dir="ltr">+' + (-d) + '%</bdi> ' + esc(t('larger')) + '</b>';
      sz = '<bdi>' + fmtBytes(it.file.size) + ' → ' + fmtBytes(it.blob.size) + (it.w ? ' · ' + it.w + '×' + it.h : '') + '</bdi> ' + tag;
    }
    return '<div class="file' + (it.state === 'err' ? ' err' : it.state === 'skip' ? ' skip' : it.state === 'busy' ? ' busy' : '') + (it.seen ? '' : ' in') + '" data-id="' + it.id + '"><img class="th" alt="" src="' + it.thumb + '"><div style="min-width:0"><div class="nm" dir="auto">' + esc(it.file.name) + '</div><div class="sz">' + sz + '</div></div><div class="act">' +
      (it.state === 'done' ? '<button type="button" class="btn sm primary" data-act="dl">' + esc(t('dl')) + '</button>' : '') +
      '<button type="button" class="btn sm" data-act="rm" aria-label="' + esc(t('remove')) + '">✕</button></div></div>';
  }

  function render() {
    list.innerHTML = items.map(row).join('');
    items.forEach(i => { i.seen = true; });
    const done = items.filter(i => i.state === 'done');
    if (cfg.onChange) cfg.onChange(items);
    const counted = items.filter(i => i.state !== 'skip');
    sum.hidden = !counted.length;
    if (!counted.length) return;
    const a = done.reduce((s, i) => s + i.file.size, 0);
    const b = done.reduce((s, i) => s + i.blob.size, 0);
    let txt = esc(counted.length + ' ' + t('sumFiles'));
    if (done.length && cfg.showSavings && a) {
      const d = Math.round((1 - b / a) * 100);
      txt += ' · <bdi dir="ltr">' + fmtBytes(a) + ' → ' + fmtBytes(b) + ' (' + (d >= 0 ? '-' : '+') + Math.abs(d) + '%)</bdi>';
    }
    $(cfg.sumt).innerHTML = txt;
    $(cfg.zip).disabled = !done.length;
  }
  hooks.lang.push(() => { if (cfg.onChange) cfg.onChange(items); });

  async function run(it, id) {
    it.state = 'busy';
    try {
      const out = await cfg.process(it.file, cfg.opts());
      if (id !== runId) return;
      it.blob = out.blob;
      it.w = out.w;
      it.h = out.h;
      it.name = out.name;
      it.state = 'done';
    } catch (e) {
      it.state = e && e.message === 'same' ? 'skip' : 'err';
    }
  }

  async function processAll() {
    const id = ++runId;
    items.forEach(i => { i.state = 'busy'; });
    render();
    for (const it of items) {
      if (id !== runId) return;
      await run(it, id);
      if (id === runId) render();
    }
  }

  function add(files) {
    const imgs = files.filter(f => cfg.accept(f));
    if (!imgs.length) return;
    imgs.forEach(f => {
      items.push({ id: Math.random().toString(36).slice(2), file: f, thumb: URL.createObjectURL(f), state: 'busy' });
    });
    processAll();
  }

  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const id = b.closest('.file').dataset.id;
    const idx = items.findIndex(i => i.id === id);
    if (idx < 0) return;
    if (b.dataset.act === 'rm') {
      const gone = items[idx];
      const el = b.closest('.file');
      const drop = () => {
        const k = items.indexOf(gone);
        if (k < 0) return;
        URL.revokeObjectURL(gone.thumb);
        items.splice(k, 1);
        render();
      };
      if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.height = el.offsetHeight + 'px'; void el.offsetHeight; el.classList.add('leaving'); setTimeout(() => { el.classList.add('gone'); setTimeout(drop, 260); }, 190); } else drop();
    } else if (items[idx].blob) saveBlob(items[idx].blob, items[idx].name);
  });

  $(cfg.clear).addEventListener('click', () => {
    items.forEach(i => URL.revokeObjectURL(i.thumb));
    items.length = 0;
    runId++;
    render();
  });

  $(cfg.zip).addEventListener('click', async () => {
    const used = new Set();
    const files = items.filter(i => i.state === 'done').map(i => ({ name: uniqueName(i.name, used), blob: i.blob }));
    if (!files.length) return;
    if (files.length === 1) { saveBlob(files[0].blob, files[0].name); return; }
    saveBlob(await makeZip(files), 'images.zip');
  });

  hooks.lang.push(render);
  return { add, reprocess: () => { if (items.length) processAll(); } };
}

async function loadBitmap(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch (e) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
  }
}

const kindOf = f => {
  if (f.type === 'image/svg+xml' || /\.svg$/i.test(f.name)) return 'svg';
  if (f.type === 'image/jpeg' || /\.jpe?g$/i.test(f.name)) return 'jpeg';
  if (f.type === 'image/png' || /\.png$/i.test(f.name)) return 'png';
  if (f.type === 'image/webp' || /\.webp$/i.test(f.name)) return 'webp';
  return 'other';
};

const compressUi = (() => {
  let kinds = [];
  const lvl = bindSeg('c-lvl', () => tool.reprocess());
  const outFmt = file => ({ jpeg: 'jpeg', png: 'png', webp: 'webp' })[kindOf(file)] || 'webp';
  function syncOpts() {
    const onlyPng = kinds.length > 0 && kinds.every(k => k === 'png');
    $('c-qf').hidden = onlyPng;
    $('c-pngn').hidden = !onlyPng;
  }
  const rs = bindSeg('c-rs', v => {
    $('c-fitf').hidden = v !== 'fit';
    $('c-pctf').hidden = v !== 'pct';
    tool.reprocess();
  });
  let timer = 0;
  const later = () => { clearTimeout(timer); timer = setTimeout(() => tool.reprocess(), 250); };
  bindRange('c-pct', 'c-pcto', v => v + '%', later);
  $('c-w').addEventListener('input', later);
  $('c-h').addEventListener('input', later);

  const tool = makeList({
    list: 'c-list', sum: 'c-sum', sumt: 'c-sumt', zip: 'c-zip', clear: 'c-clear', showSavings: true,
    accept: f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name),
    onChange: items => { kinds = items.map(it => kindOf(it.file)); syncOpts(); },
    opts: () => ({ q: Number(lvl.get()), mode: rs.get(), w: Number($('c-w').value) || 0, h: Number($('c-h').value) || 0, pct: Number($('c-pct').value) / 100 }),
    async process(file, o) {
      const of = outFmt(file);
      const bmp = await loadBitmap(file);
      const sw = bmp.width || bmp.naturalWidth;
      const sh = bmp.height || bmp.naturalHeight;
      let k = 1;
      if (o.mode === 'pct') k = o.pct;
      else if (o.mode === 'fit' && (o.w || o.h)) k = Math.min(1, o.w ? o.w / sw : Infinity, o.h ? o.h / sh : Infinity);
      const w = Math.max(1, Math.round(sw * k));
      const h = Math.max(1, Math.round(sh * k));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (of === 'jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h); }
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(bmp, 0, 0, w, h);
      if (bmp.close) bmp.close();
      let blob = await canvasBlob(c, MIME[of], o.q);
      if (!blob) throw new Error('encode');
      let name = baseName(file.name) + '-compressed.' + EXT[of];
      if (k === 1 && file.type === MIME[of] && blob.size >= file.size) { blob = file; name = file.name; }
      return { blob, w, h, name };
    }
  });
  wireDrop('c-drop', 'c-file', tool.add);
  return tool;
})();

const convertUi = (() => {
  const fmt = bindSeg('v-fmt', v => { $('v-qf').hidden = v === 'png'; syncBg(); tool.reprocess(); });
  const lvl = bindSeg('v-lvl', () => tool.reprocess());
  const sc = bindSeg('v-sc', () => tool.reprocess());
  const bg = bindSeg('v-bg', () => tool.reprocess());

  async function svgSize(file) {
    const text = await file.text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const el = doc.documentElement;
    let w = parseFloat(el.getAttribute('width'));
    let h = parseFloat(el.getAttribute('height'));
    const vb = (el.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
    if ((!w || !h) && vb.length === 4 && vb[2] > 0 && vb[3] > 0) { w = w || vb[2]; h = h || vb[3]; if (!el.getAttribute('width') && el.getAttribute('height')) w = vb[2] * (h / vb[3]); }
    if (!w || !h) { w = 512; h = 512; }
    if (!el.getAttribute('width') || !el.getAttribute('height')) { el.setAttribute('width', w); el.setAttribute('height', h); }
    return { w, h, text: new XMLSerializer().serializeToString(el) };
  }

  let hasAlpha = false;
  let hasJpg = false;
  function syncBg() {
    const jpg = fmt.get() === 'jpeg';
    $('v-bgf').hidden = !hasAlpha;
    $('v-jpgn').hidden = !(hasJpg && !jpg);
    $('v-bgnone').hidden = jpg;
    if (jpg && bg.get() === 'none') bg.set('#ffffff');
  }

  const tool = makeList({
    list: 'v-list', sum: 'v-sum', sumt: 'v-sumt', zip: 'v-zip', clear: 'v-clear', showSavings: false,
    accept: f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif|svg)$/i.test(f.name),
    onChange: items => {
      const kinds = items.map(it => kindOf(it.file));
      $('v-scf').hidden = !kinds.includes('svg');
      hasAlpha = kinds.some(k => k !== 'jpeg');
      hasJpg = kinds.includes('jpeg');
      syncBg();
    },
    opts: () => ({ fmt: fmt.get(), q: Number(lvl.get()), scale: Number(sc.get()), bg: bg.get() }),
    async process(file, o) {
      let src;
      let w;
      let h;
      const isSvg = kindOf(file) === 'svg';
      if (kindOf(file) === o.fmt) throw new Error('same');
      if (isSvg) {
        const s = await svgSize(file);
        const url = URL.createObjectURL(new Blob([s.text], { type: 'image/svg+xml' }));
        const img = new Image();
        img.src = url;
        try { await img.decode(); } catch (e) { URL.revokeObjectURL(url); throw e; }
        src = img;
        w = Math.round(s.w * o.scale);
        h = Math.round(s.h * o.scale);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      } else {
        src = await loadBitmap(file);
        w = src.width || src.naturalWidth;
        h = src.height || src.naturalHeight;
      }
      if (w * h > 120e6) throw new Error('big');
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      const fill = o.bg !== 'none' ? o.bg : o.fmt === 'jpeg' ? '#ffffff' : null;
      if (fill) { ctx.fillStyle = fill; ctx.fillRect(0, 0, w, h); }
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(src, 0, 0, w, h);
      if (src.close) src.close();
      const blob = await canvasBlob(c, MIME[o.fmt], o.q);
      if (!blob) throw new Error('encode');
      return { blob, w, h, name: baseName(file.name) + '.' + EXT[o.fmt] };
    }
  });
  wireDrop('v-drop', 'v-file', tool.add);
  $('v-qf').hidden = true;
  $('v-scf').hidden = true;
  $('v-bgf').hidden = true;
  $('v-jpgn').hidden = true;
  return tool;
})();

document.addEventListener('paste', e => {
  const cur = qa('.view').find(v => !v.hidden);
  if (!cur || (cur.id !== 'v-compress' && cur.id !== 'v-convert')) return;
  const files = Array.from(e.clipboardData ? e.clipboardData.files : []).filter(f => /^image\//.test(f.type));
  if (!files.length) return;
  e.preventDefault();
  (cur.id === 'v-compress' ? compressUi : convertUi).add(files);
});
})();
(function () {
'use strict';
const { t, $, qa, esc, copyText, saveBlob, fmtBytes, bindSeg, bindRange, bindTabs, dropdown, hooks, toast } = window.TT;

const jroot = $('v-json');
bindTabs(jroot);

const SAMPLE = '{"name":"cuhme","tools":["compress","json","qr"],"private":true,"stats":{"count":10,"ratio":0.75},"note":null}';
let jOutText = '';

function sortDeep(v) {
  if (Array.isArray(v)) return v.map(sortDeep);
  if (v && typeof v === 'object') {
    const o = {};
    Object.keys(v).sort().forEach(k => { o[k] = sortDeep(v[k]); });
    return o;
  }
  return v;
}

function depthOf(v) {
  if (v && typeof v === 'object') {
    const vals = Array.isArray(v) ? v : Object.values(v);
    return 1 + vals.reduce((m, x) => Math.max(m, depthOf(x)), 0);
  }
  return 0;
}

function errPos(msg, text) {
  let m = /position (\d+)/.exec(msg);
  if (m) {
    const pos = Number(m[1]);
    const before = text.slice(0, pos);
    return { line: before.split('\n').length, col: pos - before.lastIndexOf('\n') };
  }
  m = /line (\d+) column (\d+)/.exec(msg);
  if (m) return { line: Number(m[1]), col: Number(m[2]) };
  return null;
}

function setStat(id, cls, text) {
  const el = $(id);
  el.className = 'status t ' + cls;
  el.textContent = text;
}

function jsonRun(minify) {
  const text = $('j-in').value;
  if (!text.trim()) { setStat('j-stat', 'idle', t('jEmpty')); $('j-out').value = ''; $('j-info').textContent = ''; jOutText = ''; return; }
  try {
    let v = JSON.parse(text);
    if ($('j-sort').checked) v = sortDeep(v);
    const ind = jInd.get();
    const out = minify ? JSON.stringify(v) : JSON.stringify(v, null, ind === 'tab' ? '\t' : Number(ind));
    $('j-out').value = out;
    jOutText = out;
    setStat('j-stat', 'ok', '✓ ' + t('jValid'));
    const kind = Array.isArray(v) ? t('jArray') + ' · ' + v.length + ' ' + t('jItems') : v && typeof v === 'object' ? t('jObject') + ' · ' + Object.keys(v).length + ' ' + t('jKeys') : typeof v;
    $('j-info').textContent = kind + ' · ' + t('jDepth') + ' ' + depthOf(v) + ' · ' + new Blob([out]).size + ' ' + t('jBytes');
  } catch (e) {
    const p = errPos(String(e.message), text);
    setStat('j-stat', 'no', '✗ ' + t('jInvalid') + (p ? ' (' + t('jLine') + ' ' + p.line + ', ' + t('jCol') + ' ' + p.col + ')' : '') + ': ' + String(e.message).replace(/^JSON\.parse: /, ''));
    $('j-out').value = '';
    $('j-info').textContent = '';
    jOutText = '';
  }
}

const jInd = bindSeg('j-ind', () => jsonRun(false));
let jTimer = 0;
$('j-in').addEventListener('input', () => { clearTimeout(jTimer); jTimer = setTimeout(() => jsonRun(false), 180); });
$('j-sort').addEventListener('change', () => jsonRun(false));
$('j-min').addEventListener('click', () => jsonRun(true));
$('j-copy').addEventListener('click', () => { if (jOutText) copyText(jOutText); });
$('j-use').addEventListener('click', () => { if (jOutText) { $('j-in').value = jOutText; jsonRun(false); } });
$('j-clear').addEventListener('click', () => { $('j-in').value = ''; jsonRun(false); $('j-in').focus(); });
$('j-sample').addEventListener('click', () => { $('j-in').value = SAMPLE; jsonRun(false); });
$('j-paste').addEventListener('click', async () => {
  try { $('j-in').value = await navigator.clipboard.readText(); jsonRun(false); } catch (e) { $('j-in').focus(); }
});

let b64Bin = null;

function toB64(bytes, url) {
  let s = '';
  const CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
  let out = btoa(s);
  if (url) out = out.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return out;
}

function fromB64(str) {
  let s = str.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  if (/[^A-Za-z0-9+/=]/.test(s)) throw new Error('bad');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

let b64Ext = '';
function sniffExt(b) {
  const h = (n) => Array.from(b.slice(0, n)).map(x => x.toString(16).padStart(2, '0')).join('');
  const a = h(12);
  if (a.startsWith('89504e47')) return 'png';
  if (a.startsWith('ffd8ff')) return 'jpg';
  if (a.startsWith('47494638')) return 'gif';
  if (a.startsWith('25504446')) return 'pdf';
  if (a.startsWith('504b0304')) return 'zip';
  if (a.startsWith('1f8b')) return 'gz';
  if (a.startsWith('52494646') && a.slice(16, 24) === '57454250') return 'webp';
  if (a.startsWith('52494646') && a.slice(16, 24) === '57415645') return 'wav';
  if (a.startsWith('494433') || a.startsWith('fffb')) return 'mp3';
  if (a.slice(8, 16) === '66747970') return 'mp4';
  return '';
}

function b64Run() {
  const text = $('b-in').value;
  b64Bin = null;
  $('b-bin').hidden = true;
  if (!text) { $('b-out').value = ''; setStat('b-stat', 'idle', t('bEmpty')); return; }
  if (bMode.get() === 'enc') {
    $('b-out').value = toB64(new TextEncoder().encode(text), $('b-url').checked);
    setStat('b-stat', 'ok', '✓ ' + t('bOkEnc'));
    return;
  }
  try {
    const bytes = fromB64(text.replace(/^data:[^,]*,/, ''));
    let str = null;
    try { str = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch (e) { str = null; }
    if (str === null || /[\u0000-\u0008\u000e-\u001f]/.test(str)) {
      b64Bin = bytes;
      $('b-out').value = '';
      b64Ext = sniffExt(bytes);
      $('b-bint').textContent = t('bBinary');
      $('b-binn').innerHTML = '<bdi dir="ltr">' + fmtBytes(bytes.length) + (b64Ext ? ' · .' + b64Ext : '') + '</bdi>';
      $('b-bin').hidden = false;
      setStat('b-stat', 'ok', '✓ ' + t('bOkDec'));
    } else {
      $('b-out').value = str;
      setStat('b-stat', 'ok', '✓ ' + t('bOkDec'));
    }
  } catch (e) {
    $('b-out').value = '';
    setStat('b-stat', 'no', '✗ ' + t('bBad'));
  }
}

const bMode = bindSeg('b-mode', b64Run);
$('b-in').addEventListener('input', b64Run);
$('b-url').addEventListener('change', b64Run);
$('b-copy').addEventListener('click', () => { if ($('b-out').value) copyText($('b-out').value); });
$('b-clear').addEventListener('click', () => { $('b-in').value = ''; b64Run(); });
$('b-swap').addEventListener('click', () => {
  const out = $('b-out').value;
  $('b-in').value = out;
  bMode.set(bMode.get() === 'enc' ? 'dec' : 'enc');
  b64Run();
});
$('b-dl').addEventListener('click', () => { if (b64Bin) saveBlob(new Blob([b64Bin]), 'decoded.' + (b64Ext || 'bin')); });
$('b-file').addEventListener('click', () => $('b-fileinp').click());
$('b-fileinp').addEventListener('change', async () => {
  const f = $('b-fileinp').files[0];
  $('b-fileinp').value = '';
  if (!f) return;
  const bytes = new Uint8Array(await f.arrayBuffer());
  bMode.set('enc');
  $('b-in').value = '';
  $('b-out').value = toB64(bytes, $('b-url').checked);
  setStat('b-stat', 'ok', '✓ ' + t('bFile') + ': ' + f.name + ' (' + fmtBytes(f.size) + ')');
});

hooks.lang.push(() => { jsonRun(false); b64Run(); });

const POOLS = { lo: 'abcdefghijklmnopqrstuvwxyz', up: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', di: '0123456789', sy: '!@#$%^&*()-_=+[]{};:,.?/~' };
const AMBIG = /[l1IO0|]/g;

function rnd(n) {
  const lim = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= lim);
  return buf[0] % n;
}

function pick(str) { return str[rnd(str.length)]; }

function meter(el, bits) {
  const lvl = bits < 28 ? 0 : bits < 45 ? 1 : bits < 64 ? 2 : bits < 90 ? 3 : 4;
  const col = ['#d94f4f', '#e8a34c', '#cfa14f', '#e85d5d', '#7a1414'][lvl];
  el.style.width = (12 + lvl * 22) + '%';
  el.style.background = col;
  return lvl;
}

function crackTime(bits) {
  const secs = Math.pow(2, bits) / 2 / 1e10;
  if (secs < 1) return t('instant');
  const units = [[60, 'seconds'], [60, 'minutes'], [24, 'hours'], [365, 'days'], [100, 'years']];
  let v = secs;
  for (const [div, name] of units) {
    if (v < div) return Math.round(v) + ' ' + t(name);
    v /= div;
  }
  if (v > 1e9) return t('forever');
  return (v >= 1e6 ? v.toExponential(1) : Math.round(v).toLocaleString('en')) + ' ' + t('centuries');
}

const LV = ['sVeryWeak', 'sWeak', 'sFair', 'sStrong', 'sVeryStrong'];
let pwText = '';
let pwBits = 0;

function genPassword() {
  const sets = [];
  [['p-lo', 'lo'], ['p-up', 'up'], ['p-di', 'di'], ['p-sy', 'sy']].forEach(([id, k]) => {
    if ($(id).checked) sets.push($('p-am').checked ? POOLS[k].replace(AMBIG, '') : POOLS[k]);
  });
  if (!sets.length) { $('p-lo').checked = true; return genPassword(); }
  const len = Number($('p-len').value);
  const all = sets.join('');
  const chars = sets.map(pick);
  while (chars.length < len) chars.push(pick(all));
  for (let i = chars.length - 1; i > 0; i--) { const j = rnd(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
  pwText = chars.join('');
  pwBits = len * Math.log2(all.length);
  $('p-out').innerHTML = chars.map(c => /[0-9]/.test(c) ? '<span class="d">' + c + '</span>' : /[^A-Za-z0-9]/.test(c) ? '<span class="s">' + esc(c) + '</span>' : esc(c)).join('');
  const po = $('p-out');
  po.classList.remove('flash');
  void po.offsetWidth;
  po.classList.add('flash');
  paintPwInfo();
}

function paintPwInfo() {
  const lvl = meter($('p-meter'), pwBits);
  $('p-info').textContent = t(LV[lvl]) + ' · ' + Math.round(pwBits) + ' ' + t('entropy') + ' · ' + t('crack') + ': ' + crackTime(pwBits);
}

const COMMON = ['password', '123456', '12345678', 'qwerty', 'abc123', 'letmein', 'admin', 'welcome', 'iloveyou', 'monkey', 'dragon', '111111', 'password1', '123456789', '1234567890', 'qwerty123', '000000', '123123', 'football', 'baseball', 'sunshine', 'princess', 'trustno1', '1q2w3e4r', 'zaq12wsx', 'passw0rd', 'master', 'login', 'hello', 'freedom'];

function estimate(pw) {
  if (!pw) return { bits: 0, common: false };
  const lower = pw.toLowerCase();
  if (COMMON.includes(lower)) return { bits: Math.min(10, pw.length * 1.5), common: true };
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^A-Za-z0-9]/.test(pw)) pool += 30;
  if (/[^\x00-\x7f]/.test(pw)) pool += 60;
  const uniq = new Set(pw).size;
  let eff = pw.length * Math.log2(pool || 1);
  eff *= Math.min(1, 0.45 + uniq / pw.length / 1.8);
  const seq = (lower.match(/(abc|bcd|cde|def|123|234|345|456|567|678|789|qwe|wer|ert|asd|sdf|zxc)/g) || []).length;
  const rep = (pw.match(/(.)\1{2,}/g) || []).length;
  eff -= seq * 6 + rep * 8;
  if (/^[a-zA-Z]+\d{1,4}$/.test(pw)) eff -= 8;
  return { bits: Math.max(0, eff), common: false };
}

function paintCheck() {
  const pw = $('k-in').value;
  const el = $('k-stat');
  if (!pw) { meter($('k-meter'), 0); $('k-meter').style.width = '0'; el.className = 'status idle t'; el.textContent = ''; return; }
  const e = estimate(pw);
  const lvl = meter($('k-meter'), e.bits);
  el.className = 'status t ' + (lvl >= 3 ? 'ok' : lvl === 2 ? 'idle' : 'no');
  el.textContent = t(LV[lvl]) + ' · ' + Math.round(e.bits) + ' ' + t('entropy') + ' · ' + t('crack') + ': ' + crackTime(e.bits) + (e.common ? ' · ' + t('common') : '');
}

bindTabs($('v-password'));
bindRange('p-len', 'p-leno', null, genPassword);
['p-lo', 'p-up', 'p-di', 'p-sy', 'p-am'].forEach(id => $(id).addEventListener('change', genPassword));
$('p-new').addEventListener('click', genPassword);
$('p-copy').addEventListener('click', () => copyText(pwText));
$('k-in').addEventListener('input', paintCheck);
$('k-eye').addEventListener('click', () => {
  const i = $('k-in');
  i.type = i.type === 'password' ? 'text' : 'password';
  $('k-eye').textContent = t(i.type === 'password' ? 'show' : 'hide');
});
hooks.lang.push(() => {
  paintPwInfo();
  paintCheck();
  $('k-eye').textContent = t($('k-in').type === 'password' ? 'show' : 'hide');
});
genPassword();

const U = {
  length: { m: 1, u: [['mm', 0.001, 'millimeter', 'میلی‌متر'], ['cm', 0.01, 'centimeter', 'سانتی‌متر'], ['m', 1, 'meter', 'متر'], ['km', 1000, 'kilometer', 'کیلومتر'], ['in', 0.0254, 'inch', 'اینچ'], ['ft', 0.3048, 'foot', 'فوت'], ['yd', 0.9144, 'yard', 'یارد'], ['mi', 1609.344, 'mile', 'مایل'], ['nmi', 1852, 'nautical mile', 'مایل دریایی']], from: 'm', to: 'ft' },
  mass: { u: [['mg', 1e-6, 'milligram', 'میلی‌گرم'], ['g', 0.001, 'gram', 'گرم'], ['kg', 1, 'kilogram', 'کیلوگرم'], ['t', 1000, 'metric ton', 'تن'], ['oz', 0.028349523125, 'ounce', 'اونس'], ['lb', 0.45359237, 'pound', 'پوند'], ['st', 6.35029318, 'stone', 'استون']], from: 'kg', to: 'lb' },
  temp: { u: [['C', 0, 'Celsius', 'سلسیوس'], ['F', 0, 'Fahrenheit', 'فارنهایت'], ['K', 0, 'Kelvin', 'کلوین']], from: 'C', to: 'F' },
  area: { u: [['mm2', 1e-6, 'square millimeter', 'میلی‌متر مربع'], ['cm2', 1e-4, 'square centimeter', 'سانتی‌متر مربع'], ['m2', 1, 'square meter', 'متر مربع'], ['ha', 10000, 'hectare', 'هکتار'], ['km2', 1e6, 'square kilometer', 'کیلومتر مربع'], ['in2', 0.00064516, 'square inch', 'اینچ مربع'], ['ft2', 0.09290304, 'square foot', 'فوت مربع'], ['ac', 4046.8564224, 'acre', 'ایکر'], ['mi2', 2589988.110336, 'square mile', 'مایل مربع']], from: 'm2', to: 'ft2' },
  volume: { u: [['ml', 0.001, 'milliliter', 'میلی‌لیتر'], ['l', 1, 'liter', 'لیتر'], ['m3', 1000, 'cubic meter', 'متر مکعب'], ['tsp', 0.00492892159375, 'teaspoon (US)', 'قاشق چای‌خوری'], ['tbsp', 0.01478676478125, 'tablespoon (US)', 'قاشق غذاخوری'], ['floz', 0.0295735295625, 'fluid ounce (US)', 'اونس مایع'], ['cup', 0.2365882365, 'cup (US)', 'فنجان'], ['gal', 3.785411784, 'gallon (US)', 'گالن'], ['bbl', 158.987294928, 'oil barrel', 'بشکه نفت']], from: 'l', to: 'gal' },
  speed: { u: [['ms', 1, 'meter/second', 'متر بر ثانیه'], ['kmh', 1 / 3.6, 'kilometer/hour', 'کیلومتر بر ساعت'], ['mph', 0.44704, 'mile/hour', 'مایل بر ساعت'], ['kn', 0.514444444, 'knot', 'گره'], ['fts', 0.3048, 'foot/second', 'فوت بر ثانیه'], ['mach', 340.29, 'Mach', 'ماخ']], from: 'kmh', to: 'mph' },
  time: { u: [['ms', 0.001, 'millisecond', 'میلی‌ثانیه'], ['s', 1, 'second', 'ثانیه'], ['min', 60, 'minute', 'دقیقه'], ['h', 3600, 'hour', 'ساعت'], ['d', 86400, 'day', 'روز'], ['wk', 604800, 'week', 'هفته'], ['mo', 2629746, 'month (avg)', 'ماه (میانگین)'], ['y', 31556952, 'year', 'سال']], from: 'h', to: 'min' },
  data: { u: [['bit', 0.125, 'bit', 'بیت'], ['B', 1, 'byte', 'بایت'], ['KB', 1e3, 'kilobyte', 'کیلوبایت'], ['MB', 1e6, 'megabyte', 'مگابایت'], ['GB', 1e9, 'gigabyte', 'گیگابایت'], ['TB', 1e12, 'terabyte', 'ترابایت'], ['KiB', 1024, 'kibibyte', 'کیبی‌بایت'], ['MiB', 1048576, 'mebibyte', 'مبی‌بایت'], ['GiB', 1073741824, 'gibibyte', 'گیبی‌بایت'], ['TiB', 1099511627776, 'tebibyte', 'تبی‌بایت']], from: 'MB', to: 'MiB' },
  energy: { u: [['J', 1, 'joule', 'ژول'], ['kJ', 1000, 'kilojoule', 'کیلوژول'], ['cal', 4.184, 'calorie', 'کالری'], ['kcal', 4184, 'kilocalorie', 'کیلوکالری'], ['Wh', 3600, 'watt-hour', 'وات‌ساعت'], ['kWh', 3600000, 'kilowatt-hour', 'کیلووات‌ساعت'], ['BTU', 1055.05585262, 'BTU', 'بی‌تی‌یو'], ['eV', 1.602176634e-19, 'electronvolt', 'الکترون‌ولت']], from: 'kcal', to: 'kJ' },
  pressure: { u: [['Pa', 1, 'pascal', 'پاسکال'], ['kPa', 1000, 'kilopascal', 'کیلوپاسکال'], ['bar', 100000, 'bar', 'بار'], ['atm', 101325, 'atmosphere', 'اتمسفر'], ['psi', 6894.757293168, 'psi', 'پوند بر اینچ مربع'], ['mmHg', 133.322387415, 'mmHg', 'میلی‌متر جیوه']], from: 'bar', to: 'psi' }
};
const CATS = Object.keys(U);
let cat = 'length';

const unitLabel = u => (window.TT.getLang() === 'fa' ? u[3] : u[2]) + ' (' + u[0].replace('2', '²').replace('3', '³') + ')';

function convertVal(v, from, to) {
  if (cat === 'temp') {
    const c = from === 'C' ? v : from === 'F' ? (v - 32) * 5 / 9 : v - 273.15;
    return to === 'C' ? c : to === 'F' ? c * 9 / 5 + 32 : c + 273.15;
  }
  const f = U[cat].u.find(x => x[0] === from)[1];
  const g = U[cat].u.find(x => x[0] === to)[1];
  return v * f / g;
}

function fmtNum(n) {
  if (!isFinite(n)) return '—';
  if (n === 0) return '0';
  const a = Math.abs(n);
  if (a >= 1e15 || a < 1e-6) return n.toExponential(6).replace(/\.?0+e/, 'e');
  const s = Number(n.toPrecision(10)).toString();
  const [i, d] = s.split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : '');
}

const ddFrom = dropdown($('u-from'));
const ddTo = dropdown($('u-to'));
let lastRes = '';

function fillUnits() {
  const opts = U[cat].u.map(u => '<option value="' + u[0] + '">' + esc(unitLabel(u)) + '</option>').join('');
  const f = $('u-from').value;
  const tt = $('u-to').value;
  $('u-from').innerHTML = opts;
  $('u-to').innerHTML = opts;
  $('u-from').value = U[cat].u.some(u => u[0] === f) && f ? f : U[cat].from;
  $('u-to').value = U[cat].u.some(u => u[0] === tt) && tt ? tt : U[cat].to;
  ddFrom.refresh();
  ddTo.refresh();
}

function paintUnits(animate) {
  const raw = $('u-val').value.replace(/,/g, '').replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
  const v = raw === '' || raw === '-' ? NaN : Number(raw);
  const from = $('u-from').value;
  const to = $('u-to').value;
  const res = isNaN(v) ? '—' : fmtNum(convertVal(v, from, to));
  const out = $('u-res');
  out.textContent = res;
  if (res !== lastRes) {
    lastRes = res;
    out.classList.remove('flash');
    void out.offsetWidth;
    out.classList.add('flash');
  }
  $('u-table').innerHTML = isNaN(v) ? '' : U[cat].u.map((u, i) => {
    const r = fmtNum(convertVal(v, from, u[0]));
    return '<button type="button" class="cell' + (animate === true ? ' in' : '') + '" style="--i:' + i + '" data-v="' + esc(r.replace(/,/g, '')) + '"><small>' + esc(unitLabel(u)) + '</small><b>' + esc(r) + '</b></button>';
  }).join('');
}

const catSeg = (() => {
  $('u-cat').innerHTML = CATS.map(c => '<button type="button" data-v="' + c + '"' + (c === cat ? ' class="on"' : '') + '></button>').join('');
  return bindSeg('u-cat', v => {
    cat = v;
    $('u-from').value = '';
    $('u-to').value = '';
    fillUnits();
    paintUnits(true);
  });
})();

function paintCats() {
  qa('button', $('u-cat')).forEach(b => { b.textContent = t('c_' + b.dataset.v); });
}

$('u-val').addEventListener('input', () => paintUnits());
$('u-from').addEventListener('change', () => paintUnits());
$('u-to').addEventListener('change', () => paintUnits());
$('u-swap').addEventListener('click', () => {
  const a = $('u-from').value;
  $('u-from').value = $('u-to').value;
  $('u-to').value = a;
  ddFrom.refresh();
  ddTo.refresh();
  const sw = $('u-swap');
  sw.classList.remove('spin');
  void sw.offsetWidth;
  sw.classList.add('spin');
  paintUnits();
});
$('u-table').addEventListener('click', e => {
  const c = e.target.closest('.cell');
  if (!c) return;
  copyText(c.dataset.v);
  c.classList.remove('copied');
  void c.offsetWidth;
  c.classList.add('copied');
});
$('u-res').addEventListener('click', () => { const v = $('u-res').textContent.replace(/,/g, ''); if (v && v !== '—') copyText(v); });
hooks.lang.push(() => { paintCats(); fillUnits(); paintUnits(); });
hooks.enter.push(id => { if (id === 'units') paintUnits(true); });
})();
(function () {
'use strict';
const { t, $, qa, esc, copyText, saveBlob, bindSeg, bindRange, bindTabs, hooks, toast, svgOf } = window.TT;

const qroot = $('v-qr');
let qScanTab = false;
bindTabs(qroot, tab => { qScanTab = tab === 'scan'; if (!qScanTab) stopCam(); });

const qType = bindSeg('q-type', v => {
  qa('[data-qf]', qroot).forEach(el => { el.hidden = el.dataset.qf !== v; });
  qrPaint();
});
const qSec = bindSeg('q-sec', () => qrPaint());
const qEcc = bindSeg('q-ecc', () => qrPaint());
let qModel = null;
let qLastOk = false;

function wifiEsc(s) { return String(s).replace(/([\;,:"])/g, '\\$1'); }

function qrContent() {
  const ty = qType.get();
  if (ty === 'wifi') {
    const ssid = $('q-ssid').value;
    if (!ssid) return '';
    const sec = qSec.get();
    return 'WIFI:T:' + sec + ';S:' + wifiEsc(ssid) + ';' + (sec === 'nopass' ? '' : 'P:' + wifiEsc($('q-wpass').value) + ';') + ($('q-hid').checked ? 'H:true;' : '') + ';';
  }
  if (ty === 'contact') {
    const n = $('q-cn').value.trim();
    const p = $('q-cp').value.trim();
    const e = $('q-ce').value.trim();
    if (!n && !p && !e) return '';
    return 'BEGIN:VCARD\nVERSION:3.0\n' + (n ? 'FN:' + n + '\nN:' + n + ';;;;\n' : '') + (p ? 'TEL:' + p + '\n' : '') + (e ? 'EMAIL:' + e + '\n' : '') + 'END:VCARD';
  }
  return $('q-text').value;
}

function lumHex(h) {
  const n = parseInt(h.slice(1), 16);
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
}

function qrPaint() {
  const stat = $('q-stat');
  const text = qrContent();
  const cvs = $('q-canvas');
  const ctx = cvs.getContext('2d');
  qLastOk = false;
  if (!text) {
    qModel = null;
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    stat.className = 'status idle t';
    stat.textContent = t('qEmpty');
    return;
  }
  try {
    qrcode.stringToBytes = s => Array.from(new TextEncoder().encode(s));
    const q = qrcode(0, qEcc.get());
    q.addData(text, 'Byte');
    q.make();
    qModel = q;
  } catch (e) {
    qModel = null;
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    stat.className = 'status no t';
    stat.textContent = t('qTooLong');
    return;
  }
  const n = qModel.getModuleCount();
  const target = Number($('q-size').value);
  const cell = Math.max(1, Math.floor(target / (n + 8)));
  const px = cell * (n + 8);
  cvs.width = px;
  cvs.height = px;
  ctx.fillStyle = $('q-bg').value;
  ctx.fillRect(0, 0, px, px);
  ctx.fillStyle = $('q-fg').value;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qModel.isDark(r, c)) ctx.fillRect((c + 4) * cell, (r + 4) * cell, cell, cell);
  qLastOk = true;
  const low = lumHex($('q-fg').value) > lumHex($('q-bg').value) || (Math.max(lumHex($('q-fg').value), lumHex($('q-bg').value)) + 0.05) / (Math.min(lumHex($('q-fg').value), lumHex($('q-bg').value)) + 0.05) < 3;
  stat.className = 'status t ' + (low ? 'no' : 'ok');
  stat.textContent = low ? t('qLowContrast') : t('qOk').replace('{v}', (n - 17) / 4).replace('{n}', n) + ' · \u2066' + px + ' px\u2069';
}

function qrSvg() {
  const n = qModel.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qModel.isDark(r, c)) d += 'M' + (c + 4) + ' ' + (r + 4) + 'h1v1h-1z';
  const s = n + 8;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" width="' + Number($('q-size').value) + '" height="' + Number($('q-size').value) + '" shape-rendering="crispEdges"><rect width="' + s + '" height="' + s + '" fill="' + $('q-bg').value + '"/><path d="' + d + '" fill="' + $('q-fg').value + '"/></svg>';
}

['q-text', 'q-ssid', 'q-wpass', 'q-cn', 'q-cp', 'q-ce'].forEach(id => $(id).addEventListener('input', qrPaint));
['q-hid', 'q-fg', 'q-bg'].forEach(id => $(id).addEventListener('input', qrPaint));
bindRange('q-size', 'q-sizeo', v => v + ' px', qrPaint);
$('q-png').addEventListener('click', () => { if (qLastOk) $('q-canvas').toBlob(b => saveBlob(b, 'qr-code.png'), 'image/png'); });
$('q-svg').addEventListener('click', () => { if (qLastOk) saveBlob(new Blob([qrSvg()], { type: 'image/svg+xml' }), 'qr-code.svg'); });
$('q-copyimg').addEventListener('click', () => {
  if (!qLastOk) return;
  $('q-canvas').toBlob(async b => {
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]); toast(t('copied')); } catch (e) { toast(t('copyFail')); }
  }, 'image/png');
});

let stream = null;
let scanRaf = 0;
let detector = null;
let jsqrLoading = null;
const work = document.createElement('canvas');
const wctx = work.getContext('2d', { willReadFrequently: true });

function loadJsQR() {
  if (window.jsQR) return Promise.resolve();
  if (!jsqrLoading) {
    jsqrLoading = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = 'qr-scan.js';
      s.onload = res;
      s.onerror = () => { jsqrLoading = null; rej(new Error('jsqr')); };
      document.head.appendChild(s);
    });
  }
  return jsqrLoading;
}

async function getDetector() {
  if (detector !== null) return detector;
  detector = false;
  try {
    if ('BarcodeDetector' in window) {
      const f = await BarcodeDetector.getSupportedFormats();
      if (f.includes('qr_code')) detector = new BarcodeDetector({ formats: ['qr_code'] });
    }
  } catch (e) { detector = false; }
  return detector;
}

async function decodeSource(src, w, h) {
  const det = await getDetector();
  if (det) {
    try {
      const r = await det.detect(src);
      if (r.length) return r[0].rawValue;
    } catch (e) {}
  }
  await loadJsQR();
  const maxW = 900;
  const k = Math.min(1, maxW / w);
  work.width = Math.max(1, Math.round(w * k));
  work.height = Math.max(1, Math.round(h * k));
  wctx.drawImage(src, 0, 0, work.width, work.height);
  const d = wctx.getImageData(0, 0, work.width, work.height);
  const r = jsQR(d.data, d.width, d.height, { inversionAttempts: 'attemptBoth' });
  return r ? r.data : null;
}

function showResult(text) {
  $('s-out').value = text;
  const st = $('s-stat');
  st.className = 'status ok t';
  st.textContent = '✓ ' + t('sFound');
  const a = $('s-open');
  if (/^https?:\/\//i.test(text.trim())) { a.href = text.trim(); a.hidden = false; } else a.hidden = true;
}

function stopCam() {
  cancelAnimationFrame(scanRaf);
  if (stream) stream.getTracks().forEach(tr => tr.stop());
  stream = null;
  const v = $('s-video');
  v.srcObject = null;
  v.hidden = true;
  $('s-frame').hidden = true;
  $('s-ph').hidden = false;
  $('s-start').hidden = false;
  $('s-stop').hidden = true;
}

async function startCam() {
  const st = $('s-stat');
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
  } catch (e) {
    st.className = 'status no t';
    st.textContent = t('sDenied');
    return;
  }
  const v = $('s-video');
  v.srcObject = stream;
  v.hidden = false;
  await v.play().catch(() => {});
  $('s-frame').hidden = false;
  $('s-ph').hidden = true;
  $('s-start').hidden = true;
  $('s-stop').hidden = false;
  st.className = 'status idle t';
  st.textContent = t('sIdle');
  let last = 0;
  let busy = false;
  const loop = async ts => {
    if (!stream) return;
    if (!busy && ts - last > 140 && v.videoWidth) {
      busy = true;
      last = ts;
      try {
        const res = await decodeSource(v, v.videoWidth, v.videoHeight);
        if (res) { showResult(res); stopCam(); busy = false; return; }
      } catch (e) {}
      busy = false;
    }
    scanRaf = requestAnimationFrame(loop);
  };
  scanRaf = requestAnimationFrame(loop);
}

$('s-start').addEventListener('click', startCam);
$('s-stop').addEventListener('click', stopCam);
$('s-img').addEventListener('change', async () => {
  const f = $('s-img').files[0];
  $('s-img').value = '';
  if (!f) return;
  const st = $('s-stat');
  st.className = 'status idle t';
  st.textContent = t('sLoading');
  try {
    const bmp = await createImageBitmap(f);
    const res = await decodeSource(bmp, bmp.width, bmp.height);
    if (res) showResult(res);
    else { st.className = 'status no t'; st.textContent = t('sNone'); }
  } catch (e) {
    st.className = 'status no t';
    st.textContent = t('sNone');
  }
});
$('s-copy').addEventListener('click', () => { if ($('s-out').value) copyText($('s-out').value); });
$('s-video').hidden = true;

hooks.leave.push(() => stopCam());
document.addEventListener('visibilitychange', () => { if (document.hidden) stopCam(); });
hooks.lang.push(() => { qrPaint(); if (!$('s-out').value) { $('s-stat').className = 'status idle t'; $('s-stat').textContent = t('sIdle'); } });
qrPaint();

})();
(function () {
'use strict';
const { t, $, esc, bindSeg, hooks, getLang } = window.TT;

const BASES = ['https://iran-market.github.io/data/', 'https://cdn.jsdelivr.net/gh/iran-market/iran-market.github.io@main/data/'];
const hist = new Map();
let popular = null;
let series = [];
let hover = -1;
let loadId = 0;

let cur = 'USD_IRR_FREE';
const symA = bindSeg('pr-sym', v => { cur = v; symB.set(null); load(); });
const symB = bindSeg('pr-gold', v => { cur = v; symA.set(null); load(); });
const sym = { get: () => cur };
const unit = bindSeg('pr-unit', () => { paintHead(); draw(); });
let reveal = 1;
let raf = 0;
function animate() {
  cancelAnimationFrame(raf);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { reveal = 1; draw(); return; }
  const t0 = performance.now();
  const step = now => {
    const p = Math.min(1, (now - t0) / 750);
    reveal = 1 - Math.pow(1 - p, 3);
    draw();
    if (p < 1) raf = requestAnimationFrame(step);
  };
  reveal = 0;
  raf = requestAnimationFrame(step);
}
const range = bindSeg('pr-range', () => { hover = -1; $('pr-tip').hidden = true; animate(); });

async function getJson(path, bust) {
  let err;
  for (const b of BASES) {
    try {
      const r = await fetch(b + path + (bust ? '?t=' + Date.now() : ''), { cache: 'no-cache' });
      if (!r.ok) throw new Error(String(r.status));
      return await r.json();
    } catch (e) { err = e; }
  }
  throw err;
}

const toRial = (v, cur) => (cur === 'IRT' ? v * 10 : v);

function fmt(v) {
  const rial = unit.get() === 'irr';
  const n = rial ? v : v / 10;
  const d = n >= 1000 ? 0 : n >= 10 ? 2 : 4;
  return n.toLocaleString(getLang() === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: d });
}

function fmtDate(ms, long) {
  const loc = getLang() === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US';
  return new Date(ms).toLocaleDateString(loc, long ? { year: 'numeric', month: 'short', day: 'numeric' } : { month: 'short', day: 'numeric' });
}

function setStat(cls, key) {
  const s = $('pr-stat');
  s.className = 'status t ' + cls;
  s.textContent = key ? t(key) : '';
}

function norm(h) {
  const cur = (h.meta && h.meta.currency) || 'IRT';
  return (h.data || []).map(c => ({ ts: Date.parse(c.t || c.t_tehran), v: toRial(Number(c.close), cur), hi: toRial(Number(c.high), cur), lo: toRial(Number(c.low), cur) }))
    .filter(p => isFinite(p.ts) && isFinite(p.v) && p.v > 0).sort((a, b) => a.ts - b.ts);
}

function liveOf(symbol) {
  if (!popular) return null;
  const list = Array.isArray(popular.data) ? popular.data : [];
  const r = list.find(x => x.symbol === symbol);
  if (!r || !isFinite(Number(r.price))) return null;
  return { v: toRial(Number(r.price), r.currency), hi: toRial(Number(r.high), r.currency), lo: toRial(Number(r.low), r.currency), pct: Number(r.change_pct), ts: Date.parse(r.timestamp), stale: !!r.stale };
}

function paintHead() {
  const live = liveOf(sym.get());
  const last = series[series.length - 1];
  const prev = series[series.length - 2];
  const cur = live || (last ? { v: last.v, hi: last.hi, lo: last.lo, pct: prev ? (last.v / prev.v - 1) * 100 : NaN, ts: last.ts, stale: false } : null);
  const unitName = t(unit.get() === 'irr' ? 'prRial' : 'prToman');
  if (!cur) { $('pr-price').textContent = '…'; $('pr-chg').textContent = ''; ['pr-hi', 'pr-lo', 'pr-upd'].forEach(i => { $(i).hidden = true; }); return; }
  $('pr-price').innerHTML = '<span>' + fmt(cur.v) + '</span> <small>' + unitName + '</small>';
  const c = $('pr-chg');
  if (isFinite(cur.pct)) {
    c.className = 'pr-chg ' + (cur.pct >= 0 ? 'up' : 'down');
    c.innerHTML = '<bdi dir="ltr">' + (cur.pct >= 0 ? '▲ +' : '▼ ') + cur.pct.toFixed(2) + '%</bdi>';
  } else { c.className = 'pr-chg'; c.textContent = ''; }
  const chip = (id, label, val) => { const e = $(id); e.hidden = !val; e.innerHTML = val ? esc(label) + ' <b><bdi>' + esc(val) + '</bdi></b>' : ''; };
  chip('pr-hi', t('prHigh'), isFinite(cur.hi) ? fmt(cur.hi) : '');
  chip('pr-lo', t('prLow'), isFinite(cur.lo) ? fmt(cur.lo) : '');
  chip('pr-upd', t('prUpdated'), isFinite(cur.ts) ? fmtDate(cur.ts, true) + (cur.stale ? ' · ' + t('prStale') : '') : '');
}

function visible() {
  const days = Number(range.get());
  if (!days || !series.length) return series;
  const from = series[series.length - 1].ts - days * 86400000;
  return series.filter(p => p.ts >= from);
}

function colors() {
  const cs = getComputedStyle(document.documentElement);
  return { pink: cs.getPropertyValue('--pink').trim() || '#c1272d', blue: cs.getPropertyValue('--blue').trim() || '#d92323', muted: cs.getPropertyValue('--muted').trim() || '#d8b4ac' };
}

let geo = null;

function draw() {
  const cvs = $('pr-canvas');
  const box = cvs.parentNode;
  const dpr = window.devicePixelRatio || 1;
  const W = box.clientWidth;
  const H = box.clientHeight;
  if (!W || !H) return;
  cvs.width = Math.round(W * dpr);
  cvs.height = Math.round(H * dpr);
  const c = cvs.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, H);
  const pts = visible();
  geo = null;
  if (pts.length < 2) return;
  const col = colors();
  const rial = unit.get() === 'irr';
  const k = rial ? 1 : 0.1;
  let lo = Infinity, hi = -Infinity;
  pts.forEach(p => { lo = Math.min(lo, p.v * k); hi = Math.max(hi, p.v * k); });
  const padv = (hi - lo) * 0.12 || hi * 0.02;
  lo -= padv; hi += padv;
  const L = 8, R = 62, T = 14, B = 26;
  const x0 = L, x1 = W - R, y0 = T, y1 = H - B;
  const tx = i => x0 + (pts[i].ts - pts[0].ts) / (pts[pts.length - 1].ts - pts[0].ts) * (x1 - x0);
  const ty = v => y1 - (v - lo) / (hi - lo) * (y1 - y0);
  c.font = '11px ' + (getComputedStyle(document.body).fontFamily || 'sans-serif');
  c.fillStyle = col.muted;
  c.strokeStyle = 'rgba(245, 238, 255,0.09)';
  c.lineWidth = 1;
  c.textBaseline = 'middle';
  c.textAlign = 'left';
  for (let i = 0; i <= 4; i++) {
    const v = lo + (hi - lo) * i / 4;
    const y = Math.round(ty(v)) + 0.5;
    c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
    c.fillText(v.toLocaleString(getLang() === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: v >= 1000 ? 0 : 2 }), x1 + 6, y);
  }
  c.textBaseline = 'alphabetic';
  for (let i = 0; i <= 3; i++) {
    const f = i / 3;
    const ts = pts[0].ts + (pts[pts.length - 1].ts - pts[0].ts) * f;
    c.textAlign = i === 0 ? 'left' : i === 3 ? 'right' : 'center';
    c.fillText(fmtDate(ts, pts[pts.length - 1].ts - pts[0].ts > 300 * 86400000), x0 + (x1 - x0) * f, H - 8);
  }
  c.save();
  c.beginPath();
  c.rect(0, 0, x0 + (x1 - x0) * reveal + 2, H);
  c.clip();
  const g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, 'rgba(176,32,32,0.34)');
  g.addColorStop(1, 'rgba(217,35,35,0)');
  c.beginPath();
  pts.forEach((p, i) => { const x = tx(i), y = ty(p.v * k); i ? c.lineTo(x, y) : c.moveTo(x, y); });
  c.lineTo(tx(pts.length - 1), y1); c.lineTo(tx(0), y1); c.closePath();
  c.fillStyle = g; c.fill();
  const lg = c.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, col.pink); lg.addColorStop(1, col.blue);
  c.beginPath();
  pts.forEach((p, i) => { const x = tx(i), y = ty(p.v * k); i ? c.lineTo(x, y) : c.moveTo(x, y); });
  c.strokeStyle = lg; c.lineWidth = 2.2; c.lineJoin = 'round'; c.stroke();
  c.restore();
  geo = { pts, tx, ty, k, x0, x1, y0, y1 };
  if (hover >= 0 && hover < pts.length && reveal >= 1) {
    const x = tx(hover), y = ty(pts[hover].v * k);
    c.strokeStyle = 'rgba(245, 238, 255,0.35)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(Math.round(x) + 0.5, y0); c.lineTo(Math.round(x) + 0.5, y1); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill();
    c.strokeStyle = col.pink; c.lineWidth = 2; c.stroke();
  }
}

function onMove(e) {
  if (!geo) return;
  const r = $('pr-canvas').getBoundingClientRect();
  const x = e.clientX - r.left;
  const { pts, tx } = geo;
  let best = 0, bd = Infinity;
  for (let i = 0; i < pts.length; i++) { const d = Math.abs(tx(i) - x); if (d < bd) { bd = d; best = i; } }
  hover = best;
  const tip = $('pr-tip');
  tip.hidden = false;
  tip.textContent = fmtDate(pts[best].ts, true) + '  ' + fmt(pts[best].v);
  const w = tip.offsetWidth;
  tip.style.left = Math.max(6, Math.min(r.width - w - 6, tx(best) - w / 2)) + 'px';
  draw();
}

function onLeave() { hover = -1; $('pr-tip').hidden = true; draw(); }

const cv = $('pr-canvas');
cv.addEventListener('pointermove', onMove);
cv.addEventListener('pointerdown', onMove);
cv.addEventListener('pointerleave', onLeave);
cv.addEventListener('pointercancel', onLeave);

async function load(bust) {
  const id = ++loadId;
  const s = sym.get();
  const view = $('v-prices');
  if (!bust) { hover = -1; $('pr-tip').hidden = true; setStat('idle', ''); view.classList.add('loading'); series = []; paintHead(); draw(); }
  try {
    const needPop = bust || !popular;
    const [pop, h] = await Promise.all([
      needPop ? getJson('popular.json', bust).catch(() => popular) : popular,
      !bust && hist.has(s) ? hist.get(s) : getJson('history/' + s + '.json', bust)
    ]);
    if (id !== loadId) return;
    popular = pop;
    hist.set(s, h);
    series = norm(h);
    if (series.length < 2) throw new Error('empty');
    view.classList.remove('loading');
    setStat('ok', '');
    $('pr-stat').className = 'status t';
    $('pr-stat').textContent = '';
    paintHead();
    if (bust) draw(); else animate();
  } catch (e) {
    if (id !== loadId) return;
    view.classList.remove('loading');
    series = [];
    paintHead();
    draw();
    if (!bust || !series.length) setStat('no', 'prFail');
  }
}

const REFRESH = 5 * 60 * 1000;
let lastLoad = 0;
const origLoad = load;
async function refresh() { lastLoad = Date.now(); return origLoad(true); }
setInterval(() => { if (!document.hidden && !$('v-prices').hidden) refresh(); }, REFRESH);
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('v-prices').hidden && Date.now() - lastLoad > 60000) refresh(); });
hooks.enter.push(id => { if (id === 'prices') { lastLoad = Date.now(); if (!series.length) load(); else { paintHead(); draw(); refresh(); } } });
hooks.lang.push(() => { paintHead(); draw(); });
window.addEventListener('resize', () => { if (!$('v-prices').hidden) draw(); });
})();
(function () {
'use strict';
const { t, $, esc, copyText, hooks, getLang } = window.TT;

/* Jalali arithmetic (jalaali-js algorithm, implemented inline) */
const BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
const div = (a, b) => Math.trunc(a / b);
const mod = (a, b) => a - Math.trunc(a / b) * b;
function jalCal(jy) {
  const bl = BREAKS.length, gy = jy + 621;
  let leapJ = -14, jp = BREAKS[0], jump = 0;
  for (let i = 1; i < bl; i++) {
    const jm = BREAKS[i]; jump = jm - jp;
    if (jy < jm) break;
    leapJ += div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  let n = jy - jp;
  leapJ += div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;
  if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
  let leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;
  return { leap, gy, march };
}
function g2d(gy, gm, gd) {
  let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}
function d2g(jdn) {
  let j = 4 * jdn + 139361631;
  j += div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { gy, gm, gd };
}
function j2d(jy, jm, jd) {
  const r = jalCal(jy);
  return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}
function d2j(jdn) {
  const gy = d2g(jdn).gy;
  let jy = gy - 621;
  const r = jalCal(jy);
  const jdn1f = g2d(gy, 3, r.march);
  let k = jdn - jdn1f;
  if (k >= 0) {
    if (k <= 185) return { jy, jm: 1 + div(k, 31), jd: mod(k, 31) + 1 };
    k -= 186;
  } else {
    jy -= 1; k += 179;
    if (r.leap === 1) k += 1;
  }
  return { jy, jm: 7 + div(k, 30), jd: mod(k, 30) + 1 };
}
const toJalali = (gy, gm, gd) => d2j(g2d(gy, gm, gd));
const toGregorian = (jy, jm, jd) => d2g(j2d(jy, jm, jd));
const isLeapJ = jy => jalCal(jy).leap === 0;
const isLeapG = gy => (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
const jMonthLen = (jy, jm) => jm <= 6 ? 31 : jm <= 11 ? 30 : (isLeapJ(jy) ? 30 : 29);
const GMLEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const gMonthLen = (gy, gm) => gm === 2 && isLeapG(gy) ? 29 : GMLEN[gm - 1];

const JM = [['Farvardin', 'فروردین'], ['Ordibehesht', 'اردیبهشت'], ['Khordad', 'خرداد'], ['Tir', 'تیر'], ['Mordad', 'مرداد'], ['Shahrivar', 'شهریور'], ['Mehr', 'مهر'], ['Aban', 'آبان'], ['Azar', 'آذر'], ['Dey', 'دی'], ['Bahman', 'بهمن'], ['Esfand', 'اسفند']];
const GM = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const GMFA = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];
const WD = [['Sunday', 'یکشنبه'], ['Monday', 'دوشنبه'], ['Tuesday', 'سه‌شنبه'], ['Wednesday', 'چهارشنبه'], ['Thursday', 'پنجشنبه'], ['Friday', 'جمعه'], ['Saturday', 'شنبه']];

const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
const parseNum = v => {
  const s = String(v).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
  return /^\d+$/.test(s) ? parseInt(s, 10) : NaN;
};

let cur = null; /* {jy,jm,jd,gy,gm,gd} */

function fillMonths() {
  const li = getLang() === 'fa' ? 1 : 0;
  const jm = $('dt-jm'), gm = $('dt-gm');
  const jv = jm.value || '1', gv = gm.value || '1';
  jm.innerHTML = JM.map((m, i) => '<option value="' + (i + 1) + '">' + esc(m[li]) + '</option>').join('');
  gm.innerHTML = GM.map((m, i) => '<option value="' + (i + 1) + '">' + esc(getLang() === 'fa' ? GMFA[i] : m) + '</option>').join('');
  jm.value = jv; gm.value = gv;
}

function paint() {
  if (!cur) return;
  const li = getLang() === 'fa' ? 1 : 0;
  $('dt-jy').value = faNum(cur.jy); $('dt-jm').value = cur.jm; $('dt-jd').value = faNum(cur.jd);
  $('dt-gy').value = faNum(cur.gy); $('dt-gm').value = cur.gm; $('dt-gd').value = faNum(cur.gd);
  const wd = new Date(Date.UTC(cur.gy, cur.gm - 1, cur.gd)).getUTCDay();
  const jFull = faNum(cur.jd) + ' ' + JM[cur.jm - 1][li] + ' ' + faNum(cur.jy);
  const gFull = getLang() === 'fa'
    ? faNum(cur.gd) + ' ' + GMFA[cur.gm - 1] + ' ' + faNum(cur.gy)
    : GM[cur.gm - 1] + ' ' + cur.gd + ', ' + cur.gy;
  $('dt-jfull').textContent = WD[wd][li] + '، ' + jFull;
  if (getLang() === 'en') $('dt-jfull').textContent = WD[wd][0] + ', ' + JM[cur.jm - 1][0] + ' ' + cur.jd + ', ' + cur.jy;
  $('dt-gfull').textContent = gFull;
  const jDoy = j2d(cur.jy, cur.jm, cur.jd) - j2d(cur.jy, 1, 1) + 1;
  const jYearLen = isLeapJ(cur.jy) ? 366 : 365;
  const gDoy = g2d(cur.gy, cur.gm, cur.gd) - g2d(cur.gy, 1, 1) + 1;
  const gYearLen = isLeapG(cur.gy) ? 366 : 365;
  const stat = (label, val) => '<div class="dt-stat"><small>' + esc(label) + '</small><b>' + esc(val) + '</b></div>';
  $('dt-stats').innerHTML =
    stat(t('dtWeekday'), WD[wd][li]) +
    stat(t('dtDayOfYear') + ' (' + t('dtJalali') + ')', faNum(jDoy)) +
    stat(t('dtLeft') + ' (' + t('dtJalali') + ')', faNum(jYearLen - jDoy)) +
    stat(t('dtLeap') + ' (' + t('dtJalali') + ')', t(isLeapJ(cur.jy) ? 'dtYes' : 'dtNo')) +
    stat(t('dtDayOfYear') + ' (' + t('dtGreg') + ')', faNum(gDoy)) +
    stat(t('dtLeft') + ' (' + t('dtGreg') + ')', faNum(gYearLen - gDoy)) +
    stat(t('dtLeap') + ' (' + t('dtGreg') + ')', t(isLeapG(cur.gy) ? 'dtYes' : 'dtNo'));
  $('dt-stat').hidden = true;
}

function setFromGreg(gy, gm, gd) {
  const j = toJalali(gy, gm, gd);
  cur = { jy: j.jy, jm: j.jm, jd: j.jd, gy, gm, gd };
  paint();
}
function setFromJalali(jy, jm, jd) {
  const g = toGregorian(jy, jm, jd);
  cur = { jy, jm, jd, gy: g.gy, gm: g.gm, gd: g.gd };
  paint();
}
function showErr(key) {
  const el = $('dt-stat');
  el.hidden = false;
  el.className = 'status no t';
  el.textContent = t(key);
}
function fromJalaliInputs() {
  const jy = parseNum($('dt-jy').value), jm = parseInt($('dt-jm').value, 10), jd = parseNum($('dt-jd').value);
  if (!jy || !jd) return;
  if (jy < 1200 || jy > 1500) return showErr('dtRange');
  if (jd < 1 || jd > jMonthLen(jy, jm)) return showErr('dtInvalid');
  setFromJalali(jy, jm, jd);
}
function fromGregInputs() {
  const gy = parseNum($('dt-gy').value), gm = parseInt($('dt-gm').value, 10), gd = parseNum($('dt-gd').value);
  if (!gy || !gd) return;
  if (gy < 1821 || gy > 2121) return showErr('dtRange');
  if (gd < 1 || gd > gMonthLen(gy, gm)) return showErr('dtInvalid');
  setFromGreg(gy, gm, gd);
}
function today() {
  const n = new Date();
  setFromGreg(n.getFullYear(), n.getMonth() + 1, n.getDate());
}

['dt-jy', 'dt-jd'].forEach(id => $(id).addEventListener('input', fromJalaliInputs));
$('dt-jm').addEventListener('change', fromJalaliInputs);
['dt-gy', 'dt-gd'].forEach(id => $(id).addEventListener('input', fromGregInputs));
$('dt-gm').addEventListener('change', fromGregInputs);
$('dt-today').addEventListener('click', today);
$('dt-copy').addEventListener('click', () => {
  if (!cur) return;
  copyText($('dt-jfull').textContent + ' = ' + $('dt-gfull').textContent);
});
hooks.lang.push(() => { fillMonths(); paint(); });
hooks.enter.push(id => { if (id === 'date' && !cur) today(); });
window.TT.dateConv = { toJalali, toGregorian, jMonthLen, gMonthLen, JM, GM, GMFA };
fillMonths();
today();
})();
(function () {
'use strict';
const { t, $, bindSeg, hooks, toast, getLang } = window.TT;

const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
const BREAK_MIN = 5;
const RING_C = 2 * Math.PI * 104; /* r=104 in the SVG */

let focusMin = 25;
let phase = 'focus'; /* 'focus' | 'break' */
let running = false;
let endAt = 0; /* epoch ms when the current phase ends, while running */
let remainMs = focusMin * 60000; /* remaining when paused / idle */
let tickTimer = 0;
let baseTitle = document.title;
let audioCtx = null;

const phaseMs = () => (phase === 'focus' ? focusMin : BREAK_MIN) * 60000;
const leftMs = () => running ? Math.max(0, endAt - Date.now()) : remainMs;

function todayKey() {
  const n = new Date();
  return n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate();
}
function roundsToday() {
  try {
    const raw = JSON.parse(localStorage.getItem('cuhme-focus-rounds') || '{}');
    return raw.day === todayKey() ? (raw.n | 0) : 0;
  } catch (e) { return 0; }
}
function bumpRounds() {
  try { localStorage.setItem('cuhme-focus-rounds', JSON.stringify({ day: todayKey(), n: roundsToday() + 1 })); } catch (e) {}
}

function fmt(ms) {
  const sec = Math.ceil(ms / 1000);
  const m = Math.floor(sec / 60), s = sec % 60;
  return faNum(String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'));
}

function paint() {
  const left = leftMs(), total = phaseMs();
  $('fc-time').textContent = fmt(left);
  $('fc-phase').textContent = t(phase === 'focus' ? 'fcFocus' : 'fcBreak');
  $('fc-ring').style.strokeDashoffset = String(RING_C * (1 - (total ? left / total : 0)));
  $('fc-wrap').classList.toggle('break', phase === 'break');
  $('fc-wrap').classList.toggle('running', running);
  const task = $('fc-task').value.trim();
  $('fc-now').textContent = task;
  $('fc-now').hidden = !task;
  $('fc-rounds').textContent = faNum(roundsToday());
  document.querySelectorAll('#fc-preset button').forEach(b => { b.textContent = faNum(b.dataset.v) + ' ' + t('fcMin'); });
  const started = running || remainMs < total;
  $('fc-toggle').textContent = running ? t('fcPause') : (started ? t('fcResume') : t('fcStart'));
  if (running) document.title = fmt(left) + ' · ' + t(phase === 'focus' ? 'fcFocus' : 'fcBreak') + ' · ' + t('n_focus');
}

function chime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const notes = phase === 'focus' ? [659.25, 880] : [880, 659.25]; /* E5->A5 / A5->E5 */
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const at = audioCtx.currentTime + i * 0.28;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.18, at + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 1.1);
      o.connect(g).connect(audioCtx.destination);
      o.start(at); o.stop(at + 1.2);
    });
  } catch (e) {}
}

function notify(msg) {
  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(t('n_focus'), { body: msg });
    }
  } catch (e) {}
}

function stopTick() { clearInterval(tickTimer); tickTimer = 0; }
function startTick() {
  stopTick();
  tickTimer = setInterval(() => {
    if (!running) return;
    if (leftMs() <= 0) phaseEnd();
    else paint();
  }, 250);
}

function phaseEnd() {
  const donePhase = phase;
  if (donePhase === 'focus') bumpRounds();
  phase = donePhase === 'focus' ? 'break' : 'focus';
  remainMs = phaseMs();
  endAt = Date.now() + remainMs; /* auto-start the next phase */
  chime();
  const msg = t(donePhase === 'focus' ? 'fcFocusDone' : 'fcBreakDone');
  toast(msg);
  notify(msg);
  paint();
}

function start() {
  if (!running) baseTitle = document.title;
  try {
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
  } catch (e) {}
  /* unlock audio inside the click gesture so the chime can play later */
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { audioCtx = audioCtx || new AC(); if (audioCtx.state === 'suspended') audioCtx.resume(); }
  } catch (e) {}
  running = true;
  endAt = Date.now() + remainMs;
  startTick();
  paint();
}
function pause() {
  remainMs = leftMs();
  running = false;
  stopTick();
  document.title = baseTitle;
  paint();
}
function reset() {
  running = false;
  stopTick();
  phase = 'focus';
  remainMs = phaseMs();
  document.title = baseTitle;
  paint();
}
function skip() {
  phase = phase === 'focus' ? 'break' : 'focus';
  remainMs = phaseMs();
  if (running) endAt = Date.now() + remainMs;
  paint();
}

const preset = bindSeg('fc-preset', v => {
  focusMin = parseInt(v, 10) || 25;
  if (!running && phase === 'focus') remainMs = phaseMs();
  paint();
});
preset.set('25');

$('fc-toggle').addEventListener('click', () => { running ? pause() : start(); });
$('fc-reset').addEventListener('click', reset);
$('fc-skip').addEventListener('click', skip);
$('fc-task').addEventListener('input', paint);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && running) { if (leftMs() <= 0) phaseEnd(); else paint(); }
});
hooks.lang.push(paint);
hooks.enter.push(id => { if (id === 'focus') { if (!running) baseTitle = document.title; paint(); } });
paint();
})();

/* word counter */
(function () {
'use strict';
const { t, $, hooks, copyText, getLang, esc } = window.TT;
const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
let stats = null;
function fmtTime(words, wpm) {
  const sec = Math.round(words / wpm * 60);
  if (sec < 60) return faNum(sec) + ' ' + t('wcSec');
  const m = Math.floor(sec / 60), s = sec % 60;
  return faNum(m) + ' ' + t('wcMin') + (s ? ' ' + faNum(s) + ' ' + t('wcSec') : '');
}
function analyze() {
  const text = $('wc-text').value;
  const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean) : [];
  const sents = text.split(/[.!?؟…]+/).filter(s => s.trim()).length;
  const paras = text.trim() ? text.split(/\n\s*\n/).filter(s => s.trim()).length : 0;
  const lines = text ? text.split('\n').length : 0;
  stats = [
    ['wcWords', faNum(words.length)],
    ['wcChars', faNum([...text].length)],
    ['wcCharsNo', faNum([...text.replace(/\s/g, '')].length)],
    ['wcSent', faNum(sents)],
    ['wcPara', faNum(paras)],
    ['wcLines', faNum(lines)],
    ['wcRead', fmtTime(words.length, 200)],
    ['wcSpeak', fmtTime(words.length, 130)]
  ];
  $('wc-stats').innerHTML = stats.map(s => '<div class="dt-stat"><small>' + esc(t(s[0])) + '</small><b>' + esc(s[1]) + '</b></div>').join('');
  const freq = {};
  words.forEach(w => {
    const k = w.toLowerCase().replace(/[^\p{L}\p{N}\u200c]/gu, '');
    if ([...k].length > 2) freq[k] = (freq[k] || 0) + 1;
  });
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $('wc-top').innerHTML = top.length
    ? top.map(e => '<span class="wc-chip">' + esc(e[0]) + ' <b>' + faNum(e[1]) + '</b></span>').join('')
    : '<span class="hint">' + esc(t('wcNone')) + '</span>';
}
$('wc-text').addEventListener('input', analyze);
$('wc-clear').addEventListener('click', () => { $('wc-text').value = ''; analyze(); $('wc-text').focus(); });
$('wc-copy').addEventListener('click', () => {
  if (stats) copyText(stats.map(s => t(s[0]) + ': ' + s[1]).join('\n'));
});
hooks.lang.push(analyze);
analyze();
})();

/* whatsapp & telegram link generator */
(function () {
'use strict';
const { t, $, hooks, copyText } = window.TT;
const normDigits = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function setOut(wa, tg) {
  $('cl-wa').value = wa || ''; $('cl-tg').value = tg || '';
  [['cl-wa-open', wa], ['cl-tg-open', tg]].forEach(([id, url]) => {
    const a = $(id);
    if (url) { a.href = url; a.removeAttribute('aria-disabled'); a.style.opacity = ''; a.style.pointerEvents = ''; }
    else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.style.opacity = '.45'; a.style.pointerEvents = 'none'; }
  });
  $('cl-wa-copy').disabled = !wa; $('cl-tg-copy').disabled = !tg;
}
function build() {
  const raw = normDigits($('cl-phone').value).trim();
  const msg = $('cl-msg').value.trim();
  const stat = $('cl-stat');
  if (!raw) { setOut('', ''); stat.textContent = t('clEmpty'); return; }
  if (raw.startsWith('@')) {
    const user = raw.slice(1).replace(/[^A-Za-z0-9_]/g, '');
    if (user.length < 5) { setOut('', ''); stat.textContent = t('clBad'); return; }
    setOut('', 'https://t.me/' + user);
    stat.textContent = t('clUserNote');
    return;
  }
  let digits = raw.replace(/[^\d]/g, '');
  const cc = $('cl-cc').value;
  if (raw.startsWith('+')) { /* already international */ }
  else if (digits.startsWith('00')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = cc + digits.slice(1);
  else if (!digits.startsWith(cc)) digits = cc + digits;
  if (digits.length < 8 || digits.length > 15) { setOut('', ''); stat.textContent = t('clBad'); return; }
  const wa = 'https://wa.me/' + digits + (msg ? '?text=' + encodeURIComponent(msg) : '');
  const tg = 'https://t.me/+' + digits;
  setOut(wa, tg);
  stat.textContent = '+' + digits;
}
['cl-phone', 'cl-msg'].forEach(id => $(id).addEventListener('input', build));
$('cl-cc').addEventListener('change', build);
$('cl-wa-copy').addEventListener('click', () => { if ($('cl-wa').value) copyText($('cl-wa').value); });
$('cl-tg-copy').addEventListener('click', () => { if ($('cl-tg').value) copyText($('cl-tg').value); });
hooks.lang.push(build);
build();
})();

/* color converter & palette */
(function () {
'use strict';
const { t, $, hooks, copyText, esc } = window.TT;
let rgb = { r: 249, g: 115, b: 22 };
const hex2 = n => n.toString(16).padStart(2, '0');
const toHex = c => '#' + hex2(c.r) + hex2(c.g) + hex2(c.b);
function parseHex(s) {
  s = s.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(s)) s = s.split('').map(c => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(s)) return null;
  return { r: parseInt(s.slice(0, 2), 16), g: parseInt(s.slice(2, 4), 16), b: parseInt(s.slice(4, 6), 16) };
}
function hslOf(c) {
  const r = c.r / 255, g = c.g / 255, b = c.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  const v = max, sv = max ? d / max : 0;
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100), sv: Math.round(sv * 100), v: Math.round(v * 100) };
}
function fromHsl(h, s, l) {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
}
function luminance(c) {
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}
function contrast(a, b) {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function swatch(c, label) {
  const hex = toHex(c);
  return '<button type="button" class="co-swatch" data-hex="' + hex + '" style="background:' + hex + '" title="' + hex + '"><span>' + esc(label || hex) + '</span></button>';
}
function paint() {
  const hex = toHex(rgb), hsl = hslOf(rgb);
  $('co-pick').value = hex;
  if (document.activeElement !== $('co-hex')) $('co-hex').value = hex;
  $('co-preview').style.background = hex;
  const formats = [
    ['HEX', hex.toUpperCase()],
    ['RGB', 'rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')'],
    ['HSL', 'hsl(' + hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%)'],
    ['HSV', 'hsv(' + hsl.h + ', ' + hsl.sv + '%, ' + hsl.v + '%)']
  ];
  $('co-formats').innerHTML = formats.map(f =>
    '<button type="button" class="dt-stat co-fmt" data-copy="' + esc(f[1]) + '"><small>' + f[0] + '</small><b dir="ltr">' + esc(f[1]) + '</b></button>').join('');
  let shades = '';
  [12, 24, 36, 48, 60, 72, 84].forEach(l => { shades += swatch(fromHsl(hsl.h, hsl.s, l)); });
  $('co-shades').innerHTML = shades;
  $('co-match').innerHTML =
    swatch(fromHsl(hsl.h + 180, hsl.s, hsl.l), t('coComp')) +
    swatch(fromHsl(hsl.h - 30, hsl.s, hsl.l), t('coAnalog')) +
    swatch(fromHsl(hsl.h + 30, hsl.s, hsl.l), t('coAnalog')) +
    swatch(fromHsl(hsl.h + 120, hsl.s, hsl.l)) +
    swatch(fromHsl(hsl.h + 240, hsl.s, hsl.l));
  const cw = contrast(rgb, { r: 255, g: 255, b: 255 }), cb = contrast(rgb, { r: 0, g: 0, b: 0 });
  const card = (label, ratio) => '<div class="dt-stat"><small>' + esc(label) + '</small><b dir="ltr">' + ratio.toFixed(2) + ':1</b> ' +
    '<span class="co-badge ' + (ratio >= 4.5 ? 'ok' : 'no') + '">' + esc(t(ratio >= 4.5 ? 'coPass' : 'coFail')) + '</span></div>';
  $('co-contrast').innerHTML = card(t('coContrast') + ' ' + t('coOnWhite'), cw) + card(t('coContrast') + ' ' + t('coOnBlack'), cb);
  document.querySelectorAll('#v-color [data-hex]').forEach(el =>
    el.addEventListener('click', () => copyText(el.dataset.hex)));
  document.querySelectorAll('#v-color [data-copy]').forEach(el =>
    el.addEventListener('click', () => copyText(el.dataset.copy)));
}
$('co-pick').addEventListener('input', e => { const c = parseHex(e.target.value); if (c) { rgb = c; paint(); } });
$('co-hex').addEventListener('input', e => { const c = parseHex(e.target.value); if (c) { rgb = c; paint(); } });
$('co-hex').addEventListener('blur', paint);
hooks.lang.push(paint);
paint();
})();


/* currency & gold converter (same iran-market source as prices) */
(function () {
'use strict';
const { t, $, esc, hooks, getLang } = window.TT;
const BASES = ['https://iran-market.github.io/data/', 'https://cdn.jsdelivr.net/gh/iran-market/iran-market.github.io@main/data/'];
const UNITS = [
  { id: 'USD', sym: 'USD_IRR_FREE', label: 'prUsd', g: 'cuMain' },
  { id: 'EUR', sym: 'EUR_IRR_FREE', label: 'prEur', g: 'cuMain' },
  { id: 'USDT', sym: 'USDT_IRR', label: 'prUsdt', g: 'cuMain' },
  { id: 'GOLD', sym: 'GOLD_18K_IRR', label: 'prGold', g: 'cuMain' },
  { id: 'COIN', sym: 'COIN_EMAMI_IRR', label: 'prCoin', g: 'cuMain' },
  { id: 'IRT', fixed: 10, label: 'prToman', g: 'cuMain' },
  { id: 'IRR', fixed: 1, label: 'prRial', g: 'cuMain' },
  { id: 'UAH', fx: true, label: 'cuUAH', g: 'cuOther' },
  { id: 'GBP', fx: true, label: 'cuGBP', g: 'cuOther' },
  { id: 'AED', fx: true, label: 'cuAED', g: 'cuOther' },
  { id: 'TRY', fx: true, label: 'cuTRY', g: 'cuOther' },
  { id: 'RUB', fx: true, label: 'cuRUB', g: 'cuOther' },
  { id: 'CNY', fx: true, label: 'cuCNY', g: 'cuOther' },
  { id: 'JPY', fx: true, label: 'cuJPY', g: 'cuOther' },
  { id: 'CHF', fx: true, label: 'cuCHF', g: 'cuOther' },
  { id: 'CAD', fx: true, label: 'cuCAD', g: 'cuOther' },
  { id: 'AUD', fx: true, label: 'cuAUD', g: 'cuOther' },
  { id: 'INR', fx: true, label: 'cuINR', g: 'cuOther' },
  { id: 'IQD', fx: true, label: 'cuIQD', g: 'cuOther' },
  { id: 'AFN', fx: true, label: 'cuAFN', g: 'cuOther' },
  { id: 'GEL', fx: true, label: 'cuGEL', g: 'cuOther' },
  { id: 'AMD', fx: true, label: 'cuAMD', g: 'cuOther' },
  { id: 'AZN', fx: true, label: 'cuAZN', g: 'cuOther' },
  { id: 'KZT', fx: true, label: 'cuKZT', g: 'cuOther' },
  { id: 'PKR', fx: true, label: 'cuPKR', g: 'cuOther' },
  { id: 'SAR', fx: true, label: 'cuSAR', g: 'cuOther' },
  { id: 'QAR', fx: true, label: 'cuQAR', g: 'cuOther' },
  { id: 'KWD', fx: true, label: 'cuKWD', g: 'cuOther' }
];
let rates = null; /* id -> value in rial */
let extraOk = false;
let updatedTs = NaN;
let loading = false;
const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
const parseAmt = v => {
  const s = String(v).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬\s]/g, '').replace('٫', '.');
  const n = parseFloat(s);
  return isFinite(n) ? n : NaN;
};
function fmtNum(n) {
  if (!isFinite(n)) return '…';
  const d = Math.abs(n) >= 1000 ? 0 : Math.abs(n) >= 1 ? 2 : 6;
  return n.toLocaleString(getLang() === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: d });
}
function fillSelects() {
  ['cu-from', 'cu-to'].forEach(id => {
    const sel = $(id), v = sel.value;
    sel.innerHTML = ['cuMain', 'cuOther'].map(g =>
      '<optgroup label="' + esc(t(g)) + '">' +
      UNITS.filter(u => u.g === g).map(u => '<option value="' + u.id + '">' + esc(t(u.label)) + ' (' + u.id + ')</option>').join('') +
      '</optgroup>').join('');
    if (v) sel.value = v;
  });
  if (!$('cu-from').value) $('cu-from').value = 'USD';
  if (!$('cu-to').value || $('cu-to').value === $('cu-from').value && !$('cu-to').dataset.set) $('cu-to').value = 'IRT';
}
function rateOf(id) {
  const u = UNITS.find(x => x.id === id);
  if (u.fixed) return u.fixed;
  if (rates && rates[id] > 0) return rates[id];
  const manual = parseAmt($(id === $('cu-from').value ? 'cu-mfrom' : 'cu-mto').value);
  return manual > 0 ? manual * 10 : NaN; /* manual entered in toman */
}
function paint() {
  const amt = parseAmt($('cu-amt').value);
  const from = $('cu-from').value, to = $('cu-to').value;
  const rf = rateOf(from), rt = rateOf(to);
  if (isFinite(amt) && rf > 0 && rt > 0) {
    $('cu-res').textContent = fmtNum(amt * rf / rt);
    $('cu-rate').textContent = faNum(1) + ' ' + from + ' = ' + fmtNum(rf / rt) + ' ' + to;
  } else {
    $('cu-res').textContent = '…';
    $('cu-rate').textContent = '…';
  }
  $('cu-upd').textContent = isFinite(updatedTs)
    ? new Date(updatedTs).toLocaleString(getLang() === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '…';
}
async function load() {
  if (loading) return;
  loading = true;
  const st = $('cu-stat');
  st.className = 'status idle t'; st.textContent = t('prLoading');
  let data = null, err;
  const fxP = fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .catch(() => null);
  for (const b of BASES) {
    try {
      const r = await fetch(b + 'popular.json?t=' + Date.now(), { cache: 'no-cache' });
      if (!r.ok) throw new Error(String(r.status));
      data = await r.json(); break;
    } catch (e) { err = e; }
  }
  const fx = await fxP;
  loading = false;
  if (!data) {
    st.className = 'status no t'; st.textContent = t('prFail');
    $('cu-manual').hidden = false;
    paint();
    return;
  }
  const list = Array.isArray(data.data) ? data.data : [];
  rates = {};
  UNITS.forEach(u => {
    if (!u.sym) return;
    const r = list.find(x => x.symbol === u.sym);
    if (r && isFinite(Number(r.price)) && Number(r.price) > 0) {
      rates[u.id] = Number(r.price) * (r.currency === 'IRT' ? 10 : 1);
      const ts = Date.parse(r.timestamp);
      if (isFinite(ts)) updatedTs = Math.max(isFinite(updatedTs) ? updatedTs : 0, ts);
    }
  });
  /* other currencies: rial rate = free-market USD rate / international rate vs USD */
  extraOk = false;
  if (fx && fx.rates && rates.USD > 0) {
    UNITS.forEach(u => {
      if (u.fx && isFinite(Number(fx.rates[u.id])) && Number(fx.rates[u.id]) > 0) {
        rates[u.id] = rates.USD / Number(fx.rates[u.id]);
        extraOk = true;
      }
    });
    const fts = Number(fx.time_last_update_unix) * 1000;
    if (extraOk && isFinite(fts) && fts > 0) updatedTs = Math.max(isFinite(updatedTs) ? updatedTs : 0, fts);
  }
  if (extraOk) {
    $('cu-manual').hidden = true;
    st.className = 'status t'; st.textContent = '';
  } else {
    $('cu-manual').hidden = false;
    st.className = 'status no t'; st.textContent = t('cuExtraFail');
  }
  paint();
}
['cu-amt', 'cu-mfrom', 'cu-mto'].forEach(id => $(id).addEventListener('input', paint));
['cu-from', 'cu-to'].forEach(id => $(id).addEventListener('change', () => { $(id).dataset.set = '1'; paint(); }));
$('cu-swap').addEventListener('click', () => {
  const a = $('cu-from').value;
  $('cu-from').value = $('cu-to').value;
  $('cu-to').value = a;
  paint();
});
$('cu-retry').addEventListener('click', load);
hooks.enter.push(id => { if (id === 'currency' && (!rates || !extraOk)) load(); });
hooks.lang.push(() => { fillSelects(); paint(); });
fillSelects();
paint();
})();

/* typing speed test */
(function () {
'use strict';
const { t, $, esc, bindSeg, hooks, getLang } = window.TT;
const TEXTS = {
  fa: [
    'امروز هوای شهر خنک و آسمان صاف است و مردم در خیابان قدم می‌زنند',
    'کتاب خواندن یکی از بهترین راه‌ها برای یاد گرفتن چیزهای تازه است',
    'او هر صبح زود بیدار می‌شود و یک فنجان چای گرم می‌نوشد',
    'دوستان خوب در روزهای سخت کنار آدم می‌مانند و کمک می‌کنند',
    'سفر کردن به شهرهای تازه همیشه پر از خاطره و تجربه‌ی نو است',
    'موسیقی آرام می‌تواند ذهن خسته را آرام کند و حال آدم را بهتر کند'
  ],
  en: [
    'the quick brown fox jumps over the lazy dog near the river bank',
    'practice makes perfect when you type a little every single day',
    'she opened the old book and started reading the first chapter',
    'a calm mind and steady hands will finish the work on time',
    'we walked through the quiet forest and listened to the birds',
    'good tools make hard tasks feel simple and even fun to do'
  ]
};
let mode = 'fa', dur = 30, text = '', startedAt = 0, timer = 0, done = false;
const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
const norm = s => s.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/‌/g, ' ');
function bestKey() { return 'cuhme-typing-best-' + mode + '-' + dur; }
function best() { try { return parseFloat(localStorage.getItem(bestKey())) || 0; } catch (e) { return 0; } }
function newText() {
  const pool = TEXTS[mode].slice();
  let out = '';
  while ([...out].length < 220) {
    out += (out ? ' ' : '') + pool[Math.floor(Math.random() * pool.length)];
  }
  text = out;
  startedAt = 0; done = false;
  clearInterval(timer);
  $('ty-input').value = '';
  $('ty-input').disabled = false;
  $('ty-stat').textContent = '';
  $('ty-stat').className = 'status idle t';
  paint();
}
function stats() {
  const typed = norm($('ty-input').value);
  const target = norm(text);
  let correct = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) correct++;
  const elapsed = startedAt ? Math.min(dur, (Date.now() - startedAt) / 1000) : 0;
  const wpm = elapsed > 2 ? (correct / 5) / (elapsed / 60) : 0;
  const acc = typed.length ? correct / typed.length * 100 : 100;
  return { typed, correct, elapsed, wpm, acc };
}
function paint() {
  const st = stats();
  const target = [...text], typed = [...st.typed];
  $('ty-text').dir = mode === 'fa' ? 'rtl' : 'ltr';
  $('ty-text').innerHTML = target.map((ch, i) => {
    let cls = '';
    if (i < typed.length) cls = norm(typed[i]) === norm(ch) ? 'ok' : 'bad';
    else if (i === typed.length) cls = 'cur';
    return '<span class="' + cls + '">' + esc(ch) + '</span>';
  }).join('');
  $('ty-wpm').textContent = faNum(Math.round(st.wpm));
  $('ty-acc').textContent = faNum(Math.round(st.acc)) + (getLang() === 'fa' ? '٪' : '%');
  $('ty-time').textContent = faNum(Math.max(0, Math.ceil(dur - st.elapsed))) + ' ' + t('tySec');
  const b = best();
  $('ty-best').textContent = b ? faNum(Math.round(b)) : '—';
}
function finish() {
  done = true;
  clearInterval(timer);
  $('ty-input').disabled = true;
  const st = stats();
  const wpm = (st.correct / 5) / (dur / 60);
  if (wpm > best()) { try { localStorage.setItem(bestKey(), String(wpm)); } catch (e) {} }
  $('ty-wpm').textContent = faNum(Math.round(wpm));
  $('ty-time').textContent = faNum(0) + ' ' + t('tySec');
  const el = $('ty-stat');
  el.className = 'status ok t';
  el.textContent = t('tyDone') + ' ' + faNum(Math.round(wpm)) + ' WPM · ' + faNum(Math.round(st.acc)) + (getLang() === 'fa' ? '٪' : '%');
  paintBestOnly();
}
function paintBestOnly() { const b = best(); $('ty-best').textContent = b ? faNum(Math.round(b)) : '—'; }
$('ty-input').addEventListener('input', () => {
  if (done) return;
  if (!startedAt && $('ty-input').value.length) {
    startedAt = Date.now();
    timer = setInterval(() => {
      if ((Date.now() - startedAt) / 1000 >= dur) finish();
      else paint();
    }, 200);
  }
  if ([...norm($('ty-input').value)].length >= [...text].length) { finish(); return; }
  paint();
});
bindSeg('ty-lang', v => { mode = v; newText(); });
bindSeg('ty-dur', v => { dur = parseInt(v, 10) || 30; newText(); });
$('ty-restart').addEventListener('click', newText);
hooks.lang.push(paint);
newText();
})();

/* age calculator */
(function () {
'use strict';
const { t, $, esc, hooks, getLang, dateConv } = window.TT;
const { toJalali, toGregorian, jMonthLen, gMonthLen, JM, GM, GMFA } = dateConv;
const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
const parseNum = v => {
  const s = String(v).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
  return /^\d+$/.test(s) ? parseInt(s, 10) : NaN;
};
const ZODIAC = [
  [1, 19, 'Capricorn', 'جدی'], [2, 18, 'Aquarius', 'دلو'], [3, 20, 'Pisces', 'حوت'],
  [4, 19, 'Aries', 'حمل'], [5, 20, 'Taurus', 'ثور'], [6, 20, 'Gemini', 'جوزا'],
  [7, 22, 'Cancer', 'سرطان'], [8, 22, 'Leo', 'اسد'], [9, 22, 'Virgo', 'سنبله'],
  [10, 22, 'Libra', 'میزان'], [11, 21, 'Scorpio', 'عقرب'], [12, 21, 'Sagittarius', 'قوس'],
  [12, 31, 'Capricorn', 'جدی']
];
let cur = null;
function fillMonths() {
  const li = getLang() === 'fa' ? 1 : 0;
  const jm = $('ag-jm'), gm = $('ag-gm');
  const jv = jm.value || '1', gv = gm.value || '1';
  jm.innerHTML = JM.map((m, i) => '<option value="' + (i + 1) + '">' + esc(m[li]) + '</option>').join('');
  gm.innerHTML = GM.map((m, i) => '<option value="' + (i + 1) + '">' + esc(getLang() === 'fa' ? GMFA[i] : m) + '</option>').join('');
  jm.value = jv; gm.value = gv;
}
function paint() {
  if (!cur) return;
  $('ag-jy').value = faNum(cur.jy); $('ag-jm').value = cur.jm; $('ag-jd').value = faNum(cur.jd);
  $('ag-gy').value = faNum(cur.gy); $('ag-gm').value = cur.gm; $('ag-gd').value = faNum(cur.gd);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const birth = new Date(cur.gy, cur.gm - 1, cur.gd);
  const err = $('ag-stat');
  if (birth > today) {
    err.hidden = false; err.className = 'status no t'; err.textContent = t('agFuture');
    $('ag-full').textContent = ''; $('ag-stats').innerHTML = '';
    return;
  }
  err.hidden = true;
  let y = today.getFullYear() - birth.getFullYear();
  let m = today.getMonth() - birth.getMonth();
  let d = today.getDate() - birth.getDate();
  if (d < 0) { m--; d += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const totalDays = Math.round((today - birth) / 86400000);
  let next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  if (next < today) next = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
  const inDays = Math.round((next - today) / 86400000);
  const turning = next.getFullYear() - birth.getFullYear();
  const z = ZODIAC.find(z => cur.gm < z[0] || (cur.gm === z[0] && cur.gd <= z[1]));
  const li = getLang() === 'fa' ? 1 : 0;
  $('ag-full').textContent = t('agAge') + ': ' + faNum(y) + ' ' + t('agYears') + ' ' + faNum(m) + ' ' + t('agMonths') + ' ' + faNum(d) + ' ' + t('agDays');
  const stat = (label, val) => '<div class="dt-stat"><small>' + esc(label) + '</small><b>' + esc(val) + '</b></div>';
  const nextStr = inDays === 0 ? t('agToday') : t('agInDays').replace('{n}', faNum(inDays)) + ' · ' + t('agTurning').replace('{n}', faNum(turning));
  $('ag-stats').innerHTML =
    stat(t('agTotalDays'), faNum(totalDays.toLocaleString('en-US').replace(/,/g, getLang() === 'fa' ? '٬' : ','))) +
    stat(t('agTotalWeeks'), faNum(Math.floor(totalDays / 7))) +
    stat(t('agNext'), nextStr) +
    stat(t('agZodiac'), z[2 + li]);
}
function setGreg(gy, gm, gd) { const j = toJalali(gy, gm, gd); cur = { jy: j.jy, jm: j.jm, jd: j.jd, gy, gm, gd }; paint(); }
function setJalali(jy, jm, jd) { const g = toGregorian(jy, jm, jd); cur = { jy, jm, jd, gy: g.gy, gm: g.gm, gd: g.gd }; paint(); }
function fromJ() {
  const jy = parseNum($('ag-jy').value), jm = parseInt($('ag-jm').value, 10), jd = parseNum($('ag-jd').value);
  if (!jy || !jd || jy < 1200 || jy > 1500 || jd > jMonthLen(jy, jm)) return;
  setJalali(jy, jm, jd);
}
function fromG() {
  const gy = parseNum($('ag-gy').value), gm = parseInt($('ag-gm').value, 10), gd = parseNum($('ag-gd').value);
  if (!gy || !gd || gy < 1821 || gy > 2121 || gd > gMonthLen(gy, gm)) return;
  setGreg(gy, gm, gd);
}
['ag-jy', 'ag-jd'].forEach(id => $(id).addEventListener('input', fromJ));
$('ag-jm').addEventListener('change', fromJ);
['ag-gy', 'ag-gd'].forEach(id => $(id).addEventListener('input', fromG));
$('ag-gm').addEventListener('change', fromG);
hooks.lang.push(() => { fillMonths(); paint(); });
fillMonths();
setJalali(1380, 1, 1);
})();

/* random picker, dice, coin, wheel */
(function () {
'use strict';
const { t, $, esc, bindSeg, bindTabs, hooks, getLang } = window.TT;
const faNum = n => getLang() === 'fa' ? String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n);
bindTabs($('v-random'));
const HEART = '<svg viewBox="0 0 16 16" width="16" height="16" fill="#ff0000" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="0" width="2" height="1"/><rect x="12" y="0" width="2" height="1"/><rect x="1" y="1" width="5" height="1"/><rect x="10" y="1" width="5" height="1"/><rect x="0" y="2" width="7" height="2"/><rect x="9" y="2" width="7" height="2"/><rect x="0" y="4" width="16" height="6"/><rect x="2" y="10" width="12" height="2"/><rect x="4" y="12" width="8" height="2"/><rect x="6" y="14" width="4" height="2"/></svg>';
function confetti() {
  const box = $('rn-hearts');
  box.innerHTML = '';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 24; i++) {
    const s = document.createElement('span');
    s.innerHTML = HEART;
    s.style.left = (Math.random() * 96) + '%';
    s.style.animationDelay = (Math.random() * 0.35) + 's';
    s.style.transform = 'scale(' + (0.7 + Math.random()) + ')';
    box.appendChild(s);
  }
  setTimeout(() => { box.innerHTML = ''; }, 2600);
}
let spinning = false;
$('rn-pick').addEventListener('click', () => {
  if (spinning) return;
  const names = $('rn-names').value.split('\n').map(x => x.trim()).filter(Boolean);
  const st = $('rn-stat'), res = $('rn-result');
  if (names.length < 2) { st.className = 'status no t'; st.textContent = t('rnEmpty'); return; }
  st.className = 'status t'; st.textContent = '';
  spinning = true;
  res.classList.remove('win');
  let i = 0, delay = 60;
  const winner = names[Math.floor(Math.random() * names.length)];
  const step = () => {
    res.textContent = names[Math.floor(Math.random() * names.length)];
    i++; delay *= 1.13;
    if (delay < 420) setTimeout(step, delay);
    else {
      res.innerHTML = '<small>' + esc(t('rnWinner')) + '</small><b>' + esc(winner) + '</b>';
      res.classList.add('win');
      spinning = false;
      confetti();
    }
  };
  step();
});
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
let diceCount = 1;
bindSeg('rn-dcount', v => { diceCount = parseInt(v, 10) || 1; });
function drawDice(vals) {
  $('rn-dice').innerHTML = vals.map(v =>
    '<div class="rn-die">' + Array.from({ length: 9 }, (_, i) => '<i class="' + (PIPS[v].includes(i) ? 'on' : '') + '"></i>').join('') + '</div>'
  ).join('');
  $('rn-dtotal').textContent = faNum(vals.reduce((a, b) => a + b, 0));
}
$('rn-roll').addEventListener('click', () => {
  let n = 0;
  const iv = setInterval(() => {
    drawDice(Array.from({ length: diceCount }, () => 1 + Math.floor(Math.random() * 6)));
    if (++n >= 8) { clearInterval(iv); confetti(); }
  }, 70);
});
$('rn-flip').addEventListener('click', () => {
  const coin = $('rn-coin');
  coin.classList.remove('flip');
  void coin.offsetWidth;
  coin.classList.add('flip');
  $('rn-coin-label').textContent = '';
  setTimeout(() => {
    const heads = Math.random() < 0.5;
    $('rn-coin-face').textContent = heads ? t('rnHeads') : t('rnTails');
    $('rn-coin-label').textContent = heads ? t('rnHeads') : t('rnTails');
    confetti();
  }, 650);
});

/* wheel of fortune */
const WHEEL_DEFAULTS = {
  fa: ['جایزه‌ی بزرگ', 'یه قلب قرمز', 'دوباره بچرخون', 'شانس آوردی', 'یه لبخند', 'پوچ', 'یه چای مهمون من', 'برنده‌ی امروز'],
  en: ['Grand prize', 'A red heart', 'Spin again', 'Lucky you', 'A smile', 'Nothing', 'Tea on me', "Today's winner"]
};
const WHEEL_COLORS = ['#d92323', '#160607', '#7a1414', '#2a0a0c', '#ff0000', '#1d0507'];
const wheelCanvas = $('rn-wheel');
const wheelCtx = wheelCanvas.getContext('2d');
let wheelRot = -Math.PI / 2;
let wheelSpinning = false;
let wheelDirty = false;
const wheelNames = () => $('rn-wheel-names').value.split('\n').map(x => x.trim()).filter(Boolean);
function drawPixelHeart(ctx, cx, cy, size) {
  const rows = [[2,2,12,2],[1,5,10,5],[0,7,9,7],[0,7,9,7]];
  const u = size / 16;
  ctx.fillStyle = '#ff0000';
  rows.forEach((r, y) => { ctx.fillRect(cx - size / 2 + r[0] * u, cy - size / 2 + y * u, r[1] * u, u); ctx.fillRect(cx - size / 2 + r[2] * u, cy - size / 2 + y * u, r[3] * u, u); });
  [[0,16,4],[0,16,5],[0,16,6],[0,16,7],[0,16,8],[0,16,9],[2,12,10],[2,12,11],[4,8,12],[4,8,13],[6,4,14],[6,4,15]]
    .forEach(r => ctx.fillRect(cx - size / 2 + r[0] * u, cy - size / 2 + r[2] * u, r[1] * u, u));
}
function drawWheel() {
  const names = wheelNames();
  const ctx = wheelCtx, S = 640, c = S / 2, R = c - 14;
  ctx.clearRect(0, 0, S, S);
  if (!names.length) {
    ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2);
    ctx.fillStyle = '#160607'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,0,0,.55)'; ctx.stroke();
    drawPixelHeart(ctx, c, c, 96);
    return;
  }
  const seg = Math.PI * 2 / names.length;
  names.forEach((name, i) => {
    const a0 = wheelRot + i * seg, a1 = a0 + seg;
    ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, R, a0, a1); ctx.closePath();
    ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length]; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,241,234,.28)'; ctx.stroke();
    ctx.save();
    ctx.translate(c, c); ctx.rotate(a0 + seg / 2);
    ctx.direction = 'ltr'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff1ea';
    const fs = names.length > 14 ? 20 : names.length > 9 ? 24 : 29;
    ctx.font = '700 ' + fs + 'px Vazirmatn, "Hanken Grotesk", sans-serif';
    const label = name.length > 16 ? name.slice(0, 15) + '…' : name;
    ctx.fillText(label, R - 26, 0);
    ctx.restore();
  });
  ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2);
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,0,0,.65)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(c, c, 64, 0, Math.PI * 2);
  ctx.fillStyle = '#000'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#ff0000'; ctx.stroke();
  drawPixelHeart(ctx, c, c, 76);
}
function setWheelDefaults() {
  if (wheelDirty) return;
  $('rn-wheel-names').value = WHEEL_DEFAULTS[getLang() === 'fa' ? 'fa' : 'en'].join('\n');
}
function spinWheel() {
  if (wheelSpinning) return;
  const names = wheelNames();
  const st = $('rn-wheel-stat'), res = $('rn-wheel-result'), btn = $('rn-spin');
  if (names.length < 2) { st.className = 'status no t'; st.textContent = t('rnWheelEmpty'); return; }
  st.className = 'status t'; st.textContent = '';
  res.classList.remove('win'); res.textContent = '';
  const seg = Math.PI * 2 / names.length;
  const winnerIdx = Math.floor(Math.random() * names.length);
  const winner = names[winnerIdx];
  const top = -Math.PI / 2;
  const jitter = (Math.random() - 0.5) * seg * 0.6;
  const targetMod = top - (winnerIdx + 0.5) * seg + jitter;
  const curMod = ((wheelRot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  let delta = ((targetMod - curMod) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const turns = reduced ? 1 : 6 + Math.floor(Math.random() * 3);
  const from = wheelRot, to = wheelRot + delta + turns * Math.PI * 2;
  const dur = reduced ? 700 : 5200;
  const t0 = performance.now();
  wheelSpinning = true; btn.disabled = true;
  const frame = now => {
    const k = Math.min(1, (now - t0) / dur);
    const ease = 1 - Math.pow(1 - k, 5);
    wheelRot = from + (to - from) * ease;
    drawWheel();
    if (k < 1) { requestAnimationFrame(frame); return; }
    wheelRot = to;
    wheelSpinning = false; btn.disabled = false;
    res.innerHTML = '<small>' + esc(t('rnWinner')) + '</small><b>' + esc(winner) + '</b>';
    res.classList.add('win');
    confetti();
    if ($('rn-wheel-remove').checked) {
      const rest = names.slice(); rest.splice(winnerIdx, 1);
      $('rn-wheel-names').value = rest.join('\n');
      wheelDirty = true;
      drawWheel();
    }
  };
  requestAnimationFrame(frame);
}
$('rn-spin').addEventListener('click', spinWheel);
wheelCanvas.addEventListener('click', spinWheel);
$('rn-wheel-names').addEventListener('input', () => { wheelDirty = true; if (!wheelSpinning) drawWheel(); });
hooks.lang.push(() => { setWheelDefaults(); drawWheel(); });
setWheelDefaults();
drawWheel();

hooks.lang.push(() => { $('rn-dtotal').textContent = $('rn-dtotal').textContent === '—' ? '—' : faNum(parseInt($('rn-dtotal').textContent.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)), 10) || 0); });
drawDice([6]);
})();

window.TT.init();
