/**
 * Home page copy — Hero, Manifesto (Think · Design · Build), Final CTA.
 */

export const hero = {
  kicker: 'סטודיו לאפיון, עיצוב ופיתוח אתרים',
  titleLines: ['לא עוד אתר.', 'נוכחות דיגיטלית', 'שעובדת'],
  audience: 'לעסקים שרוצים אתר שמביא פניות ובונה אמון.',
  author: {
    name: 'נעמי מן',
    role: 'מפתחת ומעצבת UX/UI · פיתוח אינטראקטיבי בשילוב AI',
  },
  subtitle: 'אני מחברת אסטרטגיה, עיצוב וטכנולוגיה — למוצרים חכמים ומדויקים.',
  primary: { label: 'בואו נבנה משהו אחר', href: '#contact' },
  secondary: { label: 'לצפייה בעבודות', href: '#work' },
  /** Used while the portfolio has no published projects yet. */
  secondaryFallback: { label: 'איך אני עובדת', href: '#approach' },
  disciplines: ['אסטרטגיה', 'UX', 'UI', 'פיתוח'],
  scrollCue: 'גללו להמשך',
} as const;

export const manifesto = {
  kicker: 'הגישה',
  statement: [
    { text: 'אתר' },
    { text: 'הוא' },
    { text: 'רק' },
    { text: 'ההתחלה.', tone: 'silver' },
    { text: 'החשיבה', tone: 'strong' },
    { text: 'היא' },
    { text: 'כל' },
    { text: 'ההבדל.', tone: 'lime' },
  ],
  body: 'אצלי כל פרויקט מתחיל בשאלות, לא בפיקסלים. לכן התוצאה לא רק נראית טוב — היא עובדת.',
  stepsIntro: 'Think. Design. Build.',
  steps: [
    {
      id: 'think',
      word: 'THINK',
      index: '01',
      headline: 'מבינים את העסק, המטרות, המשתמשים וההזדמנויות.',
      body: 'ממפים את התמונה המלאה — ומוצאים את היתרון שלכם.',
      tags: ['מטרות עסקיות', 'קהלי יעד', 'הזדמנויות'],
    },
    {
      id: 'design',
      word: 'DESIGN',
      index: '02',
      headline: 'מתרגמים את החשיבה לחוויה מדויקת, שימושית וייחודית.',
      body: 'המבנה הופך למסע, והמסע — לממשק בשפה חזותית משלכם.',
      tags: ['אפיון', 'מסע משתמש', 'שפה חזותית'],
    },
    {
      id: 'build',
      word: 'BUILD',
      index: '03',
      headline: 'הופכים את הרעיון למוצר דיגיטלי עובד ברמה גבוהה.',
      body: 'קוד נקי ומהיר, נגישות ו-SEO מהיסוד — מוכן לגדול.',
      tags: ['פיתוח', 'ביצועים', 'השקה'],
    },
  ],
} as const;

export const finalCta = {
  kicker: 'הצעד הבא',
  he: ['העסק שלך יכול', 'להיראות אחרת.', 'בואו נחשוב איך.'],
  en: 'YOUR NEXT DIGITAL STEP STARTS BEYOND.',
  button: { label: 'בואו נדבר על הפרויקט', href: '#contact' },
  note: 'שיחת היכרות קצרה, בלי התחייבות.',
} as const;
