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
  lead: 'שישה־עשר פרויקטים ושישה־עשר עולמות: עשרה אתרי תדמית, שלוש חנויות, שני אתרי שירות וקורסים וזהות מותגית אחת. המסכים כאן הם אבות הטיפוס עצמם — חיים.',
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
    slug: 'miftach',
    status: 'published',
    concept: true,
    name: 'מפתח',
    sector: 'אתר תדמית · סטודיו לאדריכלות',
    summary:
      'קיר שלם נפתח כמו תריס, ומאחוריו בית מואר. הגלילה היא הליכה אחת רצופה בתוך צילומים אמיתיים: נכנסים דרך חלון לסלון, דרך דלת לקשת אבן, ומשם אל החזית הלבנה.',
    url: '/prototypes/miftach/index.html',
    disciplines: ['Brand Experience', 'Creative Dev', 'UX', 'UI'],
    challenge:
      'תמונות של בתים יפים יש לכל אדריכל. מה שקשה להעביר במסך הוא המעבר: איך מרגיש לעבור מחדר לחדר, ומי חשב על זה.',
    solution:
      'קיר פתיחה משנים־עשר להבי צילום, מסע דרך הפתחים של הבית, שרטוט שהופך לבטון מתחת לעכבר, פרויקטים שמתהפכים כמו תריסים, מניפת חומרים ומדרגות שמסתובבות עם שלבי העבודה.',
    thinking:
      'מפתח הוא גם פתח וגם צרור. לכן כל מעבר באתר הוא כניסה דרך משהו, והסמן הוא כוונת שרטוט שמודדת את המסך במטרים.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/miftach/index.html?embed=1', title: 'מפתח: האתר' },
      mobile: { embed: '/prototypes/miftach/index.html?embed=1', title: 'מפתח במובייל' },
    },
  },
  {
    slug: 'shluvim',
    status: 'published',
    concept: true,
    name: 'שלובים',
    sector: 'חנות אינטרנט · כלי בית',
    summary:
      'חנות כלי בית שמתחילה בקסם של שולחן: מושכים את המפה, והצלחות נשארות. אחר כך הן מסתחררות מתחת לעכבר, נכנסות זו בזו בגלילה, ומסתדרות סביב שולחן לפי מספר הסועדים.',
    url: '/prototypes/shluvim/index.html',
    disciplines: ['E-commerce', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'חנויות כלי בית נראות כמו מחסן: מאות ריבועים לבנים ומסננים. הלקוחה לא קונה צלחת, היא מדמיינת שולחן, ואת זה הקטלוג לא מראה.',
    solution:
      'מפת פשתן שמתקמטת ונשלפת בזמן אמת, ערימה שנבנית מחמש צלחות, חנות עם סינון בשרי, חלבי ופרווה, מחשבון שעורך שולחן לשניים ועד ארבעה־עשר סועדים, וסל שנראה כמו שולחן ערוך.',
    thinking:
      'כל כלי באתר הוא צילום אמיתי שנגזר מהרקע שלו, ולכן אפשר לסובב אותו, לגלגל ולהניח. המשחק מלמד בדיוק מה שהחנות מוכרת: כלים שמחזיקים מעמד.',
    layout: 'wide',
    accent: 'mist',
    media: {
      desktop: { embed: '/prototypes/shluvim/index.html?embed=1', title: 'שלובים: האתר' },
      mobile: { embed: '/prototypes/shluvim/index.html?embed=1', title: 'שלובים במובייל' },
    },
  },
  {
    slug: 'ofir',
    status: 'published',
    concept: true,
    name: 'אופיר',
    sector: 'חנות ואתר תדמית · תכשיטי זהב',
    summary:
      'חדר חשוך, וטבעת שרואים רק היכן שהעכבר מאיר. הגלילה צוללת דרך הטבעת אל יציקה של 1,064 מעלות, הזהב הנוזלי מציף את המסך, ומשם לתכשיטים תלויים על חוט ולמחשבון מחיר גלוי.',
    url: '/prototypes/ofir/index.html',
    disciplines: ['Luxury', 'E-commerce', 'Creative Dev', 'UI'],
    challenge:
      'תכשיט זהב הוא קנייה של אמון. רוב האתרים מראים תמונה ומחיר, בלי להסביר על מה משלמים ומה ההבדל בין 14 ל־21 קראט.',
    solution:
      'כניסה באור של העכבר, צלילה דרך הטבעת, משטח זהב שאפשר לערבב, זכוכית מגדלת של צורף, חישוב שמפריד בין זהב לעבודה, מיחזור של תכשיט ישן והדמיית חריטה על הטבעת.',
    thinking:
      'הזהב מצולם ולא צבוע: גם הכותרות והכפתורים גזורים מצילום של מתכת. האור נשאר אצל המבקר לאורך כל האתר, כי זהב נראה רק כשמישהו מאיר עליו.',
    layout: 'split',
    accent: 'brass',
    media: {
      cover: { embed: '/prototypes/ofir/index.html?embed=1', title: 'אופיר: המסך הראשון' },
      desktop: { embed: '/prototypes/ofir/index.html?embed=1&at=sum', title: 'אופיר: מחשבון המחיר' },
    },
  },
  {
    slug: 'gachelet',
    status: 'published',
    concept: true,
    name: 'גחלת',
    sector: 'אתר תדמית · קייטרינג בשרי',
    summary:
      'אתר שמדליקים בלחיצה ארוכה. הגחלים מתלהטות, הצילום נשרף ונפתח לרשת בוערת, ובגלילה עובר יום עבודה שלם: מהקצב בארבע וחצי בבוקר ועד השולחן הערוך בערב.',
    url: '/prototypes/gachelet/index.html',
    disciplines: ['Brand Experience', 'Motion', 'UX', 'Creative Dev'],
    challenge:
      'מי שמזמין קייטרינג רואה תפריטים כמעט זהים. את מה שבאמת מבדיל, שעות של אש, עישון וסבלנות, הוא פוגש רק באירוע.',
    solution:
      'הצתה בלחיצה, חמש תחנות ביום אחד ששורפות זו את זו, סטייק שנפרס בגלילה, תפריט קצר עם צילום שנגרר אחרי העכבר, ומחשבון שבו גוררים גחלים ומקבלים ק״ג בשר, צוות והערכת מחיר.',
    thinking:
      'האש היא גם הסיפור וגם המנגנון: היא פותחת את האתר, מעבירה בין התמונות ומודדת כמויות. כתב כבד וקצר, כמו צעקה מהמטבח.',
    layout: 'wide',
    accent: 'tangerine',
    media: {
      desktop: { embed: '/prototypes/gachelet/index.html?embed=1', title: 'גחלת: האתר' },
      mobile: { embed: '/prototypes/gachelet/index.html?embed=1', title: 'גחלת במובייל' },
    },
  },
  {
    slug: 'zigug',
    status: 'published',
    concept: true,
    name: 'זיגוג',
    sector: 'חנות ואתר תדמית · קונדיטוריה לעוגות ויטרינה',
    summary:
      'חלון ראווה מלא אדים, והשם כתוב בו באצבע. מנגבים עם העכבר ומגלים עוגה. בהמשך זיגוג פטל נשפך על המסך, מגש עוגות מסתובב בגלילה, ופרוסה נפתחת לשכבות.',
    url: '/prototypes/zigug/index.html',
    disciplines: ['Brand Experience', 'E-commerce', 'UI', 'Creative Dev'],
    challenge:
      'עוגת ויטרינה נקנית בעיניים, דרך זכוכית. באתר רגיל היא הופכת לתמונה קטנה ליד מחיר, והרגע שבו נצמדים לחלון הולך לאיבוד.',
    solution:
      'זגוגית מאודה שאפשר לנגב, זיגוג שנוזל בגלילה, ויטרינה תלת־ממדית של עשר עוגות עם השתקפות, פרוסה שמתפרקת לשכבות, וקופסה של ארבע, שש או תשע שממלאים, סוגרים ומזמינים.',
    thinking:
      'זיגוג הוא גם הזכוכית וגם הציפוי המבריק, ולכן כל אפקט באתר שייך לאחד מהם. צבעי הפטל והפיסטוק נדגמו מהעוגות עצמן.',
    layout: 'wide',
    accent: 'indigo',
    media: {
      desktop: { embed: '/prototypes/zigug/index.html?embed=1', title: 'זיגוג: האתר' },
      mobile: { embed: '/prototypes/zigug/index.html?embed=1', title: 'זיגוג במובייל' },
    },
  },
  {
    slug: 'classa',
    status: 'published',
    concept: true,
    name: 'CLASSA',
    sector: 'זהות מותגית ואתר · סטודיו לעיצוב ותקשורת חזותית',
    summary:
      'זהות מותגית ואתר לסטודיו לעיצוב, שבנויים משש צורות: כל אות בלוגו היא צורה אחרת, ויחד הן כיתה אחת. באתר הלוגו מתכנס מול העיניים, ומשם השפה עוברת לאפליקציה, לרשתות, לשלט בכניסה ולסרטון תדמית של 45 שניות.',
    href: '/prototypes/classa/index.html',
    url: '/prototypes/classa-site/index.html',
    disciplines: ['Brand Identity', 'Logo Design', 'Web Design', 'Motion'],
    challenge:
      'סטודיו שבו כמה מעצבים עובדים יחד צריך שם וזהות שיגידו שני דברים בבת אחת: שזו קבוצה של אנשים יצירתיים, ושהעבודה ברמה הגבוהה ביותר. בשוק מלא בלוגואים של טקסט נקי, קשה להיזכר בסטודיו אחד מתוך רבים.',
    solution:
      'השם CLASSA מחבר כיתה ו־Class A. כל אות בלוגו נבנתה מצורה גיאומטרית אחרת, וה־A הצהובה היא גם ציון וגם גג משותף. המערכת כוללת לוגו אופקי וגרסה מרובעת, אייקון, פלטה של שחור, צהוב ונייר, טיפוגרפיה ב־Rubik, באנר מונפש, סרטון תדמית והדמיות על כל מסך ובחלל הסטודיו.',
    thinking:
      'הצורות הן גם הלוגו וגם השפה כולה: הן מתפרקות לאריחים, לפוסטים, לאייקונים ולתנועה, כך שכל תוצר מזוהה גם בלי השם. צבע אחד חזק לצד שחור מבטיח שהזהות עובדת בכל גודל, מסמל על שעון חכם ועד קיר במשרד.',
    layout: 'wide',
    accent: 'lime',
    media: {
      desktop: { embed: '/prototypes/classa-site/index.html?embed=1', title: 'CLASSA: אתר הסטודיו' },
      mobile: { embed: '/prototypes/classa-site/index.html?embed=1', title: 'CLASSA: אתר הסטודיו במובייל' },
    },
  },
  {
    slug: 'kav',
    status: 'published',
    concept: true,
    name: 'KAV',
    sector: 'אתר תדמית · בית שעונים ירושלמי',
    summary:
      'אתר תדמית לבית שעונים ירושלמי: גלריה של שעוני יוקרה אמיתיים מ־Rolex, Omega ו־Breitling. בהירו לוח השעון נפתח למסך מלא בגלילה, הגלריה נגללת לרוחב, וכרטיסי המותגים נערמים זה על זה עד לקביעת ביקור בבוטיק.',
    href: '/work/kav',
    disciplines: ['Brand Experience', 'UX', 'UI', 'Creative Dev'],
    challenge:
      'בית שעונים עצמאי לא ינצח את Rolex ו־Omega בקטלוג. הוא צריך אתר שמרגיש כמו הבוטיק עצמו, ובמוצר במחיר כזה המכירה קורית בפגישה, ולכן האתר צריך להביא את המבקר לביקור.',
    solution:
      'חוויית גלילה אחת: לוח שעון שנפתח למסך מלא, גלריה אופקית נעוצה של 13 שעונים, תקריב שמתרחב, כרטיסי מותגים נערמים, קו זמן של הסדנה וטופס קביעת ביקור.',
    thinking:
      'צילום אמיתי וגלילה צמודה עובדים יחד: כל גלילה מקרבת את השעון, עד שהוא ממלא את המסך. רקע כהה, Google Sans ושקט טיפוגרפי משדרים יוקרה.',
    layout: 'wide',
    accent: 'brass',
    media: {
      desktop: { embed: '/prototypes/kav/index.html?embed=1', title: 'KAV: אתר התדמית' },
      mobile: { embed: '/prototypes/kav/index.html?embed=1', title: 'KAV במובייל' },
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
