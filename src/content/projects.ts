/**
 * Selected Work — project data model.
 *
 * The published projects are self-initiated CONCEPT projects (marked
 * `concept: true`; no label is shown on the site). No clients, results or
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
  },
};

export const projects: Project[] = [
  {
    slug: 'classa',
    status: 'published',
    concept: true,
    name: 'CLASSA',
    sector: 'זהות מותגית ואתר · סטודיו לעיצוב ותקשורת חזותית',
    summary:
      'מערכת זהות לסטודיו לעיצוב, שנבנתה משש צורות גיאומטריות: כל אות בלוגו היא צורה אחרת, ויחד הן כיתה אחת. השפה תוכננה כמערכת מודולרית שעובדת בכל נקודת מגע, מהאתר והאפליקציה ועד השילוט בסטודיו וסרטון תדמית של 45 שניות.',
    href: '/prototypes/classa/index.html',
    url: '/prototypes/classa-site/index.html',
    disciplines: ['Brand Identity', 'Logo Design', 'Web Design', 'Motion'],
    challenge:
      'סטודיו שבו כמה מעצבים עובדים יחד צריך זהות שמעבירה שני מסרים בו־זמנית: קבוצה יצירתית אחת, ורמת ביצוע גבוהה. בשוק רווי בלוגואים טיפוגרפיים נקיים, הבידול הוא האתגר המרכזי, והזכירות היא המדד.',
    solution:
      'השם CLASSA מחבר בין כיתה ל־Class A. כל אות בלוגו נבנתה מצורה גיאומטרית שונה, וה־A הצהובה משמשת גם ציון וגם גג משותף. המערכת כוללת לוגו אופקי וגרסה מרובעת, אייקון, פלטת שחור, צהוב ונייר, טיפוגרפיה ב־Rubik, באנר מונפש, סרטון תדמית והדמיות לכל מסך ולחלל הסטודיו.',
    thinking:
      'הצורות אינן רק לוגו, הן שפה מודולרית: הן מתפרקות לאריחים, לפוסטים, לאייקונים ולתנועה, כך שכל תוצר מזוהה גם ללא השם. צבע דומיננטי אחד לצד שחור מבטיח עקביות וקריאות בכל קנה מידה, משעון חכם ועד קיר במשרד.',
    layout: 'wide',
    accent: 'lime',
    media: {
      desktop: { embed: '/prototypes/classa-site/index.html?embed=1', title: 'CLASSA: אתר הסטודיו' },
      mobile: { embed: '/prototypes/classa-site/index.html?embed=1', title: 'CLASSA: אתר הסטודיו במובייל' },
    },
  },
  {
    slug: 'ayala',
    status: 'published',
    concept: true,
    name: 'אילה ויינשטיין',
    sector: 'אתר תדמית · צלמת ניו בורן, ילדים ומשפחה',
    summary:
      'חוויית מותג לצלמת ניו בורן, ילדים ומשפחה, שבה העיצוב נסוג לטובת התמונות. ההיררכיה מובילה מהיכרות אישית, דרך שישה עולמות צילום ותהליך עבודה שקוף, אל טופס קצר שמוריד את החסם לקביעת צילום.',
    url: '/prototypes/ayala/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Web Design'],
    challenge:
      'משפחות שבוחרות צלמת לרגעים האישיים ביותר שלהן מחפשות כבר באתר רוגע, אמון ואיכות. רוב אתרי הצילום בתחום צבעוניים ועמוסים, והעבודה עצמה נבלעת בתוך הממשק.',
    solution:
      'ארכיטקטורת מידע בגלילה אחת: פתיחה כהה עם מצגת בתוך עינית, היכרות אישית, שישה עולמות צילום בלשוניות, גלריית דפדוף, אזור סטודיו, תהליך עבודה בשישה קלפים, המלצות, בלוג, שאלות נפוצות וטופס קצר להמרה.',
    thinking:
      'התמונות הן התוכן, ולכן הממשק נסוג לאחור: פלטת פחם, שנהב וטאופ, קווים דקים וניגוד מבוקר במשקלי הטיפוגרפיה. פינות העינית חוזרות לאורך האתר כמוטיב מנחה ומזכירות שכל פריים נבחר בכוונה.',
    layout: 'wide',
    accent: 'mist',
    media: {
      desktop: { embed: '/prototypes/ayala/index.html?embed=1', title: 'אילה ויינשטיין: אתר התדמית' },
      mobile: { embed: '/prototypes/ayala/index.html?embed=1', title: 'אילה ויינשטיין במובייל' },
    },
  },
  {
    slug: 'country',
    status: 'published',
    concept: true,
    name: 'הקאנטרי ברמות',
    sector: 'אתר שירות · בריכה שכונתית וחדר כושר',
    summary:
      'אתר שירות לבריכה שכונתית ולחדר כושר, שתוכנן סביב השאלה הראשונה של כל מבקר: מתי השעות שלי. לוח השעות מעוצב כמסלולי שחייה עם קידוד צבע ברור בין גברים לנשים, ולחיצה על שעה פותחת הזמנה, בלי טבלאות ובלי קבצים.',
    url: '/prototypes/country/index.html',
    disciplines: ['Service Design', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'משימת המשתמש המרכזית ברורה: לגלות מתי השעות שלי. בדרך כלל התשובה קבורה בטבלה צפופה או בקובץ להורדה. היעד היה לענות עליה בתוך שנייה, גם בנייד.',
    solution:
      'שורת סטטוס שמציגה בזמן אמת מי נמצא כעת בבריכה, לוח שבועי שבו כל יום הוא מסלול, סינון לפי קבוצה, תהליך הזמנה שמציג רק שעות רלוונטיות, וכרטיס כניסה דיגיטלי. לצידם: מתקנים, הוראות הגעה ורשימת ציוד.',
    thinking:
      'המים הם הסיבה להגיע, ולכן הם זזים באמת ומגיבים לכל תנועה. קידוד צבע עקבי, כחול לגברים וצהוב לנשים, מלווה את המשתמש מהלוח ועד הטופס ומונע טעות בבחירת השעה.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/country/index.html?embed=1', title: 'הקאנטרי ברמות: האתר' },
      mobile: { embed: '/prototypes/country/index.html?embed=1', title: 'הקאנטרי ברמות במובייל' },
    },
  },
  {
    slug: 'rivki',
    status: 'published',
    name: 'רבקי כץ',
    sector: 'אתר תדמית · אולפן הקלטות והפקה',
    summary:
      'חוויית מותג לאולפן הקלטות, שבה הקול עצמו הוא הממשק. מיקרופון וינטג׳ מצויר בקוד נפרש בגלילה לספירלת תדרים, גלי הקול מגיבים לתנועת העכבר, והמסע ממשיך מהאזנה לתיק העבודות ולהמלצות הלקוחות אל תיאום הקלטה.',
    url: '/prototypes/rivki/index.html',
    disciplines: ['Motion', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'אולפן הקלטות מוכר חוויה: קול, רגש וביטחון מול המיקרופון. אתרי אולפנים מסתפקים בדרך כלל ברשימת שירותים ובתמונת ציוד, והמבקר לא שומע ולא מרגיש דבר.',
    solution:
      'פתיחה שבה המיקרופון הופך לספירלת תדרים וגלי קול שמתפשטים על פני המסך, אזור אינטראקטיבי שבו גלי הקול עוקבים אחרי העכבר ומשמיעים צלילים, נגן לתיק העבודות, 23 המלצות כלשונן בסרט נע, וטופס שמוביל ישירות לתיאום הקלטה.',
    thinking:
      'כל השפה החזותית נגזרת מהקו הדק של גל הקול, בצבעי המותג של רבקי ועם ציפור השיר מהלוגו. טון הדיבור אישי וחם, בגוף ראשון, כדי שהאווירה של האולפן תורגש כבר מהמסך הראשון.',
    layout: 'wide',
    accent: 'tangerine',
    media: {
      desktop: { embed: '/prototypes/rivki/index.html?embed=1', title: 'רבקי כץ: הפתיחה עם המיקרופון' },
      mobile: { embed: '/prototypes/rivki/index.html?embed=1', title: 'רבקי כץ במובייל' },
    },
  },
  {
    slug: 'chaya',
    status: 'published',
    concept: true,
    name: 'חיה קירשנבוים',
    sector: 'אתר קורסים · תפירה וסריגה',
    summary:
      'אתר קורסים לתפירה וסריגה, שבו המבקרת לומדת את החומר דרך האינטראקציה. התמונות נפרמות בגלילה שורה אחר שורה, תוכנית הקורס נסרגת לצעיף אחד רציף, ומידע מורכב על מסלולים, מועדים ומחירים מוגש בבהירות עד להרשמה.',
    url: '/prototypes/chaya/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'מי שמתעניינת בקורס צריכה תמונה מלאה: תוכנית, מועדים, מחיר וציוד נדרש. אתרי קורסים מגישים את המידע הזה כמסמך ארוך, והחיבור הרגשי לחומר נעלם בדרך.',
    solution:
      'כל תמונה מתורגמת בזמן אמת לסריגה ונפרמת בגלילה. צעיף שנסרג ממחיש את שלבי הקורס, ואחריו השוואת מסלולים, פירוט כל המפגשים, שאלות נפוצות וטופס הרשמה.',
    thinking:
      'הדרך הטובה ביותר להסביר סריגה היא לאפשר לסרוג, ולכן האינטראקציה מתחילה כבר במסך הראשון. האובייקטים עוצבו בתלת־ממד במיוחד לאתר, ללא צילומים וללא דמויות, לשפה חזותית אחידה ונקייה.',
    layout: 'wide',
    accent: 'tangerine',
    media: {
      desktop: { embed: '/prototypes/chaya/index.html?embed=1', title: 'חיה קירשנבוים: האתר' },
      mobile: { embed: '/prototypes/chaya/index.html?embed=1', title: 'חיה קירשנבוים במובייל' },
    },
  },
  {
    slug: 'miftach',
    status: 'published',
    concept: true,
    name: 'מפתח',
    sector: 'אתר תדמית · סטודיו לאדריכלות',
    summary:
      'אתר תדמית לסטודיו לאדריכלות, שמתרגם תכנון מרחבי לחוויית גלילה. קיר נפתח כמו תריס אל בית מואר, וכל מעבר הוא כניסה דרך פתח אמיתי, מחלון לסלון ומדלת לקשת אבן, כך שהמבקר חווה את הרצף המרחבי ולא רק רואה תמונות.',
    url: '/prototypes/miftach/index.html',
    disciplines: ['Brand Experience', 'Creative Dev', 'UX', 'UI'],
    challenge:
      'תמונות של בתים יפים יש לכל אדריכל. מה שקשה להעביר במסך הוא החוויה המרחבית: התחושה של מעבר מחדר לחדר, והחשיבה שעומדת מאחוריה.',
    solution:
      'קיר פתיחה העשוי משנים־עשר להבי צילום, מסע רציף דרך הפתחים של הבית, שרטוט שהופך לבטון מתחת לעכבר, פרויקטים שמתהפכים כמו תריסים, מניפת חומרים ומדרגות שמסתובבות עם שלבי העבודה.',
    thinking:
      'מפתח הוא גם פתח וגם צרור מפתחות. לכן כל מעבר באתר הוא כניסה דרך משהו, והסמן הוא כוונת שרטוט שמודדת את המסך במטרים, כדי שהמבקר יחשוב כמו אדריכל.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/miftach/index.html?embed=1', title: 'מפתח: האתר' },
      mobile: { embed: '/prototypes/miftach/index.html?embed=1', title: 'מפתח במובייל' },
    },
  },
  {
    slug: 'fine-gold',
    status: 'published',
    concept: true,
    name: 'FINE GOLD',
    sector: 'חנות ואתר תדמית · תכשיטי זהב',
    summary:
      'חנות ואתר תדמית לתכשיטי זהב, שבנויים על אמון ושקיפות. הטבעת נחשפת רק היכן שהעכבר מאיר, הקולקציה מוצגת כסדרה אחידה, ומחשבון ההתאמה מפריד בין מחיר הזהב לעבודה ומציג את החריטה על התכשיט עוד לפני הרכישה.',
    url: '/prototypes/fine-gold/index.html',
    disciplines: ['Luxury', 'E-commerce', 'Creative Dev', 'UI'],
    challenge:
      'תכשיט זהב הוא רכישה שמבוססת על אמון. רוב האתרים מציגים תמונה ומחיר, בלי להסביר על מה משלמים ומה ההבדל בין 14 ל־21 קראט.',
    solution:
      'כניסה שבה העכבר הוא מקור האור, צלילה דרך הטבעת אל הקולקציה, זכוכית מגדלת של צורף, מחשבון שמפריד בין מחיר הזהב לעלות העבודה, והדמיה של חריטה אישית על הטבעת.',
    thinking:
      'הכותרות והכפתורים גזורים מצילום של זהב אמיתי, וכל תכשיטי הקולקציה נוצרו בתלת־ממד באותה תאורה ועל אותו רקע, לסדרה אחת עקבית. האור נשאר בידי המבקר לאורך כל האתר, כי זהב נחשף רק כשמאירים עליו.',
    layout: 'split',
    accent: 'brass',
    media: {
      cover: { embed: '/prototypes/fine-gold/index.html?embed=1', title: 'FINE GOLD: המסך הראשון' },
      desktop: { embed: '/prototypes/fine-gold/index.html?embed=1&at=sum', title: 'FINE GOLD: מחשבון המחיר' },
    },
  },
  {
    slug: 'shluvim',
    status: 'published',
    concept: true,
    name: 'שלובים',
    sector: 'חנות אינטרנט · כלי בית',
    summary:
      'חנות אינטרנט לכלי בית, שמחליפה קטלוג עמוס בחוויה של עריכת שולחן. אינטראקציות פיזיקליות ממחישות את איכות הכלים, סינון לבשרי, חלבי ופרווה מקצר את החיפוש, ומחשבון לפי מספר הסועדים הופך בחירה של פריטים בודדים לסט שלם.',
    url: '/prototypes/shluvim/index.html',
    disciplines: ['E-commerce', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'חנויות כלי בית נראות כמו מחסן: מאות ריבועים לבנים ושורת מסננים. הלקוחה לא קונה צלחת, היא מדמיינת שולחן ערוך, ואת זה קטלוג רגיל לא מצליח להראות.',
    solution:
      'מפת פשתן שמתקמטת ונשלפת בזמן אמת, ערימה שנבנית מחמש צלחות, חנות עם סינון לבשרי, חלבי ופרווה, מחשבון שעורך שולחן לשניים ועד ארבעה־עשר סועדים, וסל קניות שמוצג כשולחן ערוך.',
    thinking:
      'כל כלי באתר הוא צילום אמיתי שנגזר מהרקע, ולכן אפשר לסובב, לגלגל ולהניח אותו. המשחק אינו קישוט: הוא ממחיש בדיוק את מה שהחנות מוכרת, כלים שמחזיקים מעמד.',
    layout: 'wide',
    accent: 'mist',
    media: {
      desktop: { embed: '/prototypes/shluvim/index.html?embed=1', title: 'שלובים: האתר' },
      mobile: { embed: '/prototypes/shluvim/index.html?embed=1', title: 'שלובים במובייל' },
    },
  },
  {
    slug: 'dolce',
    status: 'published',
    concept: true,
    name: 'DOLCE',
    sector: 'חנות ואתר תדמית · קונדיטוריה מעוצבת',
    summary:
      'חנות ואתר תדמית לקונדיטוריה מעוצבת, שמציגים את העוגה כעבודת עיצוב. המסע עוקב אחר תהליך היצירה, מסקיצה שהסמן צובע ועד גלריה תלת־ממדית ושרטוט של כל שכבה, ומסתיים בהרכבת מארז קינוחים והזמנה בכמה צעדים.',
    url: '/prototypes/dolce/index.html',
    disciplines: ['Brand Experience', 'E-commerce', 'UI', 'Creative Dev'],
    challenge:
      'עוגה מעוצבת היא קודם כול עבודת עיצוב. באתר רגיל היא מצטמצמת לתמונה קטנה ליד מחיר, והסקיצה, הצבע ועבודת היד נעלמים.',
    solution:
      'קנבס שאפשר לצייר עליו, שיש שחור שנמזג בגלילה, אבקת זהב שמלווה את העכבר, גלריה תלת־ממדית של עשר עוגות עם השתקפות, שרטוט שמפרק כל שכבה, ומארז של ארבעה, שישה או תשעה קינוחים שמרכיבים ומזמינים.',
    thinking:
      'הקונדיטור עובד כמו אמן: סקיצה, צבע, תצוגה. מבנה האתר עוקב אחר אותם שלבים בדיוק, והפלטה נשמרת בשחור, בשמנת ובזהב, בהלימה מלאה לעוגות עצמן.',
    layout: 'wide',
    accent: 'indigo',
    media: {
      desktop: { embed: '/prototypes/dolce/index.html?embed=1', title: 'DOLCE: האתר' },
      mobile: { embed: '/prototypes/dolce/index.html?embed=1', title: 'DOLCE במובייל' },
    },
  },
  {
    slug: 'kav',
    status: 'published',
    concept: true,
    name: 'KAV',
    sector: 'אתר תדמית · בית שעונים ירושלמי',
    summary:
      'אתר תדמית לבית שעונים ירושלמי, שמביא את חוויית הבוטיק אל המסך. לוח השעון נפתח בגלילה למסך מלא, גלריה אופקית של שעוני Rolex, Omega ו־Breitling מקרבת כל שעון לפרטי פרטים, והמסע כולו מכוון למטרה עסקית אחת: קביעת ביקור בבוטיק.',
    href: '/work/kav',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'בית שעונים עצמאי לא יתחרה ב־Rolex וב־Omega בקטלוג. הוא צריך אתר שמרגיש כמו הבוטיק עצמו, ומכיוון שבמחירים כאלה המכירה נסגרת בפגישה, יעד ההמרה הוא קביעת ביקור.',
    solution:
      'חוויית גלילה אחת: לוח שעון שנפתח למסך מלא, גלריה אופקית נעוצה של 13 שעונים, תקריב שמתרחב, כרטיסי מותגים נערמים, ציר זמן של הסדנה וטופס לקביעת ביקור.',
    thinking:
      'צילום אמיתי וגלילה צמודה פועלים יחד: כל גלילה מקרבת את השעון עד שהוא ממלא את המסך. רקע כהה, Google Sans ושקט טיפוגרפי מבטאים יוקרה בלי להכריז עליה.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/kav/index.html?embed=1', title: 'KAV: אתר התדמית' },
      mobile: { embed: '/prototypes/kav/index.html?embed=1', title: 'KAV במובייל' },
    },
  },
  {
    slug: 'chalon',
    status: 'published',
    concept: true,
    name: 'חלון',
    sector: 'אתר תדמית · קמפיין תיירות קיץ',
    summary:
      'אתר קמפיין תיירות שמציג שבעה יעדים בארץ, כל אחד מבעד לחלון. הנופים מצוירים בקוד ומשנים את האור לפי שעת היום, האתר נשאר קל ומהיר בכל רשת, ומתכנן מסלול בסוף הופך השראה לתוכנית טיול.',
    url: '/prototypes/chalon/index.html',
    disciplines: ['Campaign Site', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'קמפיין תיירות צריך להוציא אנשים מהבית בקיץ חם ולהציג שבעה יעדים שונים מאוד, בלי שהאתר ירגיש כמו קטלוג. בנוסף, צילומי נוף כבדים ולא תמיד נטענים בגלישה מסוננת.',
    solution:
      'חוויית גלילה אחת: קיר אבן עם חלון שנפתח, שבעה חלונות עם תריסים, מבט מעמיק לכל יעד, חוגה שמשנה את שעת היום, ומתכנן מסלול שמסדר את היעדים מצפון לדרום.',
    thinking:
      'הרעיון של "להציץ" מעורר סקרנות, ולכן כל יעד נחשף רק חלקית עד שפותחים אותו. הנופים מצוירים בקוד ולא מצולמים, כך שאפשר להאיר אותם לפי השעה, והאתר נשאר קל ומהיר בכל רשת.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/chalon/index.html?embed=1', title: 'חלון: אתר הקמפיין' },
      mobile: { embed: '/prototypes/chalon/index.html?embed=1', title: 'חלון במובייל' },
    },
  },
  {
    slug: 'dyo',
    status: 'published',
    concept: true,
    name: 'דיו',
    sector: 'אתר תדמית · בית כתיבה לסת״ם',
    summary:
      'אתר לבית כתיבה לסת״ם שבנוי כצורת הדף, שפה חזותית שהקהל מכיר מהבית. מגדיר מזוזה חושף מחיר וזמן הכנה כבר בבחירה הראשונה, ומחליף את שיחת הטלפון בתהליך שקוף שבונה אמון.',
    url: '/prototypes/dyo/index.html',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Typography'],
    challenge:
      'מזוזה קונים פעם בכמה שנים, בלי להבין את ההבדלים בין המחירים ורמות ההידור. רוב האתרים בתחום הם רשימות מוצרים, והאמון נבנה רק בשיחת טלפון.',
    solution:
      'עמוד אחד: המסע של מזוזה מהקלף ועד הפתח בחמש תחנות, מגדיר לפי מידה, כתב, רמת הידור ובית למזוזה, ותוכנית דירה שבה מסמנים פתחים ומזמינים בדיקה עם איסוף.',
    thinking:
      'הקהל מכיר את צורת הדף מהבית, ולכן היא משמשת שפת העיצוב. השקיפות עושה את עבודת השכנוע: מחיר גלוי, זמן הכנה ותהליך שאפשר לראות. השאלות ההלכתיות נשארות אצל הרב של הלקוח.',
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
