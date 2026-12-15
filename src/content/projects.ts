/**
 * Selected Work — project data model.
 *
 * The published projects are self-initiated CONCEPT projects (marked
 * `concept: true` and labelled on the site). No clients, results or
 * testimonials are invented: `result` is left empty on purpose.
 *
 * IMPORTANT: no projects, clients, results or testimonials are invented here.
 * The entries below are TEMPLATES (status: 'template') that demonstrate every
 * layout the Work section supports. Replace them with real case studies:
 *
 *   1. Put images in /public/work/<slug>/ (desktop.webp ≈ 2880×1800,
 *      mobile.webp ≈ 1170×2532, cover.webp ≈ 2400×1500).
 *   2. Fill in the fields, set `status: 'published'`.
 *   3. Add `result` ONLY when real, verifiable data exists — otherwise omit it
 *      and the "value" block is not rendered.
 *
 * Templates are never rendered. The Work section, its navigation link and the
 * hero's "view work" button appear automatically once one project is published.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A live prototype rendered in place of a screenshot (no raster images). */
export type ProjectEmbed = {
  embed: string;
  title: string;
};

export type ProjectMedia = ProjectImage | ProjectEmbed;

export const isEmbed = (m?: ProjectMedia): m is ProjectEmbed => !!m && 'embed' in m;

export type ProjectLayout = 'wide' | 'split' | 'mobile';

export type ProjectAccent = 'cobalt' | 'lime' | 'mist' | 'brass' | 'indigo' | 'tangerine';

export type Project = {
  slug: string;
  status: 'published' | 'template';
  name: string;
  sector: string;
  year?: string;
  /** Shown on every panel: what the project is, in two or three sentences. */
  summary?: string;
  /** The full case study. */
  href?: string;
  /** Marks self-initiated concept work (no client). */
  concept?: boolean;
  disciplines: string[];
  challenge: string;
  solution: string;
  thinking: string;
  /** Only with real, verifiable data. */
  result?: string;
  /** Optional external link to the live product. */
  url?: string;
  layout: ProjectLayout;
  accent: ProjectAccent;
  media: {
    desktop?: ProjectMedia;
    mobile?: ProjectMedia;
    cover?: ProjectMedia;
    /** Three phones for the 'mobile' layout (falls back to `mobile`). */
    phones?: ProjectMedia[];
  };
};

export const workIntro = {
  kicker: 'תיק עבודות',
  title: 'תיק עבודות',
  lead: 'תשעה־עשר פרויקטים ותשעה־עשר עולמות: שנים־עשר אתרי תדמית, שלושה אתרי שירות וקורסים, שלוש מערכות חכמות ומוצר סטארטאפ אחד. המסכים כאן הם אבות הטיפוס עצמם — חיים.',
  dragHint: 'גללו כדי לנוע בין הפרויקטים',
  next: {
    kicker: 'הפרויקט הבא',
    title: 'הפרויקט הבא יכול להיות שלכם.',
    body: 'יש לכם אתגר? בואו נשרטט אותו יחד.',
    button: 'בואו נדבר',
  },
  labels: {
    challenge: 'האתגר',
    solution: 'הפתרון',
    thinking: 'החשיבה העיצובית',
    result: 'הערך העסקי',
    open: 'החשיבה מאחורי הפרויקט',
    close: 'סגירה',
    desktop: 'מחשב',
    mobile: 'נייד',
    template: 'תבנית לפרויקט',
    visit: 'לאתר החי',
    view: 'לצפייה בפרויקט המלא',
    concept: 'פרויקט קונספט',
  },
};

export const projects: Project[] = [
  {
    slug: 'kav',
    status: 'published',
    concept: true,
    name: 'KAV',
    sector: 'אתר תדמית · סדנת שעונים ירושלמית',
    summary:
      'אתר תדמית לסדנת שעונים מכניים, בלי צילום אחד. השעון מצויר בקוד ומראה את השעה האמיתית בירושלים, המנגנון מתפרק לשכבות בגלילה, ומגדיר דגמים חי מוביל לקביעת ביקור בסדנה.',
    href: '/work/kav',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'סדנה קטנה שמייצרת 30 שעונים בשנה צריכה להיראות ברשת כמו בית שעונים ותיק, בלי תקציב צילום. במוצר במחיר כזה המכירה קורית בפגישה, ולכן האתר צריך להביא את המבקר לסדנה.',
    solution:
      'חוויית גלילה אחת: שעון גנרטיבי חי, פירוק תלת-ממדי של המנגנון, קולקציה, מגדיר עם מחיר שקוף וחריטה, ולוח זמנים לקביעת ביקור.',
    thinking:
      'המגבלה הפכה לרעיון: בלי צילומים, השעון באתר הוא המוצר עצמו. הוא חי, מדויק ומראה את הזמן האמיתי. תנועה איטית ושקט טיפוגרפי משדרים יוקרה.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/kav/index.html?embed=1', title: 'KAV: אתר התדמית' },
      mobile: { embed: '/prototypes/kav/index.html?embed=1', title: 'KAV במובייל' },
    },
  },
  {
    slug: 'moked',
    status: 'published',
    concept: true,
    name: 'מוקד',
    sector: 'מערכת AI · ניהול מוקד עירוני',
    summary:
      'מערכת לניהול מוקד עירוני שבה ה-AI מסווג ומתעדף כל פנייה ומסביר למה. היא מזהה כפילויות, מציעה צוות ומנסחת תשובה לתושב, וההחלטה נשארת תמיד אצל האדם.',
    href: '/work/moked',
    disciplines: ['System Design', 'AI UX', 'Data Viz', 'UI'],
    challenge:
      'מאות פניות ביום מכמה ערוצים, סיווג ידני וכפילויות ששולחות כמה צוותים לאותו מפגע. וכשמכניסים AI, צריך לענות על שאלה חדשה: איך סומכים על החלטה שלא מבינים?',
    solution:
      'שישה מסכים: מרכז שליטה עם מפה חיה, תור פניות עם ניתוח AI מוסבר, שיבוץ בגרירה, ניתוח נתונים עם תחזית, עוזר AI שעונה עם מקור, ומסך מדיניות שקובע מה מותר לאוטומציה.',
    thinking:
      'ב-AI UX המסך החשוב הוא זה שמסביר את ההחלטה. לכן כל סיווג מגיע עם פירוק גורמים וסימון הביטויים בהודעה המקורית, והגרדיאנט הסגול שמור רק לתוכן שה-AI יצר.',
    layout: 'split',
    accent: 'indigo',
    media: {
      cover: { embed: '/prototypes/moked/index.html?embed=1&view=overview&theme=dark', title: 'מוקד: מרכז שליטה במצב כהה' },
      desktop: { embed: '/prototypes/moked/index.html?embed=1&view=inbox', title: 'מוקד: תור פניות וניתוח AI' },
    },
  },
  {
    slug: 'gemachy',
    status: 'published',
    concept: true,
    name: 'גמ״חי',
    sector: 'מוצר סטארטאפ · אפליקציית מובייל',
    summary:
      'אפליקציה שמחברת בין משפחות לגמ״חים בשכונה: חיפוש לפי מרחק וזמינות, בקשת השאלה בשלוש לחיצות, כרטיס איסוף עם קוד ותזכורות החזרה. ממשק צבעוני, כיף וברור.',
    href: '/work/gemachy',
    disciplines: ['Product Strategy', 'Mobile UX', 'UI', 'Illustration'],
    challenge:
      'אלפי גמ״חים פועלים על פתקים וטלפונים. קשה לדעת מה קיים ומתי, המפעילים מתמודדים עם שיחות ופריטים שלא חוזרים, ומרקטפלייס דו-צדדי צריך לשכנע את שני הצדדים.',
    solution:
      'MVP עם 9 מסכים: היכרות, בית, חיפוש ומפה, עמוד פריט, בקשה בגיליון תחתון, אישור עם קוד, ההשאלות שלי, פרופיל השפעה והוספת פריט בשתי דקות.',
    thinking:
      'בלי צילומי משתמשים: ספריית איורים אחידה מייצרת שפה מותגית, שומרת על פרטיות ומתאימה לכל קהל. אמון נבנה מהתנהגות, כמו זמן תגובה והחזרה בזמן, ולא מדירוג כוכבים.',
    layout: 'mobile',
    accent: 'tangerine',
    media: {
      phones: [
        { embed: '/prototypes/gemachy/index.html?bare=1&screen=search', title: 'גמ״חי: חיפוש' },
        { embed: '/prototypes/gemachy/index.html?bare=1&screen=home', title: 'גמ״חי: בית' },
        { embed: '/prototypes/gemachy/index.html?bare=1&screen=item', title: 'גמ״חי: עמוד פריט' },
      ],
    },
  },
  {
    slug: 'ayala',
    status: 'published',
    concept: true,
    name: 'אילה ויינשטיין',
    sector: 'אתר תדמית · צלמת ניו בורן, ילדים ומשפחה',
    summary:
      'אתר תדמית יוקרתי לצלמת ניו בורן, ילדים ומשפחה. מצגת בתוך עינית מצלמה, שישה עולמות צילום בלשוניות, גלריית דפדוף ותהליך עבודה בקלפים, עד טופס קצר לקביעת צילום.',
    url: '/prototypes/ayala/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Web Design'],
    challenge:
      'משפחות שמחפשות צלמת לרגעים הכי אישיים שלהן צריכות להרגיש כבר באתר רוגע, אמון ואיכות. רוב אתרי הצילום בתחום צבעוניים ועמוסים, והתמונות נבלעות בתוך העיצוב.',
    solution:
      'אתר בגלילה אחת: פתיחה כהה עם מצגת בתוך עינית, היכרות אישית, שישה עולמות צילום בלשוניות, גלריית דפדוף, אזור סטודיו, תהליך עבודה בשישה קלפים, המלצות, בלוג, שאלות נפוצות וטופס קצר.',
    thinking:
      'התמונות הן הכוכבות, ולכן העיצוב נסוג לאחור: פחם, שנהב וטאופ, קווים דקים ומשקלי טיפוגרפיה מנוגדים. פינות העינית חוזרות לאורך האתר ומזכירות שכל פריים נבחר בכוונה.',
    layout: 'wide',
    accent: 'mist',
    media: {
      desktop: { embed: '/prototypes/ayala/index.html?embed=1', title: 'אילה ויינשטיין: אתר התדמית' },
      mobile: { embed: '/prototypes/ayala/index.html?embed=1', title: 'אילה ויינשטיין במובייל' },
    },
  },
  {
    slug: 'chaya',
    status: 'published',
    concept: true,
    name: 'חיה קירשנבוים',
    sector: 'אתר קורסים · תפירה וסריגה',
    summary:
      'אתר לקורסי תפירה וסריגה שכולו סרוג. הגלילה פורמת את התמונות שורה אחרי שורה, העכבר הוא פקעת צמר עם חוט שנגרר אחריו, ומהלך הקורס נסרג לצעיף אחד ארוך.',
    url: '/prototypes/chaya/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'מי שמתעניינת בקורס רוצה לדעת הכול: תוכנית, מועדים, מחיר ומה צריך להביא. אתרי קורסים מציגים את זה כמסמך ארוך, והחשק לגעת בצמר נעלם בדרך.',
    solution:
      'כל תמונה הופכת בזמן אמת לסריגה ונפרמת בגלילה. צעיף שנסרג מסביר את שלבי הקורס, ואחריו השוואת מסלולים, תוכנית של כל המפגשים, שאלות וטופס הרשמה.',
    thinking:
      'הדרך הכי טובה להסביר סריגה היא לתת לסרוג, ולכן המבקרת פורמת וסורגת כבר במסך הראשון. החפצים נוצרו בתלת־ממד במיוחד לאתר, בלי צילומים ובלי דמויות.',
    layout: 'wide',
    accent: 'tangerine',
    media: {
      desktop: { embed: '/prototypes/chaya/index.html?embed=1', title: 'חיה קירשנבוים: האתר' },
      mobile: { embed: '/prototypes/chaya/index.html?embed=1', title: 'חיה קירשנבוים במובייל' },
    },
  },
  {
    slug: 'country',
    status: 'published',
    concept: true,
    name: 'הקאנטרי ברמות',
    sector: 'אתר שירות · בריכה שכונתית וחדר כושר',
    summary:
      'אתר לבריכה שכונתית ולחדר כושר, שכולו פני מים. סירת נייר שטה אחרי העכבר, לוח השעות הוא מסלולי שחייה עם הפרדה בין גברים לנשים, ולחיצה על שעה פותחת הזמנה.',
    url: '/prototypes/country/index.html',
    disciplines: ['Service Design', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'השאלה הראשונה של כל מי שנכנס היא מתי השעות שלי, והתשובה מוסתרת בדרך כלל בטבלה צפופה או בקובץ. צריך לענות עליה בשנייה, גם בנייד.',
    solution:
      'שורת מצב שאומרת מי נמצא עכשיו בבריכה, לוח שבועי שבו כל יום הוא מסלול, סינון לפי קבוצה, הזמנה שמציגה רק שעות מתאימות, וכרטיס כניסה. מסביב: מתקנים, מסלול הגעה ורשימת ציוד.',
    thinking:
      'המים הם הסיבה לבוא, ולכן הם זזים באמת ומגיבים לכל תנועה. שני צבעים קבועים, כחול לגברים וצהוב לנשים, עוברים מהלוח לטופס, כך שאי אפשר להתבלבל בשעה.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/country/index.html?embed=1', title: 'הקאנטרי ברמות: האתר' },
      mobile: { embed: '/prototypes/country/index.html?embed=1', title: 'הקאנטרי ברמות במובייל' },
    },
  },
  {
    slug: 'tipat',
    status: 'published',
    concept: true,
    name: 'טיפת חלב',
    sector: 'אתר שירות · מעקב גדילה וקביעת תורים',
    summary:
      'אתר לטיפת חלב שכונתית, בנוי כסרגל גובה. העכבר הוא עיפרון שמודד ומטפטף חלב, האותיות נמתחות אליו, הצעצועים גדלים בגלילה, ובסוף קובעים תור בארבע בחירות.',
    url: '/prototypes/tipat/index.html',
    disciplines: ['Service Design', 'UX', 'UI', 'Motion'],
    challenge:
      'הורים עייפים קובעים תור ביד אחת, עם תינוק ביד השנייה. אתרי שירות ציבורי מרגישים כמו טופס, ודורשים מהם לחפש את מה שהם צריכים.',
    solution:
      'ארבעה גילים עם צעצוע ומספר שגדל, מדרגות שמסבירות מה קורה בביקור, לוח גדילה אישי למזכרת, וקביעת תור בכפתורים גדולים: סיבה, יום, שעה ושם.',
    thinking:
      'סימון גובה על הקיר הוא הרגע החגיגי של כל ביקור, ולכן הוא הפך לשפת האתר. צבעי פסטל, אותיות עגולות וצעצועים בתלת־ממד שומרים על רוך, בלי צילומים ובלי דמויות.',
    layout: 'wide',
    accent: 'lime',
    media: {
      desktop: { embed: '/prototypes/tipat/index.html?embed=1', title: 'טיפת חלב: האתר' },
      mobile: { embed: '/prototypes/tipat/index.html?embed=1&at=a2', title: 'טיפת חלב במובייל' },
    },
  },
  {
    slug: 'chalon',
    status: 'published',
    concept: true,
    name: 'חלון',
    sector: 'אתר תדמית · קמפיין תיירות קיץ',
    summary:
      'אתר לקמפיין קיץ שמציג שבעה אתרים בארץ, כל אחד מבעד לחלון. בגלילה נכנסים דרך חלון בקיר אבן, הנופים מצוירים בקוד ומשנים את האור לפי שעת היום, ובסוף מחכה מתכנן מסלול.',
    url: '/prototypes/chalon/index.html',
    disciplines: ['Campaign Site', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'קמפיין תיירות צריך להוציא אנשים מהבית בקיץ חם, ולהציג שבעה מקומות שונים מאוד בלי שהאתר ירגיש כמו קטלוג. וצילומי נוף כבדים, ולא תמיד עוברים בגלישה מסוננת.',
    solution:
      'חוויית גלילה אחת: קיר אבן עם חלון שנפתח, שבעה חלונות עם תריסים, מבט מעמיק לכל אתר, חוגה שמשנה את שעת היום ומתכנן מסלול שמסדר את האתרים מצפון לדרום.',
    thinking:
      'הרעיון של "להציץ" מעורר סקרנות, ולכן כל אתר נחשף רק חלקית עד שפותחים אותו. הנופים מצוירים בקוד ולא מצולמים, כך שאפשר להאיר אותם לפי השעה, והאתר נשאר קל ונפתח בכל רשת.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/chalon/index.html?embed=1', title: 'חלון: אתר הקמפיין' },
      mobile: { embed: '/prototypes/chalon/index.html?embed=1', title: 'חלון במובייל' },
    },
  },
  {
    slug: 'tazrim',
    status: 'published',
    concept: true,
    name: 'תזרים',
    sector: 'מערכת AI · ניהול כספים לעסק קטן',
    summary:
      'מערכת שקוראת חשבוניות, חוזה את התזרים ל־90 יום ומסבירה כל מספר. כל מה שה־AI קרא או הסיק מסומן בצהוב של מרקר, כדי שבעל העסק יידע בדיוק מה לבדוק.',
    url: '/prototypes/tazrim/index.html',
    disciplines: ['System Design', 'AI UX', 'Data Viz', 'UI'],
    challenge:
      'בעלי עסקים קטנים מגלים בעיית תזרים רק כשהחשבון כבר במינוס. הנתונים קיימים, אבל מפוזרים בין מיילים, וואטסאפ ודפי בנק, ואף אחד לא מחבר אותם לתמונה אחת.',
    solution:
      'ארבעה מסכים: סקירה עם תחזית וטווח ודאות, תיבת מסמכים שבה ה־AI קורא חשבונית שדה אחר שדה ותופס טעות במע״מ, סימולטור תרחישים, ועוזר שעונה עם המקורות.',
    thinking:
      'בכסף אי אפשר לבקש אמון עיוור. לכן ל־AI יש צבע אחד, צהוב של מרקר, וכל שדה מציג אחוז ודאות. השאלה "למה" מקבלת תשובה בכל מסך, וההחלטות נשארות אצל האדם.',
    layout: 'split',
    accent: 'lime',
    media: {
      cover: { embed: '/prototypes/tazrim/index.html?embed=1&view=overview&theme=dark', title: 'תזרים: סקירה במצב כהה' },
      desktop: { embed: '/prototypes/tazrim/index.html?embed=1&view=inbox', title: 'תזרים: קריאת חשבונית' },
    },
  },
  {
    slug: 'gefen',
    status: 'published',
    concept: true,
    name: 'גפן',
    sector: 'אתר תדמית · יקב משפחתי בהרי יהודה',
    summary:
      'אתר ליקב בוטיק שבו הכרם עובר ארבע עונות בזמן הגלילה. מדף יינות עם פרופיל טעם, מפת חלקות שמספרת מאיפה כל יין מגיע, והזמנת טעימה עם ימים ושעות.',
    url: '/prototypes/gefen/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Illustration'],
    challenge:
      'יקב קטן מתחרה ביקבים גדולים עם תקציבי צילום ופרסום. מה שיש לו ואין לגדולים הוא הכרם עצמו, אבל קשה להעביר מקום ועונה דרך מסך.',
    solution:
      'פתיחה שבה הכרם מתחלף מחורף לבציר, מדף יינות עם גרף טעמים והתאמות לאוכל, מפה של שש החלקות, הזמנת חוויה במרתף או בכרם, ומועדון לקוחות.',
    thinking:
      'הזמן הוא חומר הגלם של יין, ולכן הגלילה היא שנה בכרם. הטיפוגרפיה רכה ואיטית והצבעים לקוחים מהאדמה ומהענבים, כדי שהאתר ירגיש כמו שולחן משפחתי ולא כמו חנות.',
    layout: 'wide',
    accent: 'mist',
    media: {
      desktop: { embed: '/prototypes/gefen/index.html?embed=1', title: 'גפן: אתר היקב' },
      mobile: { embed: '/prototypes/gefen/index.html?embed=1', title: 'גפן במובייל' },
    },
  },
  {
    slug: 'dyo',
    status: 'published',
    concept: true,
    name: 'דיו',
    sector: 'אתר תדמית · בית כתיבה לסת״ם',
    summary:
      'אתר לבית כתיבה לסת״ם שבנוי כמו צורת הדף: טקסט מרכזי והערות בכתב רש״י בשוליים. המילה נכתבת על המסך קו אחר קו, ומגדיר מזוזה מראה מחיר וזמן הכנה מיד.',
    url: '/prototypes/dyo/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Typography'],
    challenge:
      'קונים מזוזה פעם בכמה שנים, בלי לדעת מה ההבדל בין המחירים ורמות ההידור. רוב האתרים בתחום הם רשימות מוצרים, והאמון נבנה רק בשיחת טלפון.',
    solution:
      'עמוד אחד: הדרך של מזוזה מהקלף ועד הפתח בחמש תחנות, מגדיר עם מידה, כתב, רמת הידור ובית למזוזה, ותוכנית דירה שבה מסמנים פתחים ומזמינים בדיקה עם איסוף.',
    thinking:
      'הקהל מכיר את צורת הדף מהבית, ולכן היא שפת העיצוב. השקיפות עושה את עבודת הפרסום: מחיר גלוי, זמן הכנה ותהליך שרואים. השאלות ההלכתיות נשארות אצל הרב של הלקוח.',
    layout: 'mobile',
    accent: 'mist',
    media: {
      phones: [
        { embed: '/prototypes/dyo/index.html?embed=1&at=config', title: 'דיו: מגדיר מזוזה' },
        { embed: '/prototypes/dyo/index.html?embed=1', title: 'דיו: צורת הדף' },
        { embed: '/prototypes/dyo/index.html?embed=1&at=check', title: 'דיו: בדיקת מזוזות' },
      ],
    },
  },
  {
    slug: 'nativ',
    status: 'published',
    concept: true,
    name: 'נתיב',
    sector: 'מערכת AI · ניהול צי חלוקה',
    summary:
      'מערכת לניהול נהגי חלוקה: מפה חיה, הצעה לשינוי מסלול כשיש עומס, לוח שיבוץ בגרירה ואפליקציית נהג שנבנתה לשמש של הצהריים. ה־AI מציע, והסדרן מאשר.',
    url: '/prototypes/nativ/index.html',
    disciplines: ['System Design', 'AI UX', 'Mobile UX', 'UI'],
    challenge:
      'סדרן אחד מנהל עשרות עצירות ביום. כשמשהו משתבש הוא צריך להחליט תוך דקות, על סמך מפה, טלפונים והודעות, והנהג בשטח מקבל שינויים בלי הסבר.',
    solution:
      'שלושה מסכים: מפה עם נהגים בתנועה והתראה עם מסלול חלופי, תכנון יום בגאנט עם שיבוץ אוטומטי מוסבר וגרירה בין נהגים, ואפליקציית נהג עם החלקה לאישור מסירה.',
    thinking:
      'במערכת תפעולית כל שנייה של בלבול עולה כסף. ה־AI מקבל את הצבע של סימון כביש, ומופיע רק כהצעה עם סיבה ומספרים. אפליקציית הנהג בהירה וגדולה, כי משתמשים בה ברכב ובשמש.',
    layout: 'wide',
    accent: 'indigo',
    media: {
      desktop: { embed: '/prototypes/nativ/index.html?embed=1&view=map', title: 'נתיב: מפה חיה' },
      mobile: { embed: '/prototypes/nativ/index.html?embed=1&view=driver', title: 'נתיב: אפליקציית נהג' },
    },
  },
  {
    slug: 'haela',
    status: 'published',
    concept: true,
    name: 'האלה 12',
    sector: 'אתר תדמית · פרויקט מגורים',
    summary:
      'אתר לפרויקט מגורים שבו חזית הבניין היא בורר הדירות. לוחצים על חלון ומקבלים תוכנית, שטח, כיוון ומחיר. סינון לפי חדרים ונוף, מפת שכונה בהליכה ומחשבון החזר חודשי.',
    url: '/prototypes/haela/index.html',
    disciplines: ['Real Estate', 'UX', 'UI', 'Data Viz'],
    challenge:
      'קשה לדמיין דירה על הנייר, ומשרדי מכירות שולחים קובצי PDF של תוכניות. הלקוח לא יודע מה פנוי ומה מתאים לו עד שהוא מתקשר.',
    solution:
      'חזית אינטראקטיבית עם 28 דירות וסטטוס לכל אחת, כרטיס דירה עם תוכנית, מפת שכונה עם זמני הליכה, מפרט שמדבר אל משפחות גדולות, מחשבון משכנתא ותיאום פגישה.',
    thinking:
      'הבניין עצמו הוא הניווט, כי ככה חושבים על דירה: קומה, כיוון ונוף. המפרט מדגיש את מה שחשוב לקהל: מעלית שבת, מרפסת סוכה ומטבח לשני כיורים.',
    layout: 'split',
    accent: 'lime',
    media: {
      cover: { embed: '/prototypes/haela/index.html?embed=1', title: 'האלה 12: חזית הבניין' },
      desktop: { embed: '/prototypes/haela/index.html?embed=1&at=pick', title: 'האלה 12: בחירת דירה' },
    },
  },
  {
    slug: 'keren',
    status: 'published',
    concept: true,
    name: 'קרן',
    sector: 'אתר תדמית · מערכות סולאריות לגג',
    summary:
      'אתר לחברת מערכות סולאריות שבו מזיזים את השמש מעל בית ורואים כמה חשמל הגג מייצר בכל שעה. אחריו מחשבון החזר עם גרף ל־25 שנה, אפליקציית ניטור ושאלות נפוצות.',
    url: '/prototypes/keren/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Interactive'],
    challenge:
      'אנרגיה סולארית נמכרת בטבלאות ובמונחים טכניים, ולקוחות פרטיים לא מבינים כמה ירוויחו ומתי. והאמון נשבר כשהמספרים נראים טובים מדי.',
    solution:
      'פתיחה עם גג חי ועקומת ייצור לפי שעה, שלושה שלבי עבודה, מחשבון עם ארבעה נתונים והנחות גלויות, הצצה לאפליקציית הניטור וטופס לסקר גג.',
    thinking:
      'במקום להבטיח, האתר מראה: השמש זזה, הפאנלים מאירים והמספרים עולים. כל הנחה בחישוב כתובה ליד התוצאה, כי שקיפות היא מה שמבדיל חברה רצינית מפרסומת.',
    layout: 'wide',
    accent: 'tangerine',
    media: {
      desktop: { embed: '/prototypes/keren/index.html?embed=1', title: 'קרן: אתר החברה' },
      mobile: { embed: '/prototypes/keren/index.html?embed=1', title: 'קרן במובייל' },
    },
  },
  {
    slug: 'keshet',
    status: 'published',
    concept: true,
    name: 'קשת',
    sector: 'אתר תדמית · אדריכלות ועיצוב פנים',
    summary:
      'אתר לסטודיו לאדריכלות שבו הפתיחה היא חדר תלת־ממדי אמיתי שמסתובב עם העכבר. בגלילה עוברים דרך הקשת אל הפרויקטים, התוכנית משרטטת את עצמה, וספריית החומרים מתהפכת במגע.',
    url: '/prototypes/keshet/index.html',
    disciplines: ['3D Web', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'אדריכלים מציגים בדרך כלל גלריה של הדמיות. הלקוח רואה תמונות יפות, אבל לא מרגיש את החלל ולא מבין איך עובדים איתם.',
    solution:
      'חדר שבנוי בתלת־ממד מקירות, רצפה ורהיטים, שלושה פרויקטים שאפשר להסתובב בתוכם, תוכנית דירה שנבנית בגלילה לצד שלבי העבודה, ושמונה חומרים בכרטיסים מתהפכים.',
    thinking:
      'הקשת היא החתימה של הסטודיו, ולכן כל מעבר באתר עובר דרכה. העומק נבנה בקוד ולא בתמונות, כך שהאתר קל, חד, ומרגיש כמו להיכנס לבית.',
    layout: 'wide',
    accent: 'brass',
    media: { desktop: { embed: '/prototypes/keshet/index.html?embed=1', title: 'קשת: החדר התלת־ממדי' }, mobile: { embed: '/prototypes/keshet/index.html?embed=1', title: 'קשת במובייל' } },
  },
  {
    slug: 'shamenet',
    status: 'published',
    concept: true,
    name: 'שמנת',
    sector: 'אתר תדמית · קייטרינג חלבי בוטיק',
    summary:
      'אתר לקייטרינג חלבי שכולו מבט מלמעלה על שולחן ערוך. המגשים מתרוממים ומטילים צל לפי תנועת העכבר, התפריטים מסתובבים כמו קרש הגשה, ובונה השולחן מתמלא ומחשב מחיר לסועד.',
    url: '/prototypes/shamenet/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Illustration'],
    challenge:
      'קייטרינג נבחר לפי תמונות ומחיר, אבל רוב האתרים בתחום הם רשימת מנות ו־PDF. קשה לדמיין איך השולחן ייראה ביום האירוע וכמה זה יעלה.',
    solution:
      'פתיחה של שולחן עם מגשים מצוירים שזזים בעומק, שלושה תפריטים לפי שעות היום, בונה שולחן חי עם מספר אורחים ומחיר, ותהליך הזמנה ברור עד עריכת השולחן.',
    thinking:
      'זווית המבט של המארח, מלמעלה, היא הרעיון של כל האתר. הצבעים לקוחים מהשמנת, מהזית ומהדבש, והכול רך ועגול כמו הצלחות עצמן.',
    layout: 'wide',
    accent: 'mist',
    media: { desktop: { embed: '/prototypes/shamenet/index.html?embed=1', title: 'שמנת: השולחן מלמעלה' }, mobile: { embed: '/prototypes/shamenet/index.html?embed=1', title: 'שמנת במובייל' } },
  },
  {
    slug: 'adasha',
    status: 'published',
    concept: true,
    name: 'עדשה',
    sector: 'אתר תדמית · צלמת מוצר וטבע דומם',
    summary:
      'אתר לצלמת שנפתח כמו מצלמה: צמצם עם להבים אמיתיים נפתח בגלילה עד שהתמונה ממלאת את המסך. הסמן הוא עינית עם נתוני חשיפה, ההדפסים מתפתחים בחדר חושך, ובגיליון המגע יש זכוכית מגדלת.',
    url: '/prototypes/adasha/index.html',
    disciplines: ['Brand Experience', 'Creative Dev', 'UX', 'UI'],
    challenge:
      'אתרי צלמים נראים כמעט כולם אותו דבר: רשת תמונות ולחצן צור קשר. קשה להבדיל בין צלם לצלם, וקשה להבין את הדרך שבה הוא עובד.',
    solution:
      'פתיחה דרך עדשה שהצמצם שלה נפתח, חמישה פריימים בעומק שהאור בהם זז עם העכבר, חדר חושך שבו ההדפסים עולים בגלילה, גיליון מגע עם זכוכית מגדלת והזמנת צילום עם צליל תריס.',
    thinking:
      'האתר כולו הוא גוף המצלמה, ולכן כל אינטראקציה לקוחה מעולם הצילום. שחור עמוק, נייר ואדום של חדר חושך, ופונט עם סריף שמרגיש כמו הדפסה.',
    layout: 'split',
    accent: 'indigo',
    media: { cover: { embed: '/prototypes/adasha/index.html?embed=1', title: 'עדשה: הצמצם' }, desktop: { embed: '/prototypes/adasha/index.html?embed=1&at=sheet', title: 'עדשה: גיליון המגע' } },
  },
  {
    slug: 'erev',
    status: 'published',
    concept: true,
    name: 'ערב',
    sector: 'אתר תדמית · הפקת אירועים',
    summary:
      'אתר למפיקת אירועים שבו האולם נבנה בזמן הגלילה: משרטוט, לשולחנות, למפות ולפרחים, עד שהאורות נדלקים. אחריו כרטיסי אירועים שנטים עם העכבר, ציר הפקה של 120 ימים ומחשבון תקציב.',
    url: '/prototypes/erev/index.html',
    disciplines: ['3D Web', 'UX', 'UI', 'Motion'],
    challenge:
      'מפיקה מוכרת שקט נפשי, אבל באתר רואים רק תמונות מאירועים של אחרים. הלקוח לא רואה את העבודה שקורית לפני הערב, וזה בדיוק מה שהוא קונה.',
    solution:
      'אולם תלת־ממדי שמתמלא בארבעה שלבים עם ספירה לאחור, ארבעה סוגי אירועים, ציר זמן שמתמלא באור בגלילה, מחשבון תקציב עם פירוט, וקונפטי כשנשלח טופס.',
    thinking:
      'הגלילה היא הספירה לאחור עד האירוע, כך שהלקוח מרגיש את התהליך ולא רק את התוצאה. קווים בכתב יד בזהב, בהשראת אתרים ישראליים עכשוויים, מסמנים את המילים שחשובות.',
    layout: 'wide',
    accent: 'lime',
    media: { desktop: { embed: '/prototypes/erev/index.html?embed=1', title: 'ערב: האולם מוכן' }, mobile: { embed: '/prototypes/erev/index.html?embed=1', title: 'ערב במובייל' } },
  },
  {
    slug: 'kubiya',
    status: 'published',
    concept: true,
    name: 'קוביה',
    sector: 'אתר תדמית · חנות משחקים',
    summary:
      'אתר לחנות משחקים שבנוי מקוביות אותיות: הכותרת נופלת ונבנית מקוביות תלת־ממדיות, והצעצועים בורחים מהעכבר כמו חיים. מדפים לפי גיל, קופסאות קטגוריה מסתובבות ובונה עטיפת מתנה.',
    url: '/prototypes/kubiya/index.html',
    disciplines: ['E-commerce', 'UX', 'UI', 'Motion'],
    challenge:
      'הורים מחפשים מתנה מתאימה לגיל, מהר, ורוב החנויות מציגות קטלוג ארוך בלי הכוונה. בנוסף, אתר של חנות משחקים צריך להיות כיף בעצמו.',
    solution:
      'פתיחה עם קוביות וצעצועים אינטראקטיביים, מדף לפי ארבעה גילים עם כרטיסים שנטים ואנימציה של הוספה לסל, שש קופסאות קטגוריה בתלת־ממד, ובונה עטיפה עם נייר, סרט וברכה.',
    thinking:
      'הקוביה היא צעצוע שכולם מכירים, ולכן היא שפת העיצוב: מסגרות עבות, צללים קשיחים ומדבקות נטויות. הכיף נשאר בשליטה, והקנייה עצמה פשוטה וברורה.',
    layout: 'mobile',
    accent: 'tangerine',
    media: { phones: [ { embed: '/prototypes/kubiya/index.html?embed=1&at=ages', title: 'קוביה: מדף לפי גיל' }, { embed: '/prototypes/kubiya/index.html?embed=1', title: 'קוביה: הקוביות' }, { embed: '/prototypes/kubiya/index.html?embed=1&at=gift', title: 'קוביה: עטיפת מתנה' } ] },
  },
  {
    slug: 'case-01',
    status: 'template',
    name: 'שם הפרויקט',
    sector: 'תחום הפעילות',
    disciplines: ['Strategy', 'UX', 'UI', 'Development'],
    challenge: 'כאן יתואר האתגר העסקי: מה לא עבד, למי, ומה היה צריך להשתנות.',
    solution: 'כאן יתואר הפתרון: מה נבנה, עבור איזה קהל ובאיזה היקף.',
    thinking: 'כאן תוצג ההחלטה העיצובית המרכזית — ולמה דווקא היא.',
    layout: 'wide',
    accent: 'cobalt',
    media: {},
  },
  {
    slug: 'case-02',
    status: 'template',
    name: 'שם הפרויקט',
    sector: 'תחום הפעילות',
    disciplines: ['UX', 'UI', 'Mobile'],
    challenge: 'כאן יתואר האתגר: נקודת הפתיחה, המגבלות והמטרה.',
    solution: 'כאן יתואר הפתרון ואיך הוא עונה על כל אחת מהמטרות.',
    thinking: 'כאן תוסבר החשיבה: מסע המשתמש, ההיררכיה והשפה החזותית.',
    layout: 'mobile',
    accent: 'lime',
    media: {},
  },
  {
    slug: 'case-03',
    status: 'template',
    name: 'שם הפרויקט',
    sector: 'תחום הפעילות',
    disciplines: ['Strategy', 'Web Design', 'Development'],
    challenge: 'כאן יתואר האתגר העסקי בשניים־שלושה משפטים.',
    solution: 'כאן יתואר הפתרון — המבנה, הטכנולוגיה והחוויה.',
    thinking: 'כאן תוצג ההחלטה שהפכה את הפרויקט לשונה מכל השאר.',
    layout: 'split',
    accent: 'mist',
    media: {},
  },
];

/** Only real, published case studies are ever shown on the site. */
export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.status === 'published');
}

/** The Work section (and every link to it) exists only once a real project is published. */
export const hasPublishedWork = projects.some((p) => p.status === 'published');
