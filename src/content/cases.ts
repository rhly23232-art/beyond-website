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
    sector: 'יוקרה · שעונים',
    tagline: 'אתר תדמית לבית שעונים, שבו כל גלילה מקרבת את השעון: מלוח קטן בתוך עיגול ועד צילום שממלא את המסך.',
    summary:
      'אתר תדמית לבית שעונים ירושלמי, עם צילומים אמיתיים של Rolex, Omega ו־Breitling. בהירו לוח השעון נפתח למסך מלא בגלילה, הגלריה נגללת לרוחב, וכרטיסי המותגים נערמים זה על זה עד לקביעת ביקור בבוטיק.',
    accent: '#D8BF8A',
    accentSoft: 'rgba(216,191,138,.14)',
    meta: [
      { label: 'סוג', value: 'אתר תדמית · One-page' },
      { label: 'התפקיד שלי', value: 'אסטרטגיה, UX, UI, פיתוח קריאייטיב' },
      { label: 'משך', value: '6 שבועות · קונספט' },
      { label: 'כלים', value: 'Figma · HTML/CSS/JS · Scroll motion · Claude' },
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
        'בית שעונים ירושלמי, עם גלריה של שעוני יוקרה מאומתים וסדנת שירות, צריך אתר שמרגיש כמו הבוטיק עצמו: שקט ומדויק, ושהשעונים בו נראים כמעט מוחשיים.',
      challenge:
        'המותגים עצמם, כמו Rolex ו־Omega, משקיעים מיליונים באתרים ובצילום. בית שעונים עצמאי לא ינצח אותם בקטלוג, אבל הוא יכול להציע מה שאין להם: יד שבודקת כל שעון, ואדם שאפשר לדבר איתו. שעון יוקרה לא נקנה בקליק. ההחלטה נעשית בבוטיק, אחרי שנבנה אמון. האתר צריך לעשות את חצי הדרך: להעביר תחושה של חומר, דיוק ואמינות, ולהביא את המבקר לביקור.',
      goal: 'להפוך ביקור באתר לקביעת ביקור בבוטיק. כל החלטה בפרויקט נמדדת מול השאלה: האם היא מקרבת את המבקר לפגישה?',
      role: 'אסטרטגיית מותג דיגיטלית, אפיון חוויה, עיצוב ממשק ופיתוח מלא של אב הטיפוס, כולל מנוע הגלילה.',
      constraints: [
        'צילומי מוצר אמיתיים בלבד, בלי אנשים, דחוסים ל־WebP: כל 13 השעונים שוקלים יחד כ־1.2MB.',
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
          { label: 'צילום ותקריב', vals: [1, 1, 0, 2] },
          { label: 'שקיפות בבדיקה', vals: [1, 0, 0, 2] },
          { label: 'מסלול לפגישה', vals: [1, 1, 1, 2] },
          { label: 'עברית ו-RTL', vals: [0, 0, 2, 2] },
          { label: 'ביצועים במובייל', vals: [0, 1, 1, 2] },
        ],
      },
      insights: [
        { t: 'יוקרה היא שקט', d: 'האתרים החזקים בקטגוריה משתמשים בהרבה מרחב, במעט מילים ובתנועה איטית. עומס מסמן זול.' },
        { t: 'הלוח הוא הכוכב', d: 'אספנים מזהים שעון לפי הלוח, אבל רוב אתרי הקמעונאים מציגים אותו בתמונה קטנה בתוך גריד של קטלוג.' },
        { t: 'המכירה קורית בחדר', d: 'בטווח המחירים הזה, האתר לא סוגר עסקה. הוא צריך להוביל לפגישה, ולכן קביעת ביקור היא ה-CTA הראשי.' },
        { t: 'אמון לפני מחיר', d: 'בשוק של שעוני יוקרה החשש הגדול הוא מזיוף. מי שמראה איך הוא בודק כל שעון מרוויח אמון עוד לפני שמדברים על מחיר.' },
      ],
    },
    personas: [
      {
        initials: 'י״ב',
        name: 'יוסף ב.',
        role: '46 · עורך דין · אספן מתחיל',
        tag: 'פרסונה ראשית · השערה',
        quote: '״בסכום כזה אני רוצה להחזיק את השעון ביד ולדבר עם מי שבדק אותו.״',
        goals: ['לדעת שהשעון מקורי ובמצב שמתואר', 'לראות את השעון מקרוב, בפרטים הקטנים', 'לקבוע פגישה בלי התחייבות'],
        pains: ['אתרי יוקרה כבדים ומסורבלים בנייד', 'מחירים שמוסתרים עד הרגע האחרון', 'טפסי ״צור קשר״ שלא מקבלים מענה'],
      },
      {
        initials: 'א״ל',
        name: 'אברהם ל.',
        role: '34 · מנהל מוצר · מחפש מתנה',
        tag: 'פרסונה משנית · השערה',
        quote: '״אני רוצה מתנה שאי אפשר לקנות בחנות. משהו עם שם וסיפור.״',
        goals: ['מתנה אישית ומשמעותית לאביו', 'דגם קלאסי שיחזיק עשרות שנים', 'להבין את ההבדל בין הדגמים'],
        pains: ['לא מבין במונחים טכניים', 'חושש לבחור לבד דגם ״לא נכון״', 'צריך לדעת את המחיר מראש'],
      },
    ],
    journey: {
      title: 'מסע הלקוח: מגילוי ועד ביקור בבוטיק',
      stages: [
        { name: 'גילוי', doing: 'רואה המלצה או מודעה ונכנס מהנייד', feel: 0, pain: 'סקרנות, אבל גם חשדנות כלפי מותג לא מוכר', opp: 'רושם ראשון שקט ובטוח, ושעון אמיתי בשנייה הראשונה' },
        { name: 'התרשמות', doing: 'גולל ורואה את לוח השעון נפתח למסך מלא', feel: 1, pain: 'לא ברור עדיין במה הבוטיק שונה מאתר מכירות', opp: 'גלריה שנגללת לרוחב, שעון אחד בכל רגע' },
        { name: 'העמקה', doing: 'עובר על הגלריה ועל שלבי הבדיקה בסדנה', feel: 2, pain: 'מידע טכני עלול להיות יבש', opp: 'שלבי הבדיקה בסדנה מוצגים כקו זמן' },
        { name: 'התאמה', doing: 'משווה בין דגמים ובין מותגים', feel: 1, pain: 'החשש מבחירה שגויה', opp: 'כרטיס לכל מותג, עם ההיסטוריה והדגמים שבגלריה' },
        { name: 'החלטה', doing: 'שוקל אם לפנות', feel: -1, pain: 'פחד מהתחייבות ומלחץ מכירה', opp: '״ביקור לא מחייב״ ובחירת תאריך מיידית' },
        { name: 'ביקור', doing: 'מגיע לבוטיק ומחזיק את השעון ביד', feel: 2, pain: 'הפער בין האתר למציאות', opp: 'הבטחה עקבית: אותו שקט, אותו דיוק' },
      ],
    },
    hmw: [
      'איך נגרום לשעון בצילום להרגיש כמו שעון ביד?',
      'איך נהפוך גלריה של 13 שעונים לחוויה ולא לקטלוג?',
      'איך נוביל להחלטה על פגישה, ולא על רכישה?',
    ],
    metrics: [
      { value: '2.5%', label: 'קביעת ביקור', note: 'יעד: שיעור המבקרים שקובעים ביקור בבוטיק' },
      { value: '2:30', label: 'זמן שהייה', note: 'יעד: זמן ממוצע בעמוד, מדד למעורבות' },
      { value: '40%', label: 'סוף הגלריה', note: 'יעד: מבקרים שמגיעים לסוף הגלריה' },
      { value: '< 2.5s', label: 'LCP במובייל', note: 'יעד ביצועים, עם WebP וטעינה עצלה' },
    ],
    ia: {
      root: 'דף הבית · מסע גלילה',
      children: [
        { label: 'פתיחה', items: ['לוח בתוך עיגול', 'הבטחת המותג', 'מעבר לגלריה'] },
        { label: 'הגלריה', items: ['גלילה לרוחב', '13 שעונים'] },
        { label: 'תקריב ומותגים', items: ['Deepsea, 3,900 מ׳', '4 בתי שעונים', 'היסטוריה ודגמים'] },
        { label: 'הסדנה', items: ['5 שלבי טיפול', 'קו זמן בגלילה', '24 חודשי אחריות'] },
        { label: 'ההתחייבות', items: ['בדיקה כפולה', 'מחיר פתוח'] },
        { label: 'קביעת ביקור', items: ['תאריך', 'מטרה ומותג', 'אישור'] },
      ],
    },
    flow: {
      title: 'זרימה ראשית: מנחיתה לביקור',
      main: ['נחיתה', 'גלילה בגלריה', 'תקריב ומותגים', 'הסדנה והבדיקה'],
      decisionAfter: 3,
      decision: 'מוכן לפגישה?',
      yes: 'תאריך ושעה ← אישור ביקור',
      no: ['חזרה לגלריה', 'הרשמה לעדכונים'],
    },
    wireframes: [
      {
        title: 'פתיחה',
        note: 'שעון אחד בתוך עיגול במקום קרוסלה. כותרת בשתי מילים, ושני CTA בלבד.',
        device: 'desktop',
        rows: [
          [{ s: 12, h: 1, k: 'nav' }],
          [{ s: 6, h: 2, k: 'title' }, { s: 6, h: 6, k: 'circle' }],
          [{ s: 5, h: 1, k: 'text' }],
          [{ s: 2, h: 1, k: 'btn' }, { s: 2, h: 1, k: 'btn' }],
        ],
      },
      {
        title: 'הגלריה',
        note: 'אזור נעוץ: כותרת, מונה ופס התקדמות. הגלילה האנכית מזיזה את השעונים לרוחב.',
        device: 'desktop',
        rows: [
          [{ s: 4, h: 3, k: 'text' }, { s: 4, h: 5, k: 'circle' }, { s: 4, h: 5, k: 'list' }],
          [{ s: 12, h: 1, k: 'kpi' }],
        ],
      },
      {
        title: 'המותגים',
        note: 'כרטיס מלא לכל מותג, וכל כרטיס חדש נערם מעל הקודם.',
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
      { title: 'מסך הפתיחה', before: 'קרוסלה של כמה שעונים במקביל', after: 'שעון אחד בתוך עיגול, שנפתח למסך מלא בגלילה', why: 'קרוסלה מפזרת קשב. שעון אחד שנפתח לאט יוצר רגע של ״וואו״, וטבעת הדקות סביבו מראה את השעה האמיתית בירושלים.' },
      { title: 'הצגת הגלריה', before: 'גריד של 13 כרטיסים', after: 'מסלול אופקי נעוץ שמונע בגלילה', why: 'גריד הופך את השעונים לרשימה. מסלול אופקי מציג שעון אחד בכל רגע, כמו מגש בבוטיק, והמבקר קובע את הקצב.' },
      { title: 'קריאה לפעולה', before: 'טופס ״צור קשר״ כללי', after: 'טופס קצר: מטרה, מותג ותאריך', why: 'שאלה פתוחה דוחה החלטה. בחירה של מטרה, מותג ותאריך מורידה חיכוך והופכת עניין למחויבות.' },
    ],
    system: {
      colors: [
        { name: 'Onyx', hex: '#0B0A09', use: 'רקע ראשי', dark: true },
        { name: 'Umber', hex: '#141210', use: 'משטחים', dark: true },
        { name: 'Champagne', hex: '#D8BF8A', use: 'אקסנט ופעולות' },
        { name: 'Champagne Light', hex: '#F0DEB4', use: 'הדגשות' },
        { name: 'Jerusalem Stone', hex: '#E8E0D1', use: 'אזור הסדנה' },
        { name: 'Ivory', hex: '#F3EEE4', use: 'טקסט' },
      ],
      type: {
        display: 'Google Sans',
        body: 'Google Sans',
        displayFamily: 'var(--font-he)',
        sample: 'הזמן, במיטבו.',
        scale: [
          { name: 'Display', size: '118 / 0.96', weight: 'Medium 500' },
          { name: 'H2', size: '88 / 1.05', weight: 'Medium 500' },
          { name: 'Lead', size: '18 / 1.7', weight: 'Regular 400' },
          { name: 'Body', size: '17 / 1.7', weight: 'Regular 400' },
        ],
      },
      principles: [
        { t: 'שקט', d: 'מרחב נדיב, מעט מילים ופעולה אחת בכל אזור.' },
        { t: 'דיוק', d: 'קווים של פיקסל אחד וגריד של 12 עמודות. כל רווח מכוון.' },
        { t: 'חומר', d: 'פלדה, זהב ואבן: צילומים אמיתיים על רקע כהה, בלי מסגרות ובלי רעש.' },
        { t: 'קצב', d: 'תנועה שצמודה לגלילה ומרוככת באינרציה. יוקרה לא ממהרת.' },
      ],
      components: ['כפתור מסגרת עם מילוי עולה', 'טבעת דקות חיה סביב לוח השעון', 'כרטיס שעון עם פרלקסה', 'כרטיס מותג נערם', 'כותרת פרק ממוספרת'],
      motion: 'cubic-bezier(.16,1,.3,1) · מרכוך גלילה (lerp 0.14) · מחוג שניות ב-8 פעימות לשנייה, כמו מנגנון מכני אמיתי (4Hz)',
    },
    screens: [
      { title: 'פתיחה', desc: 'Rolex Explorer בתוך עיגול, טבעת דקות חיה ושעון ירושלים בתפריט.', src: `${P}/kav/index.html?embed=1`, kind: 'desktop' },
      { title: 'הגלריה', desc: '13 שעונים במסלול אופקי נעוץ, עם מונה, פס התקדמות ופרלקסה בכל צילום.', src: `${P}/kav/index.html?embed=1&at=gallery&p=0.62`, kind: 'desktop' },
      { title: 'תקריב', desc: 'ה־Deepsea נפתח מחלון קטן למסך מלא, ומונה העומק עולה עד 3,900 מטר.', src: `${P}/kav/index.html?embed=1&at=macro`, kind: 'desktop' },
      { title: 'המותגים', desc: 'כרטיס לכל בית שעונים, עם שנת הייסוד והדגמים שבגלריה. כל כרטיס נערם מעל הקודם.', src: `${P}/kav/index.html?embed=1&at=houses`, kind: 'desktop' },
      { title: 'קביעת ביקור', desc: 'טופס קצר עם מטרה, מותג ותאריך, ולידציה נגישה ואישור.', src: `${P}/kav/index.html?embed=1&at=visit`, kind: 'desktop' },
      { title: 'מובייל', desc: 'אותה חוויה, בקומפוזיציה אנכית שמותאמת לאגודל.', src: `${P}/kav/index.html?embed=1`, kind: 'mobile' },
    ],
    build: {
      stack: ['HTML, CSS ו-JavaScript נקי, בלי ספריות', 'מנוע גלילה אחד ב־requestAnimationFrame, עם מרכוך (lerp)', 'Intl.DateTimeFormat לשעון ירושלים', 'clip-path מונפש להירו ולתקריב, ו־position: sticky לגלריה ולכרטיסים', 'מסלול אופקי שנגזר מהגלילה האנכית, בלי לחטוף את הגלילה'],
      a11y: ['טקסט חלופי מפורט לכל צילום שעון', 'כרטיסי הגלריה נגישים במקלדת', 'שגיאות טופס ב-aria-live', 'ב־prefers-reduced-motion האפקטים כבויים והגלריה נגללת כרגיל', 'ניגודיות AA לכל טקסט'],
      perf: ['13 צילומים ב־WebP, כ־1.2MB יחד, עם טעינה עצלה', 'גופנים מקומיים בחלוקה לעברית ולטינית', 'ההירו נטען ראשון (preload ו־fetchpriority)', 'אנימציות על transform, opacity ו־clip-path בלבד'],
      production:
        'בשלב הבא: CMS לניהול הגלריה והמלאי, חיבור הטופס ליומן ולמערכת CRM, וגרסה באנגלית ללקוחות מחו״ל.',
    },
    validation: {
      method: 'בדיקת שמישות מודרטת מרחוק עם 5 משתתפים מקהל היעד, בנייד ובמחשב.',
      tasks: [
        { t: 'מצאו בגלריה את ה־Rolex Daytona', metric: 'הצלחה תוך פחות מ-30 שניות' },
        { t: 'מצאו כמה זמן לוקח טיפול מלא בסדנה', metric: 'הצלחה בלי עזרה' },
        { t: 'קבעו ביקור לטיפול בשעון Omega ביום חמישי הקרוב', metric: 'פחות מ-60 שניות, 0 שגיאות טופס' },
      ],
      criteria: ['ציון SUS של 80 ומעלה', 'לפחות 4 מתוך 5 מתארים את המותג במילים ״יוקרתי״ או ״אמין״', '90% הצלחה במשימות'],
    },
    reflection: {
      learned: [
        'צילום אמיתי וגלילה צמודה עובדים יחד: הלוח שנפתח למסך מלא הוא הרגע הכי זכיר באתר.',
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
