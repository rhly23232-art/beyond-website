/**
 * Case studies — the full process behind each portfolio project.
 *
 * These are CONCEPT projects (self-initiated, no real client). Research is
 * desk research and competitive analysis; user assumptions are labelled as
 * hypotheses and are tested in the validation plan. Metrics are TARGETS, not
 * results. Nothing here claims a client, a testimonial or a measured outcome.
 */

export type Wire = { s: number; h: number; k: WireKind; label?: string };
export type WireKind =
  | 'nav'
  | 'hero'
  | 'title'
  | 'text'
  | 'btn'
  | 'img'
  | 'card'
  | 'input'
  | 'chart'
  | 'map'
  | 'list'
  | 'side'
  | 'tab'
  | 'chip'
  | 'kpi'
  | 'circle'
  | 'space';

export type CaseScreen = {
  title: string;
  desc: string;
  src: string;
  kind: 'desktop' | 'mobile';
};

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  nameLatin: string;
  type: string;
  sector: string;
  tagline: string;
  summary: string;
  accent: string;
  accentSoft: string;
  meta: { label: string; value: string }[];
  disciplines: string[];
  prototype: { src: string; preview: string; kind: 'desktop' | 'mobile'; label: string };
  overview: {
    brief: string;
    challenge: string;
    goal: string;
    role: string;
    constraints: string[];
  };
  research: {
    intro: string;
    methods: { t: string; d: string }[];
    matrix: { cols: string[]; rows: { label: string; vals: (0 | 1 | 2)[] }[] };
    insights: { t: string; d: string }[];
  };
  personas: {
    initials: string;
    name: string;
    role: string;
    quote: string;
    goals: string[];
    pains: string[];
    tag: string;
  }[];
  journey: {
    title: string;
    stages: { name: string; doing: string; feel: number; pain: string; opp: string }[];
  };
  hmw: string[];
  metrics: { value: string; label: string; note: string }[];
  ia: { root: string; children: { label: string; items: string[] }[] };
  flow: {
    title: string;
    main: string[];
    decisionAfter: number;
    decision: string;
    yes: string;
    no: string[];
  };
  wireframes: { title: string; note: string; device: 'desktop' | 'mobile'; rows: Wire[][] }[];
  decisions: { title: string; before: string; after: string; why: string }[];
  system: {
    colors: { name: string; hex: string; use: string; dark?: boolean }[];
    type: { display: string; body: string; displayFamily: string; sample: string; scale: { name: string; size: string; weight: string }[] };
    principles: { t: string; d: string }[];
    components: string[];
    motion: string;
  };
  screens: CaseScreen[];
  build: { stack: string[]; a11y: string[]; perf: string[]; production: string };
  business?: { t: string; d: string }[];
  validation: { method: string; tasks: { t: string; metric: string }[]; criteria: string[] };
  reflection: { learned: string[]; next: string[] };
};

const P = '/prototypes';

export const cases: CaseStudy[] = [
  /* ====================================================================== */
  /* 01 — KAV: brand site                                                   */
  /* ====================================================================== */
  {
    slug: 'kav',
    index: '01',
    name: 'KAV',
    nameLatin: 'KAV Horology',
    type: 'אתר תדמית',
    sector: 'יוקרה · מלאכת יד',
    tagline: 'אתר תדמית שמוכר זמן, ולא רק שעונים. ארבע מאות שעות של עבודת יד, בגלילה אחת.',
    summary:
      'אתר תדמית לסדנת שעונים מכניים בירושלים, בלי אף צילום. השעון באתר מצויר בקוד ומראה את השעה האמיתית בירושלים. בגלילה המנגנון מתפרק לשכבות, ומגדיר דגמים אינטראקטיבי מוביל לקביעת ביקור בסדנה.',
    accent: '#C9A465',
    accentSoft: 'rgba(201,164,101,.14)',
    meta: [
      { label: 'סוג', value: 'אתר תדמית · One-page' },
      { label: 'התפקיד שלי', value: 'אסטרטגיה, UX, UI, פיתוח קריאייטיב' },
      { label: 'משך', value: '6 שבועות · קונספט' },
      { label: 'כלים', value: 'Figma · HTML/CSS/JS · SVG גנרטיבי · Claude' },
    ],
    disciplines: ['Brand Experience', 'UX', 'UI', 'Creative Dev'],
    prototype: {
      src: `${P}/kav/index.html`,
      preview: `${P}/kav/index.html?embed=1`,
      kind: 'desktop',
      label: 'אתר חי',
    },
    overview: {
      brief:
        'סדנה קטנה שמייצרת 30 שעונים בשנה צריכה להיראות ברשת כמו בית שעונים ותיק, בלי תקציב צילום ובלי לאבד את האינטימיות של עבודת יד.',
      challenge:
        'מותגי שעונים עצמאיים מתחרים מול ענקיות שמשקיעות מיליונים בצילום ובקמפיינים. מוצר במחיר של ₪15,000–45,000 לא נקנה בקליק. ההחלטה נעשית בפגישה, אחרי שנבנה אמון. האתר צריך לעשות את חצי הדרך: להעביר תחושה של חומר, דיוק וזמן, ולהביא את המבקר לסדנה.',
      goal: 'להפוך ביקור באתר לקביעת ביקור בסדנה. כל החלטה בפרויקט נמדדת מול השאלה: האם היא מקרבת את המבקר לפגישה?',
      role: 'אסטרטגיית מותג דיגיטלית, אפיון חוויה, עיצוב ממשק ופיתוח מלא של אב הטיפוס, כולל מנוע השעון הגנרטיבי.',
      constraints: [
        'בלי צילומים. כל הוויזואליה נבנית בקוד, וכך היא קלה, חדה בכל רזולוציה ומתאימה גם לגלישה מסוננת.',
        'עברית מלאה (RTL) לצד מונחים טכניים באנגלית.',
        'מובייל קודם, כי זה המכשיר שממנו מגיעה רוב התנועה למותגי לייף-סטייל.',
        'נגישות ברמת AA ומתג להפחתת תנועה, למרות אתר עשיר באנימציה.',
      ],
    },
    research: {
      intro:
        'המחקר בפרויקט קונספט הוא מחקר שולחני: ניתוח מתחרים, סקירה היוריסטית ומיפוי מסע לקוח יוקרה. ההנחות על המשתמשים מנוסחות כהשערות, ונבדקות בתוכנית הוולידציה שבסוף העמוד.',
      methods: [
        { t: 'ניתוח מתחרים', d: '12 אתרים של בתי שעונים בינלאומיים, מותגים עצמאיים וקמעונאים מקומיים, לפי 6 קריטריונים.' },
        { t: 'סקירה היוריסטית', d: 'בדיקת שמישות לפי 10 העקרונות של נילסן, עם דגש על מובייל וטפסי פנייה.' },
        { t: 'מיפוי מסע יוקרה', d: 'איך נקנה מוצר יקר ורגשי: מגילוי, דרך בניית אמון, ועד פגישה.' },
        { t: 'מודבורד ושפה', d: 'חומרים, טיפוגרפיה ותנועה מעולם השענות, האדריכלות הירושלמית ועיצוב העריכה.' },
      ],
      matrix: {
        cols: ['בתי שעונים בינלאומיים', 'מותגים עצמאיים', 'קמעונאים מקומיים', 'KAV'],
        rows: [
          { label: 'סיפור המלאכה', vals: [2, 1, 0, 2] },
          { label: 'הצגת המנגנון', vals: [1, 1, 0, 2] },
          { label: 'התאמה אישית', vals: [1, 0, 0, 2] },
          { label: 'מסלול לפגישה', vals: [1, 1, 1, 2] },
          { label: 'עברית ו-RTL', vals: [0, 0, 2, 2] },
          { label: 'ביצועים במובייל', vals: [0, 1, 1, 2] },
        ],
      },
      insights: [
        { t: 'יוקרה היא שקט', d: 'האתרים החזקים בקטגוריה משתמשים בהרבה מרחב, במעט מילים ובתנועה איטית. עומס מסמן זול.' },
        { t: 'המנגנון הוא הכוכב', d: 'חובבי שעונים מתעניינים במה שמתחת ללוח, אבל רוב האתרים מציגים את המנגנון בתמונה סטטית אחת.' },
        { t: 'המכירה קורית בחדר', d: 'בטווח המחירים הזה, האתר לא סוגר עסקה. הוא צריך להוביל לפגישה, ולכן קביעת ביקור היא ה-CTA הראשי.' },
        { t: 'השעון יודע מה השעה', d: 'הזדמנות שאין לתמונה: שעון באתר יכול להראות את השעה האמיתית. אלמנט חי, אישי ובלתי צפוי.' },
      ],
    },
    personas: [
      {
        initials: 'י״ב',
        name: 'יוסף ב.',
        role: '46 · עורך דין · אספן מתחיל',
        tag: 'פרסונה ראשית · השערה',
        quote: '״בסכום כזה אני רוצה להחזיק את השעון ביד ולדבר עם מי שבנה אותו.״',
        goals: ['להבין במה השעון שונה ממותג מוכר', 'לראות את המנגנון ואת רמת הגימור', 'לקבוע פגישה בלי התחייבות'],
        pains: ['אתרי יוקרה כבדים ומסורבלים בנייד', 'מחירים שמוסתרים עד הרגע האחרון', 'טפסי ״צור קשר״ שלא מקבלים מענה'],
      },
      {
        initials: 'א״ל',
        name: 'אברהם ל.',
        role: '34 · מנהל מוצר · מחפש מתנה',
        tag: 'פרסונה משנית · השערה',
        quote: '״אני רוצה מתנה שאי אפשר לקנות בחנות. משהו עם שם וסיפור.״',
        goals: ['מתנה אישית ומשמעותית לאביו', 'חריטה עם משפט משפחתי', 'לדעת כמה זמן לוקח הייצור'],
        pains: ['לא מבין במונחים טכניים', 'חושש לבחור לבד תצורה ״לא נכונה״', 'צריך לדעת את המחיר מראש'],
      },
    ],
    journey: {
      title: 'מסע הלקוח: מגילוי ועד ביקור בסדנה',
      stages: [
        { name: 'גילוי', doing: 'רואה המלצה או מודעה ונכנס מהנייד', feel: 0, pain: 'סקרנות, אבל גם חשדנות כלפי מותג לא מוכר', opp: 'רושם ראשון שקט ובטוח, ושעון חי בשנייה הראשונה' },
        { name: 'התרשמות', doing: 'גולל ומגלה שהשעון מראה את השעה בירושלים', feel: 1, pain: 'לא ברור עדיין מה מיוחד בשעון', opp: 'פירוק המנגנון כסיפור בגלילה' },
        { name: 'העמקה', doing: 'קורא על 172 החלקים ועל 400 שעות העבודה', feel: 2, pain: 'מידע טכני עלול להיות יבש', opp: 'כל נתון מוצג בהקשר של חלק ממשי במנגנון' },
        { name: 'התאמה', doing: 'מרכיב שעון במגדיר ורואה מחיר', feel: 1, pain: 'החשש מבחירה שגויה', opp: 'תצוגה חיה, מחיר שקוף וחריטה על המכסה' },
        { name: 'החלטה', doing: 'שוקל אם לפנות', feel: -1, pain: 'פחד מהתחייבות ומלחץ מכירה', opp: '״ביקור לא מחייב״ ובחירת שעה מיידית' },
        { name: 'ביקור', doing: 'מגיע לסדנה ופוגש את השען', feel: 2, pain: 'הפער בין האתר למציאות', opp: 'הבטחה עקבית: אותו שקט, אותו דיוק' },
      ],
    },
    hmw: [
      'איך נעביר תחושה של מלאכת יד בלי צילום אחד?',
      'איך נהפוך מידע טכני כמו ״172 חלקים״ לחוויה ולא לטבלה?',
      'איך נוביל להחלטה על פגישה, ולא על רכישה?',
    ],
    metrics: [
      { value: '2.5%', label: 'קביעת ביקור', note: 'יעד: שיעור המבקרים שקובעים ביקור בסדנה' },
      { value: '2:30', label: 'זמן שהייה', note: 'יעד: זמן ממוצע בעמוד, מדד למעורבות' },
      { value: '40%', label: 'הגעה למנגנון', note: 'יעד: מבקרים שמגיעים לפירוק המנגנון' },
      { value: '< 2.5s', label: 'LCP במובייל', note: 'יעד ביצועים, אפשרי כי אין תמונות' },
    ],
    ia: {
      root: 'דף הבית · מסע גלילה',
      children: [
        { label: 'פתיחה', items: ['שעון חי', 'הבטחת המותג', 'מעבר לקולקציה'] },
        { label: 'המנגנון', items: ['פירוק ל-6 שכבות', 'נתונים טכניים'] },
        { label: 'הקולקציה', items: ['חומה', 'לילה', 'שנהב'] },
        { label: 'התאמה אישית', items: ['תיבה, לוח, רצועה', 'חריטה', 'מחיר חי'] },
        { label: 'המלאכה והסדנה', items: ['5 שלבים', 'כתובת ושעות'] },
        { label: 'קביעת ביקור', items: ['תאריך', 'שעה', 'אישור'] },
      ],
    },
    flow: {
      title: 'זרימה ראשית: מנחיתה לביקור',
      main: ['נחיתה', 'צפייה במנגנון', 'בחירת דגם', 'התאמה אישית'],
      decisionAfter: 3,
      decision: 'מוכן לפגישה?',
      yes: 'תאריך ושעה ← אישור ביקור',
      no: ['שמירת התצורה', 'הרשמה לעדכונים'],
    },
    wireframes: [
      {
        title: 'פתיחה',
        note: 'שעון אחד גדול במקום קרוסלה. הכותרת בשלוש מילים, ושני CTA בלבד.',
        device: 'desktop',
        rows: [
          [{ s: 12, h: 1, k: 'nav' }],
          [{ s: 6, h: 2, k: 'title' }, { s: 6, h: 6, k: 'circle' }],
          [{ s: 5, h: 1, k: 'text' }],
          [{ s: 2, h: 1, k: 'btn' }, { s: 2, h: 1, k: 'btn' }],
        ],
      },
      {
        title: 'המנגנון',
        note: 'אזור נעוץ: טקסט, שכבות ותוויות. הגלילה מפעילה את הפירוק.',
        device: 'desktop',
        rows: [
          [{ s: 4, h: 3, k: 'text' }, { s: 4, h: 5, k: 'circle' }, { s: 4, h: 5, k: 'list' }],
          [{ s: 12, h: 1, k: 'kpi' }],
        ],
      },
      {
        title: 'מגדיר',
        note: 'התצוגה נעוצה ליד הבחירות, ובסוף יש מחיר חי וכפתור שמירה.',
        device: 'desktop',
        rows: [
          [{ s: 6, h: 6, k: 'img' }, { s: 6, h: 1, k: 'chip' }],
          [{ s: 6, h: 0, k: 'space' }, { s: 6, h: 1, k: 'chip' }],
          [{ s: 6, h: 0, k: 'space' }, { s: 6, h: 1, k: 'input' }],
          [{ s: 6, h: 0, k: 'space' }, { s: 4, h: 1, k: 'title' }, { s: 2, h: 1, k: 'btn' }],
        ],
      },
      {
        title: 'פתיחה במובייל',
        note: 'השעון מעל הכותרת, ומיד אחריו ה-CTA בטווח האגודל.',
        device: 'mobile',
        rows: [[{ s: 12, h: 1, k: 'nav' }], [{ s: 12, h: 5, k: 'circle' }], [{ s: 12, h: 2, k: 'title' }], [{ s: 12, h: 1, k: 'text' }], [{ s: 12, h: 1, k: 'btn' }]],
      },
    ],
    decisions: [
      { title: 'מסך הפתיחה', before: 'קרוסלה של שלושה דגמים עם צילומי סטודיו', after: 'שעון חי אחד שמראה את השעה בירושלים', why: 'קרוסלה מפזרת קשב, ובלי צילום היא נראית ריקה. שעון חי יוצר רגע של ״וואו״ ומשמעות: הזמן הוא המוצר.' },
      { title: 'הצגת המנגנון', before: 'שרטוט טכני עם תוויות מסביב', after: 'פירוק תלת-ממדי של 6 שכבות שמונע בגלילה', why: 'גלילה היא ציר זמן. כשהמבקר ״מפרק״ בעצמו, המידע הטכני הופך לחוויה שזוכרים.' },
      { title: 'קריאה לפעולה', before: 'טופס ״צור קשר״ כללי', after: 'לוח זמנים עם שעות פנויות לבחירה מיידית', why: 'שאלה פתוחה דוחה החלטה. בחירת שעה קונקרטית מורידה חיכוך והופכת עניין למחויבות.' },
    ],
    system: {
      colors: [
        { name: 'Onyx', hex: '#0D0C0A', use: 'רקע ראשי', dark: true },
        { name: 'Umber', hex: '#16130F', use: 'משטחים', dark: true },
        { name: 'Brass', hex: '#C9A465', use: 'אקסנט ופעולות' },
        { name: 'Brass Light', hex: '#E7CD94', use: 'הדגשות' },
        { name: 'Jerusalem Stone', hex: '#D9CBB0', use: 'אזור המגדיר' },
        { name: 'Ivory', hex: '#F2ECE0', use: 'טקסט' },
      ],
      type: {
        display: 'Frank Ruhl Libre',
        body: 'Heebo',
        displayFamily: '"Frank Ruhl Libre", Georgia, serif',
        sample: 'הזמן נבנה ביד.',
        scale: [
          { name: 'Display', size: '128 / 0.92', weight: 'Light 300' },
          { name: 'H2', size: '80 / 1.0', weight: 'Light 300' },
          { name: 'Lead', size: '18 / 1.7', weight: 'Light 300' },
          { name: 'Body', size: '17 / 1.7', weight: 'Light 300' },
        ],
      },
      principles: [
        { t: 'שקט', d: 'מרחב נדיב, מעט מילים ופעולה אחת בכל אזור.' },
        { t: 'דיוק', d: 'קווים של פיקסל אחד וגריד של 12 עמודות. כל רווח מכוון.' },
        { t: 'חומר', d: 'פליז, אבן ופלדה, כולם מצוירים בגרדיאנטים בקוד ולא בתמונות.' },
        { t: 'קצב', d: 'תנועה איטית ורכה, 1.2–1.4 שניות. יוקרה לא ממהרת.' },
      ],
      components: ['כפתור מסגרת עם מילוי עולה', 'שעון גנרטיבי (4 לוחות × 3 תיבות × 3 רצועות)', 'בורר חומרים (Swatch)', 'לוח שנה עם שעות פנויות', 'כותרת פרק ממוספרת'],
      motion: 'cubic-bezier(.16,1,.3,1) · 1.2s–1.4s · מחוג שניות ב-8 פעימות לשנייה, כמו מנגנון מכני אמיתי (4Hz)',
    },
    screens: [
      { title: 'פתיחה', desc: 'שעון ״חומה״ חי, עם ספרות עבריות ושעון ירושלים בתפריט.', src: `${P}/kav/index.html?embed=1`, kind: 'desktop' },
      { title: 'פירוק המנגנון', desc: 'שש שכבות נפרדות בגלילה. גלגלי השיניים מסתובבים, וגלגל האיזון פועם.', src: `${P}/kav/index.html?embed=1&at=movement&p=0.62`, kind: 'desktop' },
      { title: 'הקולקציה', desc: 'שלושה דגמים מאותו מנוע גנרטיבי, כל אחד עם שפה משלו.', src: `${P}/kav/index.html?embed=1&at=collection`, kind: 'desktop' },
      { title: 'מגדיר הדגמים', desc: 'תיבה, לוח ורצועה, מחיר שמתעדכן בזמן אמת וחריטה על המכסה האחורי.', src: `${P}/kav/index.html?embed=1&at=configure`, kind: 'desktop' },
      { title: 'קביעת ביקור', desc: 'לוח שנה ושעות פנויות, ולידציה נגישה ואישור מונפש.', src: `${P}/kav/index.html?embed=1&at=visit`, kind: 'desktop' },
      { title: 'מובייל', desc: 'אותה חוויה, בקומפוזיציה אנכית שמותאמת לאגודל.', src: `${P}/kav/index.html?embed=1`, kind: 'mobile' },
    ],
    build: {
      stack: ['HTML, CSS ו-JavaScript נקי, בלי ספריות', 'SVG גנרטיבי: גיליוש (רוזטות פולריות) וגלגלי שיניים מחושבים', 'Intl.DateTimeFormat לשעון ירושלים', 'CSS 3D לפירוק המנגנון', 'IntersectionObserver לחשיפות'],
      a11y: ['מתאר טקסטואלי לשעון (role="img")', 'לוח שנה עם aria-pressed ותוויות מלאות', 'שגיאות טופס ב-aria-live', 'כיבוד prefers-reduced-motion', 'ניגודיות AA לכל טקסט'],
      perf: ['אפס תמונות: כל הוויזואליה וקטורית', 'גופנים מקומיים בחלוקה לעברית ולטינית', 'אנימציות על transform ו-opacity בלבד', 'עדכון השעון ב-requestAnimationFrame'],
      production:
        'בשלב הבא: CMS לניהול דגמים ומחירים, חיבור היומן ל-Google Calendar ולמערכת CRM, וגרסה באנגלית ללקוחות מחו״ל.',
    },
    validation: {
      method: 'בדיקת שמישות מודרטת מרחוק עם 5 משתתפים מקהל היעד, בנייד ובמחשב.',
      tasks: [
        { t: 'מצאו כמה שעות רזרבת כוח יש לשעון', metric: 'הצלחה תוך פחות מ-30 שניות' },
        { t: 'הרכיבו שעון בזהב אדום עם לוח ״לילה״ ובדקו את המחיר', metric: 'הצלחה בלי עזרה' },
        { t: 'קבעו ביקור ביום חמישי הקרוב בערב', metric: 'פחות מ-60 שניות, 0 שגיאות טופס' },
      ],
      criteria: ['ציון SUS של 80 ומעלה', 'לפחות 4 מתוך 5 מתארים את המותג במילים ״יוקרתי״ או ״אמין״', '90% הצלחה במשימות'],
    },
    reflection: {
      learned: [
        'המגבלה הפכה לרעיון. ״בלי צילומים״ הוביל לשעון החי, שהוא הרגע הכי זכיר באתר.',
        'תנועה איטית משדרת יוקרה יותר מכל אפקט מהיר.',
        'פיתוח קריאייטיב ועיצוב צריכים להיעשות יחד, כי חלק מההחלטות נולדו רק בקוד.',
      ],
      next: ['בדיקות שמישות לפי התוכנית', 'עמוד ייעודי לכל דגם', 'גרסה באנגלית', 'חיבור היומן למערכת אמיתית'],
    },
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
