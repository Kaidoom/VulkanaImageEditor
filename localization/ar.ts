<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="ar" sourcelanguage="en">
  <context>
    <name>PsdReview</name>
    <message id="psd.review.type.raster">
      <source>Raster</source>
      <translation>صورة نقطية</translation>
    </message>
    <message id="psd.review.type.text">
      <source>Text</source>
      <translation>نص</translation>
    </message>
    <message id="psd.review.type.shape">
      <source>Shape</source>
      <translation>شكل</translation>
    </message>
    <message id="psd.review.type.adjustment">
      <source>Adjustment</source>
      <translation>ضبط</translation>
    </message>
    <message id="psd.review.type.group">
      <source>Group</source>
      <translation>مجموعة</translation>
    </message>
    <message id="psd.review.type.folder">
      <source>Folder</source>
      <translation>مجلد</translation>
    </message>
    <message id="psd.review.type.clipping">
      <source>Clipping group</source>
      <translation>مجموعة قص</translation>
    </message>
    <message id="psd.review.editable">
      <source>Editable</source>
      <translation>قابل للتحرير</translation>
    </message>
    <message id="psd.review.approximate">
      <source>Editable with differences</source>
      <translation>قابل للتحرير مع اختلافات</translation>
    </message>
    <message id="psd.review.saved.raster">
      <source>Saved raster available</source>
      <translation>صورة نقطية محفوظة متاحة</translation>
    </message>
    <message id="psd.review.review.required">
      <source>Review required</source>
      <translation>المراجعة مطلوبة</translation>
    </message>
    <message id="psd.review.clipped.suffix">
      <source> · Clipped</source>
      <translation> · مقصوص</translation>
    </message>
    <message id="psd.review.color.untagged">
      <source>No color profile; sRGB assumed</source>
      <translation>لا يوجد ملف تعريف لوني؛ يُفترض sRGB</translation>
    </message>
    <message id="psd.review.color.converted">
      <source>%1 → sRGB</source>
      <translation>%1 → sRGB</translation>
    </message>
    <message id="psd.review.source.summary">
      <source>%1 × %2 px · %3 PPI · 8-bit RGB · %4</source>
      <translation>%1 × %2 px · %3 PPI · RGB‏ 8 بت · %4</translation>
    </message>
    <message id="psd.review.export.editable.unavailable">
      <source>%1: editable output is unavailable. Choose another conversion.</source>
      <translation>%1: الإخراج القابل للتحرير غير متاح. اختر تحويلاً آخر.</translation>
    </message>
    <message id="psd.review.export.needs.group">
      <source>%1: this layer cannot be baked on its own. Consolidate its group or choose Flattened PSD.</source>
      <translation>%1: لا يمكن تحويل هذه الطبقة وحدها إلى بكسلات. ادمج مجموعتها أو اختر PSD مسطحًا.</translation>
    </message>
    <message id="psd.review.export.missing.base">
      <source>%1: keep the clipping base or omit the whole clipping group.</source>
      <translation>%1: احتفظ بقاعدة القص أو استبعد مجموعة القص بأكملها.</translation>
    </message>
    <message id="psd.review.export.base.styles">
      <source>%1: keep the base’s editable effects or consolidate the clipping group.</source>
      <translation>%1: احتفظ بتأثيرات القاعدة القابلة للتحرير أو ادمج مجموعة القص.</translation>
    </message>
    <message id="adjustments.panel.operator.no.filters.effects">
      <source>Filters and effects are unavailable on adjustment layers. Select a raster, text, or shape layer.</source>
      <translation>الفلاتر والتأثيرات غير متاحة لطبقات الضبط. حدد طبقة صورة أو نص أو شكل.</translation>
    </message>
    <message id="diffusion.progress.worker">
      <source>Generating using %1 worker</source>
      <translation>جارٍ التوليد باستخدام محرك %1</translation>
    </message>
    <message id="diffusion.progress.stage.hint">
      <source>Progress describes the current stage, not the whole job. Some stages may repeat for separate images or model components.</source>
      <translation>يعرض المؤشر تقدم المرحلة الحالية فقط. قد تتكرر بعض المراحل لكل صورة أو مكوّن من مكوّنات النموذج.</translation>
    </message>
    <message id="diffusion.progress.step.count">
      <source>%v / %m steps</source>
      <translation>%v / %m خطوة</translation>
    </message>
    <message id="diffusion.progress.current.percent">
      <source>Current stage: %p%</source>
      <translation>المرحلة الحالية: %p%</translation>
    </message>
    <message id="diffusion.progress.pass">
      <source>Pass %1</source>
      <translation>التمرير %1</translation>
    </message>
    <message id="diffusion.progress.starting">
      <source>Starting worker…</source>
      <translation>جارٍ تشغيل محرك التوليد…</translation>
    </message>
    <message id="diffusion.progress.starting.hint">
      <source>Connecting to the inference worker.</source>
      <translation>جارٍ الاتصال بمحرك التوليد.</translation>
    </message>
    <message id="diffusion.progress.loading">
      <source>Loading model…</source>
      <translation>جارٍ تحميل النموذج…</translation>
    </message>
    <message id="diffusion.progress.loading.hint">
      <source>Preparing model weights. Image generation has not started yet.</source>
      <translation>جارٍ تجهيز أوزان النموذج. لم يبدأ توليد الصورة بعد.</translation>
    </message>
    <message id="diffusion.progress.preparing">
      <source>Preparing generation…</source>
      <translation>جارٍ التحضير للتوليد…</translation>
    </message>
    <message id="diffusion.progress.preparing.hint">
      <source>Preparing inputs and model resources.</source>
      <translation>جارٍ تجهيز المدخلات وموارد النموذج.</translation>
    </message>
    <message id="diffusion.progress.loras">
      <source>Preparing LoRAs…</source>
      <translation>جارٍ تجهيز نماذج LoRA…</translation>
    </message>
    <message id="diffusion.progress.loras.hint">
      <source>Loading the enabled LoRAs for this generation.</source>
      <translation>جارٍ تحميل نماذج LoRA المفعّلة لهذه العملية.</translation>
    </message>
    <message id="diffusion.progress.prompt">
      <source>Encoding prompt…</source>
      <translation>جارٍ ترميز الوصف…</translation>
    </message>
    <message id="diffusion.progress.prompt.hint">
      <source>Reading your prompt and reference images before generating.</source>
      <translation>تجري قراءة الوصف والصور المرجعية قبل التوليد.</translation>
    </message>
    <message id="diffusion.progress.negative">
      <source>Encoding negative prompt…</source>
      <translation>جارٍ ترميز الوصف السلبي…</translation>
    </message>
    <message id="diffusion.progress.negative.hint">
      <source>Preparing guidance for unwanted details.</source>
      <translation>جارٍ تجهيز التوجيه لتجنّب التفاصيل غير المرغوب فيها.</translation>
    </message>
    <message id="diffusion.progress.references">
      <source>Encoding references…</source>
      <translation>جارٍ ترميز المراجع…</translation>
    </message>
    <message id="diffusion.progress.references.hint">
      <source>Preparing the image information used for generation.</source>
      <translation>جارٍ تجهيز معلومات الصور المستخدمة في التوليد.</translation>
    </message>
    <message id="diffusion.progress.vae_encode">
      <source>Encoding images…</source>
      <translation>جارٍ ترميز الصور…</translation>
    </message>
    <message id="diffusion.progress.vae_encode.hint">
      <source>Converting input images into a form the model can use.</source>
      <translation>يجري تحويل صور الإدخال إلى صيغة يستطيع النموذج استخدامها.</translation>
    </message>
    <message id="diffusion.progress.sampling">
      <source>Generating image…</source>
      <translation>جارٍ توليد الصورة…</translation>
    </message>
    <message id="diffusion.progress.sampling.hint">
      <source>Creating the image, one sampling step at a time.</source>
      <translation>يجري إنشاء الصورة خطوةً بخطوة باستخدام أخذ العينات.</translation>
    </message>
    <message id="diffusion.progress.vae_decode">
      <source>Decoding image…</source>
      <translation>جارٍ فك ترميز الصورة…</translation>
    </message>
    <message id="diffusion.progress.vae_decode.hint">
      <source>Converting the generated result into full-resolution pixels.</source>
      <translation>يجري تحويل النتيجة المولّدة إلى بكسلات بالدقة الكاملة.</translation>
    </message>
    <message id="diffusion.progress.saving">
      <source>Preparing preview…</source>
      <translation>جارٍ تجهيز المعاينة…</translation>
    </message>
    <message id="diffusion.progress.saving.hint">
      <source>Saving the result for preview and Apply.</source>
      <translation>يجري حفظ النتيجة لمعاينتها وتطبيقها.</translation>
    </message>
    <message id="diffusion.progress.processing">
      <source>Processing image…</source>
      <translation>جارٍ معالجة الصورة…</translation>
    </message>
    <message id="diffusion.progress.processing.hint">
      <source>This worker does not report individual generation stages.</source>
      <translation>لا يعرض هذا المحرك تقدم كل مرحلة من مراحل التوليد على حدة.</translation>
    </message>
    <message id="diffusion.progress.loading_weights">
      <source>Loading model weights…</source>
      <translation>جارٍ تحميل أوزان النموذج…</translation>
    </message>
    <message id="diffusion.progress.loading_weights.hint">
      <source>Moving the weights needed for this stage into memory.</source>
      <translation>يجري نقل الأوزان اللازمة لهذه المرحلة إلى الذاكرة.</translation>
    </message>
    <message id="diffusion.workers.session.available">
      <source>Available (session override)</source>
      <translation>متاح (تجاوز لهذه الجلسة)</translation>
    </message>
    <message id="diffusion.workers.session.hint">
      <source>CUDA is selected by --cuda-worker for this session. Your saved worker and backend are unchanged.</source>
      <translation>اختير CUDA لهذه الجلسة باستخدام ‎--cuda-worker. يحتفظ التطبيق بالمحرك والواجهة الخلفية المحفوظين في إعداداتك.</translation>
    </message>
    <message id="diffusion.ui.workers">
      <source>Workers</source>
      <translation>محركات التوليد</translation>
    </message>
    <message id="diffusion.ui.add.worker">
      <source>Add worker…</source>
      <translation>إضافة محرك…</translation>
    </message>
    <message id="diffusion.ui.choose.worker">
      <source>Choose extracted worker folder</source>
      <oldsource>Choose worker executable</oldsource>
      <translation>اختر مجلد المحرك بعد فك ضغطه</translation>
    </message>
    <message id="diffusion.workers.folder.missing">
      <source>No CUDA worker found. Select the extracted worker folder or its bin folder for this system.</source>
      <translation>لم يُعثر على محرك CUDA. اختر مجلد المحرك الخاص بنظامك بعد فك ضغطه أو مجلد bin الموجود بداخله.</translation>
    </message>
    <message id="diffusion.workers.folder.ambiguous">
      <source>Several CUDA workers were found. Select one worker’s folder or its bin folder.</source>
      <translation>عُثر على عدة محركات CUDA. اختر مجلد محرك واحد أو مجلد bin الموجود بداخله.</translation>
    </message>
    <message id="diffusion.workers.folder.added">
      <source>CUDA worker added.</source>
      <translation>أُضيف محرك CUDA.</translation>
    </message>
    <message id="diffusion.ui.worker.available">
      <source>Available</source>
      <translation>متاح</translation>
    </message>
    <message id="diffusion.ui.worker.not.added">
      <source>Not added</source>
      <translation>لم يُضف</translation>
    </message>
    <message id="diffusion.ui.worker.missing">
      <source>Missing</source>
      <translation>مفقود</translation>
    </message>
    <message id="diffusion.workers.download.invalid">
      <source>The worker download information or archive is invalid.</source>
      <translation>معلومات تنزيل المحرك أو ملفه المضغوط غير صالح.</translation>
    </message>
    <message id="diffusion.workers.feed.invalid">
      <source>Worker update information is invalid. Check for updates again in About.</source>
      <translation>معلومات تحديث المحرك غير صالحة. تحقّق من التحديثات مرة أخرى في «حول Vulkana».</translation>
    </message>
    <message id="diffusion.workers.check.failed">
      <source>Could not check worker updates. Try again in About.</source>
      <translation>تعذّر التحقق من تحديثات المحرك. حاول مرة أخرى في «حول Vulkana».</translation>
    </message>
    <message id="diffusion.workers.downloading">
      <source>Downloading CUDA worker…</source>
      <translation>جارٍ تنزيل محرك CUDA…</translation>
    </message>
    <message id="diffusion.workers.download.saved">
      <source>CUDA worker downloaded. Extract the archive, then choose Add worker or Change worker.</source>
      <translation>اكتمل تنزيل محرك CUDA. فك ضغط الملف، ثم اختر «إضافة محرك» أو «تغيير المحرك».</translation>
    </message>
    <message id="diffusion.workers.download">
      <source>Download CUDA worker</source>
      <translation>تنزيل محرك CUDA</translation>
    </message>
    <message id="diffusion.workers.download.version">
      <source>Download CUDA worker %1</source>
      <translation>تنزيل محرك CUDA %1</translation>
    </message>
    <message id="diffusion.workers.save.archive">
      <source>Save CUDA worker archive</source>
      <translation>حفظ أرشيف محرك CUDA</translation>
    </message>
    <message id="diffusion.workers.xz.archives">
      <source>XZ archives (*.tar.xz)</source>
      <translation>أرشيفات XZ ‏(*.tar.xz)</translation>
    </message>
    <message id="diffusion.workers.change">
      <source>Change worker…</source>
      <translation>تغيير المحرك…</translation>
    </message>
    <message id="diffusion.workers.vulkan.bundled">
      <source>Included with Vulkana. Vulkan worker updates are included in application updates.</source>
      <translation>مرفق مع Vulkana. تصل تحديثات محرك Vulkan ضمن تحديثات التطبيق.</translation>
    </message>
    <message id="diffusion.workers.check.about">
      <source>Check for updates in About to find a compatible CUDA worker.</source>
      <translation>تحقّق من التحديثات في «حول Vulkana» للعثور على محرك CUDA متوافق.</translation>
    </message>
    <message id="diffusion.workers.checking">
      <source>Checking worker updates…</source>
      <translation>جارٍ التحقق من تحديثات المحرك…</translation>
    </message>
    <message id="diffusion.workers.no.compatible">
      <source>No compatible CUDA worker is available for this build.</source>
      <translation>لا يتوفر محرك CUDA متوافق مع هذا الإصدار.</translation>
    </message>
  </context>
  <context>
    <name>DialogButtons</name>
    <message id="dialog.button.ok">
      <source>OK</source>
      <translation>موافق</translation>
    </message>
    <message id="dialog.button.cancel">
      <source>Cancel</source>
      <translation>إلغاء</translation>
    </message>
    <message id="dialog.button.apply">
      <source>Apply</source>
      <translation>تطبيق</translation>
    </message>
    <message id="dialog.button.close">
      <source>Close</source>
      <translation>إغلاق</translation>
    </message>
    <message id="dialog.button.create">
      <source>Create</source>
      <translation>إنشاء</translation>
    </message>
  </context>
  <context>
    <name>Language</name>
    <message id="language.label">
      <source>Language</source>
      <translation>اللغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.system">
      <source>System Default</source>
      <translation>لغة النظام</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.review.note">
      <source>This translation is awaiting review. Numbers and artwork stay unchanged.</source>
      <translation>هذه الترجمة بانتظار المراجعة. لا تتغير الأرقام أو محتويات الصور.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.first.title">
      <source>Choose your language</source>
      <translation>اختر لغتك</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.first.description">
      <source>You can change this later in Preferences.</source>
      <translation>يمكنك تغيير هذا الخيار لاحقًا في التفضيلات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.continue">
      <source>Continue</source>
      <translation>متابعة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.layers.count" numerus="yes">
      <source>%n layer(s)</source>
      <translation>
        <numerusform>لا طبقات (%n)</numerusform>
        <numerusform>%n طبقة</numerusform>
        <numerusform>طبقتان (%n)</numerusform>
        <numerusform>%n طبقات</numerusform>
        <numerusform>%n طبقة</numerusform>
        <numerusform>%n طبقة</numerusform>
      </translation>
    </message>
  </context>
  <context>
    <name>AboutDialog</name>
    <message id="about.dialog.zip.archives">
      <source>ZIP archives (*.zip)</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أرشيفات ZIP (*.zip)</translation>
    </message>
    <message id="about.dialog.portable.manual.extraction">
      <source>You choose when to extract and run the app.</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أنت تختار متى تفك ضغط التطبيق وتشغّله.</translation>
    </message>
    <message id="about.dialog.about.vulkana">
      <source>About Vulkana</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حول Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.about.vulkana.image.editor">
      <source>About Vulkana Image Editor</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حول محرر الصور Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.close.about">
      <source>Close About</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق نافذة حول</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.close">
      <source>Close</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.vulkana.image.editor">
      <source>Vulkana Image Editor</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محرر الصور Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.version.1.2">
      <source>Version %1 · %2</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإصدار %1 · %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.free.to.use.for.personal.and.commercial.projects">
      <source>Free to use for personal and commercial projects.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>متاح مجانًا للمشاريع الشخصية والتجارية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.2026.kaidoomdev.licensed.under.the.mit.license">
      <source>© 2026 KaidoomDev. Licensed under the MIT License.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بترخيص ⁦MIT⁩ · © ⁦2026 KaidoomDev⁩</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.third.party.components.are.licensed.separately">
      <source>Third-party components are licensed separately.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مكونات الجهات الخارجية لها تراخيص منفصلة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.actively.developed.beta.please.keep.backups.of.important.projects">
      <source>Actively developed beta. Please keep backups of important projects.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إصدار تجريبي قيد التطوير. احتفظ بنسخ احتياطية من مشاريعك المهمة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.developed.by.kaidoomdev">
      <source>Developed by KaidoomDev</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طوّره KaidoomDev</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.view.on.github">
      <source>View on GitHub</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عرض على GitHub</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.send.an.email.to.kaidoomdev.pm.me">
      <source>Send an email to kaidoomdev@pm.me</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إرسال بريد إلى kaidoomdev@pm.me</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.check.for.updates">
      <source>Check for Updates</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحقق من التحديثات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.check.for.a.newer.release">
      <source>Check for a newer release.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحقق من إصدار أحدث.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.third.party.notices">
      <source>Third-party Notices</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إشعارات الجهات الخارجية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.read.offline.component.licenses.notices.and.release.source.information">
      <source>Read offline component licenses, notices and release source information.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قراءة التراخيص والإشعارات ومعلومات مصدر الإصدار دون اتصال.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.open.download.page">
      <source>Open Download Page</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح صفحة التنزيل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.could.not.open.your.browser">
      <source>Could not open your browser.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذر فتح المتصفح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.restart.now">
      <source>Restart Now</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة التشغيل الآن</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.cancel.download">
      <source>Cancel Download</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء التنزيل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.checking">
      <source>Checking…</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ التحقق…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.update.appimage">
      <source>Update AppImage</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديث AppImage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.download.1">
      <source>Download %1</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنزيل %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.downloads.are.disabled.for.this.simulated.update">
      <source>Downloads are disabled for this simulated update.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التنزيل معطّل في هذه المحاكاة للتحديث.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.restart.using.the.verified.update.unsaved.documents.are.checked">
      <source>Restart using the verified update. Unsaved documents are checked first.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة التشغيل بالتحديث الذي تم التحقق منه، بعد فحص المستندات غير المحفوظة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.cancel.the.download.without.saving.a.partial.file">
      <source>Cancel the download without saving a partial file.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء التنزيل دون حفظ ملف غير مكتمل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.download.verify.and.atomically.replace.this.appimage.restart.is">
      <source>Download, verify and atomically replace this AppImage. Restart is a separate action.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنزيل ملف AppImage هذا والتحقق منه واستبداله بأمان. إعادة التشغيل إجراء منفصل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.choose.where.to.save.the.1.it.will.not">
      <source>Choose where to save the %1. It will not be installed or run.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختيار مكان حفظ %1. لن يتم تثبيته أو تشغيله.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.updates.are.not.configured.for.this.build">
      <source>Updates are not configured for this build.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديثات غير مهيأة لهذا البناء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.updates.are.not.configured">
      <source>Updates are not configured.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديثات غير مهيأة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.check.for.a.new.release">
      <source>Check for a new release.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البحث عن إصدار جديد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.update.ready.to.restart">
      <source>Update ready to restart.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديث جاهز لإعادة التشغيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.download.saved.and.verified">
      <source>Download saved and verified.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم حفظ التنزيل والتحقق منه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.could.not.complete.the.request">
      <source>Could not complete the request.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إكمال الطلب.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.test.update.only.no.network.request.download.or.installation">
      <source>Test update only. No network request, download or installation will occur.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختبار تحديث فقط، دون اتصال بالشبكة أو تنزيل أو تثبيت.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.contacting.the.update.service">
      <source>Contacting the update service…</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ الاتصال بخدمة التحديث…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.verifying.the.file.before.saving">
      <source>Verifying the file before saving.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ التحقق من الملف قبل الحفظ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.your.current.session.stays.open.until.you.restart">
      <source>Your current session stays open until you restart.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبقى جلستك الحالية مفتوحة حتى إعادة التشغيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.the.current.appimage.is.kept.until.verification.succeeds">
      <source>The current AppImage is kept until verification succeeds.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يُحتفظ بملف AppImage الحالي حتى نجاح التحقق.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.save.the.1.then.install.it.manually">
      <source>Save the %1, then install it manually.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>احفظ %1 ثم ثبّته يدويًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.install.the.1.manually.when.ready">
      <source>Install the %1 manually when ready.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ثبّت %1 يدويًا عندما تكون مستعدًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.you.re.running.version.1">
      <source>You're running version %1.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإصدار المستخدم: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.saved.to.1">
      <source>Saved to %1</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم الحفظ في %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.save.vulkana.update">
      <source>Save Vulkana update</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ تحديث Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.deb.packages.deb">
      <source>DEB packages (*.deb)</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حزم DEB (*.deb)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.rpm.packages.rpm">
      <source>RPM packages (*.rpm)</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حزم RPM (*.rpm)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>AdjustmentHistograms</name>
    <message id="adjustment.histograms.no.rendered.source.pixels">
      <source>No rendered source pixels</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا توجد بكسلات مصدر معروضة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.histograms.preparing.input.histogram">
      <source>Preparing input histogram…</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إعداد المدرج التكراري للإدخال…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.histograms.updating.input.histogram">
      <source>Updating input histogram…</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تحديث المدرج التكراري للإدخال…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.histograms.1.input.2.texels.alpha.weighted.srgb">
      <source>%1 input · %2 texels · alpha-weighted sRGB</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إدخال %1 · %2 تكسل · sRGB موزون بالشفافية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>AdjustmentsPanel</name>
    <message id="adjustments.panel.filters">
      <source>Filters</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المرشحات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.effects">
      <source>Effects</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التأثيرات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.this.group.lower.content.including.nested.groups.this.group">
      <source>This Group · lower content, including nested groups. This group composites locally, even while the correction is bypassed.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هذه المجموعة · المحتوى السفلي، بما فيه المجموعات المتداخلة. تُركّب المجموعة محليًا حتى عند تجاوز التصحيح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.all.below.accumulated.content.in.the.current.compositing.domain">
      <source>All Below · accumulated content in the current compositing domain.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كل ما في الأسفل · المحتوى المتراكم ضمن نطاق التركيب الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.effects">
      <source>Reset Effects</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط التأثيرات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.all">
      <source>Reset All</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط الكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.only.this.layer.s.effects.on.canvas">
      <source>Temporarily bypass only this layer's effects on canvas. Adjustments and filters remain applied.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاوز تأثيرات هذه الطبقة مؤقتًا على اللوحة. تبقى التعديلات والمرشحات مطبّقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.disable.and.reset.all.seven.effects.adjustments.and.filters">
      <source>Disable and reset all seven effects. Adjustments and filters are unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعطيل التأثيرات السبعة وإعادة ضبطها. لا تتغير التعديلات والمرشحات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.this.layer.s.spatial.filters.on.canvas">
      <source>Temporarily bypass this layer's spatial filters on canvas only. Color adjustments remain applied. Release to return to After.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاوز المرشحات المكانية لهذه الطبقة مؤقتًا على اللوحة فقط. تبقى تعديلات اللون مطبّقة. أفلت للعودة إلى النتيجة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.this.layer.s.color.adjustments.on.canvas">
      <source>Temporarily bypass this layer's color adjustments on canvas only. Release to return to After.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاوز تعديلات اللون لهذه الطبقة مؤقتًا على اللوحة فقط. أفلت للعودة إلى النتيجة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.all.spatial.filters.and.their.captured.masks.color">
      <source>Reset all spatial filters and their captured masks. Color adjustments are unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط جميع المرشحات المكانية وأقنعتها الملتقطة. لا تتغير تعديلات اللون.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.all.tone.color.and.monochrome.adjustments.spatial.filters">
      <source>Reset all Tone, Color and Monochrome adjustments. Spatial filters are unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط تعديلات الدرجات واللون والأحادي. لا تتغير المرشحات المكانية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.hold.for.before">
      <source>Hold for Before</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط باستمرار لرؤية الحالة السابقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.this.layer.s.adjustments.on.the.canvas">
      <source>Temporarily bypass this layer's adjustments on the canvas only. Release to return to After.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاوز تعديلات هذه الطبقة مؤقتًا على اللوحة فقط. أفلت للعودة إلى النتيجة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.remove.point">
      <source>Remove point</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف النقطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.colorize">
      <source>Colorize</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تلوين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.preserve.luminosity">
      <source>Preserve luminosity</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحفاظ على الإضاءة اللونية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.enabled">
      <source>Enabled</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مفعّل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset">
      <source>Reset</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.capture">
      <source>Capture</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التقاط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.own.a.snapshot.of.the.current.selection.in.this">
      <source>Own a snapshot of the current selection in this layer's local coordinates. Later selection changes do not alter it.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التقاط نسخة من التحديد الحالي بإحداثيات الطبقة المحلية. لا تؤثر فيها تغييرات التحديد اللاحقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.show.captured.region">
      <source>Show captured region</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار المنطقة المحفوظة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.show.a.static.accent.outline.of.this.adjustment.s">
      <source>Show a static accent outline of this adjustment's captured coverage. It follows the layer, not the live selection; this changes only the view.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار حدود التغطية الملتقطة لهذا التعديل. تتبع الطبقة لا التحديد الحالي؛ يتغير العرض فقط.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.black.white.tint">
      <source>Black &amp; White tint</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>صبغة الأسود والأبيض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.exposure">
      <source>Exposure</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعريض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.brightness">
      <source>Brightness</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>السطوع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.contrast">
      <source>Contrast</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التباين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.colorize.hue">
      <source>Colorize hue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>درجة لون التلوين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.colorize.saturation">
      <source>Colorize saturation</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تشبع التلوين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.vibrance">
      <source>Vibrance</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحيوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.warmth">
      <source>Warmth</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدفء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tint">
      <source>Tint</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصبغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tint.strength">
      <source>Tint strength</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قوة الصبغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input.black">
      <source>Input black</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أسود الإدخال</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.gamma">
      <source>Gamma</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>غاما</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input.white">
      <source>Input white</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أبيض الإدخال</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.output.black">
      <source>Output black</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أسود الإخراج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.output.white">
      <source>Output white</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أبيض الإخراج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input">
      <source>Input</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإدخال</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.output">
      <source>Output</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الناتج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.linear.light.exposure.in.stops.1.ev.doubles.light">
      <source>Linear-light exposure in stops. +1 EV doubles light; 0 EV is neutral. Original content is preserved.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعريض بضوء خطي. يضاعف ‎+1 EV الضوء؛ وتكون 0 EV محايدة. يُحفظ المحتوى الأصلي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.brightness.and.contrast.are.independent.srgb.tone.controls.contrast">
      <source>Brightness and contrast are independent sRGB tone controls. Contrast pivots at 50%; zero is exactly neutral.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>السطوع والتباين تحكمان مستقلان في sRGB. محور التباين عند 50%؛ والصفر محايد تمامًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input.histogram.alpha.weighted.srgb">
      <source>Input histogram · alpha-weighted sRGB</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مدرج الإدخال · sRGB موزون بالشفافية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.composite.is.evaluated.first.then.r.g.b.input">
      <source>Composite is evaluated first, then R/G/B. Input black/white cannot cross; coincident points form a defined threshold, never a divide-by-zero.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يُقيّم المركّب أولًا ثم R/G/B. لا يتقاطع الأسود والأبيض في المدخل؛ وتُنشئ النقاط المتطابقة عتبة محددة دون قسمة على صفر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.left.click.add.drag.move.right.click.removepointaction.delete">
      <source>Left-click: Add · Drag: Move · Right-click / {{RemovePointAction}}: Delete</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نقرة يسرى: إضافة · سحب: تحريك · نقرة يمنى / {{RemovePointAction}}: حذف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.master.and.six.overlapping.smooth.hue.ranges.remain.active">
      <source>Master and six overlapping smooth hue ranges remain active together. Changing the displayed range is navigation only.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يبقى النطاق العام ونطاقات الصبغة الستة المتداخلة نشطة معًا. تغيير النطاق المعروض للتنقل فقط.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.saturation.aware.enhancement.muted.colors.respond.more.than.saturated">
      <source>Saturation-aware enhancement: muted colors respond more than saturated colors. Neutral gray is preserved; no skin-tone detection is implied.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعزيز يراعي التشبع: تتأثر الألوان الباهتة أكثر من المشبعة. يُحفظ الرمادي المحايد؛ لا يوجد كشف للون البشرة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.smooth.tonal.weighting.combines.all.three.ranges.preserve.luminosity">
      <source>Smooth tonal weighting combines all three ranges. Preserve luminosity retains the defined sRGB luminosity while correcting color.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تُدمج النطاقات الثلاثة بأوزان درجية ناعمة. يحافظ خيار حفظ الإضاءة على إضاءة sRGB أثناء تصحيح اللون.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.relative.warm.cool.and.green.magenta.correction.for.rendered">
      <source>Relative warm/cool and green/magenta correction for rendered sRGB. Zero is neutral; these are not RAW-camera Kelvin values.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصحيح نسبي للدافئ/البارد والأخضر/الأرجواني في sRGB. الصفر محايد؛ ليست هذه درجات كلفن لصور RAW.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.hue.weighted.luminance.offsets.preserve.neutral.gray.stability.tint">
      <source>Hue-weighted luminance offsets preserve neutral-gray stability. Tint color is independent of the global colors; source alpha is unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزاحات سطوع موزونة بالصبغة تحفظ ثبات الرمادي المحايد. لون التلوين مستقل عن الألوان العامة؛ لا تتغير ألفا المصدر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.invert.unassociated.srgb.color.channels.while.keeping.alpha.unchanged">
      <source>Invert unassociated sRGB color channels while keeping alpha unchanged. Enable to apply; disabled by default.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عكس قنوات sRGB غير المضروبة مسبقًا دون تغيير ألفا. فعّل للتطبيق؛ معطّل افتراضيًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tone">
      <source>Tone</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدرجات اللونية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.color">
      <source>Color</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.monochrome">
      <source>Monochrome</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أحادي اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.composite.rgb">
      <source>Composite RGB</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>RGB مركب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.red">
      <source>Red</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأحمر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.green">
      <source>Green</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأخضر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.blue">
      <source>Blue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأزرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.master">
      <source>Master</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شامل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reds">
      <source>Reds</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأحمر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.yellows">
      <source>Yellows</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأصفر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.greens">
      <source>Greens</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأخضر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.cyans">
      <source>Cyans</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>السماوي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.blues">
      <source>Blues</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأزرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.magentas">
      <source>Magentas</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأرجواني</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.whole.layer">
      <source>Whole Layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة كاملة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.captured.selection">
      <source>Captured Selection</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد المحفوظ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.1.primary.layer">
      <source>%1 · primary layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · الطبقة الرئيسية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.select.a.raster.text.or.shape.layer">
      <source>Select a raster, text, or shape layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدد طبقة نقطية أو نصية أو شكلًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.captured.empty.mask.affects.no.pixels">
      <source>Captured empty mask · affects no pixels</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع ملتقط فارغ · لا يؤثر في أي بكسل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.owned.mask.follows.this.layer">
      <source>Owned mask · follows this layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع مستقل · يتبع هذه الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.all.source.pixels.selection.is.not.implicit">
      <source>All source pixels · selection is not implicit</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كل بكسلات المصدر · لا يُستخدم التحديد تلقائيًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.this.owned.selection.mask.follows.the.layer.independent.of">
      <source>This owned selection mask follows the layer, independent of later selection changes.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتبع قناع التحديد الملتقط الطبقة مستقلًا عن تغييرات التحديد اللاحقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.whole.layer.all.source.pixels.capture.explicitly.to.use">
      <source>Whole layer: all source pixels. Capture explicitly to use the current selection.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة كاملة: كل بكسلات المصدر. التقط التحديد صراحةً لاستخدامه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tint.color.1">
      <source>Tint color  %1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون الصبغة  %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.hue">
      <source>Hue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>درجة اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.saturation">
      <source>Saturation</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التشبع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.lightness">
      <source>Lightness</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإضاءة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>BrushOptionsPage</name>
    <message id="brush.options.page.tip.vertical.scale">
      <source>Tip vertical scale</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس العمودي لرأس الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.tip.vertical.scale.100.keeps.the.original.shape.lower">
      <source>Tip vertical scale
100% keeps the original shape; lower values flatten the tip.</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس العمودي للرأس
تحافظ 100% على الشكل الأصلي؛ والقيم الأقل تسطّح الرأس.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.dab.spacing.as.a.percentage.of.brush.diameter">
      <source>Dab spacing as a percentage of brush diameter</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تباعد البصمات كنسبة من قطر الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.follow.stroke.direction">
      <source>Follow stroke direction</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اتباع اتجاه الضربة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.erase.mode">
      <source>Erase mode</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع الممحاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.toggle.erase.mode.e">
      <source>Toggle erase mode · E</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل وضع الممحاة · E</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.follow.stroke.direction.on.rotate.with.the.stroke.plus">
      <source>Follow stroke direction
On: rotate with the stroke plus Angle.
Off: keep a fixed Angle.</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اتباع اتجاه الضربة
مفعّل: الدوران مع الضربة وإضافة الزاوية.
معطّل: زاوية ثابتة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.size">
      <source>Size</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحجم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.opacity">
      <source>Opacity</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العتامة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.hardness">
      <source>Hardness</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصلابة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.flow">
      <source>Flow</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التدفق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.scale">
      <source>Scale</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.spacing">
      <source>Spacing</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التباعد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.angle">
      <source>Angle</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الزاوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.direction">
      <source>Direction</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاتجاه</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>CloningOptionsPage</name>
    <message id="cloning.options.page.cancel">
      <source>Cancel</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.automatic.repair.no.source.anchor.required">
      <source>Automatic repair; no source anchor required</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إصلاح تلقائي دون نقطة مصدر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.layer.raw.repair.the.primary.raster.layer.before">
      <source>Source Layer (Raw)
Repair the primary raster layer before its adjustments, filters, opacity and blending. No source anchor required.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة المصدر (خام)
إصلاح الطبقة النقطية الأساسية قبل التعديلات والمرشحات والعتامة والمزج. لا تلزم نقطة مصدر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.cloning.sample.source">
      <source>Cloning sample source</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مصدر عينة الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.brush.edge.coverage.in.stamp.and.heal.lower.values">
      <source>Brush edge coverage in Stamp and Heal. Lower values soften the footprint; healing adaptation is controlled separately.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغطية حافة الفرشاة في الختم والتصحيح. تقلّل القيم المنخفضة صلابة البصمة؛ ويُضبط التكيّف منفصلًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.coverage.added.by.each.dab.up.to.the.stroke">
      <source>Coverage added by each dab, up to the stroke's Opacity ceiling</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغطية تضاف بكل بصمة حتى حد عتامة الضربة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.dab.spacing.as.a.percentage.of.brush.diameter">
      <source>Dab spacing as a percentage of brush diameter</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تباعد البصمات كنسبة من قطر الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.heal.adaptation.higher.values.fit.transferred.texture.more.strongly">
      <source>Heal adaptation
Higher values fit transferred texture more strongly to surrounding destination tone and illumination. This does not change brush edge softness.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تكيّف التصحيح
تزيد القيم الأعلى توافق النسيج المنقول مع درجات وإضاءة الوجهة المحيطة، دون تغيير نعومة حافة الفرشاة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.spot.heal">
      <source>Spot Heal</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.spot.heal.mark.a.blemish.or.scratch.reconstruct.from">
      <source>Spot Heal · mark a blemish or scratch; reconstruct from unmarked surrounding texture on release. No source anchor needed.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصحيح موضعي · علّم العيب أو الخدش ثم أفلت لإعادة بنائه من النسيج المحيط غير المعلّم. لا تلزم نقطة مصدر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.heal.transfer.source.texture.and.adapt.it.to.destination">
      <source>Heal · transfer source texture and adapt it to destination tone and illumination</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصحيح · نقل نسيج المصدر وتكييفه مع درجات وإضاءة الوجهة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.stamp.copy.corresponding.source.pixels.through.the.brush.footprint">
      <source>Stamp · copy corresponding source pixels through the brush footprint</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ختم · نسخ بكسلات المصدر المقابلة ضمن بصمة الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.layer.raw.sample.the.identified.source.layer.before">
      <source>Source Layer (Raw)
Sample the identified source layer before its adjustments and opacity. Changing the destination layer does not redirect this source.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة المصدر (خام)
أخذ عينة من الطبقة المصدر قبل تعديلاتِها وعتامتِها. تغيير طبقة الوجهة لا يغيّر المصدر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.rendered.sampling.captures.appearance.including.adjustments.opacity.blending.and">
      <source>Rendered sampling captures appearance, including adjustments, opacity, blending and visibility. For retouching, paint onto a clean Normal raster layer at 100% opacity with no adjustments; additional destination effects will change the sampled appearance.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تلتقط عينة العرض المظهر بما فيه التعديلات والعتامة والمزج والظهور. للتنقيح، ارسم على طبقة نقطية نظيفة بوضع عادي وعتامة 100% دون تعديلات؛ فتأثيرات الوجهة تغيّر المظهر المأخوذ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.layer.raw">
      <source>Source Layer (Raw)</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة المصدر (خام)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.current.below.the.destination.layer.and.visible.content.beneath">
      <source>Current &amp; Below
The destination layer and visible content beneath it.
</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحالي وما تحته
طبقة الوجهة والمحتوى المرئي أسفلها.
</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.all.visible">
      <source>All Visible</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كل العناصر المرئية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.all.visible.rendered.visible.document.content">
      <source>All Visible
Rendered visible document content.
</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كل المرئي
المحتوى المرئي المركّب للمستند.
</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.aligned.sampling.on.preserve.the.source.to.destination.offset">
      <source>Aligned sampling
On: preserve the source-to-destination offset between strokes.
Off: each stroke starts at the original source anchor.
Alt+click sets a new source anchor.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عينة محاذاة
مفعّل: حفظ الإزاحة بين المصدر والوجهة عبر الضربات.
معطّل: تبدأ كل ضربة من نقطة المصدر الأصلية.
تحدد Alt+نقرة نقطة مصدر جديدة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.1">
      <source>Source: %1</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المصدر: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.alt.click.to.set.source">
      <source>Alt+click to set source</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alt+نقر لتعيين المصدر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.alt.click.establishes.a.new.source.anchor">
      <source>
Alt+click establishes a new source anchor.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
تحدد Alt+نقرة نقطة مصدر جديدة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.no.valid.source.alt.click.the.image.to.set">
      <source>No valid source. Alt+click the image to set a source point, then paint to clone.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا يوجد مصدر صالح. اضغط Alt مع النقر على الصورة لتحديد المصدر، ثم ارسم للاستنساخ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.size">
      <source>Size</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحجم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.opacity">
      <source>Opacity</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العتامة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.hardness">
      <source>Hardness</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصلابة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.flow">
      <source>Flow</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التدفق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.spacing">
      <source>Spacing</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التباعد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.adaptation">
      <source>Adaptation</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التكيّف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.aligned">
      <source>Aligned</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ColorDialog</name>
    <message id="color.dialog.original.color.new.color">
      <source>Original color / New color</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللون الأصلي / اللون الجديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.desktop.color.picking.is.unavailable">
      <source>Desktop color picking is unavailable.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التقاط لون من سطح المكتب غير متاح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.could.not.start.desktop.color.picking">
      <source>Could not start desktop color picking.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء التقاط لون من سطح المكتب.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.could.not.sample.this.screen">
      <source>Could not sample this screen.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر أخذ عينة من هذه الشاشة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.invalid.desktop.color.response">
      <source>Invalid desktop color response.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استجابة لون سطح المكتب غير صالحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.select.color">
      <source>Select color</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختيار لون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.close">
      <source>Close</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.close.color.picker">
      <source>Close color picker</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق منتقي الألوان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.pick.screen.color">
      <source>Pick screen color</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التقاط لون من الشاشة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.select.a.screen.color.escape.cancels">
      <source>Select a screen color; Escape cancels.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر لونًا من الشاشة؛ Escape للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ColorPicker</name>
    <message id="color.picker.hue">
      <source>Hue</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>درجة اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.saturation.and.brightness">
      <source>Saturation and brightness</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التشبع والسطوع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.saturation.left.to.right.brightness.bottom.to.top">
      <source>Saturation left to right; brightness bottom to top</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التشبع من اليسار إلى اليمين؛ والسطوع من الأسفل إلى الأعلى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.saturation">
      <source>Saturation</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التشبع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.brightness">
      <source>Brightness</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>السطوع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.red">
      <source>Red</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأحمر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.green">
      <source>Green</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأخضر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.blue">
      <source>Blue</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأزرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.hex.color">
      <source>Hex color</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللون بالنظام الست عشري</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.rrggbb.or.rrggbbaa">
      <source>#RRGGBB or #RRGGBBAA</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>#RRGGBB أو #RRGGBBAA</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.alpha">
      <source>Alpha</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ألفا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.a">
      <source>A</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>A</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.rrggbb">
      <source>#RRGGBB</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>#RRGGBB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ColorSelector</name>
    <message id="color.selector.reset.black.white">
      <source>Reset to Black and White</source>
      <extracomment>Tools-panel color reset button and configurable shortcut command.</extracomment>
      <translation>إعادة الضبط إلى الأسود والأبيض</translation>
    </message>
    <message id="color.selector.reset.black.white.hint">
      <source>Reset colors ({{ResetColorsAction}})
Set primary to black and secondary to white, with primary active.</source>
      <extracomment>Tools-panel button tooltip. Preserve the configurable shortcut token.</extracomment>
      <translation>إعادة ضبط الألوان ({{ResetColorsAction}})
ضبط اللون الأساسي على الأسود والثانوي على الأبيض، وتفعيل اللون الأساسي.</translation>
    </message>
    <message id="color.selector.switch.active.color.x">
      <source>Switch active color (X)</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل اللون النشط (X)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.selector.switch.active.color">
      <source>Switch active color</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل اللون النشط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.selector.working.color">
      <source>Working color</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون العمل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.selector.click.to.activate.click.the.active.swatch.to.edit">
      <source>
Click to activate; click the active swatch to edit.
RGBA includes sampled alpha.</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
انقر للتفعيل؛ وانقر اللون النشط لتعديله.
تشمل RGBA ألفا العينة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>CropOptionsPage</name>
    <message id="crop.options.page.px">
      <source> px</source>
      <extracomment>CropOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>EffectsPanel</name>
    <message id="effects.panel.pixel.alpha.shapes.effects">
      <source>Pixel Alpha Shapes Effects</source>
      <extracomment>Layer-wide advanced blending option. Pixel alpha means the original pixels' transparency, not layer opacity or Fill.</extracomment>
      <translation>ألفا البكسلات تشكّل التأثيرات</translation>
    </message>
    <message id="effects.panel.pixel.alpha.shapes.effects.hint">
      <source>Use the original pixel transparency to shape this layer's effects. Turn off to let only the mask shape effects, when applied before rendering. Pixel content and opacity are unchanged.</source>
      <extracomment>Tooltip for a layer-wide effects geometry option. The original pixels remain transparent even when their alpha no longer shapes effects.</extracomment>
      <translation>استخدام شفافية البكسلات الأصلية لتشكيل تأثيرات الطبقة. عطّل الخيار لتشكيل التأثيرات بالقناع وحده عند تطبيقه قبل التصيير. لا يتغير محتوى البكسلات أو عتامتها.</translation>
    </message>
    <message id="effects.panel.mask.effects.after.rendering">
      <source>Mask Effects After Rendering</source>
      <extracomment>Layer-wide advanced blending option. When enabled, the layer mask clips already-rendered effects instead of creating their boundaries.</extracomment>
      <translation>حجب التأثيرات بالقناع بعد التصيير</translation>
    </message>
    <message id="effects.panel.mask.effects.after.rendering.hint">
      <source>Apply the layer mask after rendering to hide both pixels and effects. Turn off to let the mask shape effect boundaries. The mask hides the layer's pixels in either mode.</source>
      <extracomment>Tooltip for applying the layer mask after effects versus including the mask in effects geometry.</extracomment>
      <translation>تطبيق قناع الطبقة بعد التصيير لإخفاء البكسلات والتأثيرات معًا. عطّل الخيار ليشكّل القناع حدود التأثيرات. يخفي القناع بكسلات الطبقة في كلا الوضعين.</translation>
    </message>
    <message id="effects.panel.reset">
      <source>Reset</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.reset.the.current.effect">
      <source>Reset the current effect</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط التأثير الحالي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.enabled">
      <source>Enabled</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مفعّل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.blend">
      <source>Blend</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المزج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.position">
      <source>Position</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الموضع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.inside">
      <source>Inside</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>داخلي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.center">
      <source>Center</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وسط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.outside">
      <source>Outside</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خارجي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.type">
      <source>Type</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>النوع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.linear">
      <source>Linear</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.radial">
      <source>Radial</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شعاعي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.reverse">
      <source>Reverse</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عكس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.opacity">
      <source>Opacity</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العتامة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.size">
      <source>Size</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحجم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.choke">
      <source>Choke</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التضييق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.spread">
      <source>Spread</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الانتشار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.angle">
      <source>Angle</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الزاوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.distance">
      <source>Distance</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسافة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.scale">
      <source>Scale</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.local.pixels.effects.stay.independent.enable.each.effect.separately">
      <source>Local pixels · effects stay independent. Enable each effect separately.</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بكسلات محلية · تأثيرات مستقلة. فعّل كل تأثير على حدة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.shadow">
      <source>Shadow</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الظل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.highlight">
      <source>Highlight</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإضاءة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.end">
      <source>End</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>النهاية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.start">
      <source>Start</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البداية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.color">
      <source>Color</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.1.2">
      <source>%1: %2</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1: %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.preparing.effects.1">
      <source>Preparing effects · %1%</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تجهيز التأثيرات · %1%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>EffectsPanelBevel</name>
    <message id="effects.panel.bevel.structure.smooth">
      <source>Structure · Smooth</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البنية · ناعمة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.style">
      <source>Style</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>النمط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.inner.bevel">
      <source>Inner Bevel</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شطبة داخلية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.outer.bevel">
      <source>Outer Bevel</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شطبة خارجية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.emboss">
      <source>Emboss</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نقش بارز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.direction">
      <source>Direction</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاتجاه</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.up">
      <source>Up</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بارز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.down">
      <source>Down</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>غائر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.depth">
      <source>Depth</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العمق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.size">
      <source>Size</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحجم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.soften">
      <source>Soften</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التنعيم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.lighting">
      <source>Lighting</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإضاءة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.angle">
      <source>Angle</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الزاوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.altitude">
      <source>Altitude</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>زاوية الارتفاع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.highlight.blend">
      <source>Highlight blend</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مزج الإضاءة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.highlight.opacity">
      <source>Highlight opacity</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة الإضاءة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.shadow.blend">
      <source>Shadow blend</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مزج الظل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.shadow.opacity">
      <source>Shadow opacity</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة الظل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.contour">
      <source>Contour</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المنحنى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.surface.profile">
      <source>Surface Profile</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>منحنى السطح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.gloss.contour">
      <source>Gloss Contour</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>منحنى اللمعان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.enabled">
      <source>Enabled</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مفعّل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.linear.segments">
      <source>Linear segments</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مقاطع خطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.smooth.curve">
      <source>Smooth curve</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>منحنى ناعم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.corner.point">
      <source>Corner point</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نقطة زاوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.input">
      <source>Input</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإدخال</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.output">
      <source>Output</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الناتج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.remove.point">
      <source>Remove point</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف النقطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.identity">
      <source>Identity</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محايد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.glossy">
      <source>Glossy</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لامع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.ring">
      <source>Ring</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حلقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.double.ring">
      <source>Double Ring</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حلقة مزدوجة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.custom">
      <source>Custom</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.linear">
      <source>Linear</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.rounded">
      <source>Rounded</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مستدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.concave">
      <source>Concave</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مقعر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.ridged">
      <source>Ridged</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ذو نتوء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ExportDialog</name>
    <message id="export.dialog.the.encoded.image.preview.will.appear.here">
      <source>The encoded image preview will appear here.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ستظهر معاينة الصورة المرمّزة هنا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.updating.encoded.preview">
      <source>Updating encoded preview…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تحديث المعاينة المرمّزة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.choose.a.destination.for.the.exported.image">
      <source>Choose a destination for the exported image.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر مكان حفظ الصورة المصدّرة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.output.1">
      <source>Output: %1</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الناتج: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.original.1.2.px.3">
      <source>Original: %1 × %2 px%3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأصل: %1 × %2 px%3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.custom.proportions">
      <source> · custom proportions</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> · أبعاد مخصصة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preview.disabled">
      <source>Preview disabled.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المعاينة معطّلة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.the.preview.will.appear.here">
      <source>The preview will appear here.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ستظهر المعاينة هنا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.page.preview">
      <source>Page preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة الصفحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.composite.preview">
      <source>Composite preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة الصورة المركبة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.encoded.preview">
      <source>Encoded preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة الملف المرمّز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.canonical.page.preview.checkerboard.is.never.exported.pdf.viewers">
      <source>Canonical page preview · checkerboard is never exported. PDF viewers may rasterize text edges differently.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة الصفحة · لا تُصدّر مربعات الشفافية. قد تختلف حواف النص حسب عارض PDF.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.composite.preview.checkerboard.is.not.exported">
      <source>Composite preview · Checkerboard is not exported.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة المركّب · لا تُصدّر مربعات الشفافية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.decoded.from.the.encoded.file.checkerboard.is.preview.only">
      <source>Decoded from the encoded file · checkerboard is preview-only.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مفكوك من الملف المرمّز · مربعات الشفافية للمعاينة فقط.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.background.color">
      <source>Export background color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون خلفية التصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export">
      <source>Export</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.close.export">
      <source>Close Export</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق التصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.close">
      <source>Close</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.format">
      <source>Export format</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>صيغة التصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.png">
      <source>PNG</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PNG</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.jpeg">
      <source>JPEG</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>JPEG</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.webp">
      <source>WebP</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>WebP</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.pdf">
      <source>PDF</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.psd">
      <source>PSD</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.destination">
      <source>Destination</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الوجهة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.choose.an.export.destination">
      <source>Choose an export destination…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر وجهة التصدير…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.browse">
      <source>Browse…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استعراض…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.selected.layers.only">
      <source>Export selected layers</source>
      <translation>تصدير الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="export.dialog.selected.layers.hint">
      <source>Fit the image to the visible selected layers. Selecting a group includes its children.</source>
      <translation>اضبط حجم الصورة ليلائم الطبقات المحددة المرئية. عند تحديد مجموعة تُضمَّن طبقاتها.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="export.dialog.selected.layers.empty">
      <source>Select layers with visible content to export.</source>
      <translation>حدد طبقات ذات محتوى مرئي لتصديرها.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="export.dialog.output.size">
      <source>Output size</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أبعاد الناتج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.width">
      <source>Width</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العرض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.height">
      <source>Height</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الارتفاع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.px">
      <source> px</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.type.an.exact.pixel.dimension.press.enter.or.leave">
      <source>Type an exact pixel dimension. Press Enter or leave the field to apply.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أدخل بُعدًا دقيقًا بالبكسل. اضغط Enter أو اخرج من الحقل للتطبيق.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.scale">
      <source>Scale</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.type.a.percentage.and.press.enter.or.leave.the">
      <source>Type a percentage and press Enter or leave the field to apply. Scale both original document dimensions together. Unlock aspect and edit Width/Height for custom proportions.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أدخل نسبة ثم اضغط Enter أو اخرج من الحقل. يتغير بُعدا المستند معًا. فك قفل النسبة لتعديل العرض والارتفاع منفصلين.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lock.aspect.ratio">
      <source>Lock aspect ratio</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قفل نسبة الأبعاد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preserve.the.current.width.to.height.ratio.when.editing">
      <source>Preserve the current width-to-height ratio when editing either dimension</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ نسبة العرض إلى الارتفاع عند تعديل أحد البُعدين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.format.options">
      <source>Format options</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خيارات الصيغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.compression.effort">
      <source>Compression effort</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جهد الضغط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.flatten.transparency.over.a.color">
      <source>Flatten transparency over a color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الشفافية فوق لون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.png.background.color">
      <source>PNG background color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون خلفية PNG</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossless.rgb.rgba.transparency.is.preserved.unless.flattened.compression">
      <source>Lossless RGB/RGBA · transparency is preserved unless flattened. Compression changes encoding effort and file size, never visual quality.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>RGB/RGBA دون فقدان · تُحفظ الشفافية ما لم تُسطّح. يغيّر الضغط وقت الترميز وحجم الملف، لا الجودة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.quality">
      <source>Quality</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الجودة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.jpeg.matte.color">
      <source>JPEG matte color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون خلفية JPEG</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.jpeg.has.no.transparency.the.finished.document.is.flattened">
      <source>JPEG has no transparency. The finished document is flattened over this color. Inspect colored edges at 100%. Quality 91–100 uses 4:4:4 color; lower values use 4:2:0. Maximum quality is still lossy.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا يدعم JPEG الشفافية؛ يُسطّح المستند فوق هذا اللون. افحص الحواف عند 100%. تستخدم الجودة 91–100 أخذ عينات 4:4:4، والأقل 4:2:0. حتى الجودة القصوى تتضمن فقدانًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.webp.compression.mode">
      <source>WebP compression mode</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع ضغط WebP</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossy">
      <source>Lossy</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مع فقدان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossless">
      <source>Lossless</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بدون فقدان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.encoding.effort">
      <source>Encoding effort</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جهد الترميز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossless.is.an.explicit.encoding.mode.not.quality.100">
      <source>Lossless is an explicit encoding mode, not Quality 100. Alpha is encoded losslessly. Maximum output: 16383 × 16383 px.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دون فقدان وضع ترميز مستقل، وليس جودة 100. تُرمّز ألفا دون فقدان. أقصى حجم: 16383 × 16383 px.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.enable.preview">
      <source>Enable preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تفعيل المعاينة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.fit">
      <source>Fit</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملاءمة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.fit.the.encoded.result.in.the.preview.without.enlarging">
      <source>Fit the encoded result in the preview without enlarging it</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملاءمة النتيجة للمعاينة دون تكبيرها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.one.output.pixel.per.display.pixel.use.the.scroll">
      <source>One output pixel per display pixel; use the scroll bars to inspect larger images</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بكسل خرج لكل بكسل عرض؛ استخدم التمرير لفحص الصور الأكبر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preparing.export.preview">
      <source>Preparing export preview…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إعداد معاينة التصدير…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.reset.settings">
      <source>Reset Settings</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط الإعدادات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.restore.original.dimensions.100.aspect.lock.and.default.encoding">
      <source>Restore original dimensions (100%), aspect lock, and default encoding options and background colors. Keep the current format and filename.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استعادة الأبعاد الأصلية (100%) وقفل النسبة وخيارات الترميز وألوان الخلفية الافتراضية. يُحفظ التنسيق والاسم الحاليان.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.location">
      <source>Open location</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح الموقع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.cancel">
      <source>Cancel</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.cancel.this.export.and.keep.the.export.panel.open">
      <source>Cancel this export and keep the export panel open.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء هذا التصدير وإبقاء لوحة التصدير مفتوحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preparing.preview">
      <source>Preparing preview…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تجهيز المعاينة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.destination">
      <source>Export destination</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وجهة التصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.no.current.encoded.preview.is.available">
      <source>No current encoded preview is available.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا توجد معاينة مرمّزة حالية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.1.2.px.actual.encoded.size.3">
      <source>%1 × %2 px · actual encoded size: %3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 × %2 px · الحجم الفعلي بعد الترميز: %3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.cancelled.you.can.adjust.the.settings.and.try">
      <source>Export cancelled. You can adjust the settings and try again.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التصدير. يمكنك تعديل الإعدادات وإعادة المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.psd.1.2.px">
      <source>PSD · %1 × %2 px</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD · %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.page.1.of.2.3.4.pt.5.6">
      <source>Page %1 of %2 · %3 × %4 pt · %5 × %6 px%7</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصفحة %1 من %2 · %3 × %4 pt · %5 × %6 px%7</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.empty.bounds.canvas.size.blank.page">
      <source> · empty bounds: canvas-size blank page</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> · حدود فارغة: صفحة فارغة بحجم مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.exported.1.2.page.s.3">
      <source>Exported %1 · %2 page(s) · %3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تصدير %1 · عدد الصفحات: %2 · %3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.exported.1.2.3.px.4">
      <source>Exported %1 · %2 × %3 px · %4</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تصدير %1 · %2 × %3 px · %4</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.successfully.exported">
      <source>Successfully exported</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم التصدير بنجاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.close.export.confirmation">
      <source>Close export confirmation</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق تأكيد التصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.1.2.page.s.3">
      <source>%1
%2 page(s) · %3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1
الصفحات: %2 · %3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.1.2.3.px.4">
      <source>%1
%2 × %3 px · %4</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1
%2 × %3 px · %4</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.pdf">
      <source>Open PDF</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.psd">
      <source>Open PSD</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح PSD</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.image">
      <source>Open image</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح صورة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.browse.location">
      <source>Browse location</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استعراض الموقع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.succeeded.could.not.open.1">
      <source>Export succeeded. Could not open %1.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نجح التصدير. تعذّر فتح %1.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FeedbackDialog</name>
    <message id="feedback.dialog.unavailable">
      <source>Unavailable</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>غير متاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.1.gib">
      <source>%1 GiB</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 GiB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.os.1.gpu.2.cpu.3.ram.4">
      <source>OS: %1
GPU: %2
CPU: %3
RAM: %4</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>النظام: %1
GPU: %2
CPU: %3
RAM: %4</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.submit.feedback.bug.report">
      <source>Submit feedback / bug report</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إرسال ملاحظة / بلاغ عن خلل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.we.appreciate.your.feedback">
      <source>We appreciate your feedback</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نقدّر ملاحظاتك</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.share.an.idea.or.tell.us.what.went.wrong">
      <source>Share an idea or tell us what went wrong. For bugs, include the steps and what you expected.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شارك فكرة أو أخبرنا بالمشكلة. عند الإبلاغ عن خلل، اذكر الخطوات والنتيجة المتوقعة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.category">
      <source>Category</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الفئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.bug.report">
      <source>Bug report</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإبلاغ عن مشكلة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.feature.request">
      <source>Feature request</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طلب ميزة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.improvement">
      <source>Improvement</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.other">
      <source>Other</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أخرى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.feedback.or.bug.report">
      <source>Feedback or bug report</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملاحظات أو بلاغ عن خلل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.describe.your.feedback.here">
      <source>Describe your feedback here…</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اكتب ملاحظاتك هنا…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.1.2">
      <source>%1 / %2</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 / %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.email.optional.for.follow.up">
      <source>Email (optional, for follow-up)</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البريد الإلكتروني (اختياري، للمتابعة)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.you.example.com">
      <source>you@example.com</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>you@example.com</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.submit.system.info">
      <source>Submit system info</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إرسال معلومات النظام</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.system.info.preview">
      <source>System info preview</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة معلومات النظام</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.system.details.are.included.only.if.checked.your.message">
      <source>System details are included only if checked. Your message and optional email are sent to Vulkana; avoid sharing sensitive information.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا تُضمّن تفاصيل النظام إلا عند تحديد الخيار. تُرسل رسالتك وبريدك الاختياري إلى Vulkana؛ تجنّب المعلومات الحساسة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.cancel">
      <source>Cancel</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.submit">
      <source>Submit</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إرسال</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.sending">
      <source>Sending…</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ الإرسال…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.feedback.is.not.configured.for.this.build">
      <source>Feedback is not configured for this build.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إرسال الملاحظات غير مهيأ لهذا البناء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.thank.you.for.your.feedback">
      <source>Thank you for your feedback!</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شكرًا على ملاحظاتك!</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.your.report.has.been.submitted.thank.you.for.helping">
      <source>Your report has been submitted. Thank you for helping improve Vulkana.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم إرسال بلاغك. شكرًا لمساعدتك في تحسين Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.ok">
      <source>OK</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>موافق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FeedbackService</name>
    <message id="feedback.service.submission.could.not.be.confirmed.check.your.connection.before">
      <source>Submission could not be confirmed. Check your connection before trying again.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تأكيد الإرسال. تحقق من اتصالك قبل إعادة المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.choose.a.category.and.enter.feedback.up.to.2">
      <source>Choose a category and enter feedback (up to 2,000 characters).</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر فئة واكتب ملاحظاتك (حتى 2,000 حرف).</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.sending.feedback">
      <source>Sending feedback…</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إرسال الملاحظات…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.the.feedback.service.returned.an.unexpected.response.please.try">
      <source>The feedback service returned an unexpected response. Please try again later.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أعادت خدمة الملاحظات استجابة غير متوقعة. أعد المحاولة لاحقًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.too.many.reports.please.wait.before.trying.again">
      <source>Too many reports. Please wait before trying again.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُرسلت بلاغات كثيرة. انتظر قبل إعادة المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.the.report.was.not.accepted.check.its.contents.and">
      <source>The report was not accepted. Check its contents and try again.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يُقبل البلاغ. تحقق من محتواه وأعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.could.not.send.feedback.please.try.again.later">
      <source>Could not send feedback. Please try again later.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إرسال الملاحظات. أعد المحاولة لاحقًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.submission.could.not.be.confirmed.please.try.again.later">
      <source>Submission could not be confirmed. Please try again later.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تأكيد الإرسال. أعد المحاولة لاحقًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FiltersPanel</name>
    <message id="filters.panel.hold.for.before">
      <source>Hold for Before</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط باستمرار لرؤية الحالة السابقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.bypass.this.layer.s.spatial.filters.on.canvas.only">
      <source>Bypass this layer's spatial filters on canvas only. Color adjustments remain applied. Release to return to After.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاوز المرشحات المكانية على اللوحة فقط. تبقى تعديلات اللون مطبّقة. أفلت للعودة إلى النتيجة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.link.horizontal.vertical">
      <source>Link horizontal / vertical</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ربط المحورين الأفقي والرأسي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.horizontal">
      <source>Horizontal</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أفقي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.px">
      <source> px</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.vertical">
      <source>Vertical</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عمودي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.smooth.separable.gaussian.radius.3.zero.is.unchanged.amounts">
      <source>Smooth, separable Gaussian. Radius = 3σ; zero is unchanged. Amounts use layer-local pixels, so transforms carry the effect with the layer.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه غاوسي ناعم قابل للفصل. نصف القطر = 3σ؛ الصفر لا يغيّر شيئًا. الوحدات بكسلات محلية، لذا يتبع التأثير تحويل الطبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.distance">
      <source>Distance</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسافة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.angle">
      <source>Angle</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الزاوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.distance.is.the.full.centered.trail.length.in.local">
      <source>Distance is the full centered trail length in local pixels. 0° runs horizontally; 90° vertically. The layer origin does not move.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسافة طول الأثر الكامل المتمركز بالبكسلات المحلية. 0° أفقي و90° عمودي. لا يتحرك أصل الطبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.radius">
      <source>Radius</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نصف القطر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.circular.aperture">
      <source>Circular aperture</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتحة دائرية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.1.blades">
      <source>%1 blades</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 شفرات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.aperture.rotation">
      <source>Aperture rotation</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دوران الفتحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.uniform.aperture.shaped.defocus.not.depth.aware.lens.simulation">
      <source>Uniform aperture-shaped defocus, not depth-aware lens simulation. Radius is the aperture's outer radius; polygon rotation is clockwise.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موحد بشكل الفتحة، لا محاكاة عدسة مدركة للعمق. نصف القطر هو الخارجي للفتحة؛ ودوران المضلع مع عقارب الساعة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.transparent.outside.the.source.captured.masks.restrict.the.result">
      <source>Transparent outside the source. Captured masks restrict the result, not the input neighborhood. Order: adjustments → Gaussian → Motion → Lens → effects → final crop/opacity.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شفاف خارج المصدر. تقيّد الأقنعة الملتقطة النتيجة لا جوار المدخل. الترتيب: تعديلات ← غاوسي ← حركة ← عدسة ← تأثيرات ← اقتصاص/عتامة نهائيان.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.cancel.processing">
      <source>Cancel processing</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء المعالجة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.enabled">
      <source>Enabled</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مفعّل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.reset">
      <source>Reset</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.disable.this.filter.and.reset.its.settings.and.captured">
      <source>Disable this filter and reset its settings and captured selection.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعطيل هذا المرشح وإعادة ضبط إعداداته والتحديد الملتقط.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.preserve.alpha">
      <source>Preserve Alpha</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحفاظ على الشفافية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.keep.original.transparency.soften.only.color.detail.using.alpha">
      <source>Keep original transparency; soften only color detail using alpha-weighted neighbors. Off allows silhouettes and trails to spread into transparency.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ الشفافية الأصلية وتنعيم اللون فقط باستخدام جوار موزون بألفا. يتيح التعطيل امتداد الحدود والآثار إلى الشفافية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.whole.layer">
      <source>Whole Layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة كاملة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.captured.selection">
      <source>Captured Selection</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد المحفوظ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.capture">
      <source>Capture</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التقاط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.show.captured.region">
      <source>Show captured region</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار المنطقة المحفوظة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.1.primary.layer">
      <source>%1 · primary layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · الطبقة الرئيسية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.select.a.raster.text.or.shape.layer">
      <source>Select a raster, text, or shape layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدد طبقة نقطية أو نصية أو شكلًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.captured.empty.mask.no.affected.pixels">
      <source>Captured empty mask · no affected pixels</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع ملتقط فارغ · لا توجد بكسلات متأثرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.captured.mask.follows.this.layer">
      <source>Captured mask · follows this layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع ملتقط · يتبع هذه الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.preparing.layer.filters">
      <source>Preparing layer filters…</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إعداد مرشحات الطبقة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FontFamilyPicker</name>
    <message id="font.family.picker.no.font.selected.click.back.into.text.to.keep">
      <source>No font selected. Click back into text to keep its existing font.</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يُحدّد خط. انقر داخل النص للاحتفاظ بخطه الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="font.family.picker.best.match.1.select.a.result.or.click.back">
      <source>Best match: %1. Select a result or click back into text to apply.</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أفضل تطابق: %1. اختر نتيجة أو انقر داخل النص للتطبيق.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="font.family.picker.mixed.fonts">
      <source>Mixed fonts</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خطوط متعددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="font.family.picker.search.fonts.by.name.fragments.in.any.order">
      <source>Search fonts by name fragments in any order.</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البحث عن الخطوط بأجزاء الاسم بأي ترتيب.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>LayerListModel</name>
    <message id="layer.list.model.clipping.mask.group.bottommost.child.is.the.base.reorder">
      <source>Clipping mask group · Bottommost child is the base · Reorder to change the base</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة قص · العنصر السفلي هو الأساس · غيّر الترتيب لتغيير الأساس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.content.thumbnail.edit.layer.mask.thumbnail.edit.coverage.white">
      <source>Content thumbnail: edit layer · Mask thumbnail: edit coverage
White reveals · Black hides · Gray is partial · Right-click for mask actions</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مصغّر المحتوى: تعديل الطبقة · مصغّر القناع: تعديل التغطية
الأبيض يكشف · الأسود يخفي · الرمادي جزئي · نقرة يمنى لإجراءات القناع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.1.2.immediate.items.3">
      <source>%1 · %2 immediate items
%3</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · العناصر المباشرة: %2
%3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.1.f2.to.rename.right.click.for.organization">
      <source>%1
F2 to rename · right-click for organization</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1
F2 لإعادة التسمية · نقرة يمنى للتنظيم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.folder">
      <source>Folder</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجلد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.pass.through.group">
      <source>Pass-through group</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة تمرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.organizes.content.no.opacity.or.transform.drop.inside.to">
      <source>Organizes content; no opacity or transform. Drop inside to reparent.</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ينظّم المحتوى دون عتامة أو تحويل. أفلت داخله لتغيير الحاوية الأصلية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.move.transform.moves.all.members.including.hidden.layers.ungroup">
      <source>Move/Transform moves all members, including hidden layers. Ungroup keeps editable content.</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يحرّك التحريك/التحويل كل العناصر، بما فيها الطبقات المخفية. يحفظ فك التجميع المحتوى القابل للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.raster.layer">
      <source>Raster layer</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نقطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.editable.text.layer">
      <source>Editable text layer</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نص قابلة للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.editable.shape.layer">
      <source>Editable shape layer</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة شكل قابلة للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>LayerListView</name>
    <message id="layer.list.view.layer.name">
      <source>Layer name</source>
      <extracomment>LayerListView presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسم الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.view.enter.to.rename.escape.to.cancel.click.elsewhere.to">
      <source>Enter to rename · Escape to cancel · click elsewhere to confirm</source>
      <extracomment>LayerListView presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enter لإعادة التسمية · Escape للإلغاء · انقر خارجًا للتأكيد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.view.1.selected.items">
      <source>%1 selected items</source>
      <extracomment>LayerListView presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 عناصر محددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>LocalBlurOptionsPage</name>
    <message id="local.blur.options.page.brush.footprint.diameter.in.document.pixels">
      <source>Brush footprint diameter in document pixels</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قطر بصمة الفرشاة ببكسلات المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.brush.edge.coverage.independent.of.blur.radius">
      <source>Brush edge coverage; independent of blur radius</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغطية حافة الفرشاة؛ مستقلة عن نصف قطر التمويه</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.maximum.color.softening.influence.per.stroke.flow.controls.buildup">
      <source>Maximum color-softening influence per stroke; Flow controls buildup. Alpha is preserved.</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أقصى تنعيم للون في كل ضربة؛ يتحكم التدفق بالتراكم. تُحفظ ألفا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.gaussian.neighborhood.radius.in.document.pixels.independent.of.layer">
      <source>Gaussian neighborhood radius in document pixels, independent of layer scale. Radius = 3σ; zero leaves pixels unchanged.</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نصف قطر الجوار الغاوسي ببكسلات المستند، مستقل عن مقياس الطبقة. نصف القطر = 3σ؛ الصفر لا يغيّر البكسلات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.blur.radius">
      <source>Blur Radius</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نصف قطر التمويه</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.size">
      <source>Size</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحجم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.hardness">
      <source>Hardness</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصلابة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.strength">
      <source>Strength</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الشدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindow</name>
    <message id="main.window.invalid.transform.keep.corners.convex.and.away.from.a">
      <source>Invalid transform — keep corners convex and away from a projective horizon</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل غير صالح — أبقِ الزوايا محدّبة وبعيدة عن الأفق الإسقاطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.invalid.transform.last.valid.position.retained">
      <source>Invalid transform — last valid position retained</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل غير صالح — حُفظ آخر موضع صالح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.selection">
      <source>Transform Selection</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.the.selection.boundary.without.changing.layer.pixels">
      <source>Transform the selection boundary without changing layer pixels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل حدود التحديد دون تغيير بكسلات الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.selected.pixels">
      <source>Transform Selected Pixels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cut.and.transform.the.selected.raw.pixels.on.the">
      <source>Cut and transform the selected raw pixels on the primary raster layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قص وتحويل البكسلات الخام المحددة في الطبقة النقطية الأساسية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.selected.layers">
      <source>Delete Selected Layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selected.layer.outlines">
      <source>Selected layer outlines</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدود الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.show.each.selected.layer.s.bounds.in.move.mode">
      <source>Show each selected layer's bounds in Move mode · O</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار حدود كل طبقة محددة في وضع التحريك · O</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.close.document">
      <source>Close Document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.next.document">
      <source>Next document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المستند التالي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.previous.document">
      <source>Previous document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المستند السابق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export">
      <source>Export…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصدير…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.preferences">
      <source>Preferences…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التفضيلات…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.adjustment.layer">
      <source>New Adjustment Layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة تعديل جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.mask">
      <source>Layer Mask</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.snapping">
      <source>Snapping</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المحاذاة المغناطيسية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.snap.to">
      <source>Snap To</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة إلى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas">
      <source>Canvas</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللوحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layers">
      <source>Layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pixel.preview">
      <source>Pixel Preview</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.preview.the.native.document.pixels.used.by.lossless.png">
      <source>Preview the native document pixels used by lossless PNG output; source layers remain editable.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة بكسلات المستند الأصلية المستخدمة في PNG دون فقدان؛ تبقى الطبقات قابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pixel.preview.shift.p">
      <source>Pixel Preview · Shift+P</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة البكسلات · Shift+P</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.exit">
      <source>Exit</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خروج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.exit.pixel.preview.shift.p">
      <source>Exit Pixel Preview · Shift+P</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الخروج من معاينة البكسلات · Shift+P</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pixel.preview.unavailable.1.source.layers.are.unchanged">
      <source>Pixel Preview unavailable: %1. Source layers are unchanged.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة البكسلات غير متاحة: %1. لم تتغير طبقات المصدر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.swatches">
      <source>Swatches</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عينات الألوان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters">
      <source>Filters</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المرشحات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.help">
      <source>&amp;Help</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;مساعدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documentation">
      <source>Documentation</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدليل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documentation.will.be.available.here.in.a.future.update">
      <source>Documentation will be available here in a future update.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>سيتوفر الدليل هنا في تحديث قادم.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.submit.feedback.bug.report">
      <source>Submit feedback / bug report…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إرسال ملاحظات / الإبلاغ عن مشكلة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.about.vulkana">
      <source>About Vulkana</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حول Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.add.raster.layer">
      <source>Add raster layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة طبقة نقطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.selected.layers.2">
      <source>Delete selected layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.add.layer.mask">
      <source>Add layer mask</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة قناع طبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.effects">
      <source>Layer effects</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تأثيرات الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.adjustment.layer.2">
      <source>New adjustment layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة تعديل جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.source.1">
      <source>Source: %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المصدر: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.alt.click.to.set.a.clone.source">
      <source>Alt-click to set a clone source</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alt+نقر لتعيين مصدر الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.alt.click.sets.a.new.source.changing.the.destination">
      <source>
Alt-click sets a new source. Changing the destination keeps this anchor.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
تحدد Alt+نقرة مصدرًا جديدًا. تغيير الوجهة يحفظ هذه النقطة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.the.source.layer.then.alt.click.a.source">
      <source>Select the source layer, then Alt-click a source point on the canvas.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر الطبقة المصدر ثم اضغط Alt مع النقر على نقطة مصدر في اللوحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.automatic.source">
      <source>Spot Heal · automatic source</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية · مصدر تلقائي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.mark.a.blemish.or.scratch.and.release.to.repair">
      <source>Mark a blemish or scratch and release to repair. No source anchor needed. Escape cancels.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>علّم العيب أو الخدش وأفلت للإصلاح. لا تلزم نقطة مصدر. Escape للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.strength">
      <source>Strength: </source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القوة: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.opacity">
      <source>Opacity: </source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العتامة: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.undo.selected.pixel.transform">
      <source>Undo selected-pixel transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التراجع عن تحويل البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.undo.selection.transform">
      <source>Undo selection transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التراجع عن تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.redo.selected.pixel.transform">
      <source>Redo selected-pixel transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة تحويل البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.redo.selection.transform">
      <source>Redo selection transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.convert.to.ordinary.group">
      <source>Convert to Ordinary Group</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل إلى مجموعة عادية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.convert.to.clipping.mask.group">
      <source>Convert to Clipping Mask Group</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل إلى مجموعة أقنعة قص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.add.to.clipping.mask.group">
      <source>Add to Clipping Mask Group</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة إلى مجموعة أقنعة قص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.editing.mask.white.reveals.black.hides">
      <source>  ·  Editing MASK — white reveals / black hides</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>  ·  تحرير القناع — الأبيض يكشف / الأسود يخفي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.use.brush.eraser.or.fill.on.a.layer.mask">
      <source>Use Brush, Eraser or Fill on a layer mask. Click the content thumbnail for other pixel tools.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استخدم الفرشاة أو الممحاة أو التعبئة على قناع الطبقة. انقر مصغّر المحتوى لأدوات البكسلات الأخرى.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.layer">
      <source>Transform layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.ctrl.t.enter.applies.escape.cancels">
      <source>Transform · Ctrl+T · Enter applies · Escape cancels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل · Ctrl+T · Enter للتطبيق · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.decrease.brush.size">
      <source>Decrease brush size</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصغير حجم الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.increase.brush.size">
      <source>Increase brush size</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تكبير حجم الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.document">
      <source>&amp;New Document…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;مستند جديد…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.open">
      <source>&amp;Open…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;فتح…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.save">
      <source>&amp;Save</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;حفظ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.save.as">
      <source>Save &amp;As…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ &amp;باسم…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.again">
      <source>Export Again…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصدير مرة أخرى…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.reuse.the.last.successful.export.settings.always.confirm.before">
      <source>Reuse the last successful export settings; always confirm before replacing an existing image.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة استخدام إعدادات آخر تصدير ناجح؛ مع التأكيد دائمًا قبل استبدال صورة موجودة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.open.recent">
      <source>Open &amp;Recent</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الملفات الأ&amp;خيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.import.as.layer">
      <source>Import as Layer…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد كطبقة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.quit">
      <source>Quit</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خروج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.paste.image.as.layer">
      <source>Paste Image as Layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لصق الصورة كطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.raster.layer">
      <source>New Raster Layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نقطية جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.change.canvas.size">
      <source>Change Canvas Size…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير حجم اللوحة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.rulers">
      <source>Rulers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المساطر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.horizontal.ruler">
      <source>Horizontal ruler</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة الأفقية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vertical.ruler">
      <source>Vertical ruler</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة العمودية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fit.canvas">
      <source>Fit Canvas</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملاءمة اللوحة للنافذة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.panels">
      <source>Panels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللوحات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color">
      <source>Color</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.properties">
      <source>Properties</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الخصائص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments">
      <source>Adjustments</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعديلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.tool.rail.position">
      <source>Tool Rail Position</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>موضع شريط الأدوات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.shift.r.hold.r.for.temporary.measurement">
      <source>Measure (Shift+R) · Hold R for temporary measurement</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قياس (Shift+R) · اضغط باستمرار على R للقياس المؤقت</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.switch.active.color">
      <source>Switch active color</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل اللون النشط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blend.mode">
      <source>Blend Mode</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع المزج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.how.the.active.layer.blends.with.visible.layers.underneath">
      <source>How the active layer blends with visible layers underneath</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كيفية مزج الطبقة النشطة مع الطبقات المرئية أسفلها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.opacity">
      <source>Layer opacity</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.opacity.drag.type.a.number.or.use.the">
      <source>Layer opacity — drag, type a number, or use the arrows</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة الطبقة — اسحب أو أدخل رقمًا أو استخدم الأسهم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.folder.organizes.layers.without.changing.compositing">
      <source>New folder · organizes layers without changing compositing</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجلد جديد · ينظّم الطبقات دون تغيير التركيب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pass.through">
      <source>Pass Through</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.no.document">
      <source>No document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا يوجد مستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.file">
      <source>&amp;File</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;ملف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.edit">
      <source>&amp;Edit</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;تحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layers.2">
      <source>&amp;Layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;طبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select">
      <source>&amp;Select</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.image">
      <source>&amp;Image</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;صورة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.view">
      <source>&amp;View</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;عرض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.drag.to.dock.the.tool.rail">
      <source>Drag to dock the tool rail</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب لإرساء شريط الأدوات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.actual.vulkan.canvas.submissions.over.the.last.sample.window">
      <source>Actual Vulkan canvas submissions over the last sample window. The demand-driven canvas should read 0 FPS while idle.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عمليات عرض اللوحة الفعلية عبر Vulkan في الفترة الأخيرة. يفترض أن يعرض الرسم عند الطلب 0 FPS أثناء الخمول.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas.frame.rate">
      <source>Canvas frame rate</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معدل إطارات مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.fps">
      <source>%1 FPS</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 إطار/ث</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="files.filter.all"><source>All files (*)</source><translation>كل الملفات (*)</translation></message>
    <message id="main.window.images.and.pdf.1.all.files">
      <source>Images and PDF (%1);;All files (*)</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>صور وPDF (%1);;كل الملفات (*)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.local.blur">
      <source>Local Blur</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موضعي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.by.color">
      <source>Select by Color</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد حسب اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.select">
      <source>Smart Select</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الذكي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.crop">
      <source>Layer Crop</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اقتصاص الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vulkana.image.editor">
      <source>Vulkana Image Editor</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محرر الصور Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.group.selected.ungroup.or.explicitly.select.a.child.to">
      <source>Group selected · Ungroup or explicitly select a child to edit its text.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة محددة · فكّ التجميع أو اختر عنصرًا فرعيًا صراحةً لتحرير نصه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.organize.layers">
      <source>Organize layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنظيم الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.cancelled">
      <source>Smart selection cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التحديد الذكي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.cancelled">
      <source>Color selection cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التحديد حسب اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.layer">
      <source>Delete layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.horizontal.position">
      <source>Horizontal position</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الموضع الأفقي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vertical.position">
      <source>Vertical position</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الموضع الرأسي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.inside.right.panels">
      <source>Inside Right Panels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>داخل اللوحات اليمنى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.edit.text">
      <source>Edit text</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحرير النص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.edit.the.selected.text.layer.including.an.empty.layer">
      <source>Edit the selected text layer, including an empty layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحرير طبقة النص المحددة، حتى إن كانت فارغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.erase.mode">
      <source>Erase mode</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع الممحاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.open.document">
      <source>Open document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح مستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vulkana.project.vulkana">
      <source>Vulkana project (*.vulkana)</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مشروع Vulkana (*.vulkana)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.create.document">
      <source>Unable to create document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنشاء المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas.size.unchanged">
      <source>Canvas size unchanged</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يتغير حجم مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas.changed.from.1.2.to.3.4.px">
      <source>Canvas changed from %1 × %2 to %3 × %4 px</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغير حجم مساحة الرسم من %1 × %2 إلى %3 × %4 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.change.canvas.size">
      <source>Unable to change canvas size</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تغيير حجم مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.import.image.as.layer">
      <source>Import image as layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد صورة كطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.import.image">
      <source>Unable to import image</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر استيراد الصورة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.the.image.could.not.be.added.to.the.current">
      <source>The image could not be added to the current document.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّرت إضافة الصورة إلى المستند الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.imported.1.as.a.new.layer">
      <source>Imported %1 as a new layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم استيراد %1 كطبقة جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pasted.image.as.a.new.layer">
      <source>Pasted image as a new layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم لصق الصورة كطبقة جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.add.layer">
      <source>Unable to add layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّرت إضافة طبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.tool">
      <source>%1 tool</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أداة %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.undo.1">
      <source>Undo %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تراجع عن %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.redo.1">
      <source>Redo %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.selection.2">
      <source>Transform selection</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.selected.layers.1">
      <source>Delete selected layers · %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقات المحددة · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.a.document.must.keep.at.least.one.layer">
      <source>A document must keep at least one layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يجب أن يحتفظ المستند بطبقة واحدة على الأقل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.2.px.3.layer.4.srgb.rgba8">
      <source>%1 × %2 px  ·  %3  ·  sRGB RGBA8</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>%1 × %2 px  ·  %3 layer%4  ·  sRGB RGBA8</oldsource>
      <translation>%1 × %2 px  ·  %3  ·  sRGB RGBA8</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.empty.selection.editing.blocked">
      <source>  ·  Empty selection — editing blocked</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>  ·  تحديد فارغ — التحرير محظور</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.1.2.px">
      <source>  ·  Selection %1 × %2 px</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>  ·  التحديد %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.a.raster.layer.before.painting">
      <source>Select a raster layer before painting</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدد طبقة نقطية قبل الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.stroke.cancelled.too.many.source.pixels.at.this.layer">
      <source>Stroke cancelled: too many source pixels at this layer scale. Reduce brush size or enlarge the layer.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغيت الضربة: بكسلات المصدر كثيرة عند هذا المقياس. قلّل حجم الفرشاة أو كبّر الطبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.begin.brush.stroke">
      <source>Unable to begin brush stroke</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء ضربة الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.stroke.2.dabs.3.dirty.batches">
      <source>%1 stroke · %2 dabs · %3 dirty batches</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ضربة %1 · %2 بصمات · %3 دفعات معدّلة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.eraser.stroke.cancelled">
      <source>Eraser stroke cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغيت ضربة الممحاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.brush.stroke.cancelled">
      <source>Brush stroke cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغيت ضربة الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.brush.size.1.px">
      <source>Brush size: %1 px</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حجم الفرشاة: %1 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.move">
      <source>Move</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform">
      <source>Transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.brush">
      <source>Brush</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.text">
      <source>Text</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.2">
      <source>Select</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso">
      <source>Lasso</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الحر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning">
      <source>Cloning</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.eraser">
      <source>Eraser</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ممحاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill">
      <source>Fill</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.eyedropper">
      <source>Eyedropper</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القطّارة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape">
      <source>Shape</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure">
      <source>Measure</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.right">
      <source>Right</source>
      <translation>اليمين</translation>
    </message>
    <message id="main.window.left">
      <source>Left</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يسار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.top">
      <source>Top</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أعلى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.bottom">
      <source>Bottom</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أسفل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowBlur</name>
    <message id="main.window.blur.local.blur">
      <source>Local Blur</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موضعي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.edits.raster.source.colors.select.a.raster">
      <source>Local Blur edits raster source colors. Select a raster layer first.</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يعدّل التمويه الموضعي ألوان المصدر النقطية. اختر طبقة نقطية أولًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.preparing.original.source.and.neighborhood">
      <source>Local Blur · preparing original source and neighborhood…</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موضعي · جارٍ إعداد المصدر الأصلي والجوار…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.unable.to.start.local.blur.at.this.target.scale">
      <source>Unable to start Local Blur at this target scale.</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء التمويه الموضعي عند هذا المقياس.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.source.colors.alpha.preserved.escape.cancels">
      <source>Local Blur · source colors, alpha preserved · Escape cancels</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موضعي · ألوان المصدر، مع حفظ ألفا · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.cancelled">
      <source>Local Blur cancelled</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التمويه الموضعي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.no.changed.pixels">
      <source>Local Blur · no changed pixels</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موضعي · لم تتغير البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.applied">
      <source>Local Blur applied</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق التمويه الموضعي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowCloning</name>
    <message id="main.window.cloning.cloning">
      <source>Cloning</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.alt.click.inside.the.canvas.with.a.source.layer">
      <source>Alt-click inside the canvas with a source layer selected.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط Alt مع النقر داخل اللوحة بعد اختيار طبقة مصدر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.alt.click.within.the.visible.bounds.of.the.selected">
      <source>Alt-click within the visible bounds of the selected source layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط Alt مع النقر ضمن الحدود المرئية للطبقة المصدر المحددة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.set.a.cloning.source.first.alt.click.on.the">
      <source>Set a cloning source first: Alt-click on the selected source layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدد مصدر الاستنساخ أولًا: Alt مع النقر على الطبقة المصدر المحددة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.cloning.writes.to.raster.layers.select.or.create.a">
      <source>Cloning writes to raster layers. Select or create a raster retouch layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يكتب الاستنساخ في الطبقات النقطية. اختر أو أنشئ طبقة نقطية للتنقيح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.preparing.immutable.clone.reference.escape.cancels">
      <source>Preparing immutable clone reference… · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إعداد مرجع استنساخ ثابت… · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.clone.stroke.cancelled">
      <source>Clone stroke cancelled</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغيت ضربة الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.unable.to.start.clone.stroke.at.this.target.scale">
      <source>Unable to start clone stroke at this target scale.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء ضربة الاستنساخ عند هذا المقياس.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.destination.effects.will.be.applied.again.for.matching.appearance">
      <source>Destination effects will be applied again. For matching appearance use a Normal, 100%, unadjusted retouch layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ستُطبّق تأثيرات الوجهة مجددًا. لمطابقة المظهر، استخدم طبقة تنقيح عادية بعتامة 100% دون تعديلات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.healing.region.release.to.reconstruct.escape.cancels">
      <source>Healing region · release to reconstruct · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>منطقة التصحيح · أفلت لإعادة البناء · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.clone.stamp.escape.cancels">
      <source>Clone stamp · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ختم الاستنساخ · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.reconstructing.heal.escape.cancels">
      <source>Reconstructing Heal… · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ حساب المعالجة… · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.clone.stroke.no.changed.pixels">
      <source>Clone stroke · no changed pixels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ضربة استنساخ · لم تتغير البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.1.stroke.2.ms">
      <source>%1 stroke · %2 ms</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ضربة %1 · %2 ms</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.heal">
      <source>Heal</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.stamp">
      <source>Stamp</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ختم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowColorSelection</name>
    <message id="main.window.color.selection.fuzziness">
      <source>Fuzziness</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التفاوت</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.fuzziness.2">
      <source>Fuzziness: </source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التفاوت: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.color.alpha.distance.0.closest.match.255.all.eligible">
      <source>Color/alpha distance · 0 closest match, 255 all eligible colors. Transparent/nontransparent pixels never cross-match.</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسافة اللون/ألفا · 0 لأقرب تطابق، و255 لكل الألوان المؤهلة. لا تتطابق البكسلات الشفافة مع غير الشفافة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.sampled.reference.only.does.not.change.either.painting.color">
      <source>Sampled reference only — does not change either painting color</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مرجع العينة فقط — لا يغيّر أيًا من لوني الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.toolaction.colorselect.select.by.color.click.sample.also.inside">
      <source>{{ToolAction_colorselect}} · Select by Color; click · Sample (also inside selections)
Shift · Add; Alt · Subtract; Shift+Alt · Intersect (latched on click)
Escape · Cancel pending work
{{SelectAllAction}} / {{DeselectAction}} · Select all / deselect
{{InvertSelectionAction}} · Invert; {{LayerTransformAction}} · Transform selection
{{LayerViaCopyAction}} · Copy selected raster content to a layer
{{UndoAction}} / {{RedoAction}} · Undo / redo

Merged Visible uses the visible document. Active Layer ignores its opacity and visibility; sample within its valid extent. Transparent samples match transparent pixels only. Higher Fuzziness includes less-similar colors, refining the last sample. After source or selection changes, click again.

{{PanCanvasAction}} + left-drag / middle-drag · Pan; wheel · Zoom</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_colorselect}} · تحديد حسب اللون؛ انقر لأخذ عينة (حتى داخل التحديدات)
Shift للإضافة؛ Alt للطرح؛ Shift+Alt للتقاطع (يثبت عند النقر)
Escape لإلغاء العمل الجاري
{{SelectAllAction}} / {{DeselectAction}} · تحديد الكل / إلغاء التحديد
{{InvertSelectionAction}} للعكس؛ {{LayerTransformAction}} لتحويل التحديد
{{LayerViaCopyAction}} لنسخ المحتوى النقطي المحدد إلى طبقة
{{UndoAction}} / {{RedoAction}} · تراجع / إعادة

يستخدم المرئي المدمج المستند المرئي. تتجاهل الطبقة النشطة عتامتها وظهورها؛ خذ العينة ضمن امتدادها الصالح. تتطابق العينات الشفافة مع البكسلات الشفافة فقط. يضم التسامح الأعلى ألوانًا أقل تشابهًا لتنقيح آخر عينة. انقر مجددًا بعد تغيير المصدر أو التحديد.

{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك؛ العجلة للتكبير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات المرئية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.match.the.active.raster.text.or.shape.image.ignoring">
      <source>Match the active raster, text or shape image, ignoring layer visibility/opacity</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مطابقة صورة الطبقة النشطة، نقطية أو نصية أو شكلية، دون اعتبار ظهورها أو عتامتها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.match.the.visible.composited.document.including.hierarchy.and.layer">
      <source>Match the visible composited document, including hierarchy and layer opacity</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مطابقة المستند المرئي المركّب مع التسلسل الهرمي وعتامة الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.select.by.color">
      <source>Select by Color</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد حسب اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.click.a.color.to.select.matching.document.pixels.everywhere">
      <source>Click a color to select matching document pixels everywhere, including disconnected areas.</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>انقر لونًا لتحديد البكسلات المطابقة في المستند كله، بما فيها المناطق المنفصلة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.sampling.document.colors.escape.cancels">
      <source>Sampling document colors… · Escape cancels</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ أخذ عينات ألوان المستند… · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.refining.color.selection.escape.cancels">
      <source>Refining color selection… · Escape cancels</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تحسين التحديد حسب اللون… · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.color.selection.applied">
      <source>Color selection applied</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق التحديد حسب اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.selection.unchanged">
      <source>Selection unchanged</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يتغير التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.select.by.color.1">
      <source>Select by Color: %1</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد حسب اللون: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowDocuments</name>
    <message id="main.window.documents.open.an.image.or.start.a.new.canvas">
      <source>Open an image or start a new canvas</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>افتح صورة أو أنشئ مساحة رسم جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="document.tabs.open.folder">
      <source>Open Containing Folder</source>
      <translation>فتح المجلد الذي يحتوي على الملف</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="document.tabs.duplicate">
      <source>Duplicate</source>
      <translation>تكرار</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="document.tabs.folder.failed">
      <source>Could not open folder %1.</source>
      <translation>تعذر فتح المجلد %1.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.new.canvas">
      <source>New Canvas</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لوحة جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.open.document">
      <source>Open Document…</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح مستند…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.unable.to.copy.layers.1">
      <source>Unable to copy layers: %1</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر نسخ الطبقات: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.unsaved.document">
      <source>Unsaved document</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مستند غير محفوظ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowEffects</name>
    <message id="main.window.effects.effects.preview.failed.1">
      <source>Effects preview failed: %1</source>
      <extracomment>MainWindowEffects presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشلت معاينة التأثيرات: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.effects.could.not.finish.effects.1">
      <source>Could not finish effects: %1</source>
      <extracomment>MainWindowEffects presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء التأثيرات: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.effects.effect.color">
      <source>Effect color</source>
      <extracomment>MainWindowEffects presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون التأثير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowExport</name>
    <message id="main.window.export.match.image.extension">
      <source>Match image extension?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد مطابقة امتداد الصورة؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.the.selected.encoding.is.1.use.the.matching.filename">
      <source>The selected encoding is %1. Use the matching filename %2?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الترميز المختار هو %1. هل تريد استخدام اسم الملف المطابق %2؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.choose.a.different.destination.the.imported.source.pdf.is">
      <source>Choose a different destination; the imported source PDF is never overwritten.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر وجهة مختلفة؛ لا يُستبدل ملف PDF المصدر المستورد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.replace.source.psd">
      <source>Replace source PSD?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبدال ملف PSD الأصلي؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.this.is.the.imported.source.psd.vulkana.exports.its">
      <source>This is the imported source PSD. Vulkana exports its supported subset, not a lossless PSD round-trip. Replace the original?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هذا ملف PSD المصدر المستورد. يصدّر Vulkana الميزات المدعومة فقط، ولا يضمن حفظ جميع خصائص الأصل. هل تريد استبدال الأصل؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.replace.exported.image">
      <source>Replace exported image?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد استبدال الصورة المصدّرة؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.replace.1.the.existing.file.remains.intact.unless.export">
      <source>Replace %1? The existing file remains intact unless export finishes successfully.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد استبدال %1؟ يبقى الملف الحالي سليمًا ما لم يكتمل التصدير بنجاح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.preparing.export">
      <source>Preparing export…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تجهيز التصدير…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.rendering.document">
      <source>Rendering document…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تصيير المستند…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.encoding.1.and.decoding.preview">
      <source>Encoding %1 and decoding preview…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ ترميز %1 وفك ترميز المعاينة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing.psd">
      <source>Writing PSD…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ حفظ PSD…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.preparing.psd.export.review">
      <source>Preparing PSD export review…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إعداد مراجعة تصدير PSD…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.exporting.psd.layer.1.of.2">
      <source>Exporting PSD · layer %1 of %2…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تصدير PSD · الطبقة %1 من %2…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing.pdf">
      <source>Writing PDF…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ حفظ PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.preparing.pdf.page.preview">
      <source>Preparing PDF page preview…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إعداد معاينة صفحة PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.1.pdf.page.2.of.3">
      <source>%1 PDF · page %2 of %3…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PDF %1 · الصفحة %2 من %3…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing">
      <source>Writing</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ الحفظ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.rendering">
      <source>Rendering</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ التصيير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing.image">
      <source>Writing image…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ حفظ الصورة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.pdf.export">
      <source>Cancelling PDF export…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إلغاء تصدير PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.psd.export">
      <source>Cancelling PSD export…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إلغاء تصدير PSD…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.encoding">
      <source>Cancelling encoding…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إلغاء الترميز…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.write">
      <source>Cancelling write…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إلغاء الحفظ…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.finish.or.cancel.the.current.selection.shape.interaction.before">
      <source>Finish or cancel the current selection/shape interaction before exporting.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أكمل عملية التحديد أو الشكل الحالية أو ألغها قبل التصدير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.export.an.image.first.to.establish.export.again.settings">
      <source>Export an image first to establish Export Again settings.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>صدّر صورة أولًا لتحديد إعدادات إعادة التصدير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.exported.1.2.bytes">
      <source>Exported %1 · %2 bytes</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تصدير %1 · %2 بايت</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.exported.1.2.3.px.4.bytes">
      <source>Exported %1 · %2 × %3 px · %4 bytes</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تصدير %1 · %2 × %3 px · %4 بايت</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowFiles</name>
    <message id="main.window.files.the.updated.appimage.is.unavailable.check.its.location.and">
      <source>The updated AppImage is unavailable. Check its location and permissions.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملف AppImage المحدّث غير متاح. تحقق من موقعه وأذوناته.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.failed.to.restart.vulkana.your.open.documents.are.still">
      <source>Failed to restart Vulkana. Your open documents are still available.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّرت إعادة تشغيل Vulkana. ما تزال مستنداتك المفتوحة متاحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.finish.or.cancel.spot.heal.before.saving">
      <source>Finish or cancel Spot Heal before saving.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أكمل المعالجة الموضعية أو ألغِها قبل الحفظ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.that.project.is.already.open.in.another.tab.choose">
      <source>That project is already open in another tab. Choose a different Save As destination.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هذا المشروع مفتوح بالفعل في علامة أخرى. اختر وجهة مختلفة للحفظ باسم.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.open">
      <source>Open</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.remove.from.recent.files">
      <source>Remove from recent files</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة من الملفات الأخيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.no.recent.files">
      <source>No recent files</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا توجد ملفات أخيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.clear.recent.files">
      <source>Clear recent files</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسح قائمة الملفات الأخيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.projects.images.pdf.and.psd.vulkana.pdf.pdf.psd">
      <source>Projects, images, PDF and PSD (*.vulkana *.pdf *.PDF *.psd *.PSD *.psb *.PSB %1);;Vulkana project (*.vulkana);;PDF (*.pdf *.PDF);;PSD (*.psd *.PSD *.psb *.PSB);;Images (%1)</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مشاريع وصور وPDF وPSD (*.vulkana *.pdf *.PDF *.psd *.PSD *.psb *.PSB %1);;مشروع Vulkana (*.vulkana);;PDF (*.pdf *.PDF);;PSD (*.psd *.PSD *.psb *.PSB);;صور (%1)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.document.operation.failed">
      <source>Document operation failed</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشلت عملية المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.1.2.vulkana.image.editor">
      <source>%1%2 — Vulkana Image Editor</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1%2 — Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.finish.the.current.stroke.fill.or.drag.before.continuing">
      <source>Finish the current stroke, fill or drag before continuing.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أكمل الضربة أو التعبئة أو السحب الحالي قبل المتابعة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.unable.to.finish.transform.history.your.edits.are.retained">
      <source>Unable to finish transform history. Your edits are retained; retry or cancel the transform explicitly.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إكمال سجل التحويل. تم الاحتفاظ بتعديلاتك؛ أعد المحاولة أو ألغِ التحويل صراحةً.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.cannot.finish.the.current.edit.1">
      <source>Cannot finish the current edit: %1</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء التحرير الحالي: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.save.changes">
      <source>Save changes?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد حفظ التغييرات؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.save.changes.to.1.before.continuing">
      <source>Save changes to %1 before continuing?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد حفظ التغييرات في %1 قبل المتابعة؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.save.vulkana.project">
      <source>Save Vulkana project</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ مشروع Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.vulkana.project.vulkana">
      <source>Vulkana project (*.vulkana)</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مشروع Vulkana (*.vulkana)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.replace.project">
      <source>Replace project?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد استبدال المشروع؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.replace.1">
      <source>Replace %1?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد استبدال %1؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.saving.and.verifying.project">
      <source>Saving and verifying project…</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ حفظ المشروع والتحقق منه…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.could.not.save.1.the.previous.file.was.not">
      <source>Could not save %1. The previous file was not replaced.
%2</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر حفظ %1. لم يُستبدل الملف السابق.
%2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.saved.1">
      <source>Saved %1</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم حفظ %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.opening.project">
      <source>Opening project…</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ فتح المشروع…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.could.not.open.1.the.current.document.was.kept">
      <source>Could not open %1. The current document was kept.
%2</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر فتح %1. تم الاحتفاظ بالمستند الحالي.
%2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.opened.1">
      <source>Opened %1</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم فتح %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.project.font.substitutions">
      <source>Project font substitutions</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بدائل خطوط المشروع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowFill</name>
    <message id="main.window.fill.fill.mode">
      <source>Fill mode</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill.opacity.combined.once.with.color.alpha.and.selection">
      <source>Fill opacity, combined once with color alpha and selection coverage</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة التعبئة، تُدمج مرة واحدة مع ألفا اللون وتغطية التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.maximum.seed.relative.premultiplied.rgba.difference.0.exact.255">
      <source>Maximum seed-relative premultiplied RGBA difference · 0 exact · 255 all colors</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أقصى فرق RGBA مضروب مسبقًا بالنسبة لنقطة البداية · 0 تطابق تام · 255 كل الألوان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.updating.pixels">
      <source>Updating pixels…</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تحديث البكسلات…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill.with.background">
      <source>Fill with Background</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعبئة بلون الخلفية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill.with.foreground">
      <source>Fill with Foreground</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعبئة بلون المقدمة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.selection.layer.click.to.fill.all.selected.coverage.or">
      <source>Selection / Layer — click to fill all selected coverage, or the layer inside the canvas</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد / طبقة — انقر لتعبئة التغطية المحددة كلها، أو الطبقة داخل اللوحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.contiguous.click.to.fill.a.connected.region.on.the">
      <source>Contiguous — click to fill a connected region on the active layer</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>متصل — انقر لتعبئة منطقة متصلة في الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات المرئية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.active.layer.sample.its.pixels.without.visibility.or.layer">
      <source>Active Layer — sample its pixels without visibility or layer opacity</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة — أخذ عينة بكسلاتها دون الظهور أو عتامة الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.merged.visible.sample.the.visible.composited.document">
      <source>Merged Visible — sample the visible composited document</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المرئي المدمج — أخذ عينة المستند المرئي المركّب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.cancel.fill.and.restore.original.pixels.escape">
      <source>Cancel fill and restore original pixels · Escape</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء التعبئة واستعادة البكسلات الأصلية · Escape</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.1.failed.2">
      <source>%1 failed: %2</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشل %1: %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.1.applied">
      <source>%1 applied</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.1.made.no.changes">
      <source>%1 made no changes</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يُجرِ %1 أي تغييرات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.pixel.edit.cancelled">
      <source>Pixel edit cancelled</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي تحرير البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.cancel">
      <source>Cancel</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill">
      <source>Fill</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.eyedropper">
      <source>Eyedropper</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القطّارة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.opacity">
      <source>Opacity</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العتامة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.tolerance">
      <source>Tolerance</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تسامح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowFilters</name>
    <message id="main.window.filters.could.not.begin.filter.1">
      <source>Could not begin filter: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء المرشح: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.filter.preview.failed.1">
      <source>Filter preview failed: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشلت معاينة المرشح: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.could.not.record.the.filter.preview.retained.retry.or">
      <source>Could not record the filter. Preview retained; retry or Escape to cancel.</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تسجيل المرشح. تم الاحتفاظ بالمعاينة؛ أعد المحاولة أو اضغط Escape للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.could.not.finish.filter.1">
      <source>Could not finish filter: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء المرشح: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.could.not.capture.filter.mask.1">
      <source>Could not capture filter mask: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر التقاط قناع المرشح: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.filtering.1">
      <source>Filtering %1…</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تطبيق المرشح على %1…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.filter.preparation.failed.1">
      <source>Filter preparation failed: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشل إعداد المرشح: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowLayerMasks</name>
    <message id="main.window.layer.masks.add.layer.mask">
      <source>Add Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة قناع طبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.add.mask.from.selection">
      <source>Add Mask from Selection</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة قناع من التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.delete.layer.mask">
      <source>Delete Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.disable.layer.mask">
      <source>Disable Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعطيل قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.apply.layer.mask">
      <source>Apply Layer Mask…</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق قناع الطبقة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.add.mask.to.selection">
      <source>Add Mask to Selection</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة القناع إلى التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.invert.layer.mask">
      <source>Invert Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عكس قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.enable.layer.mask">
      <source>Enable Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تفعيل قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.editing.layer.mask.white.reveals.black.hides.brush.eraser">
      <source>Editing layer mask · White reveals, black hides · Brush, Eraser and Fill</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحرير قناع الطبقة · الأبيض يكشف والأسود يخفي · فرشاة وممحاة وتعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.editing.layer.content">
      <source>Editing layer content</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحرير محتوى الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.layer.mask.active.white.reveals.black.hides.click.the">
      <source>Layer mask active · White reveals, black hides · Click the content thumbnail to edit the layer</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع الطبقة نشط · الأبيض يكشف والأسود يخفي · انقر مصغّر المحتوى لتحرير الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.apply.layer.mask.2">
      <source>Apply layer mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.commit.this.layer.s.masked.appearance.to.raster.pixels">
      <source>Commit this layer’s masked appearance to raster pixels, including its transforms and effects? Text and shapes will become pixels. Layer opacity and blend mode are retained. Undo restores the editable original.</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد تحويل مظهر الطبقة المقنّع إلى بكسلات، بما فيه التحويلات والتأثيرات؟ سيصبح النص والأشكال بكسلات. تُحفظ عتامة الطبقة ووضع المزج. يعيد التراجع الأصل القابل للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.selection.exceeds.64.megapixels">
      <source>Selection exceeds 64 megapixels</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتجاوز التحديد 64 ميغابكسل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowLayerOrganization</name>
    <message id="main.window.layer.organization.new.folder">
      <source>New Folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجلد جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.group.selected.items">
      <source>Group Selected Items</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجميع العناصر المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.clipping.mask.group">
      <source>Add to Clipping Mask Group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة إلى مجموعة أقنعة قص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.ungroup">
      <source>Ungroup</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فك التجميع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merge.layers">
      <source>Merge Layers…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.bake.selected.content.together.over.transparency.unselected.backdrop.layers">
      <source>Bake selected content together over transparency; unselected backdrop layers are not included.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج المحتوى المحدد فوق الشفافية؛ لا تُضمّن طبقات الخلفية غير المحددة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rasterize.layer">
      <source>Rasterize Layer</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقة إلى بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.commit.selected.layers.to.native.document.pixels.separately.retaining">
      <source>Commit selected layers to native document pixels separately, retaining their opacity and blend modes.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقات المحددة إلى بكسلات بدقة المستند، كلٌّ على حدة، مع حفظ العتامة وأوضاع المزج.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.duplicate.selected.layers">
      <source>Duplicate Selected Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تكرار الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rename">
      <source>Rename</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة تسمية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.hide.selected">
      <source>Hide Selected</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إخفاء الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.reveal.selected">
      <source>Reveal Selected</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.isolate.selected">
      <source>Isolate Selected</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عزل الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.show.all.layers">
      <source>Show All Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار جميع الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.could.not.change.layer.visibility.1">
      <source>Could not change layer visibility: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تغيير ظهور الطبقة: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.layers.updated.but.display.refresh.failed.1">
      <source>Layers updated, but display refresh failed: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حُدّثت الطبقات، لكن تعذّر تحديث العرض: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.layer.organization.failed.document.unchanged.1">
      <source>Layer organization failed; document unchanged: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشل تنظيم الطبقات؛ لم يتغير المستند: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.new.folder.2">
      <source>New folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجلد جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.new.folder">
      <source>Add to new folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة إلى مجلد جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.group.requires.consecutive.items.in.the.same.folder.reorder">
      <source>Group requires consecutive items in the same folder. Reorder or reparent them first.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتطلب التجميع عناصر متتالية في المجلد نفسه. أعد ترتيبها أو انقلها أولًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.group.layers">
      <source>Group layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجميع الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.release.clipping">
      <source>Release clipping</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء القص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.convert.to.clipping.mask.group">
      <source>Convert to clipping mask group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل إلى مجموعة أقنعة قص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.clipping.mask.group.2">
      <source>Add to clipping mask group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة إلى مجموعة أقنعة قص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.remove.folder.keep.contents">
      <source>Remove folder, keep contents</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة المجلد مع إبقاء المحتويات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.could.not.duplicate.layers.1">
      <source>Could not duplicate layers: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تكرار الطبقات: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.a.document.must.keep.at.least.one.content.layer">
      <source>A document must keep at least one content layer.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يجب أن يحتفظ المستند بطبقة محتوى واحدة على الأقل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.selected.items">
      <source>Delete selected items?</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد حذف العناصر المحددة؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.the.selected.containers.and.layers.including.their.contents">
      <source>Delete the selected containers and layers, including their contents? This can be undone.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد حذف الحاويات والطبقات المحددة بما فيها محتوياتها؟ يمكن التراجع عن ذلك.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.selected.layers">
      <source>Delete selected layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.contents">
      <source>Delete contents?</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف المحتويات؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.this.container.and.its.1.content.layers.this">
      <source>Delete this container and its %1 content layers? This can be undone.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد حذف هذه الحاوية وطبقات المحتوى وعددها %1؟ يمكن التراجع عن ذلك.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.container.and.contents">
      <source>Delete container and contents</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الحاوية ومحتوياتها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.layer">
      <source>Delete layer</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.adjustment.scope">
      <source>Adjustment Scope</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نطاق التعديل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.all.below">
      <source>All Below</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كل ما في الأسفل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.this.group">
      <source>This Group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هذه المجموعة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.new.folder.2">
      <source>Add to New Folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة إلى مجلد جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.color.label">
      <source>Color label</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وسم لوني</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.none">
      <source>None</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بلا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.red">
      <source>Red</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأحمر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.orange">
      <source>Orange</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>برتقالي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.yellow">
      <source>Yellow</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أصفر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.green">
      <source>Green</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأخضر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.blue">
      <source>Blue</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأزرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.purple">
      <source>Purple</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بنفسجي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.select.immediate.layers">
      <source>Select Immediate Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد الطبقات المباشرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.select.all.descendant.layers">
      <source>Select All Descendant Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد كل الطبقات التابعة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.remove.empty.folder">
      <source>Remove empty folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة المجلد الفارغ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.container.and.contents.2">
      <source>Delete container and contents…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الحاوية ومحتوياتها…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.select.at.least.two.layers.or.one.folder.or">
      <source>Select at least two layers, or one folder or group, to merge.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر طبقتين على الأقل، أو مجلدًا أو مجموعة، للدمج.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merge.discards.hidden.content">
      <source>Merge discards hidden content</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدمج يحذف المحتوى المخفي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.1.hidden.layers.will.be.discarded.by.this.merge">
      <source>%1 hidden layers will be discarded by this merge. Undo can restore them, but saved merge results are rasterized. Continue?</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>سيحذف هذا الدمج الطبقات المخفية وعددها %1. يمكن للتراجع استعادتها، لكن نتيجة الدمج المحفوظة ستكون نقطية. هل تريد المتابعة؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merging.authoritative.layer.content">
      <source>Merging authoritative layer content…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ دمج محتوى الطبقات الأصلي…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.cancel">
      <source>Cancel</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merge.failed.1">
      <source>Merge failed: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشل الدمج: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rasterizing.authoritative.layer.content">
      <source>Rasterizing authoritative layer content…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تحويل محتوى الطبقة الأصلي إلى بكسلات…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rasterize.failed.1">
      <source>Rasterize failed: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشل التحويل إلى بكسلات: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowMeasure</name>
    <message id="main.window.measure.bounds.w.h">
      <source>Bounds W × H: —</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأبعاد W × H: —</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.document.aligned.bounds.of.selected.layers.groups.including.hidden">
      <source>Document-aligned bounds of selected layers/groups, including hidden members. Not local geometry dimensions.</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدود الطبقات والمجموعات المحددة بمحاذاة المستند، بما فيها العناصر المخفية. ليست أبعاد الهندسة المحلية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.toolaction.measure.measure.hold.temporarymeasureaction.temporary.measure.release.temporarymeasureaction">
      <source>{{ToolAction_measure}} · Measure; hold {{TemporaryMeasureAction}} · Temporary Measure
Release {{TemporaryMeasureAction}} · Restore tool (cancel any unfinished drag)
Shift · Constrain to 45° directions
Escape / right-click · Clear measurement

Angle is clockwise from right; a dot has no angle. Bounds W × H shows document-aligned selected-layer bounds. Preferences → General enables advanced ΔX/ΔY readouts.

View → Rulers · Visibility / placement; drag dotted grip · Dock ruler
{{PanCanvasAction}} + left-drag / middle-drag · Pan; wheel · Zoom</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_measure}} للقياس؛ اضغط باستمرار على {{TemporaryMeasureAction}} للقياس المؤقت
أفلت {{TemporaryMeasureAction}} لاستعادة الأداة (يلغي السحب غير المكتمل)
Shift للتقييد باتجاهات 45°
Escape / نقرة يمنى لمسح القياس

تُقاس الزاوية مع عقارب الساعة من اليمين؛ لا زاوية للنقطة. تُظهر الأبعاد حدود الطبقات المحددة بمحاذاة المستند. تفعّل التفضيلات ← عام قراءات ΔX/ΔY.

عرض ← مساطر · الظهور / الموضع؛ اسحب المقبض المنقّط لإرساء المسطرة
{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك؛ العجلة للتكبير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.drag.a.b.to.measure.document.pixels.including.outside">
      <source>Drag A → B to measure document pixels, including outside the canvas. Drag either endpoint to adjust the last line.</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب A → B للقياس ببكسلات المستند، حتى خارج اللوحة. اسحب أي طرف لتعديل آخر خط.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.bounds.w.h.1.2.px">
      <source>Bounds W × H: %1 × %2 px</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأبعاد عرض × ارتفاع: %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.1.selected.items">
      <source>%1 selected items</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 عناصر محددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.1.selected.layers">
      <source>%1 selected layers</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عدد الطبقات المحددة: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.clipping.mask.group">
      <source>Clipping Mask Group</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة أقنعة قص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.1.2.px">
      <source> · %1 × %2 px</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> · %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.document.aligned.bounds.w.h.including.hidden.group.folder">
      <source>
Document-aligned bounds (W × H), including hidden group/folder contents.</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
حدود بمحاذاة المستند (العرض × الارتفاع)، بما فيها محتويات المجموعات والمجلدات المخفية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.measure">
      <source>Measure</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowPdf</name>
    <message id="main.window.pdf.the.pdf.destination.changed.while.rendering.nothing.was.imported">
      <source>The PDF destination changed while rendering. Nothing was imported; please try again.</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيّرت وجهة PDF أثناء التصيير. لم يُستورد شيء؛ أعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pdf.pdf.pages.exceed.the.history.budget.choose.fewer.pages">
      <source>PDF pages exceed the history budget. Choose fewer pages or lower the PPI.</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تتجاوز صفحات PDF ميزانية ذاكرة السجل. اختر صفحات أقل أو قلّل PPI.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pdf.imported.1.pdf.page.s.at.2.ppi">
      <source>Imported %1 PDF page(s) at %2 PPI</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم استيراد صفحات PDF بعدد %1 وبدقة %2 PPI</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pdf.unable.to.prepare.pdf.layers.check.available.memory.and">
      <source>Unable to prepare PDF layers. Check available memory and try fewer pages or a lower PPI.</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إعداد طبقات PDF. تحقق من الذاكرة المتاحة وجرّب صفحات أقل أو PPI أقل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowPsd</name>
    <message id="main.window.psd.the.psd.destination.changed.nothing.was.imported.please.try">
      <source>The PSD destination changed. Nothing was imported; please try again.</source>
      <extracomment>MainWindowPsd presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيّرت وجهة PSD. لم يُستورد شيء؛ أعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.psd.imported.psd.as.independent.editable.vulkana.content">
      <source>Imported PSD as independent editable Vulkana content</source>
      <extracomment>MainWindowPsd presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استُورد PSD كمحتوى Vulkana مستقل قابل للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.psd.unable.to.insert.psd.content.safely.no.partial.import">
      <source>Unable to insert PSD content safely. No partial import was kept.</source>
      <extracomment>MainWindowPsd presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إدراج محتوى PSD بأمان. لم يُحتفظ باستيراد جزئي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowRefinement</name>
    <message id="main.window.refinement.refine.mask">
      <source>Refine Mask</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين القناع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refine.selection">
      <source>Refine Selection</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.mask.1">
      <source>Mask: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القناع: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.selection">
      <source>Selection</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.view">
      <source>View</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العرض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.overlay">
      <source>Overlay</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تراكب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.on.black">
      <source>On Black</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>على الأسود</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.on.white">
      <source>On White</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>على الأبيض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.transparency">
      <source>Transparency</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الشفافية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.grayscale.mask">
      <source>Grayscale Mask</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع بتدرجات رمادية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.overlay.opacity">
      <source>Overlay opacity</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة التراكب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.hold.for.original">
      <source>Hold for Original</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط باستمرار لرؤية الأصل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.show.refinement.region">
      <source>Show Analysis Area</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>Show Refinement Region</oldsource>
      <translation>إظهار منطقة التحليل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.reference">
      <source>Reference</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المرجع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات المرئية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.merged.visible.uses.the.visible.composition.active.layer.uses">
      <source>Merged Visible uses the visible composition. Active Layer uses the layer in isolation, without its visibility, opacity or blend mode. Refine Mask bypasses only the target mask in this reference.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يستخدم المرئي المدمج التركيب المرئي. تستخدم الطبقة النشطة منفردةً دون الظهور أو العتامة أو المزج. يتجاوز تنقيح القناع القناع المستهدف فقط في هذا المرجع.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.edge.refinement">
      <source>Edge Refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين الحواف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.radius.px">
      <source>Radius (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نصف القطر (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.global.refinement">
      <source>Global Refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين شامل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.smooth">
      <source>Smooth</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنعيم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.feather.px">
      <source>Feather (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنعيم الحافة (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.contrast">
      <source>Contrast (%)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التباين (%)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.shift.edge.px">
      <source>Shift Edge (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزاحة الحافة (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.brush">
      <source>Brush</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refine.edge">
      <source>Refine Edge</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين الحافة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.add.coverage">
      <source>Add Coverage</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة تغطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.subtract.coverage">
      <source>Subtract Coverage</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طرح تغطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.size.px">
      <source>Size (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الحجم (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.hardness">
      <source>Hardness (%)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصلابة (%)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.strength">
      <source>Strength (%)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القوة (%)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.replace.layer.mask.1">
      <source>Replace Layer Mask — %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبدال قناع الطبقة — %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.layer.mask.1">
      <source>Layer Mask — %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع الطبقة — %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.new.layer.with.mask.original.kept">
      <source>New Layer with Mask — original kept</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة جديدة مع قناع — مع إبقاء الأصل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refine.edge.analyzes.the.brushed.region.add.subtract.corrections">
      <source>Refine Edge updates the current mask locally. Add/Subtract guides later strokes. Source colors stay unchanged.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>Refine Edge analyzes the brushed region. Add/Subtract corrections are applied last. Source colors stay unchanged.</oldsource>
      <translation>يحدّث تحسين الحافة القناع الحالي موضعيًا. توجّه تصحيحات الإضافة/الطرح ضربات الفرشاة اللاحقة. تبقى ألوان المصدر دون تغيير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.output">
      <source>Output</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الناتج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.preparing.reference">
      <source>Preparing reference…</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تجهيز المرجع…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.reset">
      <source>Reset</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.cancel">
      <source>Cancel</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.apply">
      <source>Apply</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.cannot.refine.1">
      <source>Cannot refine: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذر التحسين: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refining">
      <source>Refining…</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ التحسين…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.undo.refinement">
      <source>Undo refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التراجع عن التحسين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.redo.refinement">
      <source>Redo refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة التحسين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refinement.cancelled.because.its.target.changed">
      <source>Refinement cancelled because its target changed.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التنقيح لأن الهدف تغيّر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.global.refinements.available.reference.1">
      <source>Global refinements available. Reference: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التنقيحات العامة متاحة. المرجع: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.ready.limited.color.evidence.in.1.boundary.pixels.original">
      <source>Ready · %1 uncertain pixels left unchanged. Use Add/Subtract to guide refinement.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>Ready · limited color evidence in %1 boundary pixels; original coverage retained there.</oldsource>
      <translation>جاهز · بكسلات غير مؤكدة دون تغيير: %1. استخدم الإضافة/الطرح لتوجيه التحسين.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.ready">
      <source>Ready</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جاهز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.reference.1.ms.analysis.2.ms.global.3.ms">
      <source>Reference %1 ms · analysis %2 ms · global %3 ms · corrections %4 ms · working limit %5 MiB</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المرجع %1 ms · التحليل %2 ms · العام %3 ms · التصحيحات %4 ms · حد العمل %5 MiB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.stroke.cancelled.1">
      <source>Stroke cancelled: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغيت الضربة: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.discard.refinement">
      <source>Discard refinement?</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاهل التحسين؟</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.discard.unfinished.refinement.in.1.and.continue.your.document">
      <source>Discard unfinished refinement in %1 and continue?
Your document content will be kept.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هل تريد تجاهل التحسين غير المكتمل في %1 والمتابعة؟
سيُحتفظ بمحتوى مستندك.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.discard.refinement.2">
      <source>Discard refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاهل التحسين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.keep.refining">
      <source>Keep refining</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>متابعة التحسين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.wait.for.refinement.to.finish.before.applying">
      <source>Wait for refinement to finish before applying.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>انتظر اكتمال التحسين قبل التطبيق.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refined">
      <source> refined</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> محسّن</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.could.not.apply.1">
      <source>Could not apply: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذر التطبيق: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSelection</name>
    <message id="main.window.selection.grow.shrink">
      <source>Grow / Shrink</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>توسيع / تقليص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.show.selection.adjustments.in.the.top.toolbar">
      <source>Show selection adjustments in the top toolbar</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار تعديلات التحديد في شريط الأدوات العلوي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.refine.selection">
      <source>Refine Selection…</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين التحديد…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.refine.mask">
      <source>Refine Mask…</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين القناع…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.click.the.content.thumbnail.before.copying.pixels.to.a">
      <source>Click the content thumbnail before copying pixels to a new layer.</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>انقر مصغّر المحتوى قبل نسخ البكسلات إلى طبقة جديدة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.radius">
      <source>Radius: </source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نصف القطر: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.px">
      <source> px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.maximum.edge.search.distance.from.your.trace.in.document">
      <source>Maximum edge search distance from your trace, in document pixels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أقصى مسافة للبحث عن الحافة من مسارك، ببكسلات المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.rotate.by">
      <source>Rotate by: </source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تدوير بمقدار: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.clockwise.around.selection.bounds.center.one.action.per.hold">
      <source>Clockwise around selection bounds center. One action per hold/edit; resets after applying.</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مع عقارب الساعة حول مركز حدود التحديد. إجراء واحد لكل تفاعل؛ يُصفّر بعد التطبيق.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.ellipse.selection.shift.constrains.a.circle.see.properties.for">
      <source>Ellipse selection · Shift constrains a circle; see Properties for adding to an existing selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد بيضاوي · Shift يقيّد بدائرة؛ راجع الخصائص للإضافة إلى تحديد موجود</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.rectangle.selection.shift.constrains.a.square.see.properties.for">
      <source>Rectangle selection · Shift constrains a square; see Properties for adding to an existing selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد مستطيل · Shift يقيّد بمربع؛ راجع الخصائص للإضافة إلى تحديد موجود</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات المرئية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.follow.edges.in.the.visible.document.pinned.when.construction">
      <source>Follow edges in the visible document (pinned when construction begins)</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اتباع حواف المستند المرئي (مرجع ثابت عند بدء الإنشاء)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.follow.the.active.raster.layer.ignoring.its.opacity.visibility">
      <source>Follow the active raster layer, ignoring its opacity/visibility</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اتباع الطبقة النقطية النشطة دون اعتبار العتامة أو الظهور</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.adjustments">
      <source>Selection adjustments</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعديلات التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.adjustments.show.hide.grow.shrink.and.rotate.by">
      <source>Selection adjustments · Show/hide Grow / Shrink and Rotate by · {{LayerTransformAction}} opens transform handles</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعديلات التحديد · إظهار/إخفاء التوسيع والتقليص والدوران · {{LayerTransformAction}} يفتح مقابض التحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.grow.shrink.per.left.and.right.side.in.document">
      <source>Grow/shrink per left and right side, in document pixels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>توسيع/تقليص كل جانب أيسر وأيمن، ببكسلات المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.grow.shrink.per.top.and.bottom.side.in.document">
      <source>Grow/shrink per top and bottom side, in document pixels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>توسيع/تقليص كل جانب علوي وسفلي، ببكسلات المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.apply.signed.x.y.amounts.per.side.to.the">
      <source>Apply signed X/Y amounts per side to the actual mask</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق قيم X/Y الموجبة أو السالبة على كل جانب من القناع الفعلي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.select.by.color">
      <source>Select by Color</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد حسب اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.smart.select">
      <source>Smart Select</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الذكي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.lasso.cancelled.1">
      <source>Lasso cancelled: %1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التحديد الحر: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.move.selection.x.1.px.y.2.px">
      <source>Move selection · X %1 px · Y %2 px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك التحديد · X %1 px · Y %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.1.selection.2.3.px">
      <source>%1 selection · %2 × %3 px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد %1 · %2 × %3 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.ellipse.cancelled.1">
      <source>Ellipse cancelled: %1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي الشكل البيضاوي: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.1.2.px">
      <source>Selection · %1 × %2 px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد · %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.creating.selection.escape.cancels">
      <source>Creating selection… · Escape cancels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إنشاء التحديد… · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.cancelled.1">
      <source>Selection cancelled: %1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التحديد: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.select">
      <source>Unable to select</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.nothing.selected.to.copy.from.this.layer">
      <source>Nothing selected to copy from this layer</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا يوجد تحديد لنسخه من هذه الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.complete.selection.action">
      <source>Unable to complete selection action</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إكمال عملية التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.adjust.selection">
      <source>Unable to adjust selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تعديل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.rotate.selection">
      <source>Unable to rotate selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تدوير التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.select">
      <source>Select</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.lasso">
      <source>Lasso</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الحر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.select.all">
      <source>Select All</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد الكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.deselect">
      <source>Deselect</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.invert.selection">
      <source>Invert Selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عكس التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.layer.via.copy">
      <source>Layer via Copy</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة عن طريق النسخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.reselect.last.selection">
      <source>Reselect Last Selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استعادة آخر تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSelectionTransform</name>
    <message id="main.window.selection.transform.click.the.content.thumbnail.before.transforming.selected.pixels">
      <source>Click the content thumbnail before transforming selected pixels.</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>انقر مصغّر المحتوى قبل تحويل البكسلات المحددة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.transform.selected.pixels.ctrl.corner.distorts.enter.applies.escape">
      <source>Transform selected pixels · Ctrl+corner distorts · Enter applies · Escape restores the original</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل البكسلات المحددة · Ctrl مع زاوية للتشويه · Enter للتطبيق · Escape لاستعادة الأصل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.invalid.pixel.transform.last.valid.preview.retained">
      <source>Invalid pixel transform — last valid preview retained</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل بكسلات غير صالح — حُفظت آخر معاينة صالحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selected.pixels">
      <source>Selected pixels</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selection">
      <source>Selection</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.transform.target.changed.cancel.or.restore.the.target.before">
      <source>Transform target changed; cancel or restore the target before applying</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيّر هدف التحويل؛ ألغِ أو أعد الهدف قبل التطبيق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selected.pixel.transform.applied">
      <source>Selected-pixel transform applied</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق تحويل البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.select.some.coverage.before.transforming.the.selection">
      <source>Select some coverage before transforming the selection</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدد بعض التغطية قبل تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.transform.selection.only.handles.scale.outside.corners.rotate.1">
      <source>Transform selection only · handles scale · outside corners rotate · %1 applies · Escape cancels</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل التحديد فقط · المقابض للتحجيم · خارج الزوايا للدوران · %1 للتطبيق · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.unable.to.transform.selection">
      <source>Unable to transform selection</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selection.transform.applied">
      <source>Selection transform applied</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selection.transform.cancelled">
      <source>Selection transform cancelled</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowShape</name>
    <message id="main.window.shape.interaction">
      <source>INTERACTION</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التفاعل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.toolaction.shape.shape.drag.empty.canvas.create.shift.at">
      <source>{{ToolAction_shape}} · Shape; drag empty canvas · Create
Shift at press · Force new shape (except on handles)
Shift during creation · Square / circle / 45° line
Drag inside bounds · Move; handles · Resize; outside corners · Rotate
Shift · Constrain resizing / snap rotation to 15°; Alt · Resize from center

Polygon: click · Add vertex; {{RemovePointAction}} · Remove vertex
{{FinishOperationAction}} / right-click / double-click / first vertex · Finish polygon
Escape · Cancel construction or drag
{{UndoAction}} / {{RedoAction}} · Undo / redo

{{LayerTransformAction}} · Whole-layer transform; {{FinishOperationAction}} / right-click · Apply; Escape · Cancel session
Ordinary handles edit geometry and keep stroke width; {{LayerTransformAction}} scales the whole layer, including stroke. Shapes ignore raster selections.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_shape}} للشكل؛ اسحب في فراغ اللوحة للإنشاء
Shift عند الضغط لفرض شكل جديد (إلا على المقابض)
Shift أثناء الإنشاء لمربع / دائرة / خط بزاوية 45°
اسحب داخل الحدود للتحريك؛ المقابض لتغيير الحجم؛ خارج الزوايا للدوران
Shift لتقييد الحجم / تثبيت الدوران كل 15°؛ Alt لتغيير الحجم من المركز

مضلع: انقر لإضافة رأس؛ {{RemovePointAction}} لحذف رأس
{{FinishOperationAction}} / نقرة يمنى / مزدوجة / الرأس الأول لإنهاء المضلع
Escape لإلغاء الإنشاء أو السحب
{{UndoAction}} / {{RedoAction}} · تراجع / إعادة

{{LayerTransformAction}} لتحويل الطبقة كاملة؛ {{FinishOperationAction}} / نقرة يمنى للتطبيق؛ Escape لإلغاء الجلسة
تعدّل المقابض العادية الهندسة وتحفظ عرض الحد؛ يحجّم {{LayerTransformAction}} الطبقة كاملةً مع الحد. تتجاهل الأشكال التحديدات النقطية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.editable.geometry.in.layer.local.pixels.use.the.top">
      <source>Editable geometry in layer-local pixels. Use the top bar for shape modes, fill and stroke.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هندسة قابلة للتحرير ببكسلات الطبقة المحلية. استخدم الشريط العلوي لوضع الشكل والتعبئة والحد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.polygon.vertex.limit.reached.finish.or.cancel.the.shape">
      <source>Polygon vertex limit reached; finish or cancel the shape.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بلغت حد رؤوس المضلع؛ أكمل الشكل أو ألغِه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.group.selected.use.move.1.or.ungroup.to.edit">
      <source>Group selected · Use Move/%1, or Ungroup to edit shapes. Shift creates a new shape.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة محددة · استخدم التحريك/%1، أو فكّ التجميع لتحرير الأشكال. ينشئ Shift شكلًا جديدًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.cannot.start.this.shape.resize.geometry.is.unchanged">
      <source>Cannot start this shape resize; geometry is unchanged.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء تغيير حجم الشكل؛ لم تتغير الهندسة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.resize.could.not.allocate.memory.restoring.its.starting">
      <source>Shape resize could not allocate memory; restoring its starting geometry.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تخصيص الذاكرة لتغيير الحجم؛ تُستعاد الهندسة الأصلية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.resize.could.not.be.recorded.original.geometry.restored">
      <source>Shape resize could not be recorded; original geometry restored.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تسجيل تغيير الحجم؛ استُعيدت الهندسة الأصلية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.this.shape.exceeds.the.full.resolution.preview.budget.its">
      <source>This shape exceeds the full-resolution preview budget. Its editable data is retained.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتجاوز الشكل ميزانية معاينة الدقة الكاملة. حُفظت بياناته القابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.not.enough.memory.to.render.this.shape.its.editable">
      <source>Not enough memory to render this shape. Its editable data is retained.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الذاكرة غير كافية لتصيير الشكل. حُفظت بياناته القابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.preview.could.not.allocate.memory.creation.cancelled">
      <source>Shape preview could not allocate memory; creation cancelled.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تخصيص ذاكرة لمعاينة الشكل؛ أُلغي الإنشاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.could.not.create.shape.no.layer.was.added">
      <source>Could not create shape; no layer was added.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنشاء الشكل؛ لم تُضف طبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.edit.could.not.be.recorded.original.style.restored">
      <source>Shape edit could not be recorded; original style restored.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تسجيل تعديل الشكل؛ استُعيد النمط الأصلي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.fill.color">
      <source>Shape fill color</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون تعبئة الشكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.stroke.color">
      <source>Shape stroke color</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون حد الشكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape">
      <source>Shape</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowShortcuts</name>
    <message id="main.window.shortcuts.1.applies.escape.cancels">
      <source>
%1 applies · Escape cancels</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
%1 للتطبيق · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shortcuts.pixel.preview.1">
      <source>Pixel Preview · %1</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة البكسلات · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shortcuts.exit.pixel.preview.1">
      <source>Exit Pixel Preview · %1</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الخروج من معاينة البكسلات · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shortcuts.delete.selected.layers.1">
      <source>Delete selected layers · %1</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقات المحددة · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSmartSelection</name>
    <message id="main.window.smart.selection.object.selection">
      <source>Object Selection</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد الكائن</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.object.selection.draw.a.rectangle.click.to.include.alt">
      <source>Object Selection · draw a rectangle; click to include, Alt-click to exclude. Runs locally and offline.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد كائن · ارسم مستطيلًا؛ انقر للإضافة وAlt مع النقر للاستبعاد. يعمل محليًا دون اتصال.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.finishing.object.selection.escape.cancels">
      <source>Finishing Object Selection — Escape cancels</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إنهاء تحديد الكائن — Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.draw.a.rectangle.around.the.intended.object.first">
      <source>Draw a rectangle around the intended object first</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ارسم مستطيلًا حول الكائن المقصود أولًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.only.the.brushed.area.could.be.resolved.add.evidence">
      <source>Only the brushed area could be resolved. Add evidence across the region or supply an exclusion stroke.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يمكن تحديد سوى المنطقة المرسومة. أضف أدلة عبر المنطقة أو ضربة استبعاد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.px">
      <source> px</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.brush.diameter.in.document.pixels.growth.stays.near.your">
      <source>Brush diameter in document pixels. Growth stays near your path; larger brushes allow a wider local region.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قطر الفرشاة ببكسلات المستند. يبقى النمو قريبًا من المسار؛ وتسمح الفرشاة الأكبر بمنطقة محلية أوسع.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.edge.sensitivity.higher.strengthens.soft.monotone.boundaries.lower.prioritizes">
      <source>Edge sensitivity · higher strengthens soft, monotone boundaries; lower prioritizes fine pixel contrast. Applies to the next Quick Selection stroke; does not change brush reach or Magic Wand fuzziness.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حساسية الحواف · القيم الأعلى تقوّي الحدود الناعمة والمتجانسة، والأقل تعطي الأولوية للتباين الدقيق. تُطبّق على الضربة التالية؛ لا تغيّر مدى الفرشاة أو تسامح العصا السحرية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.premultiplied.rgb.alpha.distance.0.closest.255.all.eligible">
      <source>Premultiplied RGB/alpha distance · 0 closest, 255 all eligible connected colors</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسافة RGB المضروب مسبقًا/ألفا · 0 للأقرب، 255 لكل الألوان المتصلة المؤهلة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.sampled.reference.does.not.change.painting.colors">
      <source>Sampled reference; does not change painting colors</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مرجع العينة؛ لا يغيّر ألوان الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.quick.selection.brush.along.the.region.to.grow.nearby">
      <source>Quick Selection · Brush along the region to grow nearby edges. Continue brushing to extend it; Add grows, Subtract supplies correction hints. New strokes override conflicting hints. Edges: higher favors soft boundaries, lower favors fine contrast. Weak edges may need correction strokes.
Magic Wand · Click a connected color region; Fuzziness refines that click.

Object Selection · Draw a rough rectangle around an object. Click to include, Alt-click to exclude; drag a new rectangle to start another object. Runs locally and offline using the bundled model. Use Refine Selection for soft edges; the model does not recover transparency.

{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} · Quick Selection brush size
Shift · Add; Alt · Subtract; Shift+Alt · Intersect (latched at press)
Escape · Cancel pending work
{{SelectAllAction}} / {{DeselectAction}} · Select all / deselect
{{InvertSelectionAction}} · Invert; {{LayerTransformAction}} · Transform selection
{{LayerViaCopyAction}} · Copy selected raster content
{{UndoAction}} / {{RedoAction}} · Undo / redo, including correction hints

Merged Visible samples the visible document. Active Layer samples its adjusted/cropped appearance without other layers. Click within its valid extent. Changed source content resets hints.

{{PanCanvasAction}} + left-drag / middle-drag · Pan; wheel · Zoom</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد سريع · ارسم عبر المنطقة لتوسيع الحواف القريبة، وتابع لمدّها. الإضافة توسّع والطرح يوفر أدلة تصحيح. تتغلب الضربات الجديدة على الأدلة المتعارضة. تفضّل الحواف الأعلى الحدود الناعمة والأقل التباين الدقيق. قد تحتاج الحواف الضعيفة إلى ضربات تصحيح.
عصا سحرية · انقر منطقة لونية متصلة؛ ينقّح التسامح هذه النقرة.

تحديد كائن · ارسم مستطيلًا تقريبيًا حول كائن. انقر للإضافة وAlt مع النقر للاستبعاد؛ ارسم مستطيلًا جديدًا لكائن آخر. يعمل محليًا دون اتصال بالنموذج المرفق. استخدم تنقيح التحديد للحواف الناعمة؛ لا يستعيد النموذج الشفافية.

{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} لحجم فرشاة التحديد السريع
Shift للإضافة؛ Alt للطرح؛ Shift+Alt للتقاطع (يثبت عند الضغط)
Escape لإلغاء العمل الجاري
{{SelectAllAction}} / {{DeselectAction}} · تحديد الكل / إلغاء التحديد
{{InvertSelectionAction}} للعكس؛ {{LayerTransformAction}} لتحويل التحديد
{{LayerViaCopyAction}} لنسخ المحتوى النقطي المحدد
{{UndoAction}} / {{RedoAction}} للتراجع / الإعادة، بما فيها أدلة التصحيح

يأخذ المرئي المدمج عينة المستند المرئي. تأخذ الطبقة النشطة مظهرها المعدّل/المقتصّ دون الطبقات الأخرى. انقر ضمن امتدادها الصالح. تعيد تغييرات المصدر ضبط الأدلة.

{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك؛ العجلة للتكبير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.magic.wand">
      <source>Magic Wand</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العصا السحرية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.quick.selection">
      <source>Quick Selection</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد السريع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.magic.wand.click.a.contiguous.matching.color.region">
      <source>Magic Wand · click a contiguous matching color region</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عصا سحرية · انقر منطقة متصلة بلون مطابق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.quick.selection.brush.foreground.or.exclusion.evidence.grow.along">
      <source>Quick Selection · brush foreground or exclusion evidence; grow along appearance and edges</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد سريع · ارسم أدلة للإضافة أو الاستبعاد؛ ينمو بحسب المظهر والحواف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات المرئية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.active.layer.visible.adjusted.cropped.layer.appearance.including.opacity">
      <source>Active Layer · visible adjusted/cropped layer appearance, including opacity, against transparency</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة · مظهر الطبقة المعدّل والمقتصّ، مع العتامة، فوق الشفافية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.merged.visible.rendered.document.content.including.blending.and.hierarchy">
      <source>Merged Visible · rendered document content including blending and hierarchy</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المرئي المدمج · محتوى المستند المركّب مع المزج والتسلسل الهرمي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.select">
      <source>Smart Select</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الذكي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.toolaction.smartselect.quick.selection.magic.wand.and.object.selection">
      <source>{{ToolAction_smartselect}} · Quick Selection, Magic Wand and Object Selection create ordinary selections.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_smartselect}} · ينشئ التحديد السريع والعصا السحرية وتحديد الكائنات تحديدات عادية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.finishing.queued.selections.please.wait.before.the.next.stroke">
      <source>Finishing queued selections — please wait before the next stroke</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إنهاء التحديدات المنتظرة — انتظر قبل الضربة التالية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.select.preparing.reference.refining.edges.escape.cancels">
      <source>Smart Select · preparing reference / refining edges… · Escape cancels</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد ذكي · جارٍ إعداد المرجع / تنقيح الحواف… · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.selection.applied">
      <source>Smart selection applied</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق التحديد الذكي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.selection.unchanged">
      <source>Selection unchanged</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يتغير التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.select.1">
      <source>Smart Select: %1</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الذكي: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSpotHeal</name>
    <message id="main.window.spot.heal.spot.heal.needs.a.raster.layer.text.and.shapes">
      <source>Spot Heal needs a raster layer. Text and shapes remain editable.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتطلب التصحيح الموضعي طبقة نقطية. يبقى النص والأشكال قابلين للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.the.active.selection.is.empty">
      <source>Spot Heal · the active selection is empty.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية · التحديد النشط فارغ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.capture.cancelled">
      <source>Spot Heal capture cancelled</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التقاط المعالجة الموضعية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.unable.to.mark.a.repair.at.this.target.scale">
      <source>Unable to mark a repair at this target scale.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تعليم إصلاح عند هذا المقياس.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.unable.to.start.spot.heal.1">
      <source>Unable to start Spot Heal: %1</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء المعالجة الموضعية: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.mark.the.whole.blemish.release.to.repair.escape.cancels">
      <source>Mark the whole blemish · release to repair · Escape cancels</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>علّم العيب كاملًا · أفلت للإصلاح · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.mark.exceeds.the.preview.memory.budget.try">
      <source>Spot Heal mark exceeds the preview memory budget. Try a smaller repair.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تتجاوز علامة التصحيح الموضعي ميزانية ذاكرة المعاينة. جرّب إصلاحًا أصغر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.no.writable.pixels">
      <source>Spot Heal · no writable pixels</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية · لا توجد بكسلات قابلة للتعديل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.reconstructing.spot.heal">
      <source>Reconstructing Spot Heal…</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ حساب المعالجة الموضعية…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.unable.to.prepare.spot.heal.1">
      <source>Unable to prepare Spot Heal: %1</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إعداد المعالجة الموضعية: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.cancelling.spot.heal">
      <source>Cancelling Spot Heal…</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ إلغاء المعالجة الموضعية…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.no.changed.pixels">
      <source>Spot Heal · no changed pixels</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية · لم تتغير البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.could.not.publish.the.repair.no.changes">
      <source>Spot Heal could not publish the repair; no changes were kept.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تطبيق الإصلاح؛ لم يُحتفظ بأي تغييرات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.cancelled.no.pixels.changed">
      <source>Spot Heal cancelled · no pixels changed</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغيت المعالجة الموضعية · لم تتغير البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.1.ms">
      <source>Spot Heal · %1 ms</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية · %1 ms</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowTransform</name>
    <message id="main.window.transform.could.not.duplicate.layers.1">
      <source>Could not duplicate layers: %1</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تكرار الطبقات: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.finish.duplicate.move.1">
      <source>Could not finish duplicate move: %1</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء نقل النسخة: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.finish.the.transform.action.your.preview.is">
      <source>Could not finish the transform action. Your preview is retained; retry or cancel.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء التحويل. حُفظت المعاينة؛ أعد المحاولة أو ألغِ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.finish.the.move.your.edits.are.retained">
      <source>Could not finish the move. Your edits are retained; retry or cancel.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء التحريك. حُفظت تعديلاتك؛ أعد المحاولة أو ألغِ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.requires.available.invertible.layer.geometry">
      <source>Transform requires available, invertible layer geometry</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتطلب التحويل هندسة طبقة متاحة وقابلة للعكس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.drag.inside.to.move.handles.to.scale.outside">
      <source>Transform · drag inside to move, handles to scale, outside corners to rotate · %1 applies · Escape cancels</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل · اسحب الداخل للتحريك، والمقابض للتحجيم، وخارج الزوايا للدوران · %1 للتطبيق · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.start.the.transform.no.group.edit.was">
      <source>Could not start the transform. No group edit was applied.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء التحويل. لم يُطبّق تعديل على المجموعة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.apply.the.transform.your.edits.are.retained">
      <source>Could not apply the transform. Your edits are retained; retry or cancel.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تطبيق التحويل. حُفظت تعديلاتك؛ أعد المحاولة أو ألغِ.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.layer.transform.applied">
      <source>Layer transform applied</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم تطبيق تحويل الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.unchanged">
      <source>Transform unchanged</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يتغير التحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.target.is.no.longer.available">
      <source>Transform target is no longer available</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لم يعد هدف التحويل متاحًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.layer.transform.cancelled">
      <source>Layer transform cancelled</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي تحويل الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowUpdates</name>
    <message id="main.window.updates.update.available">
      <source>Update available</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديث متاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.vulkana.1.is.available">
      <source>Vulkana %1 is available.</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتوفر Vulkana %1.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.test.update.only.downloads.and.installation.are.disabled">
      <source>Test update only. Downloads and installation are disabled.</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختبار تحديث فقط. التنزيل والتثبيت معطّلان.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.dismiss">
      <source>Dismiss</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.view.update">
      <source>Update</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديث</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MemoryStatusLabel</name>
    <message id="memory.status.label.application.memory.usage">
      <source>Application memory usage</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استهلاك ذاكرة التطبيق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.unavailable">
      <source>unavailable</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>غير متاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.ram.1">
      <source>RAM %1</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الذاكرة %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.vram">
      <source>VRAM %1</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>VRAM %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.ram.1.os.reported.resident.memory.for.the.entire">
      <source>RAM: %1 — OS-reported resident memory for the entire application, including all open tabs, history and CPU caches. Not virtual memory or compressed project size.
GPU texture cache: %2 — cached layer textures, not total VRAM usage.
Upload staging: %3 — reserved transfer buffers; may overlap RAM accounting. These numbers should not be added together.
Updated once per second while visible.</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>RAM: %1 — الذاكرة المقيمة للتطبيق حسب النظام، بما فيها العلامات المفتوحة والسجل وذاكرات CPU المؤقتة. ليست الذاكرة الافتراضية أو حجم المشروع المضغوط.
ذاكرة أنسجة GPU: %2 — أنسجة الطبقات المخزنة مؤقتًا، لا إجمالي VRAM.
ذاكرة النقل: %3 — مخازن نقل محجوزة؛ قد تتداخل مع حساب RAM. لا تجمع هذه الأرقام.
تُحدّث مرة كل ثانية أثناء ظهورها.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.vram.detail">
      <source>VRAM %1 — Estimated editor usage / current driver budget. %2 remaining.</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>VRAM %1 — الاستخدام التقديري للمحرّر / الحد الحالي الذي يحدده برنامج التشغيل. المتبقي %2.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>NewDocumentDialog</name>
    <message id="new.document.dialog.custom">
      <source>Custom</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.px">
      <source> px</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.ppi">
      <source> ppi</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> ppi</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.recent.files">
      <source>Recent files</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الملفات الأخيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.clear.recent">
      <source>Clear recent</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسح قائمة الملفات الأخيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.remove.the.recent.list.files.are.not.deleted">
      <source>Remove the recent list. Files are not deleted.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسح قائمة الملفات الأخيرة دون حذف الملفات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.activate.a.file.or.double.click.to.open.right">
      <source>Activate a file or double-click to open. Right-click to remove it from this list.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فعّل ملفًا أو انقر مرتين لفتحه. نقرة يمنى لإزالته من القائمة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.no.recent.files.yet">
      <source>No recent files yet.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا توجد ملفات أخيرة بعد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.remove.from.recent.files">
      <source>Remove from recent files</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة من الملفات الأخيرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.open.image">
      <source>Open image…</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح صورة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.open.project">
      <source>Open project…</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح مشروع…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.existing.layer.storage.will.not.be.resized.or.resampled">
      <source>Existing layer storage will not be resized or resampled.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لن يتغير حجم بيانات الطبقات الموجودة ولن يُعاد أخذ عيناتها.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.canvas.must.not.exceed.40.megapixels">
      <source>Canvas must not exceed 40 megapixels.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يجب ألا تتجاوز مساحة الرسم 40 ميغابكسل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.change.canvas.size">
      <source>Change canvas size</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير حجم مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.new.document">
      <source>New document</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مستند جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.change.the.canvas.boundary">
      <source>Change the canvas boundary</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير حدود مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.create.a.new.canvas">
      <source>Create a new canvas</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إنشاء مساحة رسم جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.the.top.left.document.origin.stays.fixed.layers.keep">
      <source>The top-left document origin stays fixed. Layers keep their pixels and transforms; content outside the new boundary is clipped, not deleted.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يبقى أصل المستند العلوي الأيسر ثابتًا. تحتفظ الطبقات بالبكسلات والتحويلات؛ يُقصّ عرض المحتوى خارج الحدود الجديدة دون حذفه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.v1.documents.use.8.bit.rgba.in.the.srgb">
      <source>V1 documents use 8-bit RGBA in the sRGB color space.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تستخدم مستندات V1 نظام RGBA بعمق 8 بت ضمن فضاء sRGB.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.open.document">
      <source>Open document…</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح مستند…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.base.layer.memory.approximately.1.mib">
      <source>Base layer memory: approximately %1 MiB</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ذاكرة طبقة الأساس: نحو %1 MiB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.transparent">
      <source>Transparent</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شفاف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.white">
      <source>White</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أبيض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.black">
      <source>Black</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أسود</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.preset">
      <source>Preset</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعداد مسبق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.width">
      <source>Width</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العرض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.height">
      <source>Height</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الارتفاع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.resolution">
      <source>Resolution</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.background">
      <source>Background</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خلفية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>OverlayDockWorkspace</name>
    <message id="overlay.dock.workspace.new.tab">
      <source>New tab</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>علامة تبويب جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.top.ruler">
      <source>Top ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة العلوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.bottom.ruler">
      <source>Bottom ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة السفلية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.left.ruler">
      <source>Left ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة اليسرى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.right.ruler">
      <source>Right ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة اليمنى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.drag.a.panel.here.to.dock.it">
      <source>Drag a panel here to dock it</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب لوحة إلى هنا لإرسائها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.drag.to.resize.panels">
      <source>Drag to resize panels</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب لتغيير حجم اللوحات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>OverlayDockWorkspaceTabs</name>
    <message id="overlay.dock.workspace.tabs.drag.a.tab.to.reorder.dock.or.float.its">
      <source>Drag a tab to reorder, dock or float its panel</source>
      <extracomment>OverlayDockWorkspaceTabs presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب علامة لإعادة ترتيب لوحتها أو إرسائها أو تعويمها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PdfExportPanel</name>
    <message id="pdf.export.panel.single.composite">
      <source>Single Composite</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>صورة مركبة واحدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.layers.as.pages">
      <source>Layers as Pages</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقات كصفحات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.canvas.page.size">
      <source>Canvas page size</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حجم الصفحة حسب اللوحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.fit.each.layer.group">
      <source>Fit Each Layer / Group</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملاءمة كل طبقة / مجموعة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.preserve.text.where.possible">
      <source>Preserve text where possible</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإبقاء على النص متى أمكن</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.rasterize.all.text">
      <source>Rasterize all text</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل جميع النصوص إلى بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.ppi">
      <source> PPI</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> ppi</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.ppi.2">
      <source>PPI…</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PPI…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.ignore.hidden.layers">
      <source>Ignore Hidden Layers</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجاهل الطبقات المخفية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.reverse.order">
      <source>Reverse Order</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عكس الترتيب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.replace.transparency.with.color">
      <source>Replace Transparency with Color</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبدال الشفافية بلون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.pages.are.independent.composites.over.transparency.raster.images.and">
      <source>Pages are independent composites over transparency. Raster images and supported text only; no editable PDF layers. PPI changes raster detail, not physical page size.</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصفحات مركّبات مستقلة فوق الشفافية. صور نقطية ونص مدعوم فقط، دون طبقات PDF قابلة للتحرير. يغيّر PPI التفاصيل النقطية لا حجم الصفحة الفعلي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.text.details">
      <source>Text details</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تفاصيل النص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.all.items">
      <source>All items</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جميع العناصر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.current.layer.selection">
      <source>Current layer selection</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقات المحددة حاليًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.custom.selection">
      <source>Custom selection</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد مخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.1.3.6.9.12">
      <source>1-3, 6, 9-12</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>1-3, 6, 9-12</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.stable.source.entry.numbers.before.hidden.filtering.or.reversal">
      <source>Stable source-entry numbers, before hidden filtering or reversal</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أرقام عناصر المصدر ثابتة قبل تصفية المخفي أو عكس الترتيب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.pdf.background.color">
      <source>PDF background color</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون خلفية PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.hidden">
      <source> (hidden)</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> (مخفي)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.document">
      <source>Document</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.page.1.2.3.4.px">
      <source>Page %1 · %2 · %3 × %4 px</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصفحة %1 · %2 · %3 × %4 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.1.page.s.2.mib.raster.data.estimated.peak">
      <source>%1 page(s) · %2 MiB raster data
Estimated peak working memory: %3 MiB
Text: %4 preserved / %5 rasterized</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصفحات: %1 · بيانات نقطية: %2 MiB
ذروة الذاكرة المقدّرة: %3 MiB
النص: %4 محفوظ / %5 نقطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.eligible.text.uses.its.resolved.fonts.and.existing.layout">
      <source>Eligible text uses its resolved fonts and existing layout. Imported PDF page images remain images.</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يستخدم النص المؤهل الخطوط المحلولة والتخطيط الحالي. تبقى صفحات PDF المستوردة كصور صورًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PdfImportDialog</name>
    <message id="pdf.import.dialog.pages">
      <source>Pages</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصفحات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.select.all">
      <source>Select All</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد الكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.resolution">
      <source>Resolution</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.ppi">
      <source> PPI</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> ppi</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.presets">
      <source>Presets…</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعدادات مسبقة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.render.annotations">
      <source>Render annotations</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تضمين التعليقات التوضيحية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.cropped.page.area.including.existing.print.marks.no.automatic">
      <source>Cropped page area, including existing print marks. No automatic trim. Annotation appearances are optional. Interactive form widgets are not rendered.</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>منطقة الصفحة المقتصّة، بما فيها علامات الطباعة. لا قصّ تلقائي. مظهر التعليقات اختياري؛ لا تُصيّر حقول النماذج التفاعلية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.pdf.password">
      <source>PDF password</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كلمة مرور PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.unlock">
      <source>Unlock</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء القفل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.reading.pdf">
      <source>Reading PDF…</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ قراءة PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.cancel">
      <source>Cancel</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.import">
      <source>Import</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.import.pdf">
      <source>Import PDF</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.import.pdf.1">
      <source>Import PDF · %1</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد PDF · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.white.paper">
      <source>White paper</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ورق أبيض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.layers.in.a.new.document">
      <source>Layers in a new document</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقات في مستند جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.separate.document.tabs">
      <source>Separate document tabs</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>علامات تبويب لمستندات منفصلة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.layers.in.the.current.document">
      <source>Layers in the current document</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقات في المستند الحالي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.page.1">
      <source>Page %1</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصفحة %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.1.2.pt.3.4.px">
      <source>
%1 × %2 pt
%3 × %4 px</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
%1 × %2 pt
%3 × %4 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.1.selected.2.mib.raster.pixels.3.mib.estimated">
      <source>%1 selected · %2 MiB raster pixels · %3 MiB estimated working memory</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المحدد: %1 · بكسلات نقطية: %2 MiB · ذاكرة العمل المقدّرة: %3 MiB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.rendering.page.1.cancel.discards.the.result.when.this">
      <source>Rendering page %1… Cancel discards the result when this page finishes.</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تصيير الصفحة %1… يتجاهل الإلغاء النتيجة عند اكتمال هذه الصفحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.transparent">
      <source>Transparent</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شفاف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PreferencesDialog</name>
    <message id="preferences.dialog.preferences">
      <source>Preferences</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التفضيلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.preset">
      <source>Preset</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعداد مسبق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.customize.preset">
      <source>Customize preset</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تخصيص الإعداد المسبق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.copy.this.preset.s.colors.into.custom">
      <source>Copy this preset's colors into Custom.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نسخ ألوان هذا الإعداد المسبق إلى «مخصص».</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.preview.a.preset.or.customize.its.colors.apply.saves">
      <source>Preview a preset or customize its colors. Apply saves your changes. Workspace colors never affect your artwork.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عاين نمطًا جاهزًا أو خصّص ألوانه. يحفظ التطبيق تغييراتك. لا تؤثر ألوان مساحة العمل في صورتك.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.choose.1">
      <source>Choose %1</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.canvas.measurement">
      <source>Canvas &amp; measurement</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اللوحة والقياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.advanced.measurement.readout">
      <source>Advanced measurement readout</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قراءات قياس مفصلة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.show.signed.x.and.y.in.addition.to.distance">
      <source>Show signed ΔX and ΔY in addition to distance and angle.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار ΔX وΔY بإشارتهما إضافة إلى المسافة والزاوية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.selected.layer.outlines.in.move.mode">
      <source>Selected layer outlines in Move mode</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدود الطبقات المحددة في وضع التحريك</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.show.each.selected.layer.s.transformed.bounds.togglelayeroutlinesaction.toggles">
      <source>Show each selected layer's transformed bounds · {{ToggleLayerOutlinesAction}} toggles. Darker outside the canvas.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار الحدود المحوّلة لكل طبقة محددة · {{ToggleLayerOutlinesAction}} للتبديل. أغمق خارج اللوحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.keep.only.the.last.selected.layer.when.clicking.empty">
      <source>Keep only the last-selected layer when clicking empty space</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاحتفاظ بآخر طبقة محددة فقط عند النقر في مساحة فارغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.collapse.multiple.selected.layers.when.clicking.outside.the.canvas">
      <source>Collapse multiple selected layers when clicking outside the canvas or in empty Layers-panel space. The primary layer remains selected.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تقليص التحديد المتعدد عند النقر خارج اللوحة أو في فراغ لوحة الطبقات. تبقى الطبقة الأساسية محددة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.shift.nudge.distance">
      <source>Shift + nudge distance</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسافة التحريك مع Shift</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.px">
      <source> px</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.move.layers.or.selection.masks.in.document.pixels.nudge">
      <source>Move layers or selection masks in document pixels. Nudge keys without Shift always move 1 px.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك الطبقات أو أقنعة التحديد ببكسلات المستند. تتحرك مفاتيح الإزاحة دون Shift بمقدار 1 px دائمًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.bottom.tool.notifications">
      <source>Bottom tool notifications</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إشعارات الأدوات في الأسفل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.left">
      <source>Left</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يسار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.center">
      <source>Center</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وسط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.disabled">
      <source>Disabled</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معطّل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.general">
      <source>General</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عام</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.themes">
      <source>Themes</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المظاهر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.shortcuts">
      <source>Shortcuts</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختصارات لوحة المفاتيح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.finish.or.cancel.the.pending.key.binding.first">
      <source>Finish or cancel the pending key binding first.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أكمل تعيين الاختصار الحالي أو ألغِه أولًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.preferences.could.not.be.saved.check.permissions.or.available">
      <source>Preferences could not be saved. Check permissions or available disk space, then retry.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذر حفظ التفضيلات. تحقق من الأذونات والمساحة المتاحة ثم أعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PropertiesPanel</name>
    <message id="properties.panel.clipping.mask.group.the.bottommost.child.is.the.base">
      <source>Clipping mask group · The bottommost child is the base. Upper members share its coverage.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة قص · العنصر السفلي هو الأساس. تشترك العناصر العليا في تغطيته.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pass.through.group.move.transform.affects.every.member.including">
      <source>Pass-through group · Move/Transform affects every member, including hidden layers.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة تمرير · يؤثر التحريك والتحويل في كل العناصر، بما فيها الطبقات المخفية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.organizational.folder.select.its.layers.to.move.or.transform">
      <source>Organizational folder · select its layers to move or transform content.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجلد تنظيمي · اختر طبقاته لتحريك المحتوى أو تحويله.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.adjustment.layer.edits.the.lower.composite.select.its.mask">
      <source>Adjustment layer · edits the lower composite. Select its mask thumbnail to paint coverage.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة تعديل · تعدّل المركّب السفلي. اختر مصغّر قناعها لرسم التغطية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.no.layer.selected">
      <source>No layer selected</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا توجد طبقة محددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.layertransformaction.transform.the.selection.mask.transformselectedpixelsaction.cut.and.transform">
      <source>{{LayerTransformAction}} · Transform the selection mask
{{TransformSelectedPixelsAction}} · Cut and transform primary-layer pixels
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} · Move 1 px; Shift + nudge · Larger step (Preferences)
Drag inside · Move; handles · Scale; outside corners · Rotate
Ctrl + corner · Distort; Ctrl while moving · Bypass snapping
Shift · Toggle ratio lock / snap rotation to 15°
Alt · Scale from center
{{UndoAction}} / {{RedoAction}} · Undo / redo preview changes
{{FinishOperationAction}} / right-click · Apply
Escape · Cancel session</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{LayerTransformAction}} لتحويل قناع التحديد
{{TransformSelectedPixelsAction}} لقص وتحويل بكسلات الطبقة الأساسية
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} للتحريك 1 px؛ Shift مع الإزاحة لخطوة أكبر (التفضيلات)
السحب داخلًا للتحريك؛ المقابض للتحجيم؛ خارج الزوايا للدوران
Ctrl مع زاوية للتشويه؛ Ctrl أثناء التحريك لتجاوز المحاذاة
Shift لتبديل قفل النسبة / تثبيت الدوران كل 15°
Alt للتحجيم من المركز
{{UndoAction}} / {{RedoAction}} للتراجع / إعادة تغييرات المعاينة
{{FinishOperationAction}} / نقرة يمنى للتطبيق
Escape لإلغاء الجلسة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.move.move.click.select.layer.drag.move.selected">
      <source>{{ToolAction_move}} · Move
Click · Select layer; drag · Move selected layers
Alt+drag · Duplicate and move selected layers
Ctrl while dragging · Bypass snapping (View → Snapping / Snap To)
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} · Move 1 px; Shift + nudge · Larger step (Preferences)
Shift-click canvas · Add/remove layer
Layers panel: Ctrl-click · Toggle; Shift-click · Range; arrows · Navigate
Click canvas · Return arrows to movement
{{RenameLayerItemAction}} · Rename
H / {{ShowSelectedLayersAction}} · Hide / show selected
{{DuplicateLayersAction}} · Duplicate selected; {{DeleteSelectedLayersAction}} · Delete selected layers
{{IsolateSelectedLayersAction}} · Isolate; {{ShowAllLayersAction}} · Show all
O · Toggle selected-layer outlines

{{LayerTransformAction}} · Transform selected layers
Handles · Scale; outside corners · Rotate
Ctrl + corner · Distort (keeps text/shapes editable)
Shift · Toggle ratio lock / snap rotation to 15°
Alt · Scale from center
{{FinishOperationAction}} / right-click · Apply transform
Escape · Cancel drag or transform session
{{UndoAction}} / {{RedoAction}} · Undo / redo

{{PanCanvasAction}} + left-drag / middle-drag · Pan
Wheel · Zoom; {{FitCanvasAction}} · Fit; {{ActualSizeAction}} · 100%</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_move}} للتحريك
انقر لتحديد طبقة؛ اسحب لتحريك الطبقات المحددة
Alt مع السحب لتكرار وتحريك الطبقات المحددة
Ctrl أثناء السحب لتجاوز المحاذاة (عرض ← محاذاة / محاذاة إلى)
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} للتحريك 1 px؛ Shift مع الإزاحة لخطوة أكبر (التفضيلات)
Shift مع النقر على اللوحة لإضافة/إزالة طبقة
لوحة الطبقات: Ctrl مع النقر للتبديل؛ Shift مع النقر لنطاق؛ الأسهم للتنقل
انقر اللوحة لإعادة الأسهم للتحريك
{{RenameLayerItemAction}} لإعادة التسمية
H / {{ShowSelectedLayersAction}} لإخفاء / إظهار المحدد
{{DuplicateLayersAction}} لتكرار المحدد؛ {{DeleteSelectedLayersAction}} لحذف الطبقات المحددة
{{IsolateSelectedLayersAction}} للعزل؛ {{ShowAllLayersAction}} لإظهار الكل
O لتبديل حدود الطبقات المحددة

{{LayerTransformAction}} لتحويل الطبقات المحددة
المقابض للتحجيم؛ خارج الزوايا للدوران
Ctrl مع زاوية للتشويه (يبقى النص والأشكال قابلين للتحرير)
Shift لتبديل قفل النسبة / تثبيت الدوران كل 15°
Alt للتحجيم من المركز
{{FinishOperationAction}} / نقرة يمنى لتطبيق التحويل
Escape لإلغاء السحب أو جلسة التحويل
{{UndoAction}} / {{RedoAction}} · تراجع / إعادة

{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك
العجلة للتكبير؛ {{FitCanvasAction}} للملاءمة؛ {{ActualSizeAction}} لحجم 100%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.cloning.cloning.alt.click.set.stamp.heal.source">
      <source>{{ToolAction_cloning}} · Cloning
Alt-click · Set Stamp/Heal source; drag · Paint
Stamp copies; Heal blends texture with surrounding tone.
Spot Heal · Mark the whole defect; release to repair (no source anchor)
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} · Size; Shift · Constrain direction
Escape / Cancel · Cancel repair
Aligned keeps the source offset; off restarts at the anchor.
Raw preserves intrinsic colors/alpha. Rendered repair: use a clean Normal, 100%-opacity retouch layer over opaque content.
Adaptation adjusts tone, not coverage. Brush controls below are shared.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_cloning}} للاستنساخ
Alt مع النقر لتحديد مصدر الختم/التصحيح؛ السحب للرسم
ينسخ الختم؛ ويمزج التصحيح النسيج مع الدرجات المحيطة.
تصحيح موضعي · علّم العيب كاملًا؛ أفلت للإصلاح (دون نقطة مصدر)
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} للحجم؛ Shift لتقييد الاتجاه
Escape / إلغاء لإلغاء الإصلاح
يحفظ وضع المحاذاة إزاحة المصدر؛ ويعيد تعطيله البداية إلى نقطة التثبيت.
يحفظ الخام الألوان وألفا الأصلية. للتصحيح من العرض، استخدم طبقة تنقيح نظيفة عادية بعتامة 100% فوق محتوى معتم.
يضبط التكيّف الدرجات لا التغطية. عناصر الفرشاة أدناه مشتركة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.local.blur.local.blur.drag.soften.raster.colors">
      <source>{{ToolAction_local_blur}} · Local Blur
Drag · Soften raster colors; alpha stays unchanged
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} · Size; Shift · Constrain direction
Escape · Cancel stroke
Strength limits the effect; Flow controls buildup; Radius sets the blur neighborhood in document pixels.
Displayed adjustments/filters are not baked in. Brush controls below are shared.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_local_blur}} للتمويه الموضعي
اسحب لتنعيم الألوان النقطية؛ لا تتغير ألفا
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} للحجم؛ Shift لتقييد الاتجاه
Escape لإلغاء الضربة
تحد القوة من التأثير؛ ويتحكم التدفق بالتراكم؛ ويحدد نصف القطر جوار التمويه ببكسلات المستند.
لا تُدمج التعديلات والمرشحات المعروضة في المصدر. عناصر الفرشاة أدناه مشتركة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.reset">
      <source>Reset</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ضبط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.save.copy">
      <source>Save Copy</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ نسخة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pressure.controls.size">
      <source>Pressure controls size</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الضغط يتحكم بالحجم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pressure.controls.flow">
      <source>Pressure controls flow</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الضغط يتحكم بالتدفق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.repeatable.stamp.variation.and.grain.placement.saved.by.save">
      <source>Repeatable stamp variation and grain placement. Saved by Save Copy.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنويع بصمات ومواضع حبيبات قابل للتكرار. يُحفظ عبر حفظ نسخة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.variation.seed">
      <source>Variation seed</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بذرة التنويع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.reseed">
      <source>Reseed</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير البذرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.seed">
      <source>Seed</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البذرة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.brush.selects.brush.toolaction.eraser.toggles.erase.decreasebrushsizeaction">
      <source>{{ToolAction_brush}} selects Brush · {{ToolAction_eraser}} toggles Erase
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} change size
Hold Shift to lock a straight 45°-increment direction; release for freehand
Alt temporarily samples color · {{SwapColorsAction}} switches the active swatch
Escape cancels a stroke
{{UndoAction}} / {{RedoAction}} undo / redo
{{PanCanvasAction}}-drag or middle-drag pans; wheel zooms
{{FitCanvasAction}} fits · {{ActualSizeAction}} shows 100%</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_brush}} يختار الفرشاة · {{ToolAction_eraser}} يبدّل الممحاة
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} لتغيير الحجم
اضغط Shift لتثبيت اتجاه مستقيم بخطوات 45°؛ أفلت للرسم الحر
Alt لأخذ عينة لون مؤقتة · {{SwapColorsAction}} لتبديل اللون النشط
Escape يلغي الضربة
{{UndoAction}} / {{RedoAction}} للتراجع / الإعادة
{{PanCanvasAction}} مع السحب أو السحب الأوسط للتحريك؛ العجلة للتكبير
{{FitCanvasAction}} للملاءمة · {{ActualSizeAction}} لعرض 100%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.fill.fill.click.apply.the.highlighted.color.alt">
      <source>{{ToolAction_fill}} · Fill; click · Apply the highlighted color
Alt · Temporary eyedropper
{{SwapColorsAction}} · Switch color swatch
{{FillForegroundAction}} / {{FillBackgroundAction}} · Fill with foreground / background
Escape · Cancel pending fill
{{UndoAction}} / {{RedoAction}} · Undo / redo

Selection / Layer fills every selected region; no selection fills the layer inside the canvas. An empty selection does nothing. Contiguous fills connected matching pixels; tolerance 0 is exact, 255 accepts all colors. Both respect selection coverage and use the top-bar opacity.

{{PanCanvasAction}} + left-drag / middle-drag · Pan
Wheel · Zoom; {{FitCanvasAction}} · Fit; {{ActualSizeAction}} · 100%</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_fill}} للتعبئة؛ انقر لتطبيق اللون المميز
Alt لقطّارة مؤقتة
{{SwapColorsAction}} لتبديل اللون النشط
{{FillForegroundAction}} / {{FillBackgroundAction}} للتعبئة بالأمامي / الخلفي
Escape لإلغاء التعبئة الجارية
{{UndoAction}} / {{RedoAction}} · تراجع / إعادة

يملأ وضع تحديد / طبقة كل المناطق المحددة؛ ودون تحديد يملأ الطبقة داخل اللوحة. لا يؤثر التحديد الفارغ. يملأ المتصل البكسلات المتصلة المطابقة؛ 0 دقيق و255 يقبل كل الألوان. يحترم الوضعان تغطية التحديد ويستخدمان عتامة الشريط العلوي.

{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك
العجلة للتكبير؛ {{FitCanvasAction}} للملاءمة؛ {{ActualSizeAction}} لحجم 100%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.eyedropper.eyedropper.click.drag.sample.alt.in.brush">
      <source>{{ToolAction_eyedropper}} · Eyedropper; click / drag · Sample
Alt in Brush / Eraser / Fill · Temporary picker
{{SwapColorsAction}} · Switch color swatch
Escape · End picking

Merged Visible samples the visible document. Active Layer ignores its visibility and opacity. Samples retain alpha. The ring shows hovered color above, current color below.

{{PanCanvasAction}} + left-drag / middle-drag · Pan
Wheel · Zoom; {{FitCanvasAction}} · Fit; {{ActualSizeAction}} · 100%</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_eyedropper}} للقطّارة؛ انقر / اسحب لأخذ عينة
Alt في الفرشاة / الممحاة / التعبئة لالتقاط مؤقت
{{SwapColorsAction}} لتبديل اللون النشط
Escape لإنهاء الالتقاط

يأخذ المرئي المدمج عينة المستند المرئي. تتجاهل الطبقة النشطة ظهورها وعتامتها. تحفظ العينات ألفا. تعرض الحلقة اللون تحت المؤشر أعلى والحالي أسفل.

{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك
العجلة للتكبير؛ {{FitCanvasAction}} للملاءمة؛ {{ActualSizeAction}} لحجم 100%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.text.click.to.create.edit.move.double.click">
      <source>{{ToolAction_text}} · Click to create / edit; Move double-click · Edit text
Edit text button · Reopen selected text, including empty layers

Select characters to format them. With no selection, controls change only what you type next. Font sizes are document pixels.

Enter · New line
{{FinishTextAction}} / Done · Finish
Escape · Cancel composition first, otherwise finish (keep edits)
Ctrl+A/C/X/V · Select all / Copy / Cut / Paste
{{UndoAction}} / {{RedoAction}} · Undo / Redo
Shift+arrows · Select
Ctrl+arrows · Navigate words

Click outside the edit area · Finish, without creating new text

After editing: {{ToolAction_move}} · Move; {{LayerTransformAction}} · Transform
Text color stays independent of the paint colors.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_text}} · انقر للإنشاء / التحرير؛ نقرة مزدوجة في التحريك لتحرير النص
زر تحرير النص لإعادة فتح النص المحدد، بما فيه الطبقات الفارغة

حدد أحرفًا لتنسيقها. دون تحديد، تغيّر العناصر ما تكتبه لاحقًا فقط. أحجام الخط ببكسلات المستند.

Enter لسطر جديد
{{FinishTextAction}} / تم للإنهاء
Escape يلغي التأليف أولًا، وإلا يُنهي مع حفظ التعديلات
Ctrl+A/C/X/V لتحديد الكل / النسخ / القص / اللصق
{{UndoAction}} / {{RedoAction}} للتراجع / الإعادة
Shift مع الأسهم للتحديد
Ctrl مع الأسهم للتنقل بين الكلمات

انقر خارج منطقة التحرير للإنهاء دون إنشاء نص جديد

بعد التحرير: {{ToolAction_move}} للتحريك؛ {{LayerTransformAction}} للتحويل
يبقى لون النص مستقلًا عن ألوان الرسم.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.target">
      <source>Target</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الهدف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.controls.shortcuts">
      <source>Controls &amp; shortcuts</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عناصر التحكم والاختصارات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.smoothing">
      <source>Smoothing</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التنعيم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pressure">
      <source>Pressure</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الضغط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.texture.grain">
      <source>Texture / Grain</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>النسيج / التحبّب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.shortcuts">
      <source>Shortcuts</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختصارات لوحة المفاتيح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.strength">
      <source>Strength</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الشدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.scale">
      <source>Scale</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.rotation">
      <source>Rotation</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الدوران</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.create.and.combine.selections.layertransformaction.transforms.the.selection.mask">
      <source>Create and combine selections. {{LayerTransformAction}} transforms the selection mask, not the layer.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إنشاء تحديدات ودمجها. يحوّل {{LayerTransformAction}} قناع التحديد لا الطبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.freehand.polygonal.and.magnetic.share.one.selection.mask.layertransformaction">
      <source>Freehand, Polygonal and Magnetic share one selection mask. {{LayerTransformAction}} transforms the mask, not the layer.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تشترك أوضاع الحر والمضلّع والمغناطيسي في قناع تحديد واحد. يحوّل {{LayerTransformAction}} القناع لا الطبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.raster.layer">
      <source>Raster layer</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نقطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.editable.shape.layer">
      <source>Editable shape layer</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة شكل قابلة للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.editable.text.layer">
      <source>Editable text layer</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نص قابلة للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.selection.boundary.selected.pixels.or.layer.geometry.according.to">
      <source>Selection boundary, selected pixels, or layer geometry — according to the command used.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدود التحديد أو البكسلات المحددة أو هندسة الطبقة — بحسب الأمر المستخدم.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.under.mouse.picks.a.layer.active.layer.keeps.the">
      <source>Under mouse picks a layer; Active layer keeps the current target.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحت المؤشر يختار طبقة؛ الطبقة النشطة تبقي الهدف الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.lasso.lasso.freehand.drag.to.trace.release.to">
      <source>{{ToolAction_lasso}} · Lasso
Freehand · Drag to trace; release to close
Polygonal · Click vertices
Magnetic · Follow edges; click to anchor
Ctrl-click (Magnetic) · Straight segment
Polygonal / Magnetic: {{FinishOperationAction}}, right-click, double-click or click start · Close
{{RemovePointAction}} · Remove last anchor

</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_lasso}} للحبل
حر · اسحب للرسم؛ أفلت للإغلاق
مضلّع · انقر الرؤوس
مغناطيسي · اتبع الحواف؛ انقر للتثبيت
Ctrl مع النقر (مغناطيسي) لمقطع مستقيم
المضلّع / المغناطيسي: {{FinishOperationAction}} أو نقرة يمنى أو مزدوجة أو نقطة البداية للإغلاق
{{RemovePointAction}} لحذف آخر نقطة تثبيت

</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.toolaction.marquee.select.choose.rectangle.or.ellipse.beside.the">
      <source>{{ToolAction_marquee}} · Select; choose Rectangle or Ellipse beside the tool name
Drag · Draw selection
Shift · Constrain square/circle
With an existing selection, starting with Shift adds instead. Release and press Shift again while dragging to constrain.

</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_marquee}} للتحديد؛ اختر المستطيل أو البيضاوي بجانب اسم الأداة
اسحب لرسم التحديد
Shift للتقييد بمربع/دائرة
مع تحديد موجود، يبدأ Shift بالإضافة بدلًا من التقييد. أفلت Shift واضغطه مجددًا أثناء السحب للتقييد.

</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.at.press.shift.add.alt.subtract.shift.alt.intersect">
      <source>At press: Shift · Add; Alt · Subtract; Shift+Alt · Intersect
Replace mode: drag selected coverage · Move mask
Escape · Cancel
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} · Move mask 1 px; Shift + nudge · Larger step (Preferences)
{{ErasePixelsAction}} · Erase selected pixels; without a selection, clear the primary raster layer
{{ReselectAction}} · Reselect last selection (also saved in projects)
{{SelectAllAction}} · Select all; {{DeselectAction}} · Deselect
{{InvertSelectionAction}} · Invert; {{LayerViaCopyAction}} · Layer via Copy
{{LayerTransformAction}} · Transform mask; {{FinishOperationAction}} / right-click · Apply
Adjustment icon · Grow/shrink per side or rotate mask
{{UndoAction}} / {{RedoAction}} · Undo / redo
{{FillForegroundAction}} / {{FillBackgroundAction}} · Foreground / background fill

{{PanCanvasAction}} + left-drag / middle-drag · Pan
Wheel · Zoom; {{FitCanvasAction}} · Fit; {{ActualSizeAction}} · 100%</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عند الضغط: Shift للإضافة؛ Alt للطرح؛ Shift+Alt للتقاطع
وضع الاستبدال: اسحب التغطية المحددة لتحريك القناع
Escape للإلغاء
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} لتحريك القناع 1 px؛ Shift مع الإزاحة لخطوة أكبر (التفضيلات)
{{ErasePixelsAction}} لمحو البكسلات المحددة؛ دون تحديد يمسح الطبقة النقطية الأساسية
{{ReselectAction}} لإعادة آخر تحديد (يُحفظ أيضًا في المشاريع)
{{SelectAllAction}} لتحديد الكل؛ {{DeselectAction}} لإلغاء التحديد
{{InvertSelectionAction}} للعكس؛ {{LayerViaCopyAction}} لطبقة عن طريق النسخ
{{LayerTransformAction}} لتحويل القناع؛ {{FinishOperationAction}} / نقرة يمنى للتطبيق
أيقونة التعديل لتوسيع/تقليص كل جانب أو تدوير القناع
{{UndoAction}} / {{RedoAction}} · تراجع / إعادة
{{FillForegroundAction}} / {{FillBackgroundAction}} للتعبئة بالأمامي / الخلفي

{{PanCanvasAction}} مع السحب الأيسر / السحب الأوسط للتحريك
العجلة للتكبير؛ {{FitCanvasAction}} للملاءمة؛ {{ActualSizeAction}} لحجم 100%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.light.weighted">
      <source>Light weighted</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ترجيح خفيف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.custom.brush">
      <source>Custom Brush</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فرشاة مخصصة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.save.brush.preset.copy">
      <source>Save Brush Preset Copy</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ نسخة من إعداد الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.preset.name">
      <source>Preset name</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسم الإعداد المسبق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.unable.to.save.brush.preset">
      <source>Unable to Save Brush Preset</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر حفظ إعداد الفرشاة المسبق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush.grain.unavailable">
      <source>Brush Grain Unavailable</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نسيج الفرشاة غير متاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.unknown.brush.asset.1">
      <source>Unknown brush asset: %1</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مورد فرشاة غير معروف: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush.preset.unavailable">
      <source>Brush Preset Unavailable</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعداد الفرشاة المسبق غير متاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush.preset.storage.is.unavailable">
      <source>Brush preset storage is unavailable.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تخزين إعدادات الفرشاة المسبقة غير متاح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.fill.the.active.layer.or.current.selection">
      <source>Fill the active layer or current selection.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعبئة الطبقة النشطة أو التحديد الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pick.the.document.color.including.alpha.hold.alt.with">
      <source>Pick the document color, including alpha. Hold Alt with Brush, Eraser or Fill for temporary picking.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التقاط لون المستند مع ألفا. اضغط Alt مع الفرشاة أو الممحاة أو التعبئة للالتقاط المؤقت.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.create.editable.text.without.baking.it.into.pixels">
      <source>Create editable text without baking it into pixels.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إنشاء نص قابل للتحرير دون تحويله إلى بكسلات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.transform">
      <source>Transform</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.move">
      <source>Move</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.fill">
      <source>Fill</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.eyedropper">
      <source>Eyedropper</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القطّارة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.text">
      <source>Text</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.select">
      <source>Select</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.lasso">
      <source>Lasso</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الحر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush">
      <source>Brush</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.none">
      <source>None</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بلا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PsdExportPanel</name>
    <message id="psd.export.panel.layered.psd">
      <source>Layered PSD</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD متعدد الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.flattened.psd">
      <source>Flattened PSD</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD مسطّح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.preserve.editable.text.where.supported">
      <source>Preserve editable text where supported</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإبقاء على النص قابلًا للتحرير حيثما كان مدعومًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.rasterize.all.text">
      <source>Rasterize all text</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل جميع النصوص إلى بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.layer.conversion">
      <source>Layer conversion</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.attention.needed.only">
      <source>Attention needed only</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار ما يحتاج إلى مراجعة فقط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.hide.groups">
      <source>Hide groups</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إخفاء المجموعات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.layer">
      <source>Layer</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.output">
      <source>Output</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الناتج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.one.visible.composite.pixel.layer.no.hidden.copies">
      <source>One visible-composite pixel layer; no hidden copies.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نقطية واحدة للمركّب المرئي؛ دون نسخ مخفية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.1.editable.2.pixel.consolidation.choices.3.omitted">
      <source>%1 editable · %2 pixel/consolidation choices · %3 omitted</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قابل للتحرير: %1 · خيارات نقطية/دمج: %2 · محذوف من التصدير: %3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.recommended.conversion">
      <source>Recommended conversion</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحويل الموصى به</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.keep.editable">
      <source>Keep editable</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإبقاء على قابلية التحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.consolidate.this.subtree.into.pixels">
      <source>Consolidate this subtree into pixels</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج هذا الفرع في بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.bake.this.layer.into.pixels">
      <source>Bake this layer into pixels</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل هذه الطبقة إلى بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.omit.from.this.export">
      <source>Omit from this export</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تخطي في هذا التصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.use.the.recommended.conversion.for.this.group">
      <source>Use the recommended conversion for this group.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استخدام التحويل الموصى به لهذه المجموعة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.project.layer.appearance">
      <source>PSD stores the Project Layer as pixels. The source link stays in the Vulkana project.</source>
      <extracomment>Layer conversion details for a linked Vulkana project.</extracomment>
      <translation>يحفظ PSD طبقة المشروع كبكسلات. يبقى رابط المصدر محفوظًا في مشروع Vulkana.</translation>
    </message>
    <message id="psd.export.panel.keep.this.layer.editable.where.possible.otherwise.export.it">
      <source>Keep this layer editable where possible; otherwise export it as pixels.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إبقاء هذه الطبقة قابلة للتحرير إن أمكن؛ وإلا تصديرها كبكسلات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.keep.this.group.and.its.layers.editable">
      <source>Keep this group and its layers editable.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإبقاء على المجموعة وطبقاتها قابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.keep.this.layer.editable">
      <source>Keep this layer editable.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الإبقاء على قابلية تحرير هذه الطبقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.its.appearance.may.differ.outside.vulkana">
      <source> Its appearance may differ outside Vulkana.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> قد يختلف مظهرها خارج Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.combine.this.group.into.one.pixel.layer.in.the">
      <source>Combine this group into one pixel layer in the PSD.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج هذه المجموعة في طبقة نقطية واحدة داخل PSD.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.export.this.layer.s.appearance.as.pixels">
      <source>Export this layer’s appearance as pixels.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصدير مظهر هذه الطبقة كبكسلات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.leave.this.group.and.its.layers.out.of.the">
      <source>Leave this group and its layers out of the PSD.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبعاد هذه المجموعة وطبقاتها من PSD.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.leave.this.layer.out.of.the.psd">
      <source>Leave this layer out of the PSD.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبعاد هذه الطبقة من ملف PSD.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.omit">
      <source>Omit</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تخطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.consolidate">
      <source>Consolidate</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج في بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.pixels">
      <source>Pixels</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PsdImportDialog</name>
    <message id="psd.import.dialog.inspecting.document">
      <source>Inspecting document…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ فحص المستند…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.attention.needed.only">
      <source>Attention needed only</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار ما يحتاج إلى مراجعة فقط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.hide.groups">
      <source>Hide groups</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إخفاء المجموعات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.all.text.as.raster">
      <source>Import all text as raster</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد كل النصوص كبكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.enable.preview">
      <source>Enable preview</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تفعيل المعاينة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.editable.conversion">
      <source>Editable conversion</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل قابل للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.new.document.tab">
      <source>New document tab</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>علامة تبويب مستند جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.layers.in.the.current.document">
      <source>Layers in the current document</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقات في المستند الحالي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.technical.report">
      <source>Technical report</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تقرير تقني</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.reading.metadata.and.checking.saved.raster.availability">
      <source>Reading metadata and checking saved raster availability…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ قراءة البيانات الوصفية والتحقق من الصور النقطية المحفوظة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.cancel">
      <source>Cancel</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.validate.import">
      <source>Validate Import</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحقق من الاستيراد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.action">
      <source>Choose action…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر إجراءً…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.editable">
      <source>Import editable</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد قابل للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.as.raster">
      <source>Import as raster</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد كبكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.base.pixels.only">
      <source>Base pixels only</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البكسلات الأساسية فقط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.don.t.import">
      <source>Don’t import</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عدم الاستيراد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.validating.and.preparing.proposed.import">
      <source>Validating and preparing proposed import…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ التحقق من الاستيراد المقترح وإعداده…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.rendering.proposed.preview">
      <source>Rendering proposed preview…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ عرض المعاينة المقترحة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.ready">
      <source>Import ready</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاستيراد جاهز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.confirm">
      <source>Confirm</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تأكيد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.saved.composite.as.one.image">
      <source>Saved composite as one image</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الصورة المدمجة المحفوظة كصورة واحدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.psd.1">
      <source>Import PSD · %1</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد PSD · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.1.layers.ready.2.mib.layer.mask.pixels.3">
      <source>%1 layers ready · %2 MiB layer/mask pixels · %3 MiB estimated working memory.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقات الجاهزة: %1 · بكسلات الطبقات/الأقنعة: %2 MiB · ذاكرة العمل المقدّرة: %3 MiB.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.psd">
      <source>Import PSD</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد PSD</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.layer.detected.type">
      <source>Layer / detected type</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة / النوع المكتشف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.conversion">
      <source>Conversion</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.settings.then.validate.to.preview.the.import">
      <source>Choose settings, then validate to preview the import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر الإعدادات ثم تحقّق لمعاينة الاستيراد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.preview.disabled">
      <source>Preview disabled.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المعاينة معطّلة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.preparing.preview">
      <source>Preparing preview…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تجهيز المعاينة…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.this.layer.is.excluded.with.its.group">
      <source>This layer is excluded with its group.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هذه الطبقة مستبعدة مع مجموعتها.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.how.to.bring.this.content.into.vulkana">
      <source>Choose how to bring this content into Vulkana.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر كيفية إدخال هذا المحتوى إلى Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.keep.this.layer.editable.in.vulkana">
      <source>Keep this layer editable in Vulkana.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إبقاء هذه الطبقة قابلة للتحرير في Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.the.saved.layer.image.as.pixels.instead.of">
      <source>Import the saved layer image as pixels instead of editable text or shapes.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد صورة الطبقة المحفوظة كبكسلات بدل النص أو الأشكال القابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.only.the.original.pixels.without.unsupported.effects.or">
      <source>Import only the original pixels, without unsupported effects or clipping.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد البكسلات الأصلية فقط دون التأثيرات أو القص غير المدعوم.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.leave.this.group.and.its.layers.out.of.the">
      <source>Leave this group and its layers out of the import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبعاد هذه المجموعة وطبقاتها من الاستيراد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.leave.this.layer.out.of.the.import">
      <source>Leave this layer out of the import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبعاد هذه الطبقة من الاستيراد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.ancestor.excluded">
      <source>Ancestor excluded</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأصل مستبعد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.clipping.base.omitted">
      <source>Clipping base omitted</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أساس القص مستبعد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.ready.to.validate.your.import.settings">
      <source>Ready to validate your import settings.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جاهز للتحقق من إعدادات الاستيراد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.an.action.for.each.unsupported.layer.or.group">
      <source>Choose an action for each unsupported layer or group.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختر إجراءً لكل طبقة أو مجموعة غير مدعومة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.action.2">
      <source>Choose action</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اختيار إجراء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.raster">
      <source>Raster</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نقطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.automatic">
      <source>Automatic</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تلقائي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.substitution">
      <source>Substitution</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استبدال</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.one.saved.image.layer.choices.are.ignored">
      <source>
One saved image; layer choices are ignored.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
صورة محفوظة واحدة؛ تُتجاهل خيارات الطبقات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.its.appearance.may.differ.from.the.original">
      <source> Its appearance may differ from the original.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> قد يختلف مظهرها عن الأصل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.include.the.clipping.base.or.choose.base.pixels.only">
      <source> Include the clipping base, or choose Base pixels only or Don’t import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> ضمّن أساس القص، أو اختر البكسلات الأساسية فقط أو عدم الاستيراد.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ShapeOptionsPage</name>
    <message id="shape.options.page.px">
      <source> px</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.local.geometry">
      <source>LOCAL GEOMETRY</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الهندسة المحلية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.intrinsic.geometry.before.layer.transforms.changes.geometry.not.stroke">
      <source>Intrinsic geometry before layer transforms. Changes geometry, not stroke width; {{LayerTransformAction}} scales both together.</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>هندسة أصلية قبل تحويل الطبقة. تغيّر الهندسة لا عرض الحد؛ يحجّم {{LayerTransformAction}} الاثنين معًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.vertices">
      <source>VERTICES</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الرؤوس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.line.and.polygon.vertices.use.the.local.geometry.frame">
      <source>Line and polygon vertices use the local geometry frame. X points right; Y points down. Enlarge Width/Height to extend this frame. Whole-layer transforms preserve these coordinates.</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تستخدم رؤوس الخط والمضلع الإطار المحلي: X يمينًا وY إلى الأسفل. زد العرض والارتفاع لتوسيعه. تحفظ تحويلات الطبقة كاملةً هذه الإحداثيات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.1.create.a.new.editable.shape">
      <source>%1 — create a new editable shape</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 — إنشاء شكل جديد قابل للتحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.fill.color">
      <source>Fill color</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.independent.shape.fill.color.and.alpha">
      <source>Independent shape fill color and alpha</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون وشفافية مستقلان لتعبئة الشكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.stroke.color">
      <source>Stroke color</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون الحد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.independent.shape.stroke.color.and.alpha">
      <source>Independent shape stroke color and alpha</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون وشفافية مستقلان لحد الشكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.explicit.transform.session.layertransformaction.finishoperationaction.applies.escape.cancels.the">
      <source>Explicit transform session · {{LayerTransformAction}} · {{FinishOperationAction}} applies · Escape cancels the session</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جلسة تحويل صريحة · {{LayerTransformAction}} · {{FinishOperationAction}} للتطبيق · Escape يلغي الجلسة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.transform">
      <source>Transform</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ShortcutsPanel</name>
    <message id="shortcuts.panel.find.a.command">
      <source>Find a command…</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البحث عن أمر…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.command">
      <source>Command</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الأمر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.category">
      <source>Category</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الفئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.binding">
      <source>Binding</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاختصار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.hold.to.activate.release.restores.the.previous.state">
      <source>Hold to activate; release restores the previous state.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط باستمرار للتفعيل؛ يعيد الإفلات الحالة السابقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.shared.by.layers.and.pixel.selections.hold.shift.for">
      <source>Shared by layers and pixel selections. Hold Shift for the larger step.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مشترك بين الطبقات وتحديدات البكسلات. اضغط Shift للخطوة الأكبر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.lasso.anchor.polygon.vertex.or.focused.curve.point.text">
      <source>Lasso anchor, polygon vertex, or focused curve point. Text deletion is unchanged.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نقطة تثبيت الحبل أو رأس المضلع أو نقطة المنحنى النشطة. لا يتغير حذف النص.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.apply.transform.crop.or.finish.a.lasso.polygon.enter">
      <source>Apply Transform / Crop or finish a lasso / polygon. Enter in text still inserts a new line.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق التحويل/الاقتصاص أو إنهاء الحبل/المضلع. يظل Enter في النص يُدرج سطرًا جديدًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.focused.text.fields.and.panel.navigation.keep.their.ordinary">
      <source>Focused text fields and panel navigation keep their ordinary editing keys.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحتفظ حقول النص النشطة والتنقل في اللوحات بمفاتيح التحرير المعتادة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.change">
      <source>Change…</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.clear.binding">
      <source>Clear binding</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة الاختصار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.restore.defaults">
      <source>Restore defaults</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استعادة الإعدادات الافتراضية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.assign.and.clear.conflicts">
      <source>Assign and clear conflicts</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعيين وإزالة التعارضات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.cancel.binding">
      <source>Cancel binding</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء تعيين الاختصار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.escape.always.cancels.and.cannot.be.rebound.gesture.modifiers">
      <source>Escape always cancels and cannot be rebound. Gesture modifiers (Shift, Alt, Ctrl) and field navigation stay fixed. The same key is allowed in non-overlapping editing contexts.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يلغي Escape دائمًا ولا يمكن إعادة تعيينه. تبقى Shift وAlt وCtrl وتنقل الحقول ثابتة. يمكن استخدام المفتاح نفسه في سياقات غير متداخلة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.press.a.key.combination.for.1.escape.cancels">
      <source>Press a key combination for %1. Escape cancels.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اضغط مجموعة مفاتيح لـ %1. Escape للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.try.another.key.or.escape.to.cancel">
      <source> Try another key, or Escape to cancel.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> جرّب مفتاحًا آخر أو اضغط Escape للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.1.is.already.assigned.to.2.in.an.overlapping">
      <source>%1 is already assigned to %2 in an overlapping context. Assigning it here clears those bindings.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عُيّن %1 بالفعل إلى %2 في سياق متداخل. تعيينه هنا يمسح تلك الاختصارات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>SwatchesPanel</name>
    <message id="swatches.panel.swatches">
      <source>Swatches</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عينات الألوان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.default.color.swatches">
      <source>Default color swatches</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عينات الألوان الافتراضية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.custom">
      <source>Custom</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.add.custom.color">
      <source>Add custom color</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة لون مخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.delete.selected.custom.color">
      <source>Delete selected custom color</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف اللون المخصص المحدد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.custom.color.swatches">
      <source>Custom color swatches</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عينات ألوان مخصصة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.edit.custom.color">
      <source>Edit custom color</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعديل اللون المخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>TextController</name>
    <message id="text.controller.font.family.selected.characters.or.insertion.style">
      <source>Font family • selected characters or insertion style</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عائلة الخط • الأحرف المحددة أو نمط الإدراج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.px">
      <source> px</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.font.size.in.document.pixels">
      <source>Font size in document pixels</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حجم الخط ببكسلات المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.text.color.independent.of.the.global.colors">
      <source>Text color • independent of the global colors</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون النص • مستقل عن الألوان العامة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.mixed.styles">
      <source>Mixed styles</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أنماط متعددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.text.color">
      <source>Text color</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لون النص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.align.current.paragraphs.left">
      <source>Align current paragraphs left</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة الفقرات الحالية لليسار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.align.current.paragraphs.center">
      <source>Align current paragraphs center</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>توسيط الفقرات الحالية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.align.current.paragraphs.right">
      <source>Align current paragraphs right</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة الفقرات الحالية لليمين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.finish.editing.finishtextaction.enter.inserts.a.new.line">
      <source>Finish editing ({{FinishTextAction}}). Enter inserts a new line.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إنهاء التحرير ({{FinishTextAction}}). يُدرج Enter سطرًا جديدًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.unable.to.finish.text.history.keep.editing.and.retry">
      <source>Unable to finish text history; keep editing and retry.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إكمال سجل النص؛ تابع التحرير وأعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.text.limit.256.kib.per.layer">
      <source>Text limit: 256 KiB per layer</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حد النص: 256 KiB لكل طبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.this.text.exceeds.the.full.resolution.preview.budget.its">
      <source>This text exceeds the full-resolution preview budget. Its editable data is retained.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتجاوز النص ميزانية معاينة الدقة الكاملة. حُفظت بياناته القابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.not.enough.memory.to.render.this.text.its.editable">
      <source>Not enough memory to render this text. Its editable data is retained.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الذاكرة غير كافية لتصيير النص. حُفظت بياناته القابلة للتحرير.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.done">
      <source>Done</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ThirdPartyNoticesDialog</name>
    <message id="third.party.notices.dialog.third.party.notices">
      <source>Third-party Notices</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إشعارات الجهات الخارجية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.close">
      <source>Close</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.search.components.or.license.text">
      <source>Search components or license text…</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>البحث في المكونات أو نصوص التراخيص…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.open.full.local.notices">
      <source>Open full local notices</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح الإشعارات المحلية الكاملة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.back.to.components">
      <source>Back to components</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العودة إلى المكونات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.sources.details.online">
      <source>Sources &amp;&amp; details online</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المصادر والتفاصيل عبر الإنترنت</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.the.local.notices.could.not.be.opened">
      <source>The local notices could not be opened.</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر فتح الإشعارات المحلية.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.vulkana.1.qt.uses.lgpl.v3.full.license.copies">
      <source>Vulkana %1 · Qt uses LGPL v3; full license copies are available below.</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vulkana %1 · يستخدم Qt ترخيص LGPL v3؛ النسخ الكاملة أدناه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.no.matching.components">
      <source>No matching components.</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا توجد مكونات مطابقة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>TransformOptionsPage</name>
    <message id="transform.options.page.scale.x">
      <source>Scale X: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس X: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.scale.y">
      <source>Scale Y: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المقياس Y: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.w">
      <source>W: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>W: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.h">
      <source>H: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>H: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.local.scale.at.the.quad.center.edits.preserve.the">
      <source>Local scale at the quad center; edits preserve the distortion. Negative values flip.</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مقياس محلي عند مركز الرباعي؛ تحفظ التعديلات التشويه. تعكس القيم السالبة الاتجاه.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.scale.relative.to.original.pixels.negative.values.flip">
      <source>Scale relative to original pixels; negative values flip</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مقياس نسبةً إلى البكسلات الأصلية؛ القيم السالبة تعكس الاتجاه</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.selection.mode">
      <source>Selection mode</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.rotate.by">
      <source>Rotate by: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تدوير بمقدار: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.rotate.the.selected.set.clockwise.about.its.shared.center">
      <source>Rotate the selected set clockwise about its shared center; resets after each action</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تدوير المجموعة المحددة مع عقارب الساعة حول مركزها المشترك؛ يُصفّر بعد كل إجراء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.clockwise.rotation.in.document.space">
      <source>Clockwise rotation in document space</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دوران باتجاه عقارب الساعة في مساحة المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.active.layer">
      <source>Active layer</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.active.layer.move.the.selected.set.without.picking.another">
      <source>Active layer — move the selected set without picking another layer</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقة النشطة — تحريك المجموعة المحددة دون اختيار طبقة أخرى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.under.mouse">
      <source>Under mouse</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحت المؤشر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.under.mouse.click.content.to.select.shift.click.toggles">
      <source>Under mouse — click content to select; Shift-click toggles; drag selected layers together</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحت المؤشر — انقر المحتوى للتحديد؛ Shift مع النقر للتبديل؛ اسحب الطبقات المحددة معًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.lock.ratio">
      <source>Lock ratio</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تثبيت النسبة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.lock.ratio.keep.aspect.ratio.shift.temporarily.toggles.while">
      <source>Lock ratio — keep aspect ratio; Shift temporarily toggles while scaling</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قفل النسبة — حفظ نسبة الأبعاد؛ يبدّل Shift مؤقتًا أثناء التحجيم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.horizontally">
      <source>Flip horizontally</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قلب أفقي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.horizontally.in.target.local.space">
      <source>Flip horizontally in target-local space</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قلب أفقي في المساحة المحلية للهدف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.vertically">
      <source>Flip vertically</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قلب رأسي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.vertically.in.target.local.space">
      <source>Flip vertically in target-local space</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قلب رأسي في المساحة المحلية للهدف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.transform.layer.layertransformaction">
      <source>Transform layer · {{LayerTransformAction}}</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقة · {{LayerTransformAction}}</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.apply.transform.finishoperationaction">
      <source>Apply transform · {{FinishOperationAction}}</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق التحويل · {{FinishOperationAction}}</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.cancel.transform.escape">
      <source>Cancel transform · Escape</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء التحويل · Escape</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.transform.active.finishoperationaction.applies.escape.cancels">
      <source>Transform active · {{FinishOperationAction}} applies · Escape cancels</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحويل نشط · {{FinishOperationAction}} للتطبيق · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.transform">
      <source>Transform</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>UpdateService</name>
    <message id="update.service.invalid.portable.zip">
      <source>The download is not a ZIP archive. No file was saved.</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الملف المنزّل ليس أرشيف ZIP. لم يُحفظ أي ملف.</translation>
    </message>
    <message id="update.service.portable.zip.saved">
      <source>ZIP saved and SHA-256 verified.</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حُفظ ملف ZIP وتم التحقق من SHA-256.</translation>
    </message>
    <message id="update.service.the.request.timed.out.please.try.again">
      <source>The request timed out. Please try again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>انتهت مهلة الطلب. يرجى المحاولة مجددًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.update.verified.and.ready.restart.when.you.re.ready">
      <source>Update verified and ready. Restart when you're ready.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم التحقق من التحديث وأصبح جاهزًا. أعد التشغيل حين ترغب.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.this.build.has.no.comparable.release.version.to.simulate">
      <source>This build has no comparable release version to simulate.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا يتضمن هذا البناء رقم إصدار قابلًا للمقارنة لمحاكاته.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.vulkana.1.is.available">
      <source>Vulkana %1 is available.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتوفر Vulkana %1.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.this.build.s.version.cannot.be.incremented.for.the">
      <source>This build's version cannot be incremented for the update preview.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر زيادة رقم هذا الإصدار لمحاكاة التحديث.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.update.information.exceeds.the.size.limit">
      <source>The update information exceeds the size limit.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تتجاوز معلومات التحديث الحجم المسموح.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.update.information.is.invalid.try.again.or.open">
      <source>The update information is invalid. Try again or open the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معلومات التحديث غير صالحة. أعد المحاولة أو افتح صفحة التنزيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.updates.are.not.configured.for.this.build">
      <source>Updates are not configured for this build.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديثات غير مهيأة لهذا البناء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.this.build.has.no.comparable.release.version.please.use">
      <source>This build has no comparable release version. Please use the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لا يتضمن هذا البناء رقم إصدار قابلًا للمقارنة. استخدم صفحة التنزيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.checking.for.updates">
      <source>Checking for updates…</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ التحقق من التحديثات…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.use.the.appimage.update.action.to.replace.the.running">
      <source>Use the AppImage update action to replace the running image.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استخدم أمر تحديث AppImage لاستبدال الملف الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.run.a.user.owned.appimage.from.a.writable.folder">
      <source>Run a user-owned AppImage from a writable folder to update it. Extracted builds can use the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>للتحديث، شغّل ملف AppImage تملكه من مجلد قابل للكتابة. للنسخ المستخرجة، استخدم صفحة التنزيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.cannot.lock.the.appimage.for.update.check.folder.permissions">
      <source>Cannot lock the AppImage for update. Check folder permissions or finish the other update.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر قفل ملف AppImage للتحديث. تحقق من أذونات المجلد أو أكمل التحديث الآخر.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.running.appimage.file.could.not.be.verified.use">
      <source>The running AppImage file could not be verified. Use the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر التحقق من ملف AppImage الحالي. استخدم صفحة التنزيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.failed.to.write.the.download.check.the.folder.permissions">
      <source>Failed to write the download. Check the folder permissions and free space.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّرت كتابة التنزيل. تحقق من أذونات المجلد والمساحة المتاحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.downloading.vulkana.1">
      <source>Downloading Vulkana %1…</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>جارٍ تنزيل Vulkana %1…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.cancelled.no.download.was.saved">
      <source>Cancelled. No download was saved.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التنزيل. لم يُحفظ أي ملف.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.server.returned.http.1.please.try.again">
      <source>The server returned HTTP %1. Please try again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أعاد الخادم HTTP %1. أعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.server.response.exceeds.the.download.size.limit">
      <source>The server response exceeds the download size limit.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تتجاوز استجابة الخادم حد حجم التنزيل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.could.not.complete.the.request.1">
      <source>Could not complete the request: %1</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إكمال الطلب: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.you.have.the.latest.version">
      <source>You have the latest version.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لديك أحدث إصدار.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.checksum.verification.failed.no.download.was.saved.please.try">
      <source>Checksum verification failed. No download was saved. Please try again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشل التحقق من البصمة. لم يُحفظ التنزيل. أعد المحاولة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.verified.download.is.not.a.supported.deb.package">
      <source>The verified download is not a supported DEB package. No download was saved.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التنزيل الذي تم التحقق منه ليس حزمة DEB مدعومة. لم يُحفظ أي ملف.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.verified.download.is.not.an.x86.64.type">
      <source>The verified download is not an x86-64 Type 2 AppImage. The current image is unchanged.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التنزيل ليس ملف AppImage من النوع 2 لمعمارية x86-64. لم يتغير الملف الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.appimage.changed.during.download.it.was.not.replaced">
      <source>The AppImage changed during download. It was not replaced. Check for updates again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيّر ملف AppImage أثناء التنزيل ولم يُستبدل. ابحث عن التحديثات مجددًا.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.failed.to.make.the.update.executable.the.current.image">
      <source>Failed to make the update executable. The current image is unchanged.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر جعل التحديث قابلًا للتنفيذ. لم يتغير الملف الحالي.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.failed.to.save.the.download.check.the.folder.permissions">
      <source>Failed to save the download. Check the folder permissions and free space.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر حفظ التنزيل. تحقق من الأذونات والمساحة المتاحة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.appimage.replaced.and.sha.256.verified.restart.when.you">
      <source>AppImage replaced and SHA-256 verified. Restart when you're ready.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تم استبدال AppImage والتحقق من SHA-256. أعد التشغيل حين ترغب.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.download.saved.and.sha.256.verified.install.the.1">
      <source>Download saved and SHA-256 verified. Install the %1 manually when ready; Vulkana will not run it.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حُفظ التنزيل وتم التحقق من SHA-256. ثبّت %1 يدويًا حين ترغب؛ لن يشغّله Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Blend names</name>
    <message id="blend.normal">
      <source>Normal</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>عادي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.multiply">
      <source>Multiply</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>ضرب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.screen">
      <source>Screen</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>شاشة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.overlay">
      <source>Overlay</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تراكب</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.soft-light">
      <source>Soft Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>ضوء ناعم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.hard-light">
      <source>Hard Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>ضوء حاد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.darken">
      <source>Darken</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تغميق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.lighten">
      <source>Lighten</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تفتيح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.difference">
      <source>Difference</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>فرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.exclusion">
      <source>Exclusion</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>استبعاد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.hue">
      <source>Hue</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>درجة اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.saturation">
      <source>Saturation</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>التشبع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.color">
      <source>Color</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.luminosity">
      <source>Luminosity</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>الإضاءة اللونية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.color-dodge">
      <source>Color Dodge</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تفتيح اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.linear-dodge">
      <source>Linear Dodge (Add)</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تفتيح خطي (إضافة)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.color-burn">
      <source>Color Burn</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تغميق اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.linear-burn">
      <source>Linear Burn</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>تغميق خطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.subtract">
      <source>Subtract</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>طرح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.divide">
      <source>Divide</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>قسمة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.dissolve">
      <source>Dissolve</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>إذابة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.darker-color">
      <source>Darker Color</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>اللون الأغمق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.lighter-color">
      <source>Lighter Color</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>اللون الأفتح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.vivid-light">
      <source>Vivid Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>ضوء ساطع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.linear-light">
      <source>Linear Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>ضوء خطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.pin-light">
      <source>Pin Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>ضوء نقطي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.hard-mix">
      <source>Hard Mix</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>مزج حاد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Adjustment names</name>
    <message id="adjustment.exposure">
      <source>Exposure</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>التعريض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.brightness-contrast">
      <source>Brightness / Contrast</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>السطوع / التباين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.levels">
      <source>Levels</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>المستويات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.curves">
      <source>Curves</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>المنحنيات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.hue-saturation">
      <source>Hue / Saturation</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>درجة اللون / التشبع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.vibrance">
      <source>Vibrance</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>الحيوية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.color-balance">
      <source>Color Balance</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>توازن الألوان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.warmth-tint">
      <source>Warmth / Tint</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>الدفء / الصبغة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.black-white">
      <source>Black &amp; White</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>أسود وأبيض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.invert">
      <source>Invert</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>عكس الألوان</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Effect names</name>
    <message id="effect.stroke">
      <source>Stroke</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>حدود</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.drop-shadow">
      <source>Drop Shadow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>ظل خارجي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.inner-shadow">
      <source>Inner Shadow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>ظل داخلي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.outer-glow">
      <source>Outer Glow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>توهج خارجي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.inner-glow">
      <source>Inner Glow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>توهج داخلي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.color-overlay">
      <source>Color Overlay</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>تراكب لوني</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.gradient-overlay">
      <source>Gradient Overlay</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>تراكب متدرج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.bevel-emboss">
      <source>Bevel &amp; Emboss</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>شطبة ونقش بارز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Filter names</name>
    <message id="filter.gaussian-blur">
      <source>Gaussian Blur</source>
      <extracomment>Native filter name; stable document identifiers are not translated.</extracomment>
      <translation>تمويه غاوسي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filter.motion-blur">
      <source>Motion Blur</source>
      <extracomment>Native filter name; stable document identifiers are not translated.</extracomment>
      <translation>تمويه الحركة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filter.lens-blur">
      <source>Lens / Bokeh Blur</source>
      <extracomment>Native filter name; stable document identifiers are not translated.</extracomment>
      <translation>تمويه العدسة / بوكيه</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>WorkspacePanel</name>
    <message id="workspace.panel.drag.to.move.or.dock.this.panel">
      <source>Drag to move or dock this panel</source>
      <extracomment>WorkspacePanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب لنقل هذه اللوحة أو إرسائها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="workspace.panel.drag.to.resize.panel">
      <source>Drag to resize panel</source>
      <extracomment>WorkspacePanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب لتغيير حجم اللوحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>BrushComponentPicker</name>
    <message id="brush.component.picker.1.unavailable.2">
      <source>%1
Unavailable: %2</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1
غير متاح: %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.unavailable.1">
      <source>Unavailable · %1</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>غير متاح · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.missing.brush.asset.id.1">
      <source>Missing brush asset ID: %1</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معرّف مورد الفرشاة المفقود: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.1.unavailable">
      <source>%1 · Unavailable</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · غير متاح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.current.1.2">
      <source>Current %1: %2</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 الحالي: %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.brush.tip">
      <source>brush tip</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>رأس الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.brush.grain">
      <source>brush grain</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نسيج الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ToolOptionsBar</name>
    <message id="tool.options.bar.tool.options">
      <source>Tool Options</source>
      <extracomment>ToolOptionsBar presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خيارات الأداة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="tool.options.bar.previous.tool.settings">
      <source>Previous tool settings</source>
      <extracomment>ToolOptionsBar presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعدادات الأداة السابقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="tool.options.bar.more.tool.settings">
      <source>More tool settings</source>
      <extracomment>ToolOptionsBar presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المزيد من إعدادات الأداة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>RulerStrip</name>
    <message id="ruler.strip.horizontal.ruler">
      <source>Horizontal ruler</source>
      <extracomment>RulerStrip presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة الأفقية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="ruler.strip.vertical.ruler">
      <source>Vertical ruler</source>
      <extracomment>RulerStrip presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة العمودية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="ruler.strip.drag.ruler.to.its.opposite.workspace.edge">
      <source>Drag ruler to its opposite workspace edge</source>
      <extracomment>RulerStrip presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسحب المسطرة إلى الحافة المقابلة لمساحة العمل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>EditorShortcuts</name>
    <message id="editor.shortcuts.use.one.key.or.key.combination.not.a.multi">
      <source>Use one key or key combination, not a multi-step sequence.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استخدم مفتاحًا أو مجموعة مفاتيح، لا تسلسلًا متعدد الخطوات.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.escape.is.reserved.for.cancellation">
      <source>Escape is reserved for cancellation.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المفتاح Escape مخصص للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.modifier.keys.on.their.own.are.reserved">
      <source>Modifier keys on their own are reserved.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مفاتيح التعديل وحدها محجوزة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.keep.typing.and.enter.available.for.text.use.a">
      <source>Keep typing and Enter available for text. Use a modified key or a function key.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اترك الكتابة وEnter للنص. استخدم مفتاحًا مع معدّل أو مفتاح وظيفة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.that.key.combination.is.reserved.for.text.editing.and">
      <source>That key combination is reserved for text editing and navigation.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجموعة المفاتيح هذه محجوزة لتحرير النص والتنقل.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.shift.is.reserved.for.the.larger.nudge.step.choose">
      <source>Shift is reserved for the larger nudge step. Choose the base binding without Shift.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Shift محجوز لخطوة الإزاحة الأكبر. اختر الاختصار الأساسي دون Shift.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.new.document">
      <source>New document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مستند جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.file">
      <source>File</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملف</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.open.document">
      <source>Open document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فتح مستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.close.document">
      <source>Close document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إغلاق المستند</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.next.document">
      <source>Next document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المستند التالي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.view">
      <source>View</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العرض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.previous.document">
      <source>Previous document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المستند السابق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.save">
      <source>Save</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.save.as">
      <source>Save as</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حفظ باسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.import.image.as.layer">
      <source>Import image as layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استيراد صورة كطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.export">
      <source>Export</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصدير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.export.again">
      <source>Export again</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصدير مرة أخرى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.quit">
      <source>Quit</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>خروج</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.undo">
      <source>Undo</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تراجع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.edit">
      <source>Edit</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.redo">
      <source>Redo</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.paste.image.as.layer">
      <source>Paste image as layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لصق الصورة كطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.preferences">
      <source>Preferences</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التفضيلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.transform.layers.selection">
      <source>Transform layers / selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقات / التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.transform.selection">
      <source>Transform Selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.select">
      <source>Select</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.transform.selected.pixels">
      <source>Transform Selected Pixels</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.erase.selection.clear.raster.layer">
      <source>Erase selection / clear raster layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسح التحديد / إفراغ الطبقة النقطية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fill.with.foreground">
      <source>Fill with foreground</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعبئة بلون المقدمة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fill.with.background">
      <source>Fill with background</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعبئة بلون الخلفية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.apply.finish.canvas.operation">
      <source>Apply / finish canvas operation</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تطبيق / إنهاء عملية مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.editing.operations">
      <source>Editing operations</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عمليات التحرير</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.remove.point.last.anchor">
      <source>Remove point / last anchor</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة النقطة / آخر نقطة ارتكاز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.finish.text.editing">
      <source>Finish text editing</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إنهاء تحرير النص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.left">
      <source>Nudge layers / selection left</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزاحة الطبقات / التحديد لليسار</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.right">
      <source>Nudge layers / selection right</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزاحة الطبقات / التحديد لليمين</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.up">
      <source>Nudge layers / selection up</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزاحة الطبقات / التحديد لأعلى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.down">
      <source>Nudge layers / selection down</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزاحة الطبقات / التحديد لأسفل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.new.raster.layer">
      <source>New raster layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة نقطية جديدة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.layers">
      <source>Layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.delete.selected.layers">
      <source>Delete selected layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.duplicate.selected.layers">
      <source>Duplicate selected layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تكرار الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.rename.layer.folder.group">
      <source>Rename layer / folder / group</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة تسمية الطبقة / المجلد / المجموعة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.new.folder">
      <source>New folder</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مجلد جديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.group.selected">
      <source>Group selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تجميع العناصر المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.ungroup">
      <source>Ungroup</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فك التجميع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.merge.selected">
      <source>Merge selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>دمج الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.rasterize.layers">
      <source>Rasterize layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقات إلى بكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.hide.selected">
      <source>Hide selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إخفاء الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.reveal.selected">
      <source>Reveal selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.isolate.selected">
      <source>Isolate selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عزل الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.show.all.layers">
      <source>Show all layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار جميع الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.select.all.pixels">
      <source>Select all pixels</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد كل البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.selection">
      <source>Selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.deselect">
      <source>Deselect</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إلغاء التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.invert.selection">
      <source>Invert selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عكس التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.reselect.last.selection">
      <source>Reselect last selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>استعادة آخر تحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.show.grow.shrink.controls">
      <source>Show Grow / Shrink controls</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار عناصر تحكم التوسيع / التقليص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.refine.selection">
      <source>Refine Selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.refine.mask">
      <source>Refine Mask</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين القناع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.layer.via.copy">
      <source>Layer via copy</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة عن طريق النسخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.move">
      <source>Move</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.tools">
      <source>Tools</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أدوات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.layer.crop">
      <source>Layer crop</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اقتصاص الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.lasso">
      <source>Lasso</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الحر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.select.by.color">
      <source>Select by color</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحديد حسب اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.smart.select">
      <source>Smart select</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التحديد الذكي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.brush">
      <source>Brush</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الفرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.toggle.erase.mode">
      <source>Toggle erase mode</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل وضع الممحاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.cloning">
      <source>Cloning</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.local.blur">
      <source>Local blur</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تمويه موضعي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fill">
      <source>Fill</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.text">
      <source>Text</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.shape">
      <source>Shape</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>شكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.measure.tool">
      <source>Measure tool</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أداة القياس</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.temporary.measure.hold">
      <source>Temporary Measure (hold)</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قياس مؤقت (ضغط مستمر)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.eyedropper">
      <source>Eyedropper</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>القطّارة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.decrease.brush.tool.size">
      <source>Decrease brush / tool size</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تصغير حجم الفرشاة / الأداة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.increase.brush.tool.size">
      <source>Increase brush / tool size</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تكبير حجم الفرشاة / الأداة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.switch.active.color">
      <source>Switch active color</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل اللون النشط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.change.canvas.size">
      <source>Change canvas size</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير حجم مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.view.canvas">
      <source>View &amp; canvas</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>العرض ومساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fit.canvas">
      <source>Fit canvas</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ملاءمة اللوحة للنافذة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.100.zoom">
      <source>100% zoom</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تكبير بنسبة 100%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.pan.canvas.hold">
      <source>Pan canvas (hold)</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك العرض (ضغط مستمر)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.pixel.preview">
      <source>Pixel preview</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معاينة البكسلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.selected.layer.outlines">
      <source>Selected-layer outlines</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حدود الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.toggle.snapping">
      <source>Toggle snapping</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تبديل المحاذاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.snap.to.canvas">
      <source>Snap to canvas</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة لمساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.snap.to.layers">
      <source>Snap to layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة للطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.horizontal.ruler">
      <source>Horizontal ruler</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة الأفقية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.vertical.ruler">
      <source>Vertical ruler</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المسطرة العمودية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowAdjustments</name>
    <message id="main.window.adjustments.could.not.begin.adjustment.1">
      <source>Could not begin adjustment: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء التعديل: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.adjustment.preview.failed.1">
      <source>Adjustment preview failed: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>فشلت معاينة التعديل: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.could.not.record.the.adjustment.preview.retained.retry.or">
      <source>Could not record the adjustment. Preview retained; retry or Escape to cancel.</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر تسجيل التعديل. تم الاحتفاظ بالمعاينة؛ أعد المحاولة أو اضغط Escape للإلغاء.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.could.not.finish.adjustment.1">
      <source>Could not finish adjustment: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر إنهاء التعديل: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.could.not.capture.adjustment.mask.1">
      <source>Could not capture adjustment mask: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر التقاط قناع التعديل: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.adjustments">
      <source>Adjustments</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعديلات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowCrop</name>
    <message id="main.window.crop.layer.crop">
      <source>Layer Crop</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اقتصاص الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.crop.toolaction.crop.crop.the.primary.layer.without.deleting.pixels">
      <source>{{ToolAction_crop}} · Crop the primary layer, without deleting pixels
Handles · Resize crop; drag inside · Move crop frame
Shift · Toggle ratio lock; Alt · Resize from center
{{FinishOperationAction}} / Apply / right-click · Finish
Escape · Cancel whole crop session
{{UndoAction}} / {{RedoAction}} · Undo / redo

Chamfer: pull corners inward; Alt also changes the opposite corner. Side handles resize. Turning Chamfer off keeps existing cuts. Reset crop reveals the full source; the eye previews it. Dimensions use layer-local pixels. {{LayerTransformAction}} transforms the layer, not the crop frame.</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_crop}} لاقتصاص الطبقة الأساسية دون حذف بكسلات
المقابض لتغيير حجم الاقتصاص؛ السحب داخلًا لتحريك إطاره
Shift لتبديل قفل النسبة؛ Alt لتغيير الحجم من المركز
{{FinishOperationAction}} / تطبيق / نقرة يمنى للإنهاء
Escape لإلغاء جلسة الاقتصاص كاملةً
{{UndoAction}} / {{RedoAction}} · تراجع / إعادة

الشطف: اسحب الزوايا للداخل؛ يغيّر Alt الزاوية المقابلة أيضًا. تغيّر المقابض الجانبية الحجم. تعطيل الشطف يحفظ القطوع الحالية. تكشف إعادة ضبط الاقتصاص المصدر كاملًا؛ وتعاينه العين. الأبعاد ببكسلات الطبقة المحلية. يحوّل {{LayerTransformAction}} الطبقة لا إطار الاقتصاص.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.crop.layer.crop.needs.a.primary.raster.text.or.shape">
      <source>Layer Crop needs a primary raster, text or shape layer with available, invertible content. Select a child instead of a folder/group.</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>يتطلب اقتصاص الطبقة طبقة نقطية أو نصًا أو شكلًا بمحتوى متاح قابل للعكس. اختر عنصرًا فرعيًا بدل مجلد أو مجموعة.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.crop.could.not.start.layer.crop.1">
      <source>Could not start layer crop: %1</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعذّر بدء اقتصاص الطبقة: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowLasso</name>
    <message id="main.window.lasso.click.anchors.1.removes.2.double.click.closes.escape">
      <source>Click anchors · %1 removes · %2/double-click closes · Escape cancels</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>انقر لتثبيت النقاط · %1 للحذف · %2/نقرة مزدوجة للإغلاق · Escape للإلغاء</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.lasso.cancelled.1">
      <source>Lasso cancelled: %1</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>أُلغي التحديد الحر: %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.is.catching.up.wait.before.placing.more.anchors">
      <source>Magnetic is catching up; wait before placing more anchors</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المغناطيسي قيد المعالجة؛ انتظر قبل وضع نقاط تثبيت أخرى</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.is.catching.up.wait.before.closing">
      <source>Magnetic is catching up; wait before closing</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>المغناطيسي قيد المعالجة؛ انتظر قبل الإغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.manual.segment.weak.outside.large.search.ctrl.click">
      <source>Magnetic: manual segment (weak/outside/large search) · Ctrl+click forces straight</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مغناطيسي: مقطع يدوي (ضعيف/خارج النطاق/بحث واسع) · Ctrl مع النقر يفرض خطًا مستقيمًا</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.edge.following.click.anchors.ctrl.click.straight.1">
      <source>Magnetic: edge following · Click anchors · Ctrl+click straight · %1 removes · %2 closes</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مغناطيسي: اتباع الحواف · نقرة للتثبيت · Ctrl مع النقر لخط مستقيم · %1 للحذف · %2 للإغلاق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>History</name>
    <message id="history.hide.selected.layers">
      <source>Hide selected layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إخفاء الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.show.selected.layers">
      <source>Show selected layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.isolate.selected.layers">
      <source>Isolate selected layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عزل الطبقات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.show.all.layers">
      <source>Show all layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إظهار جميع الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.transform.layers">
      <source>Transform layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.transform">
      <source>Layer transform</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.crop">
      <source>Layer crop</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اقتصاص الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.remove.layer.crop">
      <source>Remove layer crop</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إزالة اقتصاص الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.transform.selected.pixels">
      <source>Transform selected pixels</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحويل البكسلات المحددة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.visibility">
      <source>Layer visibility</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ظهور الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.opacity">
      <source>Layer opacity</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>عتامة الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.blend.mode">
      <source>Layer blend mode</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>وضع مزج الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.add.layer">
      <source>Add layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إضافة طبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.delete.layer">
      <source>Delete layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.reorder.layer">
      <source>Reorder layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>إعادة ترتيب الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.change.canvas.size">
      <source>Change canvas size</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير حجم مساحة الرسم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.via.copy">
      <source>Layer via copy</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>طبقة عن طريق النسخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.erase.selection">
      <source>Erase selection</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محو التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.clear.layer">
      <source>Clear layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مسح الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.fill">
      <source>Fill</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>التعبئة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.edit.shape">
      <source>Edit shape</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعديل الشكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.resize.shape">
      <source>Resize shape</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تغيير حجم الشكل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.item.name.color.label">
      <source>item name / color label</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>اسم العنصر / تصنيف اللون</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.adjustment.scope">
      <source>Adjustment scope</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>نطاق التعديل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.adjustments">
      <source>Layer adjustments</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تعديلات الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.filters">
      <source>Layer filters</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>مرشحات الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.effects">
      <source>Layer effects</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تأثيرات الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.brush.stroke">
      <source>Brush stroke</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ضربة فرشاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.eraser.stroke">
      <source>Eraser stroke</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ضربة ممحاة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.type.text">
      <source>Type text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>كتابة نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.compose.text">
      <source>Compose text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تأليف نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.paste.text">
      <source>Paste text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>لصق نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.cut.text">
      <source>Cut text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قص نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.delete.text">
      <source>Delete text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>حذف نص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.format.text">
      <source>Format text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تنسيق النص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.align.text">
      <source>Align text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>محاذاة النص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.spot.heal">
      <source>Spot Heal</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة موضعية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.clone.stamp">
      <source>Clone stamp</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ختم الاستنساخ</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.heal">
      <source>Heal</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>معالجة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.move.layers">
      <source>Move layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحريك الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.mask">
      <source>Layer mask</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.refine.selection">
      <source>Refine selection</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.refine.mask">
      <source>Refine mask</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>تحسين القناع</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.pixel.opacity">
      <source>Layer pixel opacity</source>
      <extracomment>Core history label: Layer pixel opacity</extracomment>
      <translation>عتامة بكسلات الطبقة</translation>
    </message>
  </context>
  <context>
    <name>Theme</name>
    <message id="theme.color.background">
      <source>Primary background</source>
      <translation>الخلفية الرئيسية</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.surface">
      <source>Panel / toolbar background</source>
      <translation>خلفية اللوحات وشريط الأدوات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.control">
      <source>Controls</source>
      <translation>عناصر التحكم</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.text">
      <source>Primary text</source>
      <translation>النص الرئيسي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.secondarytext">
      <source>Secondary text</source>
      <translation>النص الثانوي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.accent">
      <source>Accent</source>
      <translation>لون التمييز</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.selection">
      <source>Selection highlight</source>
      <translation>تمييز التحديد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.layerselection">
      <source>Layer selection</source>
      <translation>تحديد الطبقات</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.selectedtext">
      <source>Selected text</source>
      <translation>النص المحدد</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.border">
      <source>Borders</source>
      <translation>الحدود</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.canvas">
      <source>Canvas surround</source>
      <translation>محيط اللوحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.checkerlight">
      <source>Checkerboard light</source>
      <translation>مربعات الشفافية الفاتحة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.checkerdark">
      <source>Checkerboard dark</source>
      <translation>مربعات الشفافية الداكنة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.thumbnail">
      <source>Default thumbnail color</source>
      <translation>لون المصغرات الافتراضي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.documenttabactive">
      <source>Active document tab</source>
      <translation>علامة المستند النشط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.documenttabinactive">
      <source>Inactive document tab</source>
      <translation>علامة المستند غير النشط</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.dark">
      <source>Dark (Default)</source>
      <translation>داكن (افتراضي)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.light">
      <source>Light</source>
      <translation>فاتح</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.midnight">
      <source>Midnight · Blue</source>
      <translation>منتصف الليل · أزرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.graphite">
      <source>Graphite · Silver</source>
      <translation>غرافيت · فضي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.forest">
      <source>Forest · Green</source>
      <translation>غابة · أخضر</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.lagoon">
      <source>Lagoon · Teal</source>
      <translation>بحيرة · أخضر مزرق</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.aubergine">
      <source>Aubergine · Violet</source>
      <translation>باذنجان · بنفسجي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.rose">
      <source>Rose · Pink</source>
      <translation>وردة · وردي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.ember">
      <source>Ember · Coral</source>
      <translation>جمر · مرجاني</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.coffee">
      <source>Coffee · Sand</source>
      <translation>قهوة · رملي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.olive">
      <source>Olive · Gold</source>
      <translation>زيتون · ذهبي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.arctic">
      <source>Arctic · Ice</source>
      <translation>قطبي · جليدي</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.custom">
      <source>Custom</source>
      <translation>مخصص</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ToolSettings</name>
    <message id="text.controller.bold">
      <source>Bold</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>عريض</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.italic">
      <source>Italic</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>مائل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.selection.or.layer">
      <source>Selection / Layer</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>التحديد / الطبقة</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.contiguous">
      <source>Contiguous</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>متصل</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.current.and.below">
      <source>Current &amp; Below</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>الطبقة الحالية وما تحتها</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Navigator</name>
    <message id="navigator.reset.view">
      <source>Reset view (center and fit canvas)</source>
      <translation>إعادة ضبط العرض (توسيط وملاءمة)</translation>
    </message>
    <message id="navigator.title">
      <source>Navigator</source>
      <translation>المستكشف</translation>
    </message>
    <message id="navigator.pan.hint">
      <source>Drag to move around the canvas</source>
      <translation>اسحب للتنقل في مساحة الرسم</translation>
    </message>
    <message id="navigator.zoom">
      <source>Zoom</source>
      <translation>التكبير</translation>
    </message>
    <message id="navigator.preparing">
      <source>Preparing preview…</source>
      <translation>جارٍ إعداد المعاينة…</translation>
    </message>
    <message id="navigator.unavailable">
      <source>Preview unavailable</source>
      <translation>المعاينة غير متاحة</translation>
    </message>
  </context>
  <context>
    <name>Project file integration</name>
    <message id="project.integration.title">
      <source>Register Vulkana project files?</source>
      <translation>تسجيل ملفات مشاريع Vulkana؟</translation>
    </message>
    <message id="project.integration.description">
      <source>Show saved canvas previews in File Explorer and add Vulkana to Open with for .vulkana files. This applies only to your Windows account and does not need administrator access. Your existing default app stays unchanged.</source>
      <translation>اعرض معاينات مساحة الرسم المحفوظة في مستكشف الملفات، وأضف Vulkana إلى قائمة «فتح باستخدام» لملفات .vulkana. يقتصر ذلك على حسابك في Windows ولا يحتاج إلى صلاحيات المسؤول. لن يتغير تطبيقك الافتراضي الحالي.</translation>
    </message>
    <message id="project.integration.location">
      <source>Newer portable versions update registration when launched. Keep the registered folder in place. If you move the same version, use Register Vulkana project files in Preferences → General.</source>
      <translation>تُحدِّث الإصدارات المحمولة الأحدث التسجيل عند تشغيلها. أبقِ المجلد المسجّل في مكانه. إذا نقلت الإصدار نفسه، استخدم «تسجيل ملفات مشاريع Vulkana» في التفضيلات ← عام.</translation>
    </message>
    <message id="project.integration.register">
      <source>Register</source>
      <translation>تسجيل</translation>
    </message>
    <message id="project.integration.remove">
      <source>Remove registration</source>
      <translation>إزالة التسجيل</translation>
    </message>
    <message id="project.integration.decline">
      <source>No thanks</source>
      <translation>لا، شكرًا</translation>
    </message>
    <message id="project.integration.close">
      <source>Close</source>
      <translation>إغلاق</translation>
    </message>
    <message id="project.integration.preferences">
      <source>Register Vulkana project files…</source>
      <translation>تسجيل ملفات مشاريع Vulkana…</translation>
    </message>
  </context>
  <context>
    <name>Canvas clipboard</name>
    <message id="clipboard.copy.canvas">
      <source>Copy canvas to clipboard</source>
      <translation>نسخ مساحة الرسم إلى الحافظة</translation>
    </message>
    <message id="clipboard.copy.canvas.hint">
      <source>Copy the full canvas at its original size, including visible layers and transparency.</source>
      <translation>انسخ مساحة الرسم كاملةً بحجمها الأصلي، مع الطبقات المرئية والشفافية.</translation>
    </message>
    <message id="clipboard.copy.canvas.preparing">
      <source>Preparing canvas for clipboard…</source>
      <translation>جارٍ إعداد مساحة الرسم للنسخ…</translation>
    </message>
    <message id="clipboard.copy.canvas.finish.edit">
      <source>Finish or cancel the current selection or shape edit before copying the canvas.</source>
      <translation>أكمل تعديل التحديد أو الشكل الحالي أو ألغِه قبل نسخ مساحة الرسم.</translation>
    </message>
    <message id="clipboard.copy.canvas.failed">
      <source>Could not copy the canvas: %1</source>
      <translation>تعذّر نسخ مساحة الرسم: %1</translation>
    </message>
    <message id="clipboard.copy.canvas.done">
      <source>Canvas copied to clipboard · %1 × %2 px</source>
      <translation>تم نسخ مساحة الرسم إلى الحافظة · %1 × %2 px</translation>
    </message>
  </context>
  <context>
    <name>Screenshot capture</name>
    <message id="screenshot.action">
      <source>Take Screenshot…</source>
      <translation>التقاط صورة للشاشة…</translation>
    </message>
    <message id="screenshot.title">
      <source>Screenshot</source>
      <translation>لقطة شاشة</translation>
    </message>
    <message id="screenshot.document">
      <source>Screenshot</source>
      <translation>لقطة شاشة</translation>
    </message>
    <message id="screenshot.preview">
      <source>Screenshot crop preview</source>
      <translation>معاينة اقتصاص لقطة الشاشة</translation>
    </message>
    <message id="screenshot.close">
      <source>Close screenshot</source>
      <translation>إغلاق لقطة الشاشة</translation>
    </message>
    <message id="screenshot.desktop.chooser">
      <source>Desktop chooser</source>
      <translation>أداة اختيار سطح المكتب</translation>
    </message>
    <message id="screenshot.entire.desktop">
      <source>Entire desktop</source>
      <translation>سطح المكتب بالكامل</translation>
    </message>
    <message id="screenshot.active.window">
      <source>Active window</source>
      <translation>النافذة النشطة</translation>
    </message>
    <message id="screenshot.target">
      <source>Capture source</source>
      <translation>مصدر الالتقاط</translation>
    </message>
    <message id="screenshot.delay">
      <source>Delay: </source>
      <translation>التأخير: </translation>
    </message>
    <message id="screenshot.capture">
      <source>Capture</source>
      <translation>التقاط</translation>
    </message>
    <message id="screenshot.retake">
      <source>Retake</source>
      <translation>إعادة الالتقاط</translation>
    </message>
    <message id="screenshot.reset.crop">
      <source>Reset Crop</source>
      <translation>إعادة ضبط الاقتصاص</translation>
    </message>
    <message id="screenshot.reset.zoom">
      <source>Reset Zoom</source>
      <translation>إعادة ضبط التكبير</translation>
    </message>
    <message id="screenshot.add.layer">
      <source>Add as Layer</source>
      <translation>إضافة كطبقة</translation>
    </message>
    <message id="screenshot.add.layer.hint">
      <source>Add the crop to the current document as an undoable raster layer.</source>
      <translation>أضف الجزء المقتص إلى المستند الحالي كطبقة نقطية، مع إمكانية التراجع.</translation>
    </message>
    <message id="screenshot.stop">
      <source>Cancel Capture</source>
      <translation>إلغاء الالتقاط</translation>
    </message>
    <message id="screenshot.cancel">
      <source>Cancel</source>
      <translation>إلغاء</translation>
    </message>
    <message id="screenshot.open">
      <source>Open as New Document</source>
      <translation>فتح كمستند جديد</translation>
    </message>
    <message id="screenshot.chooser.hint">
      <source>Vulkana minimizes while you choose what to capture using your desktop's screenshot chooser.</source>
      <translation>تُصغَّر نافذة Vulkana أثناء اختيار ما تريد التقاطه بأداة لقطات الشاشة في سطح المكتب.</translation>
    </message>
    <message id="screenshot.native.hint">
      <source>Vulkana minimizes during capture. For Active Window, switch to your target during the delay. Restore Vulkana to cancel.</source>
      <translation>تُصغَّر نافذة Vulkana أثناء الالتقاط. عند التقاط النافذة النشطة، انتقل إلى النافذة المطلوبة خلال التأخير. أعد إظهار Vulkana للإلغاء.</translation>
    </message>
    <message id="screenshot.crop.hint">
      <source>Scroll to zoom; middle mouse to pan. Drag to crop or adjust its corners. Arrow keys move the crop; Shift moves 10 pixels.</source>
      <oldsource>Drag to crop. Move the crop or drag its corners to adjust it. Arrow keys move it; Shift moves 10 pixels.</oldsource>
      <translation>مرّر العجلة للتكبير، واسحب بزر الفأرة الأوسط للتنقل. اسحب للاقتصاص أو لضبط الزوايا. تحرّك مفاتيح الأسهم إطار الاقتصاص؛ ومع Shift يتحرك 10 بكسلات.</translation>
    </message>
    <message id="screenshot.empty">
      <source>Capture a screenshot to preview and crop it here.</source>
      <translation>التقط صورة للشاشة لمعاينتها واقتصاصها هنا.</translation>
    </message>
    <message id="screenshot.countdown">
      <source>Capturing in %1 s…</source>
      <translation>الالتقاط بعد %1 ث…</translation>
    </message>
    <message id="screenshot.waiting">
      <source>Waiting for capture…</source>
      <translation>بانتظار الالتقاط…</translation>
    </message>
    <message id="screenshot.cancelled">
      <source>Capture cancelled.</source>
      <translation>تم إلغاء الالتقاط.</translation>
    </message>
    <message id="screenshot.dimensions">
      <source>%1 × %2 px</source>
      <translation>%1 × %2 px</translation>
    </message>
    <message id="screenshot.failed">
      <source>Could not capture or open the screenshot: %1</source>
      <translation>تعذّر التقاط صورة الشاشة أو فتحها: %1</translation>
    </message>
  </context>
  <context>
    <name>Performance preferences</name>
    <message id="performance.title">
      <source>Performance</source>
      <translation>الأداء</translation>
    </message>
    <message id="performance.gpu">
      <source>Graphics device</source>
      <translation>معالج الرسوميات</translation>
    </message>
    <message id="performance.undo">
      <source>Undo memory per document</source>
      <translation>ذاكرة التراجع لكل مستند</translation>
    </message>
    <message id="performance.cpu.cache">
      <source>Document cache per window</source>
      <translation>ذاكرة المستندات المؤقتة لكل نافذة</translation>
    </message>
    <message id="performance.gpu.cache">
      <source>GPU texture cache per window</source>
      <translation>ذاكرة خامات GPU المؤقتة لكل نافذة</translation>
    </message>
    <message id="performance.threads">
      <source>Image-processing threads</source>
      <translation>مسارات معالجة الصور</translation>
    </message>
    <message id="performance.object.threads">
      <source>Object Selection threads</source>
      <translation>مسارات تحديد الكائن</translation>
    </message>
    <message id="performance.auto">
      <source>Auto</source>
      <translation>تلقائي</translation>
    </message>
    <message id="performance.auto.memory">
      <source>Auto (%1 MiB)</source>
      <translation>تلقائي (%1 MiB)</translation>
    </message>
    <message id="performance.auto.threads">
      <source>Auto (up to %1)</source>
      <translation>تلقائي (حتى %1)</translation>
    </message>
    <message id="performance.restart.note">
      <source>GPU and thread changes require a restart. Object Selection runs on the CPU.</source>
      <translation>يتطلب تغيير معالج الرسوميات أو مسارات التنفيذ إعادة التشغيل. يعمل تحديد الكائن على المعالج المركزي.</translation>
    </message>
    <message id="performance.memory.note">
      <source>Budgets are retention targets, not total RAM/VRAM limits. Undo trims on later edits.</source>
      <translation>الميزانيات أحجام مستهدفة للاحتفاظ بالبيانات، وليست حدودًا لإجمالي RAM/VRAM. يُقلَّص سجل التراجع مع التعديلات اللاحقة.</translation>
    </message>
    <message id="performance.usage">
      <source>RAM (process): %1
Undo: %2 (current), %3 (all tabs)
Document cache: %4 · GPU texture cache: %5
Rendering GPU: %6</source>
      <translation>ذاكرة RAM (العملية): %1
التراجع: %2 (الحالي)، %3 (كل علامات التبويب)
ذاكرة المستندات المؤقتة: %4 · ذاكرة خامات GPU المؤقتة: %5
معالج الرسوميات للرسم: %6</translation>
    </message>
    <message id="performance.clear">
      <source>Clear Inactive Caches</source>
      <translation>مسح الذاكرة المؤقتة غير النشطة</translation>
    </message>
    <message id="performance.clear.hint">
      <source>Release cached previews and textures for inactive tabs in this window. Source pixels and undo history stay intact.</source>
      <translation>حرّر المعاينات والخامات المخزنة لعلامات التبويب غير النشطة في هذه النافذة. تبقى بكسلات المصدر وسجل التراجع دون تغيير.</translation>
    </message>
    <message id="performance.defaults">
      <source>Restore Defaults</source>
      <translation>استعادة الافتراضيات</translation>
    </message>
    <message id="performance.gpu.changed.title">
      <source>Graphics device changed</source>
      <translation>تم تغيير معالج الرسوميات</translation>
    </message>
    <message id="performance.gpu.changed.message">
      <source>The selected GPU (%1) could not be used. Falling back to %2.</source>
      <translation>تعذّر استخدام معالج الرسوميات المحدد (%1). سيتم استخدام %2 بدلًا منه.</translation>
    </message>
    <message id="performance.gpu.changed.unknown">
      <source>The selected GPU could not be used. Falling back to %1.</source>
      <translation>تعذّر استخدام معالج الرسوميات المحدد. سيتم استخدام %1 بدلًا منه.</translation>
    </message>
    <message id="performance.gpu.unavailable">
      <source>Saved device (unavailable)</source>
      <translation>الجهاز المحفوظ (غير متاح)</translation>
    </message>
    <message id="performance.gpu.check.hint">
      <source>GPU availability is checked on restart. If a device cannot display the canvas, Vulkana uses another GPU.</source>
      <translation>يُفحص توفر معالج الرسوميات عند إعادة التشغيل. إذا تعذّر عليه عرض مساحة الرسم، يستخدم Vulkana معالجًا آخر.</translation>
    </message>
    <message id="performance.gpu.failed.item">
      <source>%1 — startup check failed</source>
      <translation>%1 — فشل فحص بدء التشغيل</translation>
    </message>
    <message id="performance.gpu.unsupported.item">
      <source>%1 — unavailable for this display</source>
      <translation>%1 — غير متاح لهذه الشاشة</translation>
    </message>
    <message id="performance.unknown">
      <source>Unavailable</source>
      <translation>غير متاح</translation>
    </message>
    <message id="performance.undo.warning.title">
      <source>Reduce Undo Memory?</source>
      <translation>تقليل ذاكرة التراجع؟</translation>
    </message>
    <message id="performance.undo.warning">
      <source>Older undo steps may be discarded as you make new edits. This cannot be reversed by raising the budget later. Continue?</source>
      <translation>قد تُحذف خطوات التراجع القديمة مع إجراء تعديلات جديدة. لا يمكن استعادتها بزيادة الميزانية لاحقًا. هل تريد المتابعة؟</translation>
    </message>
  </context>
  <context>
    <name>LayerMaskClipboard</name>
    <message id="layer.mask.copy">
      <source>Copy layer mask</source>
      <translation>نسخ قناع الطبقة</translation>
    </message>
    <message id="layer.mask.paste">
      <source>Paste layer mask</source>
      <translation>لصق قناع الطبقة</translation>
    </message>
    <message id="layer.mask.paste.hint">
      <source>Replace masks on the selected layers, keeping the copied mask's canvas position. Undo restores the previous masks.</source>
      <translation>استبدال أقنعة الطبقات المحددة مع الحفاظ على موضع القناع المنسوخ في لوحة الرسم. يعيد التراجع الأقنعة السابقة.</translation>
    </message>
    <message id="layer.mask.copy.done">
      <source>Layer mask copied.</source>
      <translation>تم نسخ قناع الطبقة.</translation>
    </message>
    <message id="layer.mask.paste.failed">
      <source>The layer mask could not be pasted at its original position.</source>
      <translation>تعذّر لصق قناع الطبقة في موضعه الأصلي.</translation>
    </message>
  </context>
  <context>
    <name>LayerOpacity</name>
    <message id="layer.opacity.layer.prefix">
      <source>Layer opacity: </source>
      <translation>عتامة الطبقة: </translation>
    </message>
    <message id="layer.opacity.pixel.prefix">
      <source>Pixel opacity: </source>
      <translation>عتامة البكسلات: </translation>
    </message>
    <message id="layer.opacity.pixel">
      <source>Pixel opacity</source>
      <translation>عتامة البكسلات</translation>
    </message>
    <message id="layer.opacity.switch">
      <source>Switch opacity control</source>
      <translation>تبديل نوع العتامة</translation>
    </message>
    <message id="layer.opacity.switch.layer">
      <source>Show Layer opacity</source>
      <translation>عرض عتامة الطبقة</translation>
    </message>
    <message id="layer.opacity.switch.pixel">
      <source>Show Pixel opacity (Fill)</source>
      <translation>عرض عتامة البكسلات (التعبئة)</translation>
    </message>
    <message id="layer.opacity.layer.help">
      <source>Fade the entire layer, including its effects.</source>
      <translation>تقليل ظهور الطبقة بأكملها، بما فيها التأثيرات.</translation>
    </message>
    <message id="layer.opacity.pixel.help">
      <source>Photoshop Fill: fade the layer content while keeping its effects. Some blend modes respond differently than Layer opacity.</source>
      <translation>التعبئة في Photoshop: تقليل ظهور محتوى الطبقة مع الحفاظ على تأثيراتها. تستجيب بعض أوضاع المزج بشكل مختلف عن عتامة الطبقة.</translation>
    </message>
  </context>
  <context>
    <name>GraphicsStartup</name>
    <message id="graphics.startup.aborting">
      <source>Aborting…</source>
      <translation>جارٍ الإلغاء…</translation>
    </message>
    <message id="graphics.startup.closing">
      <source>Waiting for the graphics driver before closing.</source>
      <translation>في انتظار برنامج تشغيل الرسوميات قبل الإغلاق.</translation>
    </message>
    <message id="graphics.startup.title">
      <source>Initializing graphics…</source>
      <translation>جارٍ تهيئة الرسوميات…</translation>
    </message>
    <message id="graphics.startup.detail">
      <source>Preparing shaders. This may take a few seconds.</source>
      <translation>جارٍ تجهيز المظللات. قد يستغرق ذلك بضع ثوانٍ.</translation>
    </message>
  </context>
  <context>
    <name>LayerInfo</name>
    <message id="preferences.layer.info">
      <source>Show layer info</source>
      <translation>إظهار معلومات الطبقات</translation>
    </message>
    <message id="preferences.layer.info.hint">
      <source>Show non-Normal blend modes and active effect icons on layer rows.</source>
      <translation>إظهار أوضاع المزج غير «عادي» وأيقونات التأثيرات النشطة في صفوف الطبقات.</translation>
    </message>
  </context>
  <context>
    <name>CanvasResize</name>
    <message id="canvas.resize.action">
      <source>Quick canvas resize</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تغيير سريع لحجم مساحة الرسم</translation>
    </message>
    <message id="canvas.resize.to.layer">
      <source>Canvas size to selected layer</source>
      <translation>حجم اللوحة حسب الطبقة المحددة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="canvas.resize.to.layer.hint">
      <source>Fit the canvas to the selected layer's bounds without resampling its pixels.</source>
      <translation>مطابقة اللوحة لحدود الطبقة المحددة دون إعادة أخذ عينات البكسل.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="canvas.resize.hint">
      <source>Drag an edge or corner to resize the canvas, or drag inside to reposition it. Layer pixels are preserved. Apply: {{FinishOperationAction}} · Cancel: Escape.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اسحب حافة أو زاوية لتغيير حجم مساحة الرسم، أو اسحب داخلها لتغيير موضعها. تبقى بكسلات الطبقات كما هي. تطبيق: {{FinishOperationAction}} · إلغاء: Escape.</translation>
    </message>
    <message id="canvas.resize.ratio">
      <source>Keep the canvas aspect ratio; Shift temporarily toggles the constraint.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الحفاظ على نسبة أبعاد مساحة الرسم؛ يبدّل Shift هذا القيد مؤقتًا.</translation>
    </message>
    <message id="canvas.resize.reset">
      <source>Reset to the original canvas bounds</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استعادة الحدود الأصلية لمساحة الرسم</translation>
    </message>
    <message id="canvas.resize.apply">
      <source>Apply canvas resize · {{FinishOperationAction}} / right-click</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تطبيق حجم مساحة الرسم · {{FinishOperationAction}} / النقر بالزر الأيمن</translation>
    </message>
    <message id="canvas.resize.cancel">
      <source>Cancel canvas resize · Escape</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إلغاء تغيير حجم مساحة الرسم · Escape</translation>
    </message>
    <message id="canvas.resize.done">
      <source>Canvas resized to %1 × %2 px</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تم تغيير حجم مساحة الرسم إلى %1 × %2 px</translation>
    </message>
    <message id="canvas.resize.undo">
      <source>Undo canvas resize adjustment</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التراجع عن تعديل حدود مساحة الرسم</translation>
    </message>
    <message id="canvas.resize.redo">
      <source>Redo canvas resize adjustment</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إعادة تعديل حدود مساحة الرسم</translation>
    </message>
  </context>
  <context>
    <name>CompactProperties</name>
    <message id="properties.info.title">
      <source>Layer Info</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معلومات الطبقة</translation>
    </message>
    <message id="properties.info.size">
      <source>Size</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الحجم</translation>
    </message>
    <message id="properties.info.angle">
      <source>Angle</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الزاوية</translation>
    </message>
    <message id="properties.info.position">
      <source>Position</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الموضع</translation>
    </message>
    <message id="properties.info.font">
      <source>Font</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الخط</translation>
    </message>
    <message id="properties.info.color">
      <source>Color</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اللون</translation>
    </message>
    <message id="properties.info.whole.text">
      <source>Changes apply to the entire text layer.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تُطبّق التغييرات على طبقة النص بالكامل.</translation>
    </message>
    <message id="properties.info.folder">
      <source>Folder</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مجلد</translation>
    </message>
    <message id="properties.info.group">
      <source>Group</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مجموعة</translation>
    </message>
    <message id="properties.info.adjustment">
      <source>Adjustment layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>طبقة تعديل</translation>
    </message>
    <message id="properties.info.brush.settings">
      <source>Brush settings</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إعدادات الفرشاة</translation>
    </message>
    <message id="properties.info.width">
      <source>Width</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>العرض</translation>
    </message>
    <message id="properties.info.height">
      <source>Height</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الارتفاع</translation>
    </message>
    <message id="properties.info.text.color">
      <source>Text color</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لون النص</translation>
    </message>
    <message id="properties.info.mixed">
      <source>Mixed</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قيم متعددة</translation>
    </message>
    <message id="properties.shortcuts.sample">
      <source>Sample color (hold)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أخذ عينة لون (ضغط مستمر)</translation>
    </message>
    <message id="properties.shortcuts.source">
      <source>Set clone/heal source</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحديد مصدر الاستنساخ/التصحيح</translation>
    </message>
    <message id="properties.shortcuts.add">
      <source>Add to selection</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إضافة إلى التحديد</translation>
    </message>
    <message id="properties.shortcuts.subtract">
      <source>Subtract from selection</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>طرح من التحديد</translation>
    </message>
    <message id="properties.shortcuts.intersect">
      <source>Intersect selection</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تقاطع مع التحديد</translation>
    </message>
    <message id="properties.shortcuts.constrain">
      <source>Constrain direction or proportions</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تقييد الاتجاه أو النسب</translation>
    </message>
    <message id="properties.shortcuts.ratio">
      <source>Toggle aspect constraint</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تبديل قفل نسبة الأبعاد</translation>
    </message>
    <message id="properties.shortcuts.center">
      <source>Resize from center</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تغيير الحجم من المركز</translation>
    </message>
    <message id="properties.shortcuts.cancel">
      <source>Cancel current operation</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إلغاء العملية الحالية</translation>
    </message>
    <message id="properties.shortcuts.middle">
      <source>Middle mouse</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>زر الفأرة الأوسط</translation>
    </message>
    <message id="properties.shortcuts.pan">
      <source>Pan canvas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحريك مساحة الرسم</translation>
    </message>
  </context>
  <context>
    <name>GradientEditor</name>
    <message id="effects.gradient.editor">
      <source>Gradient colors</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ألوان التدرج</translation>
    </message>
    <message id="effects.gradient.editor.hint">
      <source>Click the gradient to add a color. Drag a stop to move it, click a stop to edit its color, or right-click to remove it.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>انقر على التدرج لإضافة لون. اسحب نقطة لتغيير موضعها، أو انقر عليها لتعديل لونها، أو انقر بالزر الأيمن لحذفها.</translation>
    </message>
    <message id="effects.gradient.stop.color">
      <source>Gradient color</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لون التدرج</translation>
    </message>
    <message id="swatches.panel.gradient">
      <source>Gradient</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تدرج</translation>
    </message>
    <message id="swatches.panel.gradient.swatches">
      <source>Gradient presets</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تدرجات جاهزة</translation>
    </message>
    <message id="swatches.panel.gradient.apply.hint">
      <source>Apply a gradient overlay. Adjust its colors in Effects.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تطبيق تراكب متدرج. اضبط ألوانه في قسم التأثيرات.</translation>
    </message>
    <message id="swatches.panel.gradient.disabled.hint">
      <source>Select a compatible layer to apply a gradient overlay.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حدد طبقة متوافقة لتطبيق تراكب متدرج.</translation>
    </message>
    <message id="swatches.panel.gradient.preset">
      <source>Gradient %1</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تدرج %1</translation>
    </message>
  </context>
  <context>
    <name>BackgroundRemoval</name>
    <message id="background.removal.timings">
      <source>Load %1 · Inference %2
Prepare %3 · Finish %4 · Total %5</source>
      <translation>التحميل %1 · الاستدلال %2
التحضير %3 · الإنهاء %4 · الإجمالي %5</translation>
    </message>
    <message id="background.removal.title">
      <source>Remove Background</source>
      <translation>إزالة الخلفية</translation>
    </message>
    <message id="background.removal.action">
      <source>Remove Background…</source>
      <translation>إزالة الخلفية…</translation>
    </message>
    <message id="background.removal.help">
      <source>Remove the background and add an editable layer mask.</source>
      <translation>إزالة الخلفية وإضافة قناع طبقة قابل للتعديل.</translation>
    </message>
    <message id="background.removal.model">
      <source>Model</source>
      <translation>النموذج</translation>
    </message>
    <message id="background.removal.mask.only">
      <source>Mask Only</source>
      <translation>القناع فقط</translation>
    </message>
    <message id="background.removal.mask.raw.tooltip">
      <source>Generated mask, before image transparency and the existing layer mask.</source>
      <translation>القناع الناتج، قبل شفافية الصورة وقناع الطبقة الحالي.</translation>
    </message>
    <message id="background.removal.preview.tooltip">
      <source>Isolated image with the generated mask and any existing mask.</source>
      <translation>الصورة المعزولة مع القناع الناتج وأي قناع حالي.</translation>
    </message>
    <message id="background.removal.original.hint">
      <source>Hold the mouse button or Space to compare with the original layer.</source>
      <translation>اضغط مطولًا بزر الفأرة أو مفتاح المسافة للمقارنة بالطبقة الأصلية.</translation>
    </message>
    <message id="background.removal.mask.combine">
      <source>Apply combines the result with the existing mask.</source>
      <translation>يجمع التطبيق النتيجة مع القناع الحالي.</translation>
    </message>
    <message id="background.removal.mask.add">
      <source>Apply adds an editable layer mask.</source>
      <translation>يضيف التطبيق قناع طبقة قابلًا للتعديل.</translation>
    </message>
    <message id="background.removal.preview.hint">
      <source>Preview shows this layer without opacity, adjustments or effects. Image pixels and the active selection stay unchanged.</source>
      <translation>تعرض المعاينة الطبقة دون إعدادات العتامة أو الضبط أو التأثيرات. تبقى بكسلات الصورة والتحديد الحالي دون تغيير.</translation>
    </message>
    <message id="background.removal.retry">
      <source>Retry</source>
      <translation>إعادة المحاولة</translation>
    </message>
    <message id="background.removal.unavailable">
      <source>Background removal models are unavailable. Please reinstall the app.</source>
      <translation>نماذج إزالة الخلفية غير متاحة. أعد تثبيت التطبيق.</translation>
    </message>
    <message id="background.removal.preparing">
      <source>Preparing layer…</source>
      <translation>جارٍ تجهيز الطبقة…</translation>
    </message>
    <message id="background.removal.processing">
      <source>Removing background…</source>
      <translation>جارٍ إزالة الخلفية…</translation>
    </message>
    <message id="background.removal.cancelled">
      <source>Cancelled.</source>
      <translation>أُلغي.</translation>
    </message>
    <message id="background.removal.ready">
      <source>Preview ready</source>
      <translation>المعاينة جاهزة</translation>
    </message>
    <message id="background.removal.empty">
      <source>No foreground found. Nothing will be applied.</source>
      <translation>لم يُعثر على عنصر أمامي. لن يُطبّق أي تغيير.</translation>
    </message>
    <message id="background.removal.duration">
      <source>%1 s</source>
      <translation>%1 ث</translation>
    </message>
    <message id="background.removal.elapsed">
      <source>%1 · %2</source>
      <translation>%1 · %2</translation>
    </message>
    <message id="background.removal.time">
      <source>Time: %1</source>
      <translation>المدة: %1</translation>
    </message>
    <message id="background.removal.mask.disabled">
      <source>Enable or remove the existing layer mask before removing the background.</source>
      <translation>فعّل قناع الطبقة الحالي أو أزله قبل إزالة الخلفية.</translation>
    </message>
    <message id="background.removal.cancelling.previous">
      <source>Cancelling previous model…</source>
      <translation>جارٍ إلغاء النموذج السابق…</translation>
    </message>
    <message id="background.removal.applied">
      <source>Background removed. Layer mask added.</source>
      <translation>أُزيلت الخلفية وأُضيف قناع للطبقة.</translation>
    </message>
    <message id="background.removal.failed">
      <source>Background removal failed: %1</source>
      <translation>فشلت إزالة الخلفية: %1</translation>
    </message>
    <message id="background.removal.limit">
      <source>Background removal supports layers up to 64 megapixels.</source>
      <translation>تدعم إزالة الخلفية طبقات حتى 64 ميغابكسل.</translation>
    </message>
    <message id="background.removal.source.empty">
      <source>This layer has no visible pixels.</source>
      <translation>لا تحتوي هذه الطبقة على بكسلات مرئية.</translation>
    </message>
    <message id="background.removal.mask.empty">
      <source>The result would hide the entire layer. Nothing will be applied.</source>
      <translation>ستخفي النتيجة الطبقة بالكامل. لن يُطبّق أي تغيير.</translation>
    </message>
    <message id="history.remove.background">
      <source>Remove Background</source>
      <translation>إزالة الخلفية</translation>
    </message>
  </context>
  <context>
    <name>NewDocumentClipboard</name>
    <message id="new.document.dialog.from.clipboard">
      <source>From clipboard</source>
      <translation>من الحافظة</translation>
    </message>
    <message id="new.document.dialog.from.clipboard.hint">
      <source>Create a new document from a copied image or local image file.</source>
      <translation>أنشئ مستندًا جديدًا من صورة منسوخة أو ملف صورة محلي.</translation>
    </message>
  </context>
  <context>
    <name>SnapshotTimeline</name>
    <message id="snapshot.timeline.play">
      <source>Play</source>
      <translation>تشغيل</translation>
    </message>
    <message id="snapshot.timeline.pause">
      <source>Pause</source>
      <translation>إيقاف مؤقت</translation>
    </message>
    <message id="gif.import.preparing">
      <source>Opening GIF…</source>
      <translation>جارٍ فتح GIF…</translation>
    </message>
    <message id="history.snapshot.add">
      <source>Add snapshot frame</source>
      <translation>إضافة إطار لقطة</translation>
    </message>
    <message id="history.snapshot.delete">
      <source>Delete snapshot frame</source>
      <translation>حذف إطار لقطة</translation>
    </message>
    <message id="history.snapshot.reorder">
      <source>Reorder snapshot frames</source>
      <translation>إعادة ترتيب الإطارات</translation>
    </message>
    <message id="history.snapshot.duration">
      <source>Change frame duration</source>
      <translation>تغيير مدة الإطار</translation>
    </message>
    <message id="history.snapshot.capture">
      <source>Capture canvas snapshot</source>
      <translation>التقاط مساحة الرسم</translation>
    </message>
    <message id="snapshot.timeline.title">
      <source>Snapshot Timeline</source>
      <translation>شريط اللقطات</translation>
    </message>
    <message id="snapshot.timeline.capture">
      <source>Capture Canvas</source>
      <translation>التقاط مساحة الرسم</translation>
    </message>
    <message id="snapshot.timeline.replace">
      <source>Replace with current canvas</source>
      <translation>استبدال بمساحة الرسم الحالية</translation>
    </message>
    <message id="snapshot.timeline.add">
      <source>Add frame</source>
      <translation>إضافة إطار</translation>
    </message>
    <message id="snapshot.timeline.delete">
      <source>Delete frame</source>
      <translation>حذف الإطار</translation>
    </message>
    <message id="snapshot.timeline.preview">
      <source>Preview snapshot</source>
      <translation>معاينة اللقطة</translation>
    </message>
    <message id="snapshot.timeline.insert">
      <source>Insert snapshot as layer</source>
      <translation>إدراج اللقطة كطبقة</translation>
    </message>
    <message id="snapshot.timeline.export">
      <source>Export snapshot</source>
      <translation>تصدير اللقطة</translation>
    </message>
    <message id="snapshot.timeline.duration">
      <source>Frame Duration</source>
      <translation>مدة الإطار</translation>
    </message>
    <message id="snapshot.timeline.duration.suffix">
      <source> ms</source>
      <translation> ms</translation>
    </message>
    <message id="snapshot.timeline.duration.value">
      <source>%1 ms</source>
      <translation>%1 ms</translation>
    </message>
    <message id="snapshot.timeline.close">
      <source>Close Snapshot Timeline</source>
      <translation>إغلاق شريط اللقطات</translation>
    </message>
    <message id="snapshot.timeline.empty">
      <source>Empty</source>
      <translation>فارغ</translation>
    </message>
    <message id="snapshot.timeline.unavailable">
      <source>Unavailable</source>
      <translation>غير متاح</translation>
    </message>
    <message id="snapshot.timeline.frame">
      <source>Frame %1</source>
      <translation>الإطار %1</translation>
    </message>
    <message id="snapshot.timeline.preview.title">
      <source>Snapshot preview · Frame %1</source>
      <translation>معاينة · الإطار %1</translation>
    </message>
    <message id="snapshot.timeline.back">
      <source>Back to canvas</source>
      <translation>العودة إلى مساحة الرسم</translation>
    </message>
    <message id="snapshot.timeline.preparing">
      <source>Capturing canvas…</source>
      <translation>جارٍ التقاط مساحة الرسم…</translation>
    </message>
    <message id="snapshot.timeline.captured">
      <source>Captured frame %1</source>
      <translation>تم التقاط الإطار %1</translation>
    </message>
    <message id="snapshot.timeline.layer">
      <source>Snapshot %1</source>
      <translation>لقطة %1</translation>
    </message>
    <message id="snapshot.timeline.export.title">
      <source>Export Snapshot</source>
      <translation>تصدير اللقطة</translation>
    </message>
    <message id="snapshot.timeline.export.filter">
      <source>PNG image (*.png)</source>
      <translation>صورة PNG (*.png)</translation>
    </message>
    <message id="snapshot.timeline.export.done">
      <source>Snapshot exported</source>
      <translation>تم تصدير اللقطة</translation>
    </message>
    <message id="snapshot.timeline.failed">
      <source>Snapshot failed: %1</source>
      <translation>تعذّر التقاط اللقطة: %1</translation>
    </message>
    <message id="snapshot.timeline.finish.edit">
      <source>Finish the current edit before using the timeline.</source>
      <translation>أنهِ التعديل الحالي قبل استخدام شريط اللقطات.</translation>
    </message>
  </context>
  <context>
    <name>GifExport</name>
    <message id="snapshot.timeline.loop">
      <source>Loop animation</source>
      <translation>تكرار الحركة</translation>
    </message>
    <message id="gif.export.title">
      <source>Export GIF…</source>
      <translation>تصدير GIF…</translation>
    </message>
    <message id="gif.export.colors">
      <source>Colors</source>
      <translation>الألوان</translation>
    </message>
    <message id="gif.export.dither">
      <source>Dithering</source>
      <translation>تنقيط الألوان</translation>
    </message>
    <message id="gif.export.none">
      <source>None</source>
      <translation>بلا</translation>
    </message>
    <message id="gif.export.diffusion">
      <source>Diffusion</source>
      <translation>انتشار</translation>
    </message>
    <message id="gif.export.pattern">
      <source>Pattern</source>
      <translation>نمط</translation>
    </message>
    <message id="gif.export.noise">
      <source>Noise</source>
      <translation>ضوضاء</translation>
    </message>
    <message id="gif.export.strength">
      <source>Strength</source>
      <translation>الشدة</translation>
    </message>
    <message id="gif.export.transparency">
      <source>Keep transparency</source>
      <translation>الحفاظ على الشفافية</translation>
    </message>
    <message id="gif.export.background">
      <source>Background color</source>
      <translation>لون الخلفية</translation>
    </message>
    <message id="gif.export.ready">
      <source>Frames: %1 · %2 KiB</source>
      <translation>الإطارات: %1 · %2 KiB</translation>
    </message>
    <message id="gif.export.filter">
      <source>GIF animation (*.gif)</source>
      <translation>حركة GIF (*.gif)</translation>
    </message>
    <message id="gif.export.saved">
      <source>GIF exported.</source>
      <translation>تم تصدير GIF.</translation>
    </message>
  </context>
  <context>
    <name>McpPreferences</name>
    <message id="mcp.preferences.title">
      <source>MCP</source>
      <translation>MCP</translation>
    </message>
    <message id="mcp.preferences.start">
      <source>Start MCP</source>
      <translation>تشغيل MCP</translation>
    </message>
    <message id="mcp.preferences.stop">
      <source>Stop MCP</source>
      <translation>إيقاف MCP</translation>
    </message>
    <message id="mcp.preferences.stopped">
      <source>Stopped</source>
      <translation>متوقف</translation>
    </message>
    <message id="mcp.preferences.listening">
      <source>Listening</source>
      <translation>بانتظار الاتصال</translation>
    </message>
    <message id="mcp.preferences.connected">
      <source>Connected · Clients: %1</source>
      <translation>متصل · العملاء: %1</translation>
    </message>
    <message id="mcp.preferences.stopping">
      <source>Stopping…</source>
      <translation>جارٍ الإيقاف…</translation>
    </message>
    <message id="mcp.preferences.error">
      <source>Error</source>
      <translation>خطأ</translation>
    </message>
    <message id="mcp.preferences.autostart">
      <source>Start automatically with Vulkana</source>
      <translation>التشغيل تلقائيًا مع Vulkana</translation>
    </message>
    <message id="mcp.preferences.security">
      <source>Only connect clients you trust. MCP clients can modify documents and read or write files with your Vulkana host-user permissions. A client running in a container is not limited to that container's files.</source>
      <translation>اربط العملاء الموثوقين فقط. يمكن لعملاء MCP تعديل المستندات وقراءة الملفات أو كتابتها بصلاحيات المستخدم الذي يشغّل Vulkana. تشغيل العميل داخل حاوية لا يحصر وصوله بملفات تلك الحاوية.</translation>
    </message>
    <message id="mcp.preferences.connection">
      <source>Connection</source>
      <translation>الاتصال</translation>
    </message>
    <message id="mcp.preferences.local">
      <source>MCP uses local communication, without a network port. Multiple trusted clients can connect; editing commands run one at a time. Copy the configuration into OpenCode V2; Vulkana does not edit its configuration files.</source>
      <translation>يتواصل MCP محليًا دون منفذ شبكة. يمكن ربط عدة عملاء موثوقين، وتُنفّذ أوامر التحرير واحدًا تلو الآخر. انسخ الإعدادات إلى OpenCode V2؛ لا يعدّل Vulkana ملفات إعداداته.</translation>
    </message>
    <message id="mcp.preferences.command">
      <source>Bridge command</source>
      <translation>أمر الجسر</translation>
    </message>
    <message id="mcp.preferences.endpoint">
      <source>Endpoint</source>
      <translation>عنوان الاتصال</translation>
    </message>
    <message id="mcp.preferences.copy">
      <source>Copy Configuration · OpenCode V2</source>
      <translation>نسخ الإعدادات · OpenCode V2</translation>
    </message>
    <message id="mcp.preferences.copied">
      <source>Copied</source>
      <translation>تم النسخ</translation>
    </message>
    <message id="mcp.preferences.advanced">
      <source>Advanced Settings</source>
      <translation>إعدادات متقدمة</translation>
    </message>
    <message id="mcp.preferences.custom">
      <source>Use a custom endpoint</source>
      <translation>استخدام عنوان اتصال مخصص</translation>
    </message>
    <message id="mcp.preferences.next.start">
      <source>Endpoint changes take effect on the next Start. While MCP is running, Copy Configuration uses its current endpoint.</source>
      <translation>تُطبّق تغييرات عنوان الاتصال عند التشغيل التالي. أثناء تشغيل MCP، يستخدم زر نسخ الإعدادات عنوان الاتصال الحالي.</translation>
    </message>
    <message id="mcp.preferences.apply.note">
      <source>Start and Stop affect this session immediately. Apply saves automatic startup and endpoint settings; it does not restart an active connection.</source>
      <translation>التشغيل والإيقاف يؤثران فورًا على الجلسة الحالية. يحفظ زر تطبيق إعدادات التشغيل التلقائي وعنوان الاتصال، دون إعادة تشغيل الاتصال النشط.</translation>
    </message>
    <message id="mcp.preferences.finishing">
      <source>Waiting for the current command to finish before disconnecting. Its changes are not cancelled or rolled back.</source>
      <translation>بانتظار اكتمال الأمر الحالي قبل قطع الاتصال. لن تُلغى تغييراته أو يُتراجع عنها.</translation>
    </message>
  </context>
  <context>
    <name>ShapePreview</name>
    <message id="main.window.shape.preview.limit.named">
      <source>Shape “%1” (layer %2) exceeds the preview limit. Its editable data is retained.</source>
      <translation>الشكل «%1» (الطبقة %2) يتجاوز حد المعاينة. بياناته القابلة للتحرير محفوظة.</translation>
    </message>
    <message id="main.window.shape.preview.memory.named">
      <source>Not enough memory to render shape “%1” (layer %2). Its editable data is retained.</source>
      <translation>الذاكرة لا تكفي لعرض الشكل «%1» (الطبقة %2). بياناته القابلة للتحرير محفوظة.</translation>
    </message>
    <message id="main.window.shape.preview.failed.named">
      <source>Could not render shape “%1” (layer %2): %3. Its editable data is retained.</source>
      <translation>تعذّر عرض الشكل «%1» (الطبقة %2): %3. بياناته القابلة للتحرير محفوظة.</translation>
    </message>
    <message id="main.window.shape.preview.reduced.named">
      <source>Shape “%1” (layer %2) is shown at reduced preview resolution. Its editable data is retained.</source>
      <translation>يُعرض الشكل «%1» (الطبقة %2) بدقة معاينة أقل. بياناته القابلة للتحرير محفوظة.</translation>
    </message>
  </context>
  <context>
    <name>LayerSelectionFocus</name>
    <message id="preferences.layer.focus.label">
      <source>Auto-scroll to selected layer</source>
      <translation>التمرير تلقائيًا إلى الطبقة المحددة</translation>
    </message>
    <message id="preferences.layer.focus.normal">
      <source>Focus</source>
      <translation>إظهار</translation>
    </message>
    <message id="preferences.layer.focus.expand">
      <source>Focus and Expand</source>
      <translation>إظهار وتوسيع</translation>
    </message>
    <message id="preferences.layer.focus.hint">
      <source>Focus scrolls to the selected layer or its visible parent. Focus and Expand also opens collapsed parents.</source>
      <translation>إظهار يمرّر إلى الطبقة المحددة أو حاويتها الظاهرة. إظهار وتوسيع يفتح أيضًا الحاويات المطوية.</translation>
    </message>
  </context>
  <context>
    <name>ArcShape</name>
    <message id="shape.arc">
      <source>Arc</source>
      <translation>قوس</translation>
    </message>
    <message id="shape.arc.start">
      <source>Start</source>
      <translation>البداية</translation>
    </message>
    <message id="shape.arc.sweep">
      <source>Sweep</source>
      <translation>الامتداد</translation>
    </message>
    <message id="shape.arc.start.hint">
      <source>Start angle in degrees. Zero points right; positive angles run clockwise.</source>
      <translation>زاوية البداية بالدرجات. الصفر يشير إلى اليمين، والزوايا الموجبة تتجه مع عقارب الساعة.</translation>
    </message>
    <message id="shape.arc.sweep.hint">
      <source>Arc length in degrees. Positive runs clockwise; negative runs counterclockwise. 360 makes a full ellipse.</source>
      <translation>امتداد القوس بالدرجات. الموجب مع عقارب الساعة، والسالب عكسها. القيمة 360 ترسم شكلاً بيضاوياً كاملاً.</translation>
    </message>
  </context>
  <context>
    <name>McpHistory</name>
    <message id="history.add.layers">
      <source>Add layers</source>
      <translation>إضافة طبقات</translation>
    </message>
    <message id="history.paint.strokes">
      <source>Paint strokes</source>
      <translation>رسم ضربات فرشاة</translation>
    </message>
    <message id="history.repeat.layers">
      <source>Repeat layers</source>
      <translation>تكرار الطبقات</translation>
    </message>
    <message id="history.style.layers">
      <source>Style layers</source>
      <translation>تعديل نمط الطبقات</translation>
    </message>
    <message id="history.edit.layer.properties">
      <source>Edit layer properties</source>
      <translation>تعديل خصائص الطبقات</translation>
    </message>
  </context>
  <context>
    <name>McpStatus</name>
    <message id="mcp.status.connected">
      <source>MCP connected (%1)</source>
      <translation>MCP متصل (%1)</translation>
    </message>
    <message id="mcp.status.stopping">
      <source>MCP stopping…</source>
      <translation>جارٍ إيقاف MCP…</translation>
    </message>
    <message id="mcp.status.error">
      <source>MCP error</source>
      <translation>خطأ MCP</translation>
    </message>
    <message id="mcp.status.enabled">
      <source>MCP enabled</source>
      <translation>MCP مفعّل</translation>
    </message>
    <message id="mcp.status.endpoint.hint">
      <source>Local document automation. Endpoint: %1</source>
      <translation>أتمتة المستندات محليًا. عنوان الاتصال: %1</translation>
    </message>
  </context>
  <context>
    <name>ChannelGroups</name>
    <message id="channels.action.convert">
      <source>Convert to Channel Group</source>
      <translation>تحويل إلى مجموعة قنوات</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.action.recombine">
      <source>Convert Channel Group to Raster</source>
      <translation>تحويل مجموعة القنوات إلى طبقة نقطية</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.action.inspect.alpha">
      <source>Show alpha as transparency</source>
      <translation>عرض ألفا كشفافية</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.action.copy">
      <source>Copy channel pixels</source>
      <translation>نسخ بكسلات القناة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.action.cut">
      <source>Cut channel pixels</source>
      <translation>قص بكسلات القناة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.action.open">
      <source>Open data texture…</source>
      <translation>فتح خامة بيانات…</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.action.export">
      <source>Export channel data…</source>
      <translation>تصدير بيانات القنوات…</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.convert.to.edit">
      <source>Convert to a Channel Group to edit numeric data.</source>
      <translation>حوّل إلى مجموعة قنوات لتعديل القيم الرقمية.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.operation.unavailable">
      <source>Unavailable for numeric channels.</source>
      <translation>غير متاح للقنوات الرقمية.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.clipboard.copied">
      <source>Channel pixels copied.</source>
      <translation>تم نسخ بكسلات القناة.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.clipboard.required">
      <source>Copy channel pixels or an 8-bit straight grayscale image to paste into a channel.</source>
      <translation>للصق في قناة، انسخ بكسلات قناة أو صورة رمادية 8 بت غير مضروبة مسبقًا.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.clipboard.target.changed">
      <source>The paste target changed. Try pasting again.</source>
      <translation>تغير موضع اللصق. حاول اللصق مجددًا.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.clipboard.failed">
      <source>Could not paste into the channel. No pixels were changed.</source>
      <translation>تعذر اللصق في القناة. لم تتغير أي بكسلات.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.open.title">
      <source>Open data texture</source>
      <translation>فتح خامة بيانات</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.open.filter">
      <source>Lossless images (*.png *.tif *.tiff *.bmp *.tga);;All files (*)</source>
      <translation>صور دون فقدان (*.png *.tif *.tiff *.bmp *.tga);;كل الملفات (*)</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.value">
      <source>Value</source>
      <translation>القيمة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.value.prefix">
      <source>Value: </source>
      <translation>القيمة: </translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.value.hint">
      <source>Stored channel value. Black is 0; white is 255.</source>
      <translation>قيمة القناة المخزنة. الأسود 0 والأبيض 255.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.group.hint">
      <source>Packed channel data. Select a channel to inspect and edit its numeric values.</source>
      <translation>بيانات قنوات مجمّعة. حدد قناة لعرض قيمها الرقمية وتعديلها.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.layer.hint">
      <source>Numeric channel: 0–255. Rename the label without changing its channel identity.</source>
      <translation>قناة رقمية: 0–255. تغيير الاسم لا يغير هوية القناة.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.type.group">
      <source>Channel Group</source>
      <translation>مجموعة قنوات</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.type.scalar">
      <source>Numeric channel · R8</source>
      <translation>قناة رقمية · R8</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.type.packed">
      <source>Packed data · RGBA8</source>
      <translation>بيانات مجمّعة · RGBA8</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.levels.hint">
      <source>Adjust stored channel values without colour conversion.</source>
      <translation>تعديل قيم القناة المخزنة دون تحويل الألوان.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.invert.hint">
      <source>Invert channel values: 0 becomes 255, and 255 becomes 0.</source>
      <translation>عكس قيم القناة: يصبح 0 هو 255 والعكس.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.effects.unavailable">
      <source>Colour effects are unavailable for numeric channels.</source>
      <translation>تأثيرات الألوان غير متاحة للقنوات الرقمية.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.color.adjustments.unavailable">
      <source>Colour adjustments are unavailable for numeric channels.</source>
      <translation>تعديلات الألوان غير متاحة للقنوات الرقمية.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.histogram.sampled">
      <source>Sampled input · %1 numeric samples</source>
      <translation>عينة الإدخال · العينات الرقمية: %1</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.histogram.source">
      <source>Source input · %1 numeric samples</source>
      <translation>المصدر · العينات الرقمية: %1</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.export.title">
      <source>Export channel data</source>
      <translation>تصدير بيانات القنوات</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.export.hint">
      <source>Native pixel values · PNG · no colour conversion</source>
      <translation>قيم البكسلات الأصلية · PNG · دون تحويل الألوان</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.clone.source.hint">
      <source>Numeric channels sample an explicit channel layer. Rendered colour sources are unavailable.</source>
      <translation>تؤخذ عينات القنوات الرقمية من طبقة قناة محددة. مصادر الألوان المعروضة غير متاحة.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="channels.psd.unsupported">
      <source>Save a Vulkana project or export channel data as PNG to preserve numeric channels.</source>
      <translation>للحفاظ على القنوات الرقمية، احفظ مشروع Vulkana أو صدّر بيانات القنوات بصيغة PNG.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="history.channels.recombine">
      <source>Convert Channel Group to raster</source>
      <translation>تحويل مجموعة قنوات إلى طبقة نقطية</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="history.channels.paste">
      <source>Paste channel pixels</source>
      <translation>لصق بكسلات القناة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>DiffusionPanel</name>
    <message id="diffusion.override.reset.hint">
      <source>Reset to configuration default: %1</source>
      <translation>استعادة قيمة الإعداد: %1</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="diffusion.vae.tiling.required">
      <source>Available when VAE tiling is enabled.</source>
      <translation>متاح عند تفعيل تقسيم VAE إلى مربعات.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="diffusion.progress.preview.required">
      <source>Available when progress previews are enabled.</source>
      <translation>متاح عند تفعيل معاينات التقدم.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PsdImportReview</name>
    <message id="psd.review.type.smart.object">
      <source>Smart Object</source>
      <translation>كائن ذكي</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.smart.object">
      <source>Smart object</source>
      <translation>كائن ذكي</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.font">
      <source>Missing font</source>
      <translation>خط مفقود</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.text">
      <source>Text layout</source>
      <translation>تخطيط النص</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.shape">
      <source>Shape geometry</source>
      <translation>هندسة الشكل</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.effects">
      <source>Layer effects</source>
      <translation>تأثيرات الطبقة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.mask">
      <source>Layer mask</source>
      <translation>قناع الطبقة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.blending">
      <source>Blending</source>
      <translation>المزج</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.group">
      <source>Group blending</source>
      <translation>مزج المجموعة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.clipping">
      <source>Clipping</source>
      <translation>القص</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.adjustment">
      <source>Adjustment</source>
      <translation>تعديل</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.unsupported">
      <source>Unsupported feature</source>
      <translation>ميزة غير مدعومة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.review.reason.appearance">
      <source>Appearance</source>
      <translation>المظهر</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.fallback.summary">
      <source>Omitted items: %1 · Base pixels only: %2</source>
      <translation>العناصر المتروكة: %1 · بكسلات أساسية فقط: %2</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.reason">
      <source>Reason</source>
      <translation>السبب</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.reason.excluded">
      <source>Group omitted</source>
      <translation>تم ترك المجموعة</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.apply.similar">
      <source>Apply to similar (%1)</source>
      <translation>تطبيق على المماثل (%1)</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.apply.similar.hint">
      <source>Apply this conversion to matching layers. Font choices stay unchanged.</source>
      <translation>تطبيق هذا التحويل على الطبقات المماثلة دون تغيير اختيارات الخطوط.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.smart.object.raster.hint">
      <source>Import the saved Smart Object appearance as editable pixels. Embedded source editing is not retained.</source>
      <translation>استيراد المظهر المحفوظ للكائن الذكي كبكسلات قابلة للتعديل. لن يمكن تعديل المصدر المضمّن.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>AIImageEditor</name>
    <message id="diffusion.ui.restore.the.full.layer.input">
      <source>Restore the full layer input</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استعادة إدخال الطبقة بالكامل</translation>
    </message>
    <message id="diffusion.ui.crop.this.layer.input.to.its.canvas">
      <source>Crop this layer input to its canvas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قص إدخال الطبقة إلى حدود لوحتها</translation>
    </message>
    <message id="diffusion.ui.create">
      <source>Create</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إنشاء</translation>
    </message>
    <message id="diffusion.ui.that.name.is.already.in.use">
      <source>That name is already in use.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا الاسم مستخدم بالفعل.</translation>
    </message>
    <message id="diffusion.ui.delete.configuration">
      <source>Delete configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حذف الإعداد</translation>
    </message>
    <message id="diffusion.ui.duplicate.configuration">
      <source>Duplicate configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نسخ الإعداد</translation>
    </message>
    <message id="diffusion.ui.new.configuration">
      <source>New configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إعداد جديد</translation>
    </message>
    <message id="diffusion.ui.name">
      <source>Name</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الاسم</translation>
    </message>
    <message id="diffusion.ui.images.and.region.guides.exceed.this.model">
      <source>Images and region guides exceed this model's %1-reference limit. Remove an image or region before generating.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تجاوزت الصور وأدلة المناطق حد النموذج البالغ %1 مراجع. احذف صورة أو منطقة قبل التوليد.</translation>
    </message>
    <message id="diffusion.ui.reference.limit.satisfied">
      <source>Reference limit satisfied.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عدد المراجع ضمن الحد.</translation>
    </message>
    <message id="diffusion.ui.linked.region.transfers.are.available.with.flux">
      <source>Linked region transfers are available with FLUX.3. Unlink the destinations or select a FLUX configuration.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نقل المناطق المرتبطة متاح مع FLUX.3. ألغِ ربط الوجهات أو اختر إعداد FLUX.</translation>
    </message>
    <message id="diffusion.ui.linked.transfers.need.at.least.two.input">
      <source>Linked transfers need at least two input images. Add the missing input or unlink the destinations.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يتطلب النقل المرتبط صورتين على الأقل. أضف الصورة الناقصة أو ألغِ ربط الوجهات.</translation>
    </message>
    <message id="diffusion.ui.choose.an.available.output.scene.before.generating">
      <source>Choose an available output scene before generating.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر مشهد إخراج متاحًا قبل التوليد.</translation>
    </message>
    <message id="diffusion.ui.source.region.1.is.outside.the.cropped">
      <source>Source region %1 is outside the cropped input. Restore the input to use or unlink it.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>منطقة المصدر %1 خارج الإدخال المقصوص. استعد الإدخال لاستخدامها أو ألغِ ربطها.</translation>
    </message>
    <message id="diffusion.ui.the.destination.for.1.is.missing.choose">
      <source>The destination for %1 is missing. Choose another target or unlink it.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>وجهة %1 مفقودة. اختر وجهة أخرى أو ألغِ ربطها.</translation>
    </message>
    <message id="diffusion.ui.choose.output.scene">
      <source>Choose output scene…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار مشهد الإخراج…</translation>
    </message>
    <message id="diffusion.ui.output.layout.1.2.px">
      <source>Output layout · %1 × %2 px</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تخطيط الإخراج · %1 × %2 px</translation>
    </message>
    <message id="diffusion.ui.output.layout">
      <source>Output layout</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تخطيط الإخراج</translation>
    </message>
    <message id="diffusion.ui.fit.to.canvas">
      <source>Fit to canvas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملاءمة للوحة</translation>
    </message>
    <message id="diffusion.ui.fit.to.selected.layer">
      <source>Fit to selected layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملاءمة للطبقة المحددة</translation>
    </message>
    <message id="diffusion.ui.fit.to.original.bounds">
      <source>Fit to original bounds</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملاءمة للحدود الأصلية</translation>
    </message>
    <message id="diffusion.ui.generative.fill.stays.aligned.to.its.captured">
      <source>Generative Fill stays aligned to its captured canvas and soft selection.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تبقى التعبئة التوليدية محاذية للقطة اللوحة والتحديد الناعم.</translation>
    </message>
    <message id="diffusion.ui.replacement.fits.the.selected.layer.use.add">
      <source>Replacement fits the selected layer. Use Add new layer for a result at its generated size.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يُلائم الاستبدال حجم الطبقة المحددة. أضف طبقة جديدة للاحتفاظ بالحجم المولّد.</translation>
    </message>
    <message id="diffusion.ui.new.documents.use.the.generated.pixel.dimensions">
      <source>New documents use the generated pixel dimensions.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تستخدم المستندات الجديدة أبعاد البكسل المولّدة.</translation>
    </message>
    <message id="diffusion.ui.fit.the.result.to.the.original.input">
      <source>Fit the result to the original input bounds. Uncheck for 1:1 pixels, keeping position and orientation.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملاءمة النتيجة لحدود الإدخال الأصلية. ألغِ التحديد للاحتفاظ بالبكسلات 1:1 مع موضعها واتجاهها.</translation>
    </message>
    <message id="diffusion.ui.scale.the.result.to.the.current.canvas">
      <source>Scale the result to the current canvas. Uncheck to keep its generated size.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحجيم النتيجة إلى اللوحة الحالية. ألغِ التحديد للاحتفاظ بالحجم المولّد.</translation>
    </message>
    <message id="diffusion.ui.current.configuration">
      <source>Current configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الإعداد الحالي</translation>
    </message>
    <message id="diffusion.ui.missing.configuration">
      <source>No configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لا يوجد إعداد</translation>
    </message>
    <message id="diffusion.ui.cancel">
      <source>Cancel</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إلغاء</translation>
    </message>
    <message id="diffusion.ui.generate">
      <source>Generate</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>توليد</translation>
    </message>
    <message id="diffusion.ui.cancel.generation">
      <source>Cancel generation</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إلغاء التوليد</translation>
    </message>
    <message id="diffusion.ui.a.cropped.layer.is.outside.its.canvas">
      <source>A cropped layer is outside its canvas. Restore or remove that input.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الطبقة المقصوصة خارج لوحتها. استعد هذا الإدخال أو احذفه.</translation>
    </message>
    <message id="diffusion.ui.remove.an.image.or.region.to.stay">
      <source>Remove an image or region to stay within the model's reference limit.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>احذف صورة أو منطقة للبقاء ضمن حد مراجع النموذج.</translation>
    </message>
    <message id="diffusion.ui.add.model.files.in.the.configuration.tab">
      <source>Add model files in the Configuration tab.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أضف ملفات النموذج في تبويب الإعدادات.</translation>
    </message>
    <message id="diffusion.ui.preview">
      <source>Preview</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينة</translation>
    </message>
    <message id="diffusion.ui.preview.1">
      <source>Preview · %1</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينة · %1</translation>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.stored">
      <source>This model generates from text only. Stored inputs will be available when you switch to a compatible model.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا النموذج يولّد من النص فقط. ستتاح المدخلات المحفوظة عند اختيار نموذج متوافق.</translation>
    </message>
    <message id="diffusion.ui.regions">
      <source>Regions</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المناطق</translation>
    </message>
    <message id="diffusion.ui.regions.1">
      <source>Regions · %1</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المناطق · %1</translation>
    </message>
    <message id="diffusion.ui.use.image.1.for.this.image.and">
      <source>Use &lt;Image%1&gt; for this image and &lt;Image%1/Region1&gt; for a named region.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استخدم &lt;Image%1&gt; لهذه الصورة و&lt;Image%1/Region1&gt; لمنطقة مسماة.</translation>
    </message>
    <message id="diffusion.ui.with.one.input.region1.also.works">
      <source> With one input, &lt;Region1&gt; also works.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation> مع إدخال واحد، يمكن استخدام &lt;Region1&gt; أيضًا.</translation>
    </message>
    <message id="diffusion.ui.refer.to.output.regions.as.output.region1">
      <source>Refer to output regions as &lt;Output/Region1&gt;. Regions guide placement; they do not protect pixels.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أشر إلى مناطق الإخراج بصيغة &lt;Output/Region1&gt;. توجه المناطق المواضع ولا تحمي البكسلات.</translation>
    </message>
    <message id="diffusion.ui.output.placement.guide.use.generative.fill.to">
      <source>Output placement guide. Use Generative Fill to protect pixels outside a selection.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>دليل مواضع الإخراج. استخدم التعبئة التوليدية لحماية البكسلات خارج التحديد.</translation>
    </message>
    <message id="diffusion.ui.region.guidance.is.unavailable.for.this.model">
      <source>Region guidance is unavailable for this model.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إرشاد المناطق غير متاح لهذا النموذج.</translation>
    </message>
    <message id="diffusion.ui.generating">
      <source>Generating…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ التوليد…</translation>
    </message>
    <message id="diffusion.ui.generation.in.progress.a.live.draft.appears">
      <source>Generation in progress. A live draft appears here when available. Pending previews cannot be applied.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التوليد جارٍ. تظهر هنا مسودة مباشرة عند توفرها. لا يمكن تطبيق المعاينات قبل اكتمالها.</translation>
    </message>
    <message id="diffusion.ui.unsaved.configuration">
      <source>Unsaved configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إعداد غير محفوظ</translation>
    </message>
    <message id="diffusion.ui.generation.in.progress">
      <source>Generation in progress</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التوليد جارٍ</translation>
    </message>
    <message id="diffusion.ui.pending.preview.approximate">
      <source>Pending preview — approximate</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينة قيد الإنشاء — تقريبية</translation>
    </message>
    <message id="diffusion.ui.ai.image.preview">
      <source>AI image preview</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينة صورة الذكاء الاصطناعي</translation>
    </message>
    <message id="diffusion.ui.generated.previews.appear.here">
      <source>Generated previews appear here</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تظهر الصور المولّدة هنا</translation>
    </message>
    <message id="diffusion.ui.no.image">
      <source>No image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لا توجد صورة</translation>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.image">
      <source>This model generates from text only. Image-to-image denoising is unavailable.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا النموذج يولّد من النص فقط. إزالة الضوضاء من صورة إلى صورة غير متاحة.</translation>
    </message>
    <message id="diffusion.ui.always.used.for.generative.fill.the.canvas">
      <source>Always used for Generative Fill. The canvas is the starting image; the selection limits where the result is applied.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مستخدم دائمًا في التعبئة التوليدية. اللوحة هي صورة البداية، والتحديد يحدد موضع تطبيق النتيجة.</translation>
    </message>
    <message id="diffusion.ui.off.edit.using.image.references.on.start">
      <source>Off: edit using image references. On: start from Image 1 and use Denoising strength.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معطّل: التحرير بالصور المرجعية. مفعّل: البدء من الصورة 1 واستخدام قوة إزالة الضوضاء.</translation>
    </message>
    <message id="diffusion.ui.starts.denoising.from.an.input.image.available">
      <source>Starts denoising from an input image. Available in Edit layer; always used for Generative Fill.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يبدأ إزالة الضوضاء من صورة إدخال. متاح عند تعديل طبقة، ويستخدم دائمًا في التعبئة التوليدية.</translation>
    </message>
    <message id="diffusion.ui.denoising.strength.is.available.for.models.that">
      <source>Denoising strength is available for models that edit input images.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قوة إزالة الضوضاء متاحة للنماذج التي تعدّل صور الإدخال.</translation>
    </message>
    <message id="diffusion.ui.lower.values.retain.more.of.the.starting">
      <source>Lower values retain more of the starting image. Try 1.0 for larger changes or new objects.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحافظ القيم الأقل على المزيد من صورة البداية. جرّب 1.0 لتغييرات أكبر أو كائنات جديدة.</translation>
    </message>
    <message id="diffusion.ui.enable.image.to.image.denoising.to.use">
      <source>Enable image-to-image denoising to use strength. Reference-only edits do not use this value.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>فعّل إزالة الضوضاء من صورة إلى صورة لاستخدام القوة. التحرير بالمراجع فقط لا يستخدم هذه القيمة.</translation>
    </message>
    <message id="diffusion.ui.available.in.generative.fill.or.edit.layer">
      <source>Available in Generative Fill, or Edit layer with image-to-image denoising enabled.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>متاح في التعبئة التوليدية، أو تعديل الطبقة مع تفعيل إزالة الضوضاء من صورة إلى صورة.</translation>
    </message>
    <message id="diffusion.ui.the.fixed.turbo.sigma.schedule.uses.8">
      <source>The fixed Turbo sigma schedule uses 8 steps. Choose Auto sigma schedule to try other step counts.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يستخدم جدول سيغما الثابت في Turbo عدد 8 خطوات. اختر جدول سيغما التلقائي لتجربة أعداد أخرى.</translation>
    </message>
    <message id="diffusion.ui.number.of.denoising.steps">
      <source>Number of denoising steps.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عدد خطوات إزالة الضوضاء.</translation>
    </message>
    <message id="diffusion.ui.enter.steps.1.descending.values.ending.in">
      <source>Enter steps + 1 descending values ending in zero. Available with a custom sigma schedule.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أدخل عدد الخطوات + 1 من القيم التنازلية، تنتهي بصفر. متاح مع جدول سيغما مخصص.</translation>
    </message>
    <message id="diffusion.ui.controls.how.noise.levels.are.spaced.available">
      <source>Controls how noise levels are spaced. Available with the auto sigma schedule.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يتحكم في توزيع مستويات الضوضاء. متاح مع جدول سيغما التلقائي.</translation>
    </message>
    <message id="diffusion.ui.flow.shift.does.not.apply.to.this">
      <source>Flow shift does not apply to this model.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إزاحة التدفق لا تنطبق على هذا النموذج.</translation>
    </message>
    <message id="diffusion.ui.adjusts.the.flow.schedule.available.with.the">
      <source>Adjusts the flow schedule. Available with the auto sigma schedule. Auto uses the model default (%1).</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يضبط جدول التدفق. متاح مع جدول سيغما التلقائي. يستخدم الوضع التلقائي قيمة النموذج الافتراضية (%1).</translation>
    </message>
    <message id="diffusion.ui.controls.added.sampler.noise.available.for.samplers">
      <source>Controls added sampler noise. Available for samplers that use eta.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يتحكم في الضوضاء الإضافية لأداة أخذ العينات. متاح للأدوات التي تستخدم eta.</translation>
    </message>
    <message id="diffusion.ui.available.when.approximate.cache.is.enabled">
      <source>Available when Approximate cache is enabled.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>متاح عند تفعيل التخزين المؤقت التقريبي.</translation>
    </message>
    <message id="diffusion.ui.checkpoint">
      <source>Checkpoint</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نقطة تحقق</translation>
    </message>
    <message id="diffusion.ui.diffusion.weights">
      <source>Diffusion weights</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أوزان الانتشار</translation>
    </message>
    <message id="diffusion.ui.vae.override.optional">
      <source>VAE override (optional)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>VAE بديل (اختياري)</translation>
    </message>
    <message id="diffusion.ui.use.checkpoint.vae">
      <source>Use checkpoint VAE</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استخدام VAE نقطة التحقق</translation>
    </message>
    <message id="diffusion.ui.this.mode.is.unavailable.for.the.selected">
      <source>This mode is unavailable for the selected model.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا الوضع غير متاح للنموذج المحدد.</translation>
    </message>
    <message id="diffusion.ui.1.width.and.height.must.be.multiples">
      <source>%1: width and height must be multiples of %2.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>%1: يجب أن يكون العرض والارتفاع من مضاعفات %2.</translation>
    </message>
    <message id="diffusion.ui.auto.1">
      <source>Auto (%1)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تلقائي (%1)</translation>
    </message>
    <message id="diffusion.ui.auto.uses.the.selected.model.s.required">
      <source>Auto uses the selected model's required multiple.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يستخدم الوضع التلقائي المضاعف المطلوب للنموذج المحدد.</translation>
    </message>
    <message id="diffusion.ui.choose.where.weights.are.kept.available.when">
      <source>Choose where weights are kept. Available when Keep weights in is manual.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر مكان حفظ الأوزان. متاح عند اختيار موضع الأوزان يدويًا.</translation>
    </message>
    <message id="diffusion.ui.reuse.text.encoder.prefix.data.available.for">
      <source>Reuse text-encoder prefix data. Available for Qwen models.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إعادة استخدام بيانات بادئة مرمّز النص. متاح لنماذج Qwen.</translation>
    </message>
    <message id="diffusion.ui.for.image.editing.add.a.separate.vision">
      <source>For image editing, add a separate vision projector only if the text encoder does not include vision weights.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لتحرير الصور، أضف مسقط رؤية منفصلًا فقط إذا لم يتضمن مرمّز النص أوزان رؤية.</translation>
    </message>
    <message id="diffusion.ui.this.model.does.not.need.a.separate">
      <source>This model does not need a separate vision component.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا النموذج لا يحتاج إلى مكوّن رؤية منفصل.</translation>
    </message>
    <message id="diffusion.ui.this.model.does.not.support.a.negative">
      <source>This model does not support a negative prompt.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا النموذج لا يدعم وصفًا سلبيًا.</translation>
    </message>
    <message id="diffusion.ui.describe.what.to.avoid.requires.guidance.cfg">
      <source>Describe what to avoid. Requires Guidance (CFG) above 1.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صف ما تريد تجنبه. يتطلب توجيهًا (CFG) أكبر من 1.</translation>
    </message>
    <message id="diffusion.ui.describe.what.to.avoid.in.the.generated">
      <source>Describe what to avoid in the generated image.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صف ما تريد تجنبه في الصورة المولّدة.</translation>
    </message>
    <message id="diffusion.ui.no.configurations">
      <source>No configurations</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لا توجد إعدادات</translation>
    </message>
    <message id="diffusion.ui.select.configuration">
      <source>Select configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار إعداد</translation>
    </message>
    <message id="diffusion.ui.add.input.image">
      <source>Add input image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إضافة صورة إدخال</translation>
    </message>
    <message id="diffusion.ui.regions.image.1.2.3.4.px">
      <source>Regions — Image%1 · %2 · %3 × %4 px</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المناطق — Image%1 · %2 · %3 × %4 px</translation>
    </message>
    <message id="diffusion.ui.prompt.preset">
      <source>Prompt preset…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>وصف جاهز…</translation>
    </message>
    <message id="diffusion.ui.previous.preview">
      <source>Previous preview</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المعاينة السابقة</translation>
    </message>
    <message id="diffusion.ui.next.preview">
      <source>Next preview</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المعاينة التالية</translation>
    </message>
    <message id="diffusion.ui.fit.to.view">
      <source>Fit to view</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملاءمة للعرض</translation>
    </message>
    <message id="diffusion.ui.actual.pixels.1.1">
      <source>Actual pixels (1:1)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>البكسلات الفعلية (1:1)</translation>
    </message>
    <message id="diffusion.ui.close.preview">
      <source>Close preview</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إغلاق المعاينة</translation>
    </message>
    <message id="diffusion.ui.drag.to.draw.or.move.shift.drag">
      <source>Drag to draw or move · Shift-drag adds a region · Middle mouse pans</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اسحب للرسم أو النقل · Shift مع السحب يضيف منطقة · الزر الأوسط يحرك العرض</translation>
    </message>
    <message id="diffusion.ui.mouse.wheel.zooms.middle.mouse.pans">
      <source>Mouse wheel zooms · Middle mouse pans</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عجلة الفأرة للتكبير · الزر الأوسط لتحريك العرض</translation>
    </message>
    <message id="diffusion.ui.compare.with.layer">
      <source>Compare with layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مقارنة بطبقة</translation>
    </message>
    <message id="diffusion.ui.canvas.alignment">
      <source>Canvas Alignment</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>محاذاة اللوحة</translation>
    </message>
    <message id="diffusion.ui.center.alignment">
      <source>Center Alignment</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>محاذاة المركز</translation>
    </message>
    <message id="diffusion.ui.fit.to.result">
      <source>Fit to Result</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملاءمة للنتيجة</translation>
    </message>
    <message id="diffusion.ui.canvas.document.positions.and.scale.center.native">
      <source>Canvas: document positions and scale. Center: native pixel sizes. Fit: proportional reference scaling.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اللوحة: مواضع المستند ومقياسه. المركز: أحجام البكسل الأصلية. الملاءمة: تحجيم المرجع مع حفظ النسبة.</translation>
    </message>
    <message id="diffusion.ui.stop.comparing">
      <source>Stop comparing</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إيقاف المقارنة</translation>
    </message>
    <message id="diffusion.ui.search.layers">
      <source>Search layers…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>بحث في الطبقات…</translation>
    </message>
    <message id="diffusion.ui.no.matching.layers">
      <source>No matching layers</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لا توجد طبقات مطابقة</translation>
    </message>
    <message id="diffusion.ui.draw.the.destination.box.scene.is.fitted">
      <source>Draw the destination box. Scene is fitted as a guide; coordinates belong to the output frame.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ارسم مستطيل الوجهة. المشهد ملائم كدليل؛ الإحداثيات تتبع إطار الإخراج.</translation>
    </message>
    <message id="diffusion.ui.scene.is.fitted.as.a.guide.boxes">
      <source>Scene is fitted as a guide · Boxes use output coordinates · Middle mouse pans</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المشهد كدليل · المستطيلات بإحداثيات الإخراج · الزر الأوسط لتحريك العرض</translation>
    </message>
    <message id="diffusion.ui.region.label">
      <source>Region label</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اسم المنطقة</translation>
    </message>
    <message id="diffusion.ui.description.optional">
      <source>Description (optional)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>وصف (اختياري)</translation>
    </message>
    <message id="diffusion.ui.optional.semantic.guidance.sent.as.desc.the">
      <source>Optional semantic guidance sent as desc. The region name is only an alias.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إرشاد دلالي اختياري يُرسل في desc. اسم المنطقة مجرد اسم مرجعي.</translation>
    </message>
    <message id="diffusion.ui.remove.selected.region">
      <source>Remove selected region</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حذف المنطقة المحددة</translation>
    </message>
    <message id="diffusion.ui.destination">
      <source>Destination</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الوجهة</translation>
    </message>
    <message id="diffusion.ui.edit">
      <source>Edit…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعديل…</translation>
    </message>
    <message id="diffusion.ui.target.location.no.object.description">
      <source>Target location — no object description</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>موضع الهدف — بلا وصف كائن</translation>
    </message>
    <message id="diffusion.ui.none">
      <source>None</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>بلا</translation>
    </message>
    <message id="diffusion.ui.missing.target.choose.another">
      <source>Missing target — choose another</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الهدف مفقود — اختر غيره</translation>
    </message>
    <message id="diffusion.ui.new.target">
      <source>New target…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هدف جديد…</translation>
    </message>
    <message id="diffusion.ui.mouse.wheel.zooms.middle.mouse.pans.browse">
      <source>Mouse wheel zooms · Middle mouse pans · ← / → browse previews</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عجلة الفأرة للتكبير · الزر الأوسط للتحريك · ← / → لتصفح المعاينات</translation>
    </message>
    <message id="diffusion.ui.choose.an.output.scene.first">
      <source>Choose an output scene first.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر مشهد الإخراج أولًا.</translation>
    </message>
    <message id="diffusion.ui.destination.for.image.1.2">
      <source>Destination for Image%1/%2</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>وجهة Image%1/%2</translation>
    </message>
    <message id="diffusion.ui.ai.image.editor">
      <source>AI Image Editor</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>محرر الصور بالذكاء الاصطناعي</translation>
    </message>
    <message id="diffusion.ui.close.ai.image.editor">
      <source>Close AI Image Editor</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إغلاق محرر الصور بالذكاء الاصطناعي</translation>
    </message>
    <message id="diffusion.ui.configuration">
      <source>Configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الإعدادات</translation>
    </message>
    <message id="diffusion.ui.edit.layer">
      <source>Edit layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعديل الطبقة</translation>
    </message>
    <message id="diffusion.ui.generative.fill">
      <source>Generative Fill</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعبئة توليدية</translation>
    </message>
    <message id="diffusion.ui.add.configuration">
      <source>Add configuration</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إضافة إعداد</translation>
    </message>
    <message id="diffusion.ui.model.files">
      <source>Model files</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملفات النموذج</translation>
    </message>
    <message id="diffusion.ui.family">
      <source>Family</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>العائلة</translation>
    </message>
    <message id="diffusion.ui.variant">
      <source>Variant</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الإصدار</translation>
    </message>
    <message id="diffusion.ui.choose.file">
      <source>Choose file</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار ملف</translation>
    </message>
    <message id="diffusion.ui.choose.checkpoint">
      <source>Choose checkpoint</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار نقطة تحقق</translation>
    </message>
    <message id="diffusion.ui.choose.model.component">
      <source>Choose model component</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار مكوّن النموذج</translation>
    </message>
    <message id="diffusion.ui.checkpoints.safetensors.all.files">
      <source>Checkpoints (*.safetensors);;All files (*)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نقاط تحقق (*.safetensors);;كل الملفات (*)</translation>
    </message>
    <message id="diffusion.ui.models.gguf.safetensors.all.files">
      <source>Models (*.gguf *.safetensors);;All files (*)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نماذج (*.gguf *.safetensors);;كل الملفات (*)</translation>
    </message>
    <message id="diffusion.ui.text.encoder">
      <source>Text encoder</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مرمّز النص</translation>
    </message>
    <message id="diffusion.ui.vision.optional">
      <source>Vision (optional)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الرؤية (اختياري)</translation>
    </message>
    <message id="diffusion.ui.auto">
      <source>Auto</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تلقائي</translation>
    </message>
    <message id="diffusion.ui.auto.prefers.an.available.cuda.worker.then">
      <source>Auto prefers an available CUDA worker, then Vulkan. Explicit backends require the matching installed worker.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يفضل الوضع التلقائي محرك CUDA المتاح ثم Vulkan. اختيار محرك محدد يتطلب تثبيت نسخته المناسبة.</translation>
    </message>
    <message id="diffusion.ui.backend">
      <source>Backend</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المحرك</translation>
    </message>
    <message id="diffusion.ui.save.custom.prompt.preset">
      <source>Save custom prompt preset</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حفظ وصف جاهز مخصص</translation>
    </message>
    <message id="diffusion.ui.delete.custom.prompt.preset">
      <source>Delete custom prompt preset</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حذف الوصف الجاهز المخصص</translation>
    </message>
    <message id="diffusion.ui.describe.the.image.or.the.changes.you">
      <source>Describe the image or the changes you want…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صف الصورة أو التغييرات التي تريدها…</translation>
    </message>
    <message id="diffusion.ui.negative.prompt">
      <source>Negative prompt</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الوصف السلبي</translation>
    </message>
    <message id="diffusion.ui.describe.what.to.avoid">
      <source>Describe what to avoid…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صف ما تريد تجنبه…</translation>
    </message>
    <message id="diffusion.ui.size">
      <source>Size</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الحجم</translation>
    </message>
    <message id="diffusion.ui.scale.output">
      <source>Scale Output</source>
      <translation>مقياس الإخراج</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reset.output.scale">
      <source>Reset output scale to 100%</source>
      <translation>إعادة مقياس الإخراج إلى 100%</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.measured.megapixels">
      <source>%1 × %2 is %3 decimal MP. Presets use 1024 × 1024 pixels per MP.</source>
      <translation>تعادل الأبعاد %1 × %2 مقدار %3 ميغابكسل بالنظام العشري. تحسب الإعدادات المسبقة كل 1024 × 1024 بكسل على أنها ميغابكسل واحد.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.width.in.pixels">
      <source>Output width in pixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عرض الإخراج بالبكسل</translation>
    </message>
    <message id="diffusion.ui.output.height.in.pixels">
      <source>Output height in pixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ارتفاع الإخراج بالبكسل</translation>
    </message>
    <message id="diffusion.ui.match.layer.canvas.size">
      <source>Match layer / canvas size</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مطابقة حجم الطبقة / اللوحة</translation>
    </message>
    <message id="diffusion.ui.match.selected.input.layer.size">
      <source>Match selected input / layer size</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مطابقة حجم الإدخال المحدد / الطبقة</translation>
    </message>
    <message id="diffusion.ui.match.the.selected.input.including.its.canvas">
      <source>Match the selected input, including its canvas crop. With no input selected, use the active layer.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مطابقة الإدخال المحدد مع قصه إلى اللوحة. إن لم يُحدد إدخال، تستخدم الطبقة النشطة.</translation>
    </message>
    <message id="diffusion.ui.resolution.selector">
      <source>Resolution Selector</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار الدقة</translation>
    </message>
    <message id="diffusion.ui.1.1.square">
      <source>1:1 (Square)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>1:1 (مربع)</translation>
    </message>
    <message id="diffusion.ui.2.3.portrait.photo">
      <source>2:3 (Portrait Photo)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>2:3 (صورة عمودية)</translation>
    </message>
    <message id="diffusion.ui.3.2.photo">
      <source>3:2 (Photo)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>3:2 (صورة)</translation>
    </message>
    <message id="diffusion.ui.3.4.portrait.standard">
      <source>3:4 (Portrait Standard)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>3:4 (قياسي عمودي)</translation>
    </message>
    <message id="diffusion.ui.4.3.standard">
      <source>4:3 (Standard)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>4:3 (قياسي)</translation>
    </message>
    <message id="diffusion.ui.9.16.portrait.widescreen">
      <source>9:16 (Portrait Widescreen)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>9:16 (عريض عمودي)</translation>
    </message>
    <message id="diffusion.ui.16.9.widescreen">
      <source>16:9 (Widescreen)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>16:9 (عريض)</translation>
    </message>
    <message id="diffusion.ui.21.9.ultrawide">
      <source>21:9 (Ultrawide)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>21:9 (فائق العرض)</translation>
    </message>
    <message id="diffusion.ui.custom">
      <source>Custom</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مخصص</translation>
    </message>
    <message id="diffusion.ui.choose.a.ratio.to.calculate.the.output">
      <source>Choose a ratio to calculate the output size. Custom keeps the current dimensions.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر نسبة لحساب حجم الإخراج. المخصص يحتفظ بالأبعاد الحالية.</translation>
    </message>
    <message id="diffusion.ui.aspect.ratio">
      <source>Aspect Ratio</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نسبة الأبعاد</translation>
    </message>
    <message id="diffusion.ui.approximate.pixel.count.1.0.mp.is">
      <source>Approximate pixel count. 1.0 MP is 1024 × 1024 for Square. Rounding can change the total.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عدد البكسلات التقريبي. 1.0 ميغابكسل للمربع يساوي 1024 × 1024. قد يغير التقريب المجموع.</translation>
    </message>
    <message id="diffusion.ui.megapixels">
      <source>Megapixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ميغابكسل</translation>
    </message>
    <message id="diffusion.ui.round.each.dimension.to.the.nearest.multiple">
      <source>Round each dimension to the nearest multiple.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تقريب كل بُعد إلى أقرب مضاعف.</translation>
    </message>
    <message id="diffusion.ui.multiple">
      <source>Multiple</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المضاعف</translation>
    </message>
    <message id="diffusion.ui.overrides">
      <source>Overrides</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التجاوزات</translation>
    </message>
    <message id="diffusion.ui.seed">
      <source>Seed</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>البذرة</translation>
    </message>
    <message id="diffusion.ui.use.the.same.seed.to.reproduce.a">
      <source>Use the same seed to reproduce a result.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استخدم البذرة نفسها لإعادة إنتاج النتيجة.</translation>
    </message>
    <message id="diffusion.ui.generate.a.random.seed">
      <source>Generate a random seed</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إنشاء بذرة عشوائية</translation>
    </message>
    <message id="diffusion.ui.generate.a.random.seed.random.mode.also">
      <source>Generate a random seed. Random mode also chooses a new seed for each generation.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إنشاء بذرة عشوائية. يختار الوضع العشوائي بذرة جديدة لكل عملية توليد أيضًا.</translation>
    </message>
    <message id="diffusion.ui.random">
      <source>Random</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عشوائي</translation>
    </message>
    <message id="diffusion.ui.fixed">
      <source>Fixed</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ثابت</translation>
    </message>
    <message id="diffusion.ui.increment">
      <source>Increment</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>زيادة</translation>
    </message>
    <message id="diffusion.ui.random.new.seed.per.job.fixed.reuse">
      <source>Random: new seed per job. Fixed: reuse the seed. Increment: advance it by the number of generated images.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عشوائي: بذرة جديدة لكل مهمة. ثابت: إعادة استخدام البذرة. زيادة: زيادتها بعدد الصور المولّدة.</translation>
    </message>
    <message id="diffusion.ui.input.images">
      <source>Input images</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صور الإدخال</translation>
    </message>
    <message id="diffusion.ui.max.input.1.px">
      <source>Max input: %1 px</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أقصى إدخال: %1 px</translation>
    </message>
    <message id="diffusion.ui.limit.the.longest.side.of.input.images">
      <source>Limit the longest side of input images after canvas cropping, keeping their proportions. Output size is separate.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحديد أطول ضلع لصور الإدخال بعد القص إلى اللوحة مع حفظ النسب. حجم الإخراج مستقل.</translation>
    </message>
    <message id="diffusion.ui.current.layer.appearance">
      <source>Current layer — appearance</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الطبقة الحالية — المظهر</translation>
    </message>
    <message id="diffusion.ui.current.layer.raw.pixels">
      <source>Current layer — raw pixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الطبقة الحالية — البكسلات الأصلية</translation>
    </message>
    <message id="diffusion.ui.another.document.layer.appearance">
      <source>Another document layer — appearance</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>طبقة من مستند آخر — المظهر</translation>
    </message>
    <message id="diffusion.ui.another.document.layer.raw.pixels">
      <source>Another document layer — raw pixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>طبقة من مستند آخر — البكسلات الأصلية</translation>
    </message>
    <message id="diffusion.ui.rendered.visible.canvas">
      <source>Rendered visible canvas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اللوحة المرئية المعروضة</translation>
    </message>
    <message id="diffusion.ui.image.file">
      <source>Image file…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملف صورة…</translation>
    </message>
    <message id="diffusion.ui.output.scene">
      <source>Output scene</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مشهد الإخراج</translation>
    </message>
    <message id="diffusion.ui.use.scene.in.your.prompt.to.reference">
      <source>Use &lt;Scene&gt; in your prompt to reference this image. It is the backdrop for destination boxes; input order and your instructions are not changed.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استخدم &lt;Scene&gt; في وصفك للإشارة إلى هذه الصورة. هي خلفية مستطيلات الوجهة؛ لا يتغير ترتيب المدخلات أو تعليماتك.</translation>
    </message>
    <message id="diffusion.ui.choose.an.input.image.to.identify.objects">
      <source>Choose an input image to identify objects, or Output layout to guide placement.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر صورة إدخال لتحديد الكائنات، أو تخطيط الإخراج لتوجيه مواضعها.</translation>
    </message>
    <message id="diffusion.ui.edit.regions">
      <source>Edit regions…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعديل المناطق…</translation>
    </message>
    <message id="diffusion.ui.remove.regions.from.this.image.or.output">
      <source>Remove regions from this image or output layout</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حذف المناطق من هذه الصورة أو تخطيط الإخراج</translation>
    </message>
    <message id="diffusion.ui.extra.crop.guidance.experimental">
      <source>Extra crop guidance (experimental)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إرشاد إضافي بالقص (تجريبي)</translation>
    </message>
    <message id="diffusion.ui.optional.vulkana.guidance.also.send.each.input">
      <source>Optional Vulkana guidance: also send each input region as a cropped reference. Uses extra memory and reference slots. Leave off to use FLUX's native bounding-box format alone.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إرشاد Vulkana اختياري: إرسال كل منطقة إدخال كمرجع مقصوص أيضًا. يستهلك ذاكرة ومراجع إضافية. اتركه معطّلًا لاستخدام تنسيق مستطيلات FLUX الأصلي فقط.</translation>
    </message>
    <message id="diffusion.ui.advanced.generation">
      <source>Advanced generation</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التوليد المتقدم</translation>
    </message>
    <message id="diffusion.ui.steps">
      <source>Steps</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الخطوات</translation>
    </message>
    <message id="diffusion.ui.guidance.cfg">
      <source>Guidance (CFG)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التوجيه (CFG)</translation>
    </message>
    <message id="diffusion.ui.sampler">
      <source>Sampler</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أداة أخذ العينات</translation>
    </message>
    <message id="diffusion.ui.scheduler">
      <source>Scheduler</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المجدول</translation>
    </message>
    <message id="diffusion.ui.sigma.schedule">
      <source>Sigma schedule</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جدول سيغما</translation>
    </message>
    <message id="diffusion.ui.custom.sigmas">
      <source>Custom sigmas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قيم سيغما مخصصة</translation>
    </message>
    <message id="diffusion.ui.flow.shift">
      <source>Flow shift</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إزاحة التدفق</translation>
    </message>
    <message id="diffusion.ui.use.image.to.image.denoising">
      <source>Use image-to-image denoising</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إزالة الضوضاء من صورة إلى صورة</translation>
    </message>
    <message id="diffusion.ui.denoising.strength">
      <source>Denoising strength</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قوة إزالة الضوضاء</translation>
    </message>
    <message id="diffusion.ui.images.per.job">
      <source>Images per job</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الصور لكل مهمة</translation>
    </message>
    <message id="diffusion.ui.vae.tiling">
      <source>VAE tiling</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تقسيم VAE إلى مربعات</translation>
    </message>
    <message id="diffusion.ui.vae.tile.size">
      <source>VAE tile size</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حجم مربع VAE</translation>
    </message>
    <message id="diffusion.ui.vae.tile.overlap">
      <source>VAE tile overlap</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تداخل مربعات VAE</translation>
    </message>
    <message id="diffusion.ui.progress.previews">
      <source>Progress previews</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينات التقدم</translation>
    </message>
    <message id="diffusion.ui.preview.every.n.steps">
      <source>Preview every N steps</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينة كل N خطوات</translation>
    </message>
    <message id="diffusion.ui.sampler.noise.eta">
      <source>Sampler noise (eta)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ضوضاء أخذ العينات (eta)</translation>
    </message>
    <message id="diffusion.ui.approximate.cache.experimental">
      <source>Approximate cache (experimental)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تخزين مؤقت تقريبي (تجريبي)</translation>
    </message>
    <message id="diffusion.ui.cache.reuse.threshold">
      <source>Cache reuse threshold</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عتبة إعادة استخدام التخزين</translation>
    </message>
    <message id="diffusion.ui.cache.start.fraction">
      <source>Cache start fraction</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>بداية التخزين (نسبة)</translation>
    </message>
    <message id="diffusion.ui.cache.end.fraction">
      <source>Cache end fraction</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نهاية التخزين (نسبة)</translation>
    </message>
    <message id="diffusion.ui.restore.recommended.generation.settings">
      <source>Restore recommended generation settings</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استعادة إعدادات التوليد الموصى بها</translation>
    </message>
    <message id="diffusion.ui.memory.and.performance">
      <source>Memory and performance</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الذاكرة والأداء</translation>
    </message>
    <message id="diffusion.ui.inference.device">
      <source>Inference device</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جهاز الاستدلال</translation>
    </message>
    <message id="diffusion.ui.vram.budget.gib">
      <source>VRAM budget (GiB)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ميزانية VRAM (GiB)</translation>
    </message>
    <message id="diffusion.ui.budget.for.managed.weights.workspaces.not.a">
      <source>Budget for managed weights/workspaces, not a physical VRAM cap. Leave room for Vulkana and the desktop.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ميزانية للأوزان ومساحات العمل المُدارة، وليست حدًا فعليًا لذاكرة VRAM. اترك مساحة لـ Vulkana وسطح المكتب.</translation>
    </message>
    <message id="diffusion.ui.cpu.threads">
      <source>CPU threads</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>خيوط CPU</translation>
    </message>
    <message id="diffusion.ui.keep.weights.in">
      <source>Keep weights in</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حفظ الأوزان في</translation>
    </message>
    <message id="diffusion.ui.text.encoder.weights">
      <source>Text encoder weights</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أوزان مرمّز النص</translation>
    </message>
    <message id="diffusion.ui.vae.weights">
      <source>VAE weights</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أوزان VAE</translation>
    </message>
    <message id="diffusion.ui.text.encoder.compute">
      <source>Text encoder compute</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حساب مرمّز النص</translation>
    </message>
    <message id="diffusion.ui.vae.compute">
      <source>VAE compute</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حساب VAE</translation>
    </message>
    <message id="diffusion.ui.flash.attention">
      <source>Flash attention</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>Flash Attention</translation>
    </message>
    <message id="diffusion.ui.direct.convolution">
      <source>Direct convolution</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الالتفاف المباشر</translation>
    </message>
    <message id="diffusion.ui.sage.attention.experimental">
      <source>Sage attention (experimental)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>Sage Attention (تجريبي)</translation>
    </message>
    <message id="diffusion.ui.memory.mapped.loading">
      <source>Memory mapped loading</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحميل عبر تعيين الذاكرة</translation>
    </message>
    <message id="diffusion.ui.prefetch.weights">
      <source>Prefetch weights</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جلب الأوزان مسبقًا</translation>
    </message>
    <message id="diffusion.ui.segmented.computation">
      <source>Segmented computation</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الحساب على أجزاء</translation>
    </message>
    <message id="diffusion.ui.prepare.weights.at.load">
      <source>Prepare weights at load</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تحضير الأوزان عند التحميل</translation>
    </message>
    <message id="diffusion.ui.cached.prompts">
      <source>Cached prompts</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الأوصاف المخزنة مؤقتًا</translation>
    </message>
    <message id="diffusion.ui.qwen.prefix.cache">
      <source>Qwen prefix cache</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تخزين بادئة Qwen</translation>
    </message>
    <message id="diffusion.ui.prefix.cache.format">
      <source>Prefix cache format</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تنسيق تخزين البادئة</translation>
    </message>
    <message id="diffusion.ui.session">
      <source>Session</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الجلسة</translation>
    </message>
    <message id="diffusion.ui.loaded.models">
      <source>Loaded models</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>النماذج المحمّلة</translation>
    </message>
    <message id="diffusion.ui.no.models.loaded">
      <source>No models loaded</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لا توجد نماذج محمّلة</translation>
    </message>
    <message id="diffusion.ui.choose.model.files.and.enter.a.prompt">
      <source>Choose model files and enter a prompt to begin.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر ملفات النموذج وأدخل وصفًا للبدء.</translation>
    </message>
    <message id="diffusion.ui.add.new.layer">
      <source>Add new layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إضافة طبقة جديدة</translation>
    </message>
    <message id="diffusion.ui.replace.selected.layer">
      <source>Replace selected layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استبدال الطبقة المحددة</translation>
    </message>
    <message id="diffusion.ui.open.new.document">
      <source>Open new document</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>فتح كمستند جديد</translation>
    </message>
    <message id="diffusion.ui.apply">
      <source>Apply</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تطبيق</translation>
    </message>
    <message id="diffusion.ui.generate.again">
      <source>Generate again</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>توليد مجددًا</translation>
    </message>
    <message id="diffusion.ui.discard">
      <source>Discard</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تجاهل</translation>
    </message>
    <message id="diffusion.ui.image.details">
      <source>Image details</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تفاصيل الصورة</translation>
    </message>
    <message id="diffusion.ui.model">
      <source>Model</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>النموذج</translation>
    </message>
    <message id="diffusion.ui.resolution">
      <source>Resolution</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الدقة</translation>
    </message>
    <message id="diffusion.ui.copy.seed">
      <source>Copy seed</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نسخ البذرة</translation>
    </message>
    <message id="diffusion.ui.generated">
      <source>Generated</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>وقت التوليد</translation>
    </message>
    <message id="diffusion.ui.save.prompt.preset">
      <source>Save prompt preset</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حفظ وصف جاهز</translation>
    </message>
    <message id="diffusion.ui.prompt.preset.saved">
      <source>Prompt preset saved.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تم حفظ الوصف الجاهز.</translation>
    </message>
    <message id="diffusion.ui.choose.a.custom.preset.to.remove">
      <source>Choose a custom preset to remove.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر وصفًا جاهزًا مخصصًا لحذفه.</translation>
    </message>
    <message id="diffusion.ui.images.and.region.guides.exceed.the.model">
      <source>Images and region guides exceed the model's reference limit. Remove an image or region.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تجاوزت الصور وأدلة المناطق حد مراجع النموذج. احذف صورة أو منطقة.</translation>
    </message>
    <message id="diffusion.ui.unload">
      <source>Unload</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تفريغ</translation>
    </message>
    <message id="diffusion.ui.unload.this.configuration.and.its.components.to">
      <source>Unload this configuration and its components to release memory. Generated images are kept.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تفريغ هذا الإعداد ومكوناته لتحرير الذاكرة. تبقى الصور المولّدة محفوظة.</translation>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.choose">
      <source>This model generates from text only. Choose a compatible model to add input images.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا النموذج يولّد من النص فقط. اختر نموذجًا متوافقًا لإضافة صور إدخال.</translation>
    </message>
    <message id="diffusion.ui.this.model.accepts.1.references.in.total">
      <source>This model accepts %1 references in total, including input images and region guides.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يقبل هذا النموذج %1 مراجع إجمالًا، بما فيها صور الإدخال وأدلة المناطق.</translation>
    </message>
    <message id="diffusion.ui.this.layer.is.outside.its.source.canvas">
      <source>This layer is outside its source canvas. Restore or remove the input.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذه الطبقة خارج لوحتها الأصلية. استعد الإدخال أو احذفه.</translation>
    </message>
    <message id="diffusion.ui.regions.outside.the.canvas.are.hidden.until">
      <source>Regions outside the canvas are hidden until the full input is restored.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تُخفى المناطق خارج اللوحة حتى استعادة الإدخال بالكامل.</translation>
    </message>
    <message id="diffusion.ui.output.layout.regions">
      <source>Output layout regions</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مناطق تخطيط الإخراج</translation>
    </message>
    <message id="diffusion.ui.regions.image.1.2">
      <source>Regions — Image%1 · %2</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المناطق — Image%1 · %2</translation>
    </message>
    <message id="diffusion.ui.pending">
      <source>Pending</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قيد الانتظار</translation>
    </message>
    <message id="diffusion.ui.live.draft.approximate.final.detail.appears.after">
      <source>Live draft — approximate. Final detail appears after generation finishes.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مسودة مباشرة — تقريبية. تظهر التفاصيل النهائية بعد اكتمال التوليد.</translation>
    </message>
    <message id="diffusion.ui.lora.strength.1.00.uses.its.full">
      <source>LoRA strength. 1.00 uses its full effect; 0.00 has no effect.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قوة LoRA. القيمة 1.00 للتأثير الكامل، و0.00 دون تأثير.</translation>
    </message>
    <message id="diffusion.ui.lora.strength">
      <source>LoRA strength</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>قوة LoRA</translation>
    </message>
    <message id="diffusion.ui.unnamed.lora">
      <source>Unnamed LoRA</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>LoRA بلا اسم</translation>
    </message>
    <message id="diffusion.ui.loras.1.2.enabled">
      <source>LoRAs (%1/%2 enabled)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>LoRAs (المفعّل %1/%2)</translation>
    </message>
    <message id="diffusion.ui.enable.this.lora.for.generation">
      <source>Enable this LoRA for generation</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تفعيل LoRA هذه للتوليد</translation>
    </message>
    <message id="diffusion.ui.reset.loras.to.configuration.defaults">
      <source>Reset LoRAs to configuration defaults</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استعادة قيم LoRA الافتراضية من الإعداد</translation>
    </message>
    <message id="diffusion.ui.choose.lora">
      <source>Choose LoRA</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار LoRA</translation>
    </message>
    <message id="diffusion.ui.lora.models.safetensors.gguf.all.files">
      <source>LoRA models (*.safetensors *.gguf);;All files (*)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نماذج LoRA (*.safetensors *.gguf);;كل الملفات (*)</translation>
    </message>
    <message id="diffusion.ui.lora.file">
      <source>LoRA file…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملف LoRA…</translation>
    </message>
    <message id="diffusion.ui.choose.lora.file">
      <source>Choose LoRA file</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختيار ملف LoRA</translation>
    </message>
    <message id="diffusion.ui.remove.lora">
      <source>Remove LoRA</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حذف LoRA</translation>
    </message>
    <message id="diffusion.ui.enabled.by.default">
      <source>Enabled by default</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مفعّل افتراضيًا</translation>
    </message>
    <message id="diffusion.ui.lora.enabled.by.default">
      <source>LoRA enabled by default</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>LoRA مفعّلة افتراضيًا</translation>
    </message>
    <message id="diffusion.ui.friendly.name">
      <source>Friendly name</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اسم واضح</translation>
    </message>
    <message id="diffusion.ui.add.lora">
      <source>Add LoRA</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إضافة LoRA</translation>
    </message>
    <message id="diffusion.ui.loras.optional">
      <source>LoRAs (optional)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>LoRAs (اختياري)</translation>
    </message>
    <message id="diffusion.ui.generate.image">
      <source>Generate Image…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>توليد صورة…</translation>
    </message>
    <message id="diffusion.ui.edit.current.layer">
      <source>Edit Current Layer…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعديل الطبقة الحالية…</translation>
    </message>
    <message id="diffusion.ui.generative.fill.2">
      <source>Generative Fill…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعبئة توليدية…</translation>
    </message>
    <message id="diffusion.ui.ai.image.editor.2">
      <source>AI Image Editor…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>محرر الصور بالذكاء الاصطناعي…</translation>
    </message>
    <message id="diffusion.ui.unloading.model">
      <source>Unloading model…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ تفريغ النموذج…</translation>
    </message>
    <message id="diffusion.ui.variation.1">
      <source>Variation %1</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تنويع %1</translation>
    </message>
    <message id="diffusion.ui.generation.done">
      <source>Generation done</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اكتمل التوليد</translation>
    </message>
    <message id="diffusion.ui.ready.1.s.inspect.the.result.before">
      <source>Generation done in %1 s.</source>
      <oldsource>Ready · %1 s — inspect the result before applying.</oldsource>
      <translation>اكتمل التوليد في %1 ث.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.failed">
      <source>Generation failed</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>فشل التوليد</translation>
    </message>
    <message id="diffusion.ui.cancelled.previous.successful.variations.are.still.available">
      <source>Cancelled. Previous successful variations are still available.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أُلغي التوليد. النتائج السابقة ما زالت متاحة.</translation>
    </message>
    <message id="diffusion.ui.generation.cancelled">
      <source>Generation cancelled</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أُلغي التوليد</translation>
    </message>
    <message id="diffusion.ui.generate.again.to.restart.the.worker">
      <source> Generate again to restart the worker.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation> أعد التوليد لإعادة تشغيل المحرك.</translation>
    </message>
    <message id="diffusion.ui.model.unloaded.generate.again.to.load.a">
      <source>Model unloaded. Generate again to load a configuration.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أُفرغت الذاكرة من النموذج. أعد التوليد لتحميل إعداد.</translation>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.choose.2">
      <source>This model generates from text only. Choose an editing model to edit a layer or selection.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>هذا النموذج يولّد من النص فقط. اختر نموذجًا يدعم التعديل لتعديل طبقة أو تحديد.</translation>
    </message>
    <message id="diffusion.ui.select.a.raster.layer.to.start.an">
      <source>Select a raster layer to start an editing session.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر طبقة نقطية لبدء التعديل.</translation>
    </message>
    <message id="diffusion.ui.make.a.selection.before.using.generative.fill">
      <source>Make a selection before using Generative Fill.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أنشئ تحديدًا قبل استخدام التعبئة التوليدية.</translation>
    </message>
    <message id="diffusion.ui.target.visible.canvas">
      <source>Target · visible canvas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الهدف · اللوحة المرئية</translation>
    </message>
    <message id="diffusion.ui.target.raw.layer.pixels">
      <source>Target · raw layer pixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الهدف · بكسلات الطبقة الأصلية</translation>
    </message>
    <message id="diffusion.ui.target.captured.you.can.keep.editing.changed">
      <source>Target captured. You can keep editing; changed targets are checked before generation and Apply.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تم التقاط الهدف. يمكنك متابعة التعديل؛ ستُفحص التغييرات قبل التوليد والتطبيق.</translation>
    </message>
    <message id="diffusion.ui.add.an.input.image.before.generating.an">
      <source>Add an input image before generating an edit.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أضف صورة إدخال قبل توليد تعديل.</translation>
    </message>
    <message id="diffusion.ui.select.a.raster.layer.and.a.selection">
      <source>Select a raster layer and a selection for Generative Fill.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر طبقة نقطية وأنشئ تحديدًا للتعبئة التوليدية.</translation>
    </message>
    <message id="diffusion.ui.enter.a.prompt.before.generating">
      <source>Enter a prompt before generating.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أدخل وصفًا قبل التوليد.</translation>
    </message>
    <message id="diffusion.ui.preparing.inference">
      <source>Preparing inference…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ تجهيز المعالجة…</translation>
    </message>
    <message id="diffusion.ui.preparing.generation">
      <source>Preparing generation…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ تجهيز التوليد…</translation>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.loras">
      <source>Update the inference worker to use LoRAs.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حدّث محرك التوليد لاستخدام LoRA.</translation>
    </message>
    <message id="diffusion.ui.generation.could.not.start">
      <source>Generation could not start</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعذّر بدء التوليد</translation>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.native">
      <source>Update the inference worker to use native FLUX.3 image and region references.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حدّث محرك التوليد لاستخدام مراجع الصور والمناطق الأصلية في FLUX.3.</translation>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.the">
      <source>Update the inference worker to use the input-size limit.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حدّث محرك التوليد لاستخدام حد حجم الإدخال.</translation>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.region">
      <source>Update the inference worker to use region descriptions, output scenes and linked destinations.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حدّث محرك التوليد لاستخدام أوصاف المناطق ومشاهد الإخراج والوجهات المرتبطة.</translation>
    </message>
    <message id="diffusion.ui.the.installed.inference.worker.does.not.support">
      <source>The installed inference worker does not support per-image regions. Update the worker before generating with input regions.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المحرك المثبت لا يدعم مناطق مستقلة لكل صورة. حدّثه قبل التوليد باستخدام مناطق الصور.</translation>
    </message>
    <message id="diffusion.ui.1.is.unavailable.the.installed.worker.provides">
      <source>%1 is unavailable: the installed worker provides %2.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>%1 غير متاح: المحرك المثبت يوفر %2.</translation>
    </message>
    <message id="diffusion.ui.loading.the.selected.model">
      <source>Loading the selected model…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ تحميل النموذج المختار…</translation>
    </message>
    <message id="diffusion.ui.loading.ai.model">
      <source>Loading AI model…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ تحميل نموذج الذكاء الاصطناعي…</translation>
    </message>
    <message id="diffusion.ui.generating.you.can.inspect.previous.variations.while">
      <source>Generating… You can inspect previous variations while this job runs.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ التوليد… يمكنك معاينة النتائج السابقة أثناء الانتظار.</translation>
    </message>
    <message id="diffusion.ui.the.generated.image.is.no.longer.available">
      <source>The generated image is no longer available.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الصورة المولّدة لم تعد متاحة.</translation>
    </message>
    <message id="diffusion.ui.ai.image">
      <source>AI image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صورة مولّدة</translation>
    </message>
    <message id="diffusion.ui.open.a.document.or.choose.create.new">
      <source>Open a document or choose Create New Document.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>افتح مستندًا أو اختر «فتح كمستند جديد».</translation>
    </message>
    <message id="diffusion.ui.finish.the.current.document.interaction.before.applying">
      <source>Finish the current document interaction before applying this result.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أنهِ الإجراء الحالي في المستند قبل تطبيق النتيجة.</translation>
    </message>
    <message id="diffusion.ui.select.a.raster.layer.to.replace">
      <source>Select a raster layer to replace.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر طبقة نقطية لاستبدالها.</translation>
    </message>
    <message id="diffusion.ui.ai.result.applied">
      <source>AI result applied</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تم تطبيق النتيجة المولّدة</translation>
    </message>
    <message id="diffusion.ui.cancelling">
      <source>Cancelling…</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>جارٍ الإلغاء…</translation>
    </message>
    <message id="diffusion.ui.generation.cancelled.2">
      <source>Generation cancelled.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>أُلغي التوليد.</translation>
    </message>
    <message id="diffusion.ui.this.input.has.no.pixels.inside.its">
      <source>This input has no pixels inside its canvas.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>لا توجد بكسلات لهذه الصورة داخل لوحتها.</translation>
    </message>
    <message id="diffusion.ui.select.an.input.image.or.a.layer">
      <source>Select an input image or a layer first.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر صورة إدخال أو طبقة أولًا.</translation>
    </message>
    <message id="diffusion.ui.select.an.image.layer.rather.than.a">
      <source>Select an image layer rather than a container.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر طبقة صورة بدلًا من حاوية.</translation>
    </message>
    <message id="diffusion.ui.the.selected.layer.has.no.visible.bounds">
      <source>The selected layer has no visible bounds.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>الطبقة المختارة ليس لها حدود مرئية.</translation>
    </message>
    <message id="diffusion.ui.add.reference.image">
      <source>Add reference image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إضافة صورة مرجعية</translation>
    </message>
    <message id="diffusion.ui.images.png.jpg.jpeg.webp.bmp.tif">
      <source>Images (*.png *.jpg *.jpeg *.webp *.bmp *.tif *.tiff)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>صور (*.png *.jpg *.jpeg *.webp *.bmp *.tif *.tiff)</translation>
    </message>
    <message id="diffusion.ui.file">
      <source>File</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ملف</translation>
    </message>
    <message id="diffusion.ui.reference.layer">
      <source>Reference layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>طبقة مرجعية</translation>
    </message>
    <message id="diffusion.ui.document.layer">
      <source>Document / layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المستند / الطبقة</translation>
    </message>
    <message id="diffusion.ui.open.a.document.before.adding.this.input">
      <source>Open a document before adding this input.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>افتح مستندًا قبل إضافة هذه الصورة.</translation>
    </message>
    <message id="diffusion.ui.visible.canvas">
      <source>Visible canvas</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اللوحة المرئية</translation>
    </message>
    <message id="diffusion.ui.select.a.layer.first">
      <source>Select a layer first.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>اختر طبقة أولًا.</translation>
    </message>
    <message id="diffusion.ui.raw.pixels">
      <source>Raw pixels</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>البكسلات الأصلية</translation>
    </message>
    <message id="diffusion.ui.rendered.appearance.isolated.layer">
      <source>Rendered appearance · isolated layer</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>المظهر المعروض · طبقة منفردة</translation>
    </message>
    <message id="diffusion.ui.close.document">
      <source>Close document?</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إغلاق المستند؟</translation>
    </message>
    <message id="diffusion.ui.quit.vulkana">
      <source>Quit Vulkana?</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إنهاء Vulkana؟</translation>
    </message>
    <message id="diffusion.ui.ai.generation.is.using.an.image.captured">
      <source>AI generation is using an image captured from this document. Generation will continue if you close it. You can still add the result to another document or open it as a new document.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يستخدم التوليد صورة التُقطت من هذا المستند. سيستمر التوليد إذا أغلقته. يمكنك إضافة النتيجة إلى مستند آخر أو فتحها كمستند جديد.</translation>
    </message>
    <message id="diffusion.ui.ai.generation.is.still.running.quitting.vulkana">
      <source>AI generation is still running. Quitting Vulkana will cancel it.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>التوليد ما زال جاريًا. سيُلغى عند إنهاء Vulkana.</translation>
    </message>
    <message id="diffusion.ui.close.document.2">
      <source>Close document</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إغلاق المستند</translation>
    </message>
    <message id="diffusion.ui.quit">
      <source>Quit</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إنهاء</translation>
    </message>
    <message id="diffusion.ui.view.latest.preview">
      <source>View latest preview</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>عرض آخر معاينة</translation>
    </message>
    <message id="diffusion.ui.dismiss.notification">
      <source>Dismiss notification</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إخفاء الإشعار</translation>
    </message>
    <message id="diffusion.ui.target">
      <source> · Target</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation> · الهدف</translation>
    </message>
    <message id="diffusion.ui.ai">
      <source>AI</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>ذكاء اصطناعي</translation>
    </message>
    <message id="diffusion.ui.loras">
      <source>LoRAs</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>LoRA</translation>
    </message>
    <message id="diffusion.ui.delete.1">
      <source>Delete “%1”?</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>حذف «%1»؟</translation>
    </message>
    <message id="diffusion.ui.show.1.in.generate">
      <source>Show %1 in Generate</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إظهار %1 في تبويب التوليد</translation>
    </message>
    <message id="diffusion.ui.1.override">
      <source>%1 override</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تجاوز %1</translation>
    </message>
    <message id="diffusion.ui.reset.1.to.configuration.default">
      <source>Reset %1 to configuration default</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إعادة %1 إلى قيمة الإعداد الافتراضية</translation>
    </message>
    <message id="diffusion.ui.1.copy">
      <source>%1 copy</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>نسخة من %1</translation>
    </message>
    <message id="diffusion.ui.1.unavailable">
      <source>%1 (unavailable)</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>%1 (غير متاح)</translation>
    </message>
    <message id="diffusion.ui.ai.image.preview.1">
      <source>AI image preview — %1</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معاينة الصورة المولّدة — %1</translation>
    </message>
    <message id="diffusion.ui.left.1.right.result.drag.the.divider">
      <source>Left: %1 · Right: Result. Drag the divider to compare.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يسارًا: %1 · يمينًا: النتيجة. اسحب الفاصل للمقارنة.</translation>
    </message>
    <message id="diffusion.ui.edit.image">
      <source> · Edit image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation> · تعديل الصورة</translation>
    </message>
    <message id="diffusion.ui.1.regions">
      <source> · %1 regions</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation> · المناطق: %1</translation>
    </message>
    <message id="diffusion.ui.cropped.to.the.source.canvas">
      <source>
Cropped to the source canvas.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>
مقصوصة إلى حدود اللوحة الأصلية.</translation>
    </message>
    <message id="diffusion.ui.double.click.to.inspect.and.edit.this">
      <source>
Double-click to inspect and edit this image’s regions. Image numbers follow the list order.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>
انقر مرتين لمعاينة مناطق الصورة وتعديلها. أرقام الصور تتبع ترتيب القائمة.</translation>
    </message>
    <message id="diffusion.ui.seed.1">
      <source> · Seed %1</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation> · البذرة %1</translation>
    </message>
    <message id="diffusion.ui.requested.1.2.px">
      <source>
Requested: %1 × %2 px</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>
المطلوب: %1 × %2 px</translation>
    </message>
    <message id="diffusion.ui.1.inference.worker.is.not.installed.choose">
      <source>%1 inference worker is not installed. Choose an available backend.</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>محرك التوليد %1 غير مثبت. اختر محركًا متاحًا.</translation>
    </message>
    <message id="diffusion.ui.disk">
      <source>Disk</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>القرص</translation>
    </message>
    <message id="diffusion.ui.manual">
      <source>Manual</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>يدوي</translation>
    </message>
    <message id="diffusion.ui.on">
      <source>On</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>مفعّل</translation>
    </message>
    <message id="diffusion.ui.off">
      <source>Off</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>متوقف</translation>
    </message>
    <message id="diffusion.ui.disabled">
      <source>Disabled</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>معطّل</translation>
    </message>
    <message id="diffusion.ui.generate.image.2">
      <source>Generate image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>توليد صورة</translation>
    </message>
    <message id="diffusion.ui.edit.image.2">
      <source>Edit image</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>تعديل صورة</translation>
    </message>
    <message id="diffusion.ui.replace.background">
      <source>Replace background</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>استبدال الخلفية</translation>
    </message>
    <message id="diffusion.ui.remove.background">
      <source>Remove background</source>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
      <translation>إزالة الخلفية</translation>
    </message>
  </context>
  <context>
    <name>Retired</name>
    <message id="adjustments.panel.adjustmentnavigation.1">
      <source>AdjustmentNavigation%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentenabledstack.1">
      <source>AdjustmentEnabledStack%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentbalance.1">
      <source>AdjustmentBalance%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentmono.1">
      <source>AdjustmentMono%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentpage.1">
      <source>AdjustmentPage%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentenabled.1">
      <source>AdjustmentEnabled%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentreset.1">
      <source>AdjustmentReset%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentscope.1">
      <source>AdjustmentScope%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentcapture.1">
      <source>AdjustmentCapture%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentshowregion.1">
      <source>AdjustmentShowRegion%1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.window.panels.v2.1">
      <source>window/panels-v2/%1-</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.window.panels.v2.1.geometry">
      <source>window/panels-v2/%1-geometry</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.window.panels.v2.1.placement">
      <source>window/panels-v2/%1-placement</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.window.panels.v2.1.visible">
      <source>window/panels-v2/%1-visible</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.window.panels.v2.1.index">
      <source>window/panels-v2/%1-index</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.filteraction.1">
      <source>FilterAction_%1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.icons.1.svg">
      <source>:/icons/%1.svg</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.toolaction.1">
      <source>ToolAction_%1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.selection.lassomode.1">
      <source>LassoMode%1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.selection.selectionmode.1">
      <source>SelectionMode%1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="main.window.selection.selectioncommand.1">
      <source>SelectionCommand%1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="overlay.dock.workspace.rulerdockhint.1">
      <source>RulerDockHint%1</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="shape.options.page.shapemode.1">
      <source>ShapeMode%1</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="transform.options.page.1.2control">
      <source>%1%2Control</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmenthue">
      <source>AdjustmentHue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentsaturation">
      <source>AdjustmentSaturation</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
    <message id="adjustments.panel.adjustmentlightness">
      <source>AdjustmentLightness</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation type="vanished" />
    </message>
  </context>
  <context>
    <name>LayerEffectClipboard</name>
    <message id="layer.effects.copy">
      <source>Copy Effects</source>
      <translation>نسخ التأثيرات</translation>
    </message>
    <message id="layer.effects.paste">
      <source>Paste Effects</source>
      <translation>لصق التأثيرات</translation>
    </message>
    <message id="layer.effects.paste.hint">
      <source>Replace this layer’s effects with the copied effects.</source>
      <translation>استبدل تأثيرات هذه الطبقة بالتأثيرات المنسوخة.</translation>
    </message>
    <message id="layer.effects.copy.done">
      <source>Effects copied.</source>
      <translation>نُسخت التأثيرات.</translation>
    </message>
    <message id="layer.effects.paste.invalid">
      <source>The copied effects could not be read.</source>
      <translation>تعذّرت قراءة التأثيرات المنسوخة.</translation>
    </message>
  </context>
  <context>
    <name>Guides</name>
    <message id="guides.tool">
      <source>Guides</source>
      <translation>الأدلة</translation>
    </message>
    <message id="guides.horizontal">
      <source>Horizontal</source>
      <translation>أفقي</translation>
    </message>
    <message id="guides.vertical">
      <source>Vertical</source>
      <translation>عمودي</translation>
    </message>
    <message id="guides.count">
      <source>Count: </source>
      <translation>العدد: </translation>
    </message>
    <message id="guides.count.hint">
      <source>Number of guides. Use the mouse wheel over the canvas to adjust it.</source>
      <translation>عدد الأدلة. استخدم عجلة الفأرة فوق اللوحة لتغييره.</translation>
    </message>
    <message id="guides.show">
      <source>Show guides</source>
      <translation>إظهار الأدلة</translation>
    </message>
    <message id="guides.clear">
      <source>Clear guides</source>
      <translation>مسح الأدلة</translation>
    </message>
    <message id="guides.key.click">
      <source>Left click</source>
      <translation>نقر بالزر الأيسر</translation>
    </message>
    <message id="guides.key.drag">
      <source>Drag</source>
      <translation>سحب</translation>
    </message>
    <message id="guides.key.right">
      <source>Right click</source>
      <translation>نقر بالزر الأيمن</translation>
    </message>
    <message id="guides.key.wheel">
      <source>Mouse wheel</source>
      <translation>عجلة الفأرة</translation>
    </message>
    <message id="guides.hint.place">
      <source>Place guides</source>
      <translation>وضع الأدلة</translation>
    </message>
    <message id="guides.hint.move">
      <source>Move a guide</source>
      <translation>تحريك دليل</translation>
    </message>
    <message id="guides.hint.remove">
      <source>Remove a guide</source>
      <translation>إزالة دليل</translation>
    </message>
    <message id="guides.hint.count">
      <source>Change guide count</source>
      <translation>تغيير عدد الأدلة</translation>
    </message>
  </context>
  <context>
    <name>MirroredLayers</name>
    <message id="layers.mirror.create">
      <source>Create mirrored layer</source>
      <translation>إنشاء طبقة مرآة</translation>
    </message>
    <message id="layers.mirror.promote">
      <source>Promote to full layer</source>
      <translation>تحويل إلى طبقة مستقلة</translation>
    </message>
    <message id="layers.mirror.sync">
      <source>Sync with source</source>
      <translation>مزامنة مع المصدر</translation>
    </message>
    <message id="layers.mirror.select.source">
      <source>Select source</source>
      <translation>تحديد المصدر</translation>
    </message>
    <message id="layers.mirror.label">
      <source>Mirrored</source>
      <translation>مرآة</translation>
    </message>
    <message id="layers.cleanup.transparency">
      <source>Clean Up Transparency</source>
      <translation>تنظيف الشفافية</translation>
    </message>
    <message id="layers.cleanup.delete.inverted">
      <source>Delete Inverted</source>
      <translation>مسح التحديد المعكوس</translation>
    </message>
    <message id="layers.cleanup.trim">
      <source>Trim to Canvas Bounds</source>
      <translation>قص إلى حدود اللوحة</translation>
    </message>
    <message id="layers.cleanup.threshold">
      <source>Clear pixels with alpha at or below this value (0–255)</source>
      <translation>امسح البكسلات التي تساوي قيمة ألفا فيها هذه القيمة أو تقل عنها (0–255)</translation>
    </message>
    <message id="layers.cleanup.decrease.threshold">
      <source>Decrease threshold</source>
      <translation>خفض العتبة</translation>
    </message>
    <message id="layers.cleanup.increase.threshold">
      <source>Increase threshold</source>
      <translation>رفع العتبة</translation>
    </message>
    <message id="layers.cleanup.preview.mask">
      <source>Show cleanup mask</source>
      <translation>إظهار قناع التنظيف</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.layer">
      <source>Preview layer</source>
      <translation>طبقة المعاينة</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.all">
      <source>Preview one layer at a time. Cleanup applies to all selected layers.</source>
      <translation>تعرض المعاينة طبقة واحدة في كل مرة. يُطبَّق التنظيف على جميع الطبقات المحددة.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.clear">
      <source>Clear (%1)</source>
      <translation>مسح (%1)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.keep">
      <source>Keep</source>
      <translation>إبقاء</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.zoom.in">
      <source>Zoom in</source>
      <translation>تكبير</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.zoom.out">
      <source>Zoom out</source>
      <translation>تصغير</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.navigation">
      <source>Wheel to zoom · Left- or middle-drag to pan</source>
      <translation>استخدم العجلة للتكبير والتصغير · اسحب بزر الفأرة الأيسر أو الأوسط لتحريك العرض</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.no.pixels">
      <source>No pixels to clear.</source>
      <translation>لا توجد بكسلات لمسحها.</translation>
    </message>
    <message id="project.paint.label">
      <source>Paint overlay</source>
      <translation>طبقة الرسم المتراكبة</translation>
    </message>
    <message id="project.paint.clear">
      <source>Clear Paint Overlay</source>
      <translation>مسح طبقة الرسم المتراكبة</translation>
    </message>
    <message id="project.layer.add">
      <source>Add Project as Layer…</source>
      <translation>إضافة مشروع كطبقة…</translation>
    </message>
    <message id="project.layer.open">
      <source>Open Source Project</source>
      <translation>فتح المشروع المصدر</translation>
    </message>
    <message id="project.layer.relink">
      <source>Relink Project Layer…</source>
      <translation>إعادة ربط طبقة المشروع…</translation>
    </message>
    <message id="project.layer.refresh">
      <source>Refresh Project Layer</source>
      <translation>تحديث طبقة المشروع</translation>
    </message>
    <message id="project.layer.convert">
      <source>Convert to Raster Layer</source>
      <translation>تحويل إلى طبقة نقطية</translation>
    </message>
    <message id="project.layer.choose">
      <source>Choose a source project</source>
      <translation>اختر مشروعًا مصدرًا</translation>
    </message>
    <message id="project.layer.filter">
      <source>Vulkana projects (*.vulkana)</source>
      <translation>مشاريع Vulkana ‏(*.vulkana)</translation>
    </message>
    <message id="project.layer.rendering">
      <source>Rendering project layer…</source>
      <translation>جارٍ تصيير طبقة المشروع…</translation>
    </message>
    <message id="project.layer.missing">
      <source>Source project missing. Relink the project layer to open its source.</source>
      <translation>المشروع المصدر مفقود. أعِد ربط طبقة المشروع لفتح مصدرها.</translation>
    </message>
    <message id="layers.project.label">
      <source>Project Layer</source>
      <translation>طبقة مشروع</translation>
    </message>
    <message id="layers.project.missing.label">
      <source>Project Layer · File missing</source>
      <translation>طبقة مشروع · الملف مفقود</translation>
    </message>
    <message id="layers.project.missing.hint">
      <source>Source file missing. The saved appearance is available. Use Relink to choose its new location.</source>
      <translation>ملف المصدر مفقود. المظهر المحفوظ متاح. اختر «إعادة الربط» لتحديد موقع الملف الجديد.</translation>
    </message>
    <message id="layers.project.read.only">
      <source>Project layer pixels are linked. Edit the source project or convert the layer to raster.</source>
      <translation>بكسلات طبقة المشروع مرتبطة بمصدرها. عدّل المشروع المصدر أو حوّل الطبقة إلى طبقة نقطية.</translation>
    </message>
    <message id="layers.mirror.read.only">
      <source>Mirrored layers are read-only. Promote to a full layer to edit the content.</source>
      <translation>طبقات المرآة للقراءة فقط. حوّل الطبقة إلى طبقة مستقلة لتعديل محتواها.</translation>
    </message>
    <message id="layers.mirror.link.opacity">
      <source>Link layer opacity to the source</source>
      <translation>ربط عتامة الطبقة بالمصدر</translation>
    </message>
    <message id="layers.mirror.link.fill">
      <source>Link pixel opacity to the source</source>
      <translation>ربط عتامة البكسلات بالمصدر</translation>
    </message>
  </context>
  <context>
    <name>BrushSymmetry</name>
    <message id="brush.symmetry.title">
      <source>Brush Symmetry</source>
      <translation>تناظر الفرشاة</translation>
    </message>
    <message id="brush.symmetry.hint">
      <source>Toggle brush symmetry. Use the menu to choose an axis or reposition the target.</source>
      <translation>فعّل تناظر الفرشاة أو أوقفه. استخدم القائمة لاختيار محور أو تغيير موضع نقطة التناظر.</translation>
    </message>
    <message id="brush.symmetry.placing">
      <source>Click or drag to place the symmetry target. Esc cancels.</source>
      <translation>انقر أو اسحب لوضع نقطة التناظر. اضغط Esc للإلغاء.</translation>
    </message>
    <message id="brush.symmetry.vertical">
      <source>Vertical — mirror left/right</source>
      <translation>عمودي — تناظر بين اليمين واليسار</translation>
    </message>
    <message id="brush.symmetry.horizontal">
      <source>Horizontal — mirror top/bottom</source>
      <translation>أفقي — تناظر بين الأعلى والأسفل</translation>
    </message>
    <message id="brush.symmetry.reposition">
      <source>Reposition target</source>
      <translation>تغيير موضع نقطة التناظر</translation>
    </message>
    <message id="brush.symmetry.short">
      <source>Symmetry</source>
      <translation>تناظر</translation>
    </message>
    <message id="brush.symmetry.options">
      <source>Symmetry options</source>
      <translation>خيارات التناظر</translation>
    </message>
  </context>
  <context>
    <name>DiffusionDecomposition</name>
    <message id="diffusion.decompose.apply">
      <source>Apply as folder</source>
      <translation>تطبيق كمجلد</translation>
    </message>
    <message id="diffusion.decompose.action">
      <source>Decompose</source>
      <translation>تفكيك</translation>
    </message>
    <message id="diffusion.decompose.prompt">
      <source>Describe the source image (optional)</source>
      <translation>صِف الصورة المصدر (اختياري)</translation>
    </message>
    <message id="diffusion.decompose.add.input">
      <source>Add a raster layer to Input images.</source>
      <translation>أضف طبقة نقطية إلى «صور الإدخال».</translation>
    </message>
    <message id="diffusion.decompose.empty.source">
      <source>The captured layer contains no pixels.</source>
      <translation>لا تحتوي الطبقة الملتقطة على أي بكسلات.</translation>
    </message>
    <message id="diffusion.decompose.aspect.ratio">
      <source>The source aspect ratio exceeds the worker's 8192 px limit at this resolution.</source>
      <translation>تؤدي نسبة أبعاد المصدر بهذه الدقة إلى تجاوز حد المحرك البالغ 8192 بكسل.</translation>
    </message>
    <message id="diffusion.decompose.mode">
      <source>Decompose into Layers</source>
      <translation>تفكيك إلى طبقات</translation>
    </message>
    <message id="diffusion.layerdiff.missing.worker">
      <source>Choose an available Vulkan or CUDA worker in Configuration to use See-through.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.gpu.required">
      <source>See-through needs a GPU. Choose a GPU or Auto under Memory and performance.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.missing.folder">
      <source>Choose the LayerDiff 3D model folder in Configuration.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.large.source">
      <source>The source layer exceeds 8192 pixels per side.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.choose.folder">
      <source>Choose the LayerDiff 3D model folder</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.model.folder">
      <source>Model folder</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.split">
      <source>Separate left and right parts</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.old.worker">
      <source>This worker does not support See-through. Update Vulkana for the bundled Vulkan worker, or select an updated CUDA worker.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.invalid.part">
      <source>The worker returned an invalid part name or source bounds.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.too.many.parts">
      <source>The worker returned too many decomposition parts.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.layerdiff.duplicate.part">
      <source>The worker returned duplicate decomposition part names.</source>
      <translation type="unfinished" />
    </message>
    <message id="diffusion.decompose.composite">
      <source>Composite</source>
      <translation>الصورة المركّبة</translation>
    </message>
    <message id="diffusion.decompose.layer">
      <source>Layer %1</source>
      <translation>الطبقة %1</translation>
    </message>
    <message id="diffusion.decompose.inspect">
      <source>Inspect layer</source>
      <translation>فحص الطبقة</translation>
    </message>
    <message id="diffusion.decompose.count">
      <source>Decomposition layer count</source>
      <translation>عدد طبقات التفكيك</translation>
    </message>
    <message id="diffusion.decompose.resolution">
      <source>Processing resolution</source>
      <translation>دقة المعالجة</translation>
    </message>
    <message id="diffusion.decompose.resolution.hint">
      <source>Target area at the source aspect ratio, rounded to the model grid.</source>
      <translation>المساحة المستهدفة بنسبة أبعاد المصدر، مع تقريب الأبعاد لتلائم شبكة النموذج.</translation>
    </message>
    <message id="diffusion.decompose.one.input">
      <source>Decomposition accepts one raster layer.</source>
      <translation>يقبل التفكيك طبقة نقطية واحدة.</translation>
    </message>
    <message id="diffusion.decompose.worker.update">
      <source>Update the inference worker to decompose images into layers.</source>
      <translation>حدّث محرك التوليد لتفكيك الصور إلى طبقات.</translation>
    </message>
    <message id="diffusion.decompose.result" numerus="yes">
      <source>Decomposition · %n layer(s)</source>
      <translation>
        <numerusform>تفكيك · لا طبقات (%n)</numerusform>
        <numerusform>تفكيك · %n طبقة</numerusform>
        <numerusform>تفكيك · طبقتان (%n)</numerusform>
        <numerusform>تفكيك · %n طبقات</numerusform>
        <numerusform>تفكيك · %n طبقة</numerusform>
        <numerusform>تفكيك · %n طبقة</numerusform>
      </translation>
    </message>
  </context>
</TS>