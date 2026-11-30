// Privacy Policy and Terms of Use, in English and Arabic.
// A starting draft written for Crew: have it reviewed before you publish.
export type LegalDoc = { title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED_EN = 'Last updated: 30 November 2026';
const UPDATED_AR = 'آخر تحديث: 30 نوفمبر 2026';

export const LEGAL: Record<'privacy' | 'terms', { en: LegalDoc; ar: LegalDoc }> = {
  privacy: {
    en: {
      title: 'Privacy Policy',
      updated: UPDATED_EN,
      sections: [
        { h: 'Who we are', p: 'Crew helps people in Saudi Arabia find training partners at their gym. This policy explains what we collect, why, and the choices you have. We follow the Saudi Personal Data Protection Law (PDPL).' },
        { h: 'What we collect', p: 'Your phone number (to sign you in), your first name, gender, gym, sports, level and training times (to match you), one safety selfie, the sessions you create or join, and the messages you send in crew chats. We also collect basic device and crash information to keep the app working.' },
        { h: 'Your safety selfie', p: 'We ask for one selfie so our safety team can confirm a real person is behind every account and that the gender on the profile is correct. The selfie is never shown to other members. It is stored encrypted and deleted when you delete your account.' },
        { h: 'How we use your data', p: 'To create your account, match you with members of the same gender at your gym, run sessions and chats, keep the community safe, review reports, and improve the app. We do not sell your data and we do not show you ads based on it.' },
        { h: 'What other members see', p: 'Your first name, avatar, sports, level, gym and the sessions you host or join. Your phone number and selfie are never shown to members.' },
        { h: 'Who we share it with', p: 'Only service providers that help us run Crew, such as hosting and SMS delivery, under contracts that protect your data. We may share information with authorities when the law requires it or to protect someone’s safety.' },
        { h: 'How long we keep it', p: 'For as long as your account is active. When you delete your account, we delete your profile, selfie, sessions and messages within 30 days, except where the law requires us to keep a record.' },
        { h: 'Your choices', p: 'You can edit your profile, turn off “Show me tonight”, block members, and delete your account at any time from Settings. You can also ask us for a copy of your data.' },
        { h: 'Age', p: 'Crew is for people aged 18 and over.' },
        { h: 'Contact', p: 'Questions about privacy? Email us from Settings › Contact support.' },
      ],
    },
    ar: {
      title: 'سياسة الخصوصية',
      updated: UPDATED_AR,
      sections: [
        { h: 'من نحن', p: 'كرو يساعد الناس في السعودية على إيجاد شركاء تمرين في ناديهم. توضح هذه السياسة ما نجمعه ولماذا والخيارات المتاحة لك. نلتزم بنظام حماية البيانات الشخصية في المملكة.' },
        { h: 'ما الذي نجمعه', p: 'رقم جوالك (لتسجيل الدخول)، اسمك الأول، الجنس، النادي، الرياضات، المستوى وأوقات التمرين (للمطابقة)، صورة سيلفي واحدة للأمان، التمارين التي تنشئها أو تنضم لها، والرسائل التي ترسلها في دردشة الشلّة. ونجمع أيضاً معلومات أساسية عن الجهاز والأعطال لضمان عمل التطبيق.' },
        { h: 'سيلفي الأمان', p: 'نطلب سيلفي واحد ليتأكد فريق الأمان أن خلف كل حساب شخصاً حقيقياً وأن الجنس في الملف صحيح. لا تظهر الصورة لأي عضو آخر، وتُحفظ مشفّرة وتُحذف عند حذف حسابك.' },
        { h: 'كيف نستخدم بياناتك', p: 'لإنشاء حسابك، ومطابقتك مع أعضاء من نفس الجنس في ناديك، وتشغيل التمارين والدردشات، والحفاظ على أمان المجتمع، ومراجعة البلاغات، وتحسين التطبيق. لا نبيع بياناتك ولا نعرض لك إعلانات بناءً عليها.' },
        { h: 'ما يراه الأعضاء الآخرون', p: 'اسمك الأول، صورتك الرمزية، رياضاتك، مستواك، ناديك والتمارين التي تستضيفها أو تنضم لها. رقم جوالك وصورة السيلفي لا تظهر للأعضاء أبداً.' },
        { h: 'مع من نشاركها', p: 'فقط مع مزودي خدمات يساعدوننا في تشغيل كرو مثل الاستضافة وإرسال الرسائل النصية، وفق عقود تحمي بياناتك. وقد نشارك معلومات مع الجهات الرسمية عندما يتطلب النظام ذلك أو لحماية سلامة أحد.' },
        { h: 'مدة الاحتفاظ', p: 'طالما حسابك نشط. عند حذف حسابك نحذف ملفك وصورتك وتمارينك ورسائلك خلال 30 يوماً، إلا ما يلزمنا النظام بالاحتفاظ به.' },
        { h: 'خياراتك', p: 'تقدر تعدّل ملفك، وتوقف «اظهر للناس الليلة»، وتحظر الأعضاء، وتحذف حسابك في أي وقت من الإعدادات. وتقدر تطلب نسخة من بياناتك.' },
        { h: 'العمر', p: 'كرو مخصص لمن أعمارهم 18 سنة فأكثر.' },
        { h: 'التواصل', p: 'عندك سؤال عن الخصوصية؟ راسلنا من الإعدادات › تواصل مع الدعم.' },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Use',
      updated: UPDATED_EN,
      sections: [
        { h: 'Using Crew', p: 'By creating an account you agree to these terms. You must be 18 or older, use your real first name, and take your own safety selfie.' },
        { h: 'Be respectful', p: 'No harassment, hate, threats, sexual content, spam or selling. Treat every member the way you want to be treated at the gym. We have zero tolerance for abusive behaviour or objectionable content.' },
        { h: 'Reporting and blocking', p: 'You can report or block any member from their profile, from chat or from Settings. Our team reviews every report within 24 hours and removes content or accounts that break these rules.' },
        { h: 'Same-gender matching', p: 'Crew only matches members of the same gender. Giving false information to get around this is not allowed and leads to removal.' },
        { h: 'Training is at your own risk', p: 'Crew connects people; it does not supervise training. Know your limits, warm up, follow your gym’s rules, and stop if something feels wrong. Crew is not responsible for injuries during sessions.' },
        { h: 'Split a tub', p: 'Splits are arrangements between members and the gym shop. You pay the shop directly at pickup. Crew does not take payments and is not a party to the purchase.' },
        { h: 'Your content', p: 'You own what you post. You let Crew show it to the members you share it with so the app can work.' },
        { h: 'Ending your account', p: 'You can delete your account at any time in Settings. We may suspend or remove accounts that break these terms.' },
        { h: 'Changes and law', p: 'We may update these terms and will tell you in the app when we do. These terms are governed by the laws of the Kingdom of Saudi Arabia.' },
      ],
    },
    ar: {
      title: 'شروط الاستخدام',
      updated: UPDATED_AR,
      sections: [
        { h: 'استخدام كرو', p: 'بإنشاء حساب فأنت توافق على هذه الشروط. يجب أن يكون عمرك 18 سنة أو أكثر، وأن تستخدم اسمك الأول الحقيقي، وأن تلتقط سيلفي الأمان بنفسك.' },
        { h: 'الاحترام أولاً', p: 'ممنوع التحرش أو الكراهية أو التهديد أو المحتوى الجنسي أو الإزعاج أو البيع. عامل كل عضو مثل ما تحب أحد يعاملك في النادي. لا نتسامح مع أي سلوك مسيء أو محتوى مرفوض.' },
        { h: 'البلاغ والحظر', p: 'تقدر تبلّغ عن أي عضو أو تحظره من ملفه أو من الدردشة أو من الإعدادات. يراجع فريقنا كل بلاغ خلال 24 ساعة ويحذف المحتوى أو الحسابات المخالفة.' },
        { h: 'المطابقة مع نفس الجنس', p: 'كرو يطابق الأعضاء من نفس الجنس فقط. تقديم معلومات خاطئة للتحايل على ذلك ممنوع ويؤدي إلى حذف الحساب.' },
        { h: 'التمرين على مسؤوليتك', p: 'كرو يربط الناس ببعض ولا يشرف على التمرين. اعرف حدودك، وسخّن جيداً، والتزم بأنظمة ناديك، وتوقف إذا حسيت بشيء غير طبيعي. كرو غير مسؤول عن أي إصابة أثناء التمارين.' },
        { h: 'قسّم علبة', p: 'التقسيم اتفاق بين الأعضاء ومتجر النادي. تدفع للمتجر مباشرة عند الاستلام. كرو لا يستلم أي مدفوعات وليس طرفاً في الشراء.' },
        { h: 'محتواك', p: 'ما تنشره ملكك، وتسمح لكرو بعرضه للأعضاء الذين تشاركه معهم ليعمل التطبيق.' },
        { h: 'إنهاء الحساب', p: 'تقدر تحذف حسابك في أي وقت من الإعدادات. وقد نوقف أو نحذف الحسابات المخالفة لهذه الشروط.' },
        { h: 'التعديلات والنظام', p: 'قد نحدّث هذه الشروط وسنبلغك داخل التطبيق عند ذلك. تخضع هذه الشروط لأنظمة المملكة العربية السعودية.' },
      ],
    },
  },
};
