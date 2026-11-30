/**
 * What We Create — six service modules.
 * Each module has its own title, explanation, business value and a dedicated
 * interactive graphic (see components/sections/services/graphics).
 */

export type ServiceGraphic = 'matrix' | 'journey' | 'system' | 'layout' | 'code' | 'network';

export type Service = {
  id: string;
  index: string;
  short: string;
  category: string;
  title: string;
  description: string;
  benefit: string;
  graphic: ServiceGraphic;
  hint: string;
  /** Value used to pre-select this service in the contact form. */
  formValue: string;
};

export const servicesIntro = {
  kicker: 'מה אני יוצרת',
  titleLines: ['מהשאלה הראשונה', 'ועד השורה האחרונה בקוד.'],
  lead: 'שישה תחומים שעובדים כמערכת אחת. אפשר להתחיל בכל אחד — הכוח הוא בחיבור.',
  cta: {
    text: 'לא בטוחים מאיפה להתחיל? נברר את זה בשיחה.',
    button: 'בואו נדבר',
    note: 'שיחת היכרות קצרה, בלי התחייבות.',
  },
};

export const services: Service[] = [
  {
    id: 'strategy',
    index: '01',
    short: 'אסטרטגיה',
    category: 'אסטרטגיה ואפיון דיגיטלי',
    title: 'קודם מבינים. אחר כך מתכננים.',
    description: 'ממפים מטרות, קהלים ומתחרים — ומתרגמים אותם למסמך אפיון ברור.',
    benefit: 'כל החלטה נשענת על מטרה עסקית — פחות תיקונים, יותר תוצאות.',
    graphic: 'matrix',
    hint: 'הזיזו את העכבר — מצאו את נקודת המיצוב',
    formValue: 'strategy',
  },
  {
    id: 'ux',
    index: '02',
    short: 'UX',
    category: 'UX — חוויית משתמש ותכנון מסעות',
    title: 'מסע בלי נקודות עיוורות.',
    description: 'מהנחיתה ועד הפעולה: זרימות, ניווט ו-Wireframes לכל צומת החלטה.',
    benefit: 'משתמשים מוצאים מהר ופועלים — יותר פניות, פחות נטישה.',
    graphic: 'journey',
    hint: 'הזיזו את העכבר לאורך המסע',
    formValue: 'ux',
  },
  {
    id: 'ui',
    index: '03',
    short: 'UI',
    category: 'UI — מערכות עיצוב וממשקים',
    title: 'מערכת, לא אוסף מסכים.',
    description: 'שפה חזותית שנבנית כמערכת — ונשארת עקבית גם כשהמוצר גדל.',
    benefit: 'מראה אחיד שבונה אמון, ופיתוח מהיר יותר בהמשך.',
    graphic: 'system',
    hint: 'הזיזו את העכבר — כל המערכת מתעדכנת',
    formValue: 'ui',
  },
  {
    id: 'web',
    index: '04',
    short: 'עיצוב אתרים',
    category: 'עיצוב אתרים',
    title: 'קומפוזיציה שמובילה את העין.',
    description: 'היררכיה ברורה, טיפוגרפיה עם אופי ותנועה שמחזקת את המסר — בדסקטופ ובמובייל.',
    benefit: 'רושם ראשוני שמבדל אתכם — ומוביל את המבקר לפעולה.',
    graphic: 'layout',
    hint: 'עברו עם העכבר בין הקומפוזיציות',
    formValue: 'web-design',
  },
  {
    id: 'dev',
    index: '05',
    short: 'פיתוח',
    category: 'פיתוח אתרים ומוצרים דיגיטליים',
    title: 'קוד נקי. מהיר. מוכן לגדול.',
    description: 'טכנולוגיות מודרניות, רכיבים מודולריים ונגישות מהיסוד — קל לתחזק ולהרחיב.',
    benefit: 'אתר מהיר וידידותי למנועי חיפוש, שגדל בלי לבנות מחדש.',
    graphic: 'code',
    hint: 'רחפו מעל הקוד — וראו מה הוא בונה',
    formValue: 'development',
  },
  {
    id: 'tech',
    index: '06',
    short: 'טכנולוגיה',
    category: 'פתרונות טכנולוגיים מתקדמים',
    title: 'הטכנולוגיה הנכונה לבעיה הנכונה.',
    description: 'ניהול תוכן, אינטגרציות, אוטומציות וכלי AI — בדיוק מה שהפרויקט צריך.',
    benefit: 'תהליכים שרצים לבד — וזמן שמתפנה לעסק.',
    graphic: 'network',
    hint: 'רחפו מעל רכיב — וראו את החיבורים שלו',
    formValue: 'technology',
  },
];
