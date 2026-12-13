<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="fr" sourcelanguage="en">
  <context>
    <name>PsdReview</name>
    <message id="psd.review.type.raster">
      <source>Raster</source>
      <translation>Image matricielle</translation>
    </message>
    <message id="psd.review.type.text">
      <source>Text</source>
      <translation>Texte</translation>
    </message>
    <message id="psd.review.type.shape">
      <source>Shape</source>
      <translation>Forme</translation>
    </message>
    <message id="psd.review.type.adjustment">
      <source>Adjustment</source>
      <translation>Réglage</translation>
    </message>
    <message id="psd.review.type.group">
      <source>Group</source>
      <translation>Groupe</translation>
    </message>
    <message id="psd.review.type.folder">
      <source>Folder</source>
      <translation>Dossier</translation>
    </message>
    <message id="psd.review.type.clipping">
      <source>Clipping group</source>
      <translation>Groupe d’écrêtage</translation>
    </message>
    <message id="psd.review.editable">
      <source>Editable</source>
      <translation>Modifiable</translation>
    </message>
    <message id="psd.review.approximate">
      <source>Editable with differences</source>
      <translation>Modifiable avec des différences</translation>
    </message>
    <message id="psd.review.saved.raster">
      <source>Saved raster available</source>
      <translation>Image matricielle disponible</translation>
    </message>
    <message id="psd.review.review.required">
      <source>Review required</source>
      <translation>Vérification nécessaire</translation>
    </message>
    <message id="psd.review.clipped.suffix">
      <source> · Clipped</source>
      <translation> · Écrêté</translation>
    </message>
    <message id="psd.review.color.untagged">
      <source>No color profile; sRGB assumed</source>
      <translation>Sans profil colorimétrique ; sRGB supposé</translation>
    </message>
    <message id="psd.review.color.converted">
      <source>%1 → sRGB</source>
      <translation>%1 → sRGB</translation>
    </message>
    <message id="psd.review.source.summary">
      <source>%1 × %2 px · %3 PPI · 8-bit RGB · %4</source>
      <translation>%1 × %2 px · %3 PPI · RVB 8 bits · %4</translation>
    </message>
    <message id="psd.review.export.editable.unavailable">
      <source>%1: editable output is unavailable. Choose another conversion.</source>
      <translation>%1 : la sortie modifiable n’est pas disponible. Choisissez une autre conversion.</translation>
    </message>
    <message id="psd.review.export.needs.group">
      <source>%1: this layer cannot be baked on its own. Consolidate its group or choose Flattened PSD.</source>
      <translation>%1 : ce calque ne peut pas être converti en pixels seul. Fusionnez son groupe ou choisissez PSD aplati.</translation>
    </message>
    <message id="psd.review.export.missing.base">
      <source>%1: keep the clipping base or omit the whole clipping group.</source>
      <translation>%1 : conservez la base d’écrêtage ou excluez tout le groupe d’écrêtage.</translation>
    </message>
    <message id="psd.review.export.base.styles">
      <source>%1: keep the base’s editable effects or consolidate the clipping group.</source>
      <translation>%1 : conservez les effets modifiables de la base ou fusionnez le groupe d’écrêtage.</translation>
    </message>
    <message id="adjustments.panel.operator.no.filters.effects">
      <source>Filters and effects are unavailable on adjustment layers. Select a raster, text, or shape layer.</source>
      <translation>Les filtres et effets ne sont pas disponibles sur les calques de réglage. Sélectionnez un calque d’image, de texte ou de forme.</translation>
    </message>
    <message id="diffusion.progress.worker">
      <source>Generating using %1 worker</source>
      <translation>Génération avec le moteur %1</translation>
    </message>
    <message id="diffusion.progress.stage.hint">
      <source>Progress describes the current stage, not the whole job. Some stages may repeat for separate images or model components.</source>
      <translation>La progression concerne l’étape en cours. Certaines étapes peuvent se répéter selon le nombre d’images ou de composants du modèle.</translation>
    </message>
    <message id="diffusion.progress.step.count">
      <source>%v / %m steps</source>
      <translation>%v / %m étapes</translation>
    </message>
    <message id="diffusion.progress.current.percent">
      <source>Current stage: %p%</source>
      <translation>Étape en cours : %p%</translation>
    </message>
    <message id="diffusion.progress.pass">
      <source>Pass %1</source>
      <translation>Passe %1</translation>
    </message>
    <message id="diffusion.progress.starting">
      <source>Starting worker…</source>
      <translation>Démarrage du moteur…</translation>
    </message>
    <message id="diffusion.progress.starting.hint">
      <source>Connecting to the inference worker.</source>
      <translation>Connexion au moteur d’inférence.</translation>
    </message>
    <message id="diffusion.progress.loading">
      <source>Loading model…</source>
      <translation>Chargement du modèle…</translation>
    </message>
    <message id="diffusion.progress.loading.hint">
      <source>Preparing model weights. Image generation has not started yet.</source>
      <translation>Préparation des poids du modèle. La génération de l’image n’a pas encore commencé.</translation>
    </message>
    <message id="diffusion.progress.preparing">
      <source>Preparing generation…</source>
      <translation>Préparation de la génération…</translation>
    </message>
    <message id="diffusion.progress.preparing.hint">
      <source>Preparing inputs and model resources.</source>
      <translation>Préparation des entrées et des ressources du modèle.</translation>
    </message>
    <message id="diffusion.progress.loras">
      <source>Preparing LoRAs…</source>
      <translation>Préparation des LoRA…</translation>
    </message>
    <message id="diffusion.progress.loras.hint">
      <source>Loading the enabled LoRAs for this generation.</source>
      <translation>Chargement des LoRA activés pour cette génération.</translation>
    </message>
    <message id="diffusion.progress.prompt">
      <source>Encoding prompt…</source>
      <translation>Encodage du prompt…</translation>
    </message>
    <message id="diffusion.progress.prompt.hint">
      <source>Reading your prompt and reference images before generating.</source>
      <translation>Lecture du prompt et des images de référence avant la génération.</translation>
    </message>
    <message id="diffusion.progress.negative">
      <source>Encoding negative prompt…</source>
      <translation>Encodage du prompt négatif…</translation>
    </message>
    <message id="diffusion.progress.negative.hint">
      <source>Preparing guidance for unwanted details.</source>
      <translation>Préparation des consignes pour éviter les détails indésirables.</translation>
    </message>
    <message id="diffusion.progress.references">
      <source>Encoding references…</source>
      <translation>Encodage des références…</translation>
    </message>
    <message id="diffusion.progress.references.hint">
      <source>Preparing the image information used for generation.</source>
      <translation>Préparation des informations visuelles utilisées pour la génération.</translation>
    </message>
    <message id="diffusion.progress.vae_encode">
      <source>Encoding images…</source>
      <translation>Encodage des images…</translation>
    </message>
    <message id="diffusion.progress.vae_encode.hint">
      <source>Converting input images into a form the model can use.</source>
      <translation>Conversion des images d’entrée dans un format utilisable par le modèle.</translation>
    </message>
    <message id="diffusion.progress.sampling">
      <source>Generating image…</source>
      <translation>Génération de l’image…</translation>
    </message>
    <message id="diffusion.progress.sampling.hint">
      <source>Creating the image, one sampling step at a time.</source>
      <translation>Création de l’image au fil des étapes d’échantillonnage.</translation>
    </message>
    <message id="diffusion.progress.vae_decode">
      <source>Decoding image…</source>
      <translation>Décodage de l’image…</translation>
    </message>
    <message id="diffusion.progress.vae_decode.hint">
      <source>Converting the generated result into full-resolution pixels.</source>
      <translation>Conversion du résultat en pixels à pleine résolution.</translation>
    </message>
    <message id="diffusion.progress.saving">
      <source>Preparing preview…</source>
      <translation>Préparation de l’aperçu…</translation>
    </message>
    <message id="diffusion.progress.saving.hint">
      <source>Saving the result for preview and Apply.</source>
      <translation>Enregistrement du résultat pour pouvoir le prévisualiser et l’appliquer.</translation>
    </message>
    <message id="diffusion.progress.processing">
      <source>Processing image…</source>
      <translation>Traitement de l’image…</translation>
    </message>
    <message id="diffusion.progress.processing.hint">
      <source>This worker does not report individual generation stages.</source>
      <translation>Ce moteur ne signale pas les différentes étapes de génération.</translation>
    </message>
    <message id="diffusion.progress.loading_weights">
      <source>Loading model weights…</source>
      <translation>Chargement des poids du modèle…</translation>
    </message>
    <message id="diffusion.progress.loading_weights.hint">
      <source>Moving the weights needed for this stage into memory.</source>
      <translation>Chargement en mémoire des poids nécessaires à cette étape.</translation>
    </message>
    <message id="diffusion.workers.session.available">
      <source>Available (session override)</source>
      <translation>Disponible (pour cette session)</translation>
    </message>
    <message id="diffusion.workers.session.hint">
      <source>CUDA is selected by --cuda-worker for this session. Your saved worker and backend are unchanged.</source>
      <translation>CUDA est sélectionné pour cette session via --cuda-worker. Le moteur d’inférence et le backend enregistrés sont conservés.</translation>
    </message>
    <message id="diffusion.ui.workers">
      <source>Workers</source>
      <translation>Moteurs d’inférence</translation>
    </message>
    <message id="diffusion.ui.add.worker">
      <source>Add worker…</source>
      <translation>Ajouter un moteur…</translation>
    </message>
    <message id="diffusion.ui.choose.worker">
      <source>Choose extracted worker folder</source>
      <oldsource>Choose worker executable</oldsource>
      <translation>Choisir le dossier décompressé du moteur</translation>
    </message>
    <message id="diffusion.workers.folder.missing">
      <source>No CUDA worker found. Select the extracted worker folder or its bin folder for this system.</source>
      <translation>Aucun moteur CUDA trouvé. Sélectionnez le dossier décompressé pour ce système ou son sous-dossier bin.</translation>
    </message>
    <message id="diffusion.workers.folder.ambiguous">
      <source>Several CUDA workers were found. Select one worker’s folder or its bin folder.</source>
      <translation>Plusieurs moteurs CUDA ont été trouvés. Sélectionnez le dossier de l’un d’eux ou son sous-dossier bin.</translation>
    </message>
    <message id="diffusion.workers.folder.added">
      <source>CUDA worker added.</source>
      <translation>Moteur CUDA ajouté.</translation>
    </message>
    <message id="diffusion.ui.worker.available">
      <source>Available</source>
      <translation>Disponible</translation>
    </message>
    <message id="diffusion.ui.worker.not.added">
      <source>Not added</source>
      <translation>Non ajouté</translation>
    </message>
    <message id="diffusion.ui.worker.missing">
      <source>Missing</source>
      <translation>Introuvable</translation>
    </message>
    <message id="diffusion.workers.download.invalid">
      <source>The worker download information or archive is invalid.</source>
      <translation>Les informations de téléchargement ou l’archive du moteur sont invalides.</translation>
    </message>
    <message id="diffusion.workers.feed.invalid">
      <source>Worker update information is invalid. Check for updates again in About.</source>
      <translation>Les informations de mise à jour du moteur sont invalides. Relancez la recherche de mises à jour dans « À propos de Vulkana ».</translation>
    </message>
    <message id="diffusion.workers.check.failed">
      <source>Could not check worker updates. Try again in About.</source>
      <translation>Impossible de vérifier les mises à jour du moteur. Réessayez dans « À propos de Vulkana ».</translation>
    </message>
    <message id="diffusion.workers.downloading">
      <source>Downloading CUDA worker…</source>
      <translation>Téléchargement du moteur CUDA…</translation>
    </message>
    <message id="diffusion.workers.download.saved">
      <source>CUDA worker downloaded. Extract the archive, then choose Add worker or Change worker.</source>
      <translation>Moteur CUDA téléchargé. Décompressez l’archive, puis choisissez « Ajouter un moteur » ou « Changer de moteur ».</translation>
    </message>
    <message id="diffusion.workers.download">
      <source>Download CUDA worker</source>
      <translation>Télécharger le moteur CUDA</translation>
    </message>
    <message id="diffusion.workers.download.version">
      <source>Download CUDA worker %1</source>
      <translation>Télécharger le moteur CUDA %1</translation>
    </message>
    <message id="diffusion.workers.save.archive">
      <source>Save CUDA worker archive</source>
      <translation>Enregistrer l’archive du moteur CUDA</translation>
    </message>
    <message id="diffusion.workers.xz.archives">
      <source>XZ archives (*.tar.xz)</source>
      <translation>Archives XZ (*.tar.xz)</translation>
    </message>
    <message id="diffusion.workers.change">
      <source>Change worker…</source>
      <translation>Changer de moteur…</translation>
    </message>
    <message id="diffusion.workers.vulkan.bundled">
      <source>Included with Vulkana. Vulkan worker updates are included in application updates.</source>
      <translation>Fourni avec Vulkana. Le moteur Vulkan est mis à jour avec l’application.</translation>
    </message>
    <message id="diffusion.workers.check.about">
      <source>Check for updates in About to find a compatible CUDA worker.</source>
      <translation>Recherchez les mises à jour dans « À propos de Vulkana » pour trouver un moteur CUDA compatible.</translation>
    </message>
    <message id="diffusion.workers.checking">
      <source>Checking worker updates…</source>
      <translation>Recherche de mises à jour du moteur…</translation>
    </message>
    <message id="diffusion.workers.no.compatible">
      <source>No compatible CUDA worker is available for this build.</source>
      <translation>Aucun moteur CUDA compatible n’est disponible pour cette version.</translation>
    </message>
  </context>
  <context>
    <name>DialogButtons</name>
    <message id="dialog.button.ok">
      <source>OK</source>
      <translation>OK</translation>
    </message>
    <message id="dialog.button.cancel">
      <source>Cancel</source>
      <translation>Annuler</translation>
    </message>
    <message id="dialog.button.apply">
      <source>Apply</source>
      <translation>Appliquer</translation>
    </message>
    <message id="dialog.button.close">
      <source>Close</source>
      <translation>Fermer</translation>
    </message>
    <message id="dialog.button.create">
      <source>Create</source>
      <translation>Créer</translation>
    </message>
  </context>
  <context>
    <name>Language</name>
    <message id="language.label">
      <source>Language</source>
      <translation>Langue</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.system">
      <source>System Default</source>
      <translation>Langue du système</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.review.note">
      <source>This translation is awaiting review. Numbers and artwork stay unchanged.</source>
      <translation>Cette traduction est en attente de révision. Les nombres et les images restent inchangés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.first.title">
      <source>Choose your language</source>
      <translation>Choisissez votre langue</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.first.description">
      <source>You can change this later in Preferences.</source>
      <translation>Vous pourrez modifier ce choix dans les préférences.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.continue">
      <source>Continue</source>
      <translation>Continuer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="language.layers.count" numerus="yes">
      <source>%n layer(s)</source>
      <translation>
        <numerusform>%n calque</numerusform>
        <numerusform>%n calques</numerusform>
      </translation>
    </message>
  </context>
  <context>
    <name>AboutDialog</name>
    <message id="about.dialog.zip.archives">
      <source>ZIP archives (*.zip)</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Archives ZIP (*.zip)</translation>
    </message>
    <message id="about.dialog.portable.manual.extraction">
      <source>You choose when to extract and run the app.</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vous choisissez quand extraire et lancer l’application.</translation>
    </message>
    <message id="about.dialog.about.vulkana">
      <source>About Vulkana</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>À propos de Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.about.vulkana.image.editor">
      <source>About Vulkana Image Editor</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>À propos de Vulkana Image Editor</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.close.about">
      <source>Close About</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer À propos</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.close">
      <source>Close</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.vulkana.image.editor">
      <source>Vulkana Image Editor</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vulkana Image Editor</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.version.1.2">
      <source>Version %1 · %2</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Version %1 · %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.free.to.use.for.personal.and.commercial.projects">
      <source>Free to use for personal and commercial projects.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Utilisation gratuite pour les projets personnels et commerciaux.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.2026.kaidoomdev.licensed.under.the.mit.license">
      <source>© 2026 KaidoomDev. Licensed under the MIT License.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>© 2026 KaidoomDev. Sous licence MIT.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.third.party.components.are.licensed.separately">
      <source>Third-party components are licensed separately.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les composants tiers disposent de leurs propres licences.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.actively.developed.beta.please.keep.backups.of.important.projects">
      <source>Actively developed beta. Please keep backups of important projects.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Version bêta en développement. Conservez des copies de vos projets importants.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.developed.by.kaidoomdev">
      <source>Developed by KaidoomDev</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Développé par KaidoomDev</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.view.on.github">
      <source>View on GitHub</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Voir sur GitHub</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.send.an.email.to.kaidoomdev.pm.me">
      <source>Send an email to kaidoomdev@pm.me</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoyer un courriel à kaidoomdev@pm.me</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.check.for.updates">
      <source>Check for Updates</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rechercher des mises à jour</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.check.for.a.newer.release">
      <source>Check for a newer release.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rechercher une version plus récente.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.third.party.notices">
      <source>Third-party Notices</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mentions des tiers</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.read.offline.component.licenses.notices.and.release.source.information">
      <source>Read offline component licenses, notices and release source information.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Consulter hors ligne les licences, mentions et informations sur les sources.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.open.download.page">
      <source>Open Download Page</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir la page de téléchargement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.could.not.open.your.browser">
      <source>Could not open your browser.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d’ouvrir le navigateur.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.restart.now">
      <source>Restart Now</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Redémarrer maintenant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.cancel.download">
      <source>Cancel Download</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler le téléchargement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.checking">
      <source>Checking…</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vérification…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.update.appimage">
      <source>Update AppImage</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mettre à jour l’AppImage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.download.1">
      <source>Download %1</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Télécharger %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.downloads.are.disabled.for.this.simulated.update">
      <source>Downloads are disabled for this simulated update.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les téléchargements sont désactivés pour cette simulation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.restart.using.the.verified.update.unsaved.documents.are.checked">
      <source>Restart using the verified update. Unsaved documents are checked first.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Redémarrer avec la mise à jour vérifiée. Les documents non enregistrés sont vérifiés au préalable.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.cancel.the.download.without.saving.a.partial.file">
      <source>Cancel the download without saving a partial file.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler le téléchargement sans conserver de fichier incomplet.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.download.verify.and.atomically.replace.this.appimage.restart.is">
      <source>Download, verify and atomically replace this AppImage. Restart is a separate action.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Télécharger, vérifier et remplacer ce fichier AppImage en toute sécurité. Le redémarrage reste séparé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.choose.where.to.save.the.1.it.will.not">
      <source>Choose where to save the %1. It will not be installed or run.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisir où enregistrer le fichier %1. Il ne sera ni installé ni exécuté.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.updates.are.not.configured.for.this.build">
      <source>Updates are not configured for this build.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les mises à jour ne sont pas configurées pour cette version.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.updates.are.not.configured">
      <source>Updates are not configured.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les mises à jour ne sont pas configurées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.check.for.a.new.release">
      <source>Check for a new release.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rechercher une nouvelle version.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.update.ready.to.restart">
      <source>Update ready to restart.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mise à jour prête pour le redémarrage.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.download.saved.and.verified">
      <source>Download saved and verified.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Téléchargement enregistré et vérifié.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.could.not.complete.the.request">
      <source>Could not complete the request.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de terminer la demande.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.test.update.only.no.network.request.download.or.installation">
      <source>Test update only. No network request, download or installation will occur.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Simulation uniquement. Aucune requête réseau, aucun téléchargement ni aucune installation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.contacting.the.update.service">
      <source>Contacting the update service…</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Connexion au service de mise à jour…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.verifying.the.file.before.saving">
      <source>Verifying the file before saving.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vérification du fichier avant enregistrement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.your.current.session.stays.open.until.you.restart">
      <source>Your current session stays open until you restart.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Votre session reste ouverte jusqu'au redémarrage.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.the.current.appimage.is.kept.until.verification.succeeds">
      <source>The current AppImage is kept until verification succeeds.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le fichier AppImage actuel est conservé jusqu'à la réussite de la vérification.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.save.the.1.then.install.it.manually">
      <source>Save the %1, then install it manually.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrez le %1, puis installez-le manuellement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.install.the.1.manually.when.ready">
      <source>Install the %1 manually when ready.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Installez le %1 manuellement lorsque vous le souhaitez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.you.re.running.version.1">
      <source>You're running version %1.</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vous utilisez la version %1.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.saved.to.1">
      <source>Saved to %1</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistré dans %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.save.vulkana.update">
      <source>Save Vulkana update</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer la mise à jour Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.deb.packages.deb">
      <source>DEB packages (*.deb)</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Paquets DEB (*.deb)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="about.dialog.rpm.packages.rpm">
      <source>RPM packages (*.rpm)</source>
      <extracomment>AboutDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Paquets RPM (*.rpm)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>AdjustmentHistograms</name>
    <message id="adjustment.histograms.no.rendered.source.pixels">
      <source>No rendered source pixels</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun pixel source rendu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.histograms.preparing.input.histogram">
      <source>Preparing input histogram…</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de l’histogramme d’entrée…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.histograms.updating.input.histogram">
      <source>Updating input histogram…</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mise à jour de l’histogramme d’entrée…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.histograms.1.input.2.texels.alpha.weighted.srgb">
      <source>%1 input · %2 texels · alpha-weighted sRGB</source>
      <extracomment>AdjustmentHistograms presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Entrée %1 · %2 texels · sRGB pondéré par alpha</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>AdjustmentsPanel</name>
    <message id="adjustments.panel.filters">
      <source>Filters</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Filtres</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.effects">
      <source>Effects</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effets</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.this.group.lower.content.including.nested.groups.this.group">
      <source>This Group · lower content, including nested groups. This group composites locally, even while the correction is bypassed.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ce groupe · contenu inférieur, sous-groupes inclus. Composition locale, même lorsque la correction est désactivée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.all.below.accumulated.content.in.the.current.compositing.domain">
      <source>All Below · accumulated content in the current compositing domain.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tout en dessous · contenu cumulé dans le domaine de composition actuel.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.effects">
      <source>Reset Effects</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser les effets</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.all">
      <source>Reset All</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tout réinitialiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.only.this.layer.s.effects.on.canvas">
      <source>Temporarily bypass only this layer's effects on canvas. Adjustments and filters remain applied.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer temporairement les effets de ce calque sur le canevas. Réglages et filtres restent actifs.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.disable.and.reset.all.seven.effects.adjustments.and.filters">
      <source>Disable and reset all seven effects. Adjustments and filters are unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Désactiver et réinitialiser les sept effets. Réglages et filtres restent inchangés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.this.layer.s.spatial.filters.on.canvas">
      <source>Temporarily bypass this layer's spatial filters on canvas only. Color adjustments remain applied. Release to return to After.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer temporairement les filtres spatiaux de ce calque sur le canevas. Les réglages de couleur restent actifs. Relâcher pour revenir au résultat.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.this.layer.s.color.adjustments.on.canvas">
      <source>Temporarily bypass this layer's color adjustments on canvas only. Release to return to After.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer temporairement les réglages de couleur de ce calque sur le canevas. Relâcher pour revenir au résultat.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.all.spatial.filters.and.their.captured.masks.color">
      <source>Reset all spatial filters and their captured masks. Color adjustments are unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser tous les filtres spatiaux et leurs masques capturés. Les réglages de couleur restent inchangés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset.all.tone.color.and.monochrome.adjustments.spatial.filters">
      <source>Reset all Tone, Color and Monochrome adjustments. Spatial filters are unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser les réglages Tonalité, Couleur et Monochrome. Les filtres spatiaux restent inchangés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.hold.for.before">
      <source>Hold for Before</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Maintenir pour voir avant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.temporarily.bypass.this.layer.s.adjustments.on.the.canvas">
      <source>Temporarily bypass this layer's adjustments on the canvas only. Release to return to After.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer temporairement les réglages de ce calque sur le canevas. Relâcher pour revenir au résultat.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.remove.point">
      <source>Remove point</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le point</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.colorize">
      <source>Colorize</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Coloriser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.preserve.luminosity">
      <source>Preserve luminosity</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préserver la luminosité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.enabled">
      <source>Enabled</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reset">
      <source>Reset</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.capture">
      <source>Capture</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoriser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.own.a.snapshot.of.the.current.selection.in.this">
      <source>Own a snapshot of the current selection in this layer's local coordinates. Later selection changes do not alter it.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Capturer la sélection dans les coordonnées locales du calque. Les modifications ultérieures de sélection ne l'affectent pas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.show.captured.region">
      <source>Show captured region</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher la zone mémorisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.show.a.static.accent.outline.of.this.adjustment.s">
      <source>Show a static accent outline of this adjustment's captured coverage. It follows the layer, not the live selection; this changes only the view.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher le contour de la couverture capturée. Il suit le calque, pas la sélection courante ; seul l'affichage change.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.black.white.tint">
      <source>Black &amp; White tint</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Teinte du noir et blanc</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.exposure">
      <source>Exposure</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exposition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.brightness">
      <source>Brightness</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Luminosité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.contrast">
      <source>Contrast</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contraste</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.colorize.hue">
      <source>Colorize hue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Teinte de colorisation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.colorize.saturation">
      <source>Colorize saturation</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saturation de colorisation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.vibrance">
      <source>Vibrance</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vibrance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.warmth">
      <source>Warmth</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Chaleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tint">
      <source>Tint</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nuance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tint.strength">
      <source>Tint strength</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intensité de la teinte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input.black">
      <source>Input black</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Noir d’entrée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.gamma">
      <source>Gamma</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Gamma</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input.white">
      <source>Input white</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Blanc d’entrée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.output.black">
      <source>Output black</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Noir de sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.output.white">
      <source>Output white</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Blanc de sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input">
      <source>Input</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Entrée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.output">
      <source>Output</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.linear.light.exposure.in.stops.1.ev.doubles.light">
      <source>Linear-light exposure in stops. +1 EV doubles light; 0 EV is neutral. Original content is preserved.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exposition en lumière linéaire. +1 EV double la lumière ; 0 EV est neutre. Le contenu original est préservé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.brightness.and.contrast.are.independent.srgb.tone.controls.contrast">
      <source>Brightness and contrast are independent sRGB tone controls. Contrast pivots at 50%; zero is exactly neutral.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Luminosité et contraste sont indépendants en sRGB. Le contraste pivote à 50 % ; zéro est neutre.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.input.histogram.alpha.weighted.srgb">
      <source>Input histogram · alpha-weighted sRGB</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Histogramme d’entrée · sRGB pondéré par alpha</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.composite.is.evaluated.first.then.r.g.b.input">
      <source>Composite is evaluated first, then R/G/B. Input black/white cannot cross; coincident points form a defined threshold, never a divide-by-zero.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le composite est évalué avant R/V/B. Le noir et le blanc d'entrée ne peuvent se croiser ; des points confondus créent un seuil défini, sans division par zéro.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.left.click.add.drag.move.right.click.removepointaction.delete">
      <source>Left-click: Add · Drag: Move · Right-click / {{RemovePointAction}}: Delete</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Clic gauche : ajouter · Glisser : déplacer · Clic droit / {{RemovePointAction}} : supprimer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.master.and.six.overlapping.smooth.hue.ranges.remain.active">
      <source>Master and six overlapping smooth hue ranges remain active together. Changing the displayed range is navigation only.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le réglage global et les six plages de teinte restent actifs ensemble. Changer la plage affichée ne modifie pas les autres.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.saturation.aware.enhancement.muted.colors.respond.more.than.saturated">
      <source>Saturation-aware enhancement: muted colors respond more than saturated colors. Neutral gray is preserved; no skin-tone detection is implied.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Renforcement selon la saturation : les couleurs ternes réagissent davantage. Le gris neutre est préservé ; pas de détection des tons chair.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.smooth.tonal.weighting.combines.all.three.ranges.preserve.luminosity">
      <source>Smooth tonal weighting combines all three ranges. Preserve luminosity retains the defined sRGB luminosity while correcting color.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les trois plages se combinent progressivement. Préserver la luminosité conserve la luminosité sRGB lors de la correction des couleurs.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.relative.warm.cool.and.green.magenta.correction.for.rendered">
      <source>Relative warm/cool and green/magenta correction for rendered sRGB. Zero is neutral; these are not RAW-camera Kelvin values.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction relative chaud/froid et vert/magenta en sRGB. Zéro est neutre ; il ne s'agit pas de températures Kelvin RAW.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.hue.weighted.luminance.offsets.preserve.neutral.gray.stability.tint">
      <source>Hue-weighted luminance offsets preserve neutral-gray stability. Tint color is independent of the global colors; source alpha is unchanged.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décalages de luminance selon la teinte, préservant les gris neutres. La coloration est indépendante des couleurs globales ; l'alpha ne change pas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.invert.unassociated.srgb.color.channels.while.keeping.alpha.unchanged">
      <source>Invert unassociated sRGB color channels while keeping alpha unchanged. Enable to apply; disabled by default.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Inverser les canaux sRGB non prémultipliés, sans modifier l'alpha. Désactivé par défaut.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tone">
      <source>Tone</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tonalité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.color">
      <source>Color</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.monochrome">
      <source>Monochrome</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Monochrome</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.composite.rgb">
      <source>Composite RGB</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>RVB composite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.red">
      <source>Red</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rouge</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.green">
      <source>Green</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vert</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.blue">
      <source>Blue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Bleu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.master">
      <source>Master</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Global</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.reds">
      <source>Reds</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rouges</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.yellows">
      <source>Yellows</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Jaunes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.greens">
      <source>Greens</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Verts</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.cyans">
      <source>Cyans</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cyans</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.blues">
      <source>Blues</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Bleus</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.magentas">
      <source>Magentas</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Magentas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.whole.layer">
      <source>Whole Layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque entier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.captured.selection">
      <source>Captured Selection</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection mémorisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.1.primary.layer">
      <source>%1 · primary layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · calque principal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.select.a.raster.text.or.shape.layer">
      <source>Select a raster, text, or shape layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionnez un calque de pixels, texte ou forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.captured.empty.mask.affects.no.pixels">
      <source>Captured empty mask · affects no pixels</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque capturé vide · aucun pixel affecté</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.owned.mask.follows.this.layer">
      <source>Owned mask · follows this layer</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque indépendant · suit ce calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.all.source.pixels.selection.is.not.implicit">
      <source>All source pixels · selection is not implicit</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tous les pixels source · sélection non implicite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.this.owned.selection.mask.follows.the.layer.independent.of">
      <source>This owned selection mask follows the layer, independent of later selection changes.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ce masque capturé suit le calque, indépendamment des changements de sélection.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.whole.layer.all.source.pixels.capture.explicitly.to.use">
      <source>Whole layer: all source pixels. Capture explicitly to use the current selection.</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque entier : tous les pixels source. Capturez pour utiliser la sélection actuelle.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.tint.color.1">
      <source>Tint color  %1</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de teinte  %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.hue">
      <source>Hue</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Teinte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.saturation">
      <source>Saturation</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saturation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustments.panel.lightness">
      <source>Lightness</source>
      <extracomment>AdjustmentsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Luminosité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>BrushOptionsPage</name>
    <message id="brush.options.page.tip.vertical.scale">
      <source>Tip vertical scale</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle verticale de la pointe</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.tip.vertical.scale.100.keeps.the.original.shape.lower">
      <source>Tip vertical scale
100% keeps the original shape; lower values flatten the tip.</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle verticale de la pointe
100 % conserve la forme ; réduire aplatit la pointe.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.dab.spacing.as.a.percentage.of.brush.diameter">
      <source>Dab spacing as a percentage of brush diameter</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Espacement des empreintes en pourcentage du diamètre du pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.follow.stroke.direction">
      <source>Follow stroke direction</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Suivre la direction du trait</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.erase.mode">
      <source>Erase mode</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode gomme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.toggle.erase.mode.e">
      <source>Toggle erase mode · E</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activer/désactiver la gomme · E</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.follow.stroke.direction.on.rotate.with.the.stroke.plus">
      <source>Follow stroke direction
On: rotate with the stroke plus Angle.
Off: keep a fixed Angle.</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Suivre le trait
Activé : suivre le trait en ajoutant l'angle.
Désactivé : conserver un angle fixe.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.size">
      <source>Size</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.opacity">
      <source>Opacity</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.hardness">
      <source>Hardness</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dureté</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.flow">
      <source>Flow</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flux</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.scale">
      <source>Scale</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.spacing">
      <source>Spacing</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Espacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.angle">
      <source>Angle</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Angle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.options.page.direction">
      <source>Direction</source>
      <extracomment>BrushOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Direction</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>CloningOptionsPage</name>
    <message id="cloning.options.page.cancel">
      <source>Cancel</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.automatic.repair.no.source.anchor.required">
      <source>Automatic repair; no source anchor required</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réparation automatique, sans point source</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.layer.raw.repair.the.primary.raster.layer.before">
      <source>Source Layer (Raw)
Repair the primary raster layer before its adjustments, filters, opacity and blending. No source anchor required.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque source (brut)
Réparer le calque pixellisé principal avant ses réglages, filtres, opacité et fusion. Aucun point source requis.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.cloning.sample.source">
      <source>Cloning sample source</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Source de duplication</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.brush.edge.coverage.in.stamp.and.heal.lower.values">
      <source>Brush edge coverage in Stamp and Heal. Lower values soften the footprint; healing adaptation is controlled separately.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dureté du bord du Tampon et du Correcteur. Réduire adoucit l'empreinte ; l'adaptation se règle séparément.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.coverage.added.by.each.dab.up.to.the.stroke">
      <source>Coverage added by each dab, up to the stroke's Opacity ceiling</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couverture ajoutée par empreinte, jusqu'à l'opacité maximale du trait</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.dab.spacing.as.a.percentage.of.brush.diameter">
      <source>Dab spacing as a percentage of brush diameter</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Espacement des empreintes en pourcentage du diamètre du pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.heal.adaptation.higher.values.fit.transferred.texture.more.strongly">
      <source>Heal adaptation
Higher values fit transferred texture more strongly to surrounding destination tone and illumination. This does not change brush edge softness.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Adaptation du Correcteur
Augmenter adapte davantage la texture aux tons et à l'éclairage environnants, sans changer la douceur du bord.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.spot.heal">
      <source>Spot Heal</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.spot.heal.mark.a.blemish.or.scratch.reconstruct.from">
      <source>Spot Heal · mark a blemish or scratch; reconstruct from unmarked surrounding texture on release. No source anchor needed.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correcteur local · marquer le défaut, puis relâcher pour reconstruire à partir de la texture environnante. Aucun point source requis.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.heal.transfer.source.texture.and.adapt.it.to.destination">
      <source>Heal · transfer source texture and adapt it to destination tone and illumination</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correcteur · transférer la texture et l'adapter aux tons et à l'éclairage de destination</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.stamp.copy.corresponding.source.pixels.through.the.brush.footprint">
      <source>Stamp · copy corresponding source pixels through the brush footprint</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tampon · copier les pixels source correspondants dans l'empreinte du pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.layer.raw.sample.the.identified.source.layer.before">
      <source>Source Layer (Raw)
Sample the identified source layer before its adjustments and opacity. Changing the destination layer does not redirect this source.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque source (brut)
Échantillonner le calque source avant ses réglages et son opacité. Changer le calque cible ne change pas cette source.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.rendered.sampling.captures.appearance.including.adjustments.opacity.blending.and">
      <source>Rendered sampling captures appearance, including adjustments, opacity, blending and visibility. For retouching, paint onto a clean Normal raster layer at 100% opacity with no adjustments; additional destination effects will change the sampled appearance.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L'échantillonnage du rendu inclut réglages, opacité, fusion et visibilité. Retouchez sur un calque pixellisé Normal à 100 %, sans réglages ; les effets de destination modifient le résultat.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.layer.raw">
      <source>Source Layer (Raw)</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque source (brut)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.current.below.the.destination.layer.and.visible.content.beneath">
      <source>Current &amp; Below
The destination layer and visible content beneath it.
</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Actuel et inférieurs
Le calque cible et le contenu visible en dessous.
</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.all.visible">
      <source>All Visible</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tous les éléments visibles</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.all.visible.rendered.visible.document.content">
      <source>All Visible
Rendered visible document content.
</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tout le visible
Rendu du contenu visible du document.
</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.aligned.sampling.on.preserve.the.source.to.destination.offset">
      <source>Aligned sampling
On: preserve the source-to-destination offset between strokes.
Off: each stroke starts at the original source anchor.
Alt+click sets a new source anchor.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échantillonnage aligné
Activé : conserver le décalage source-cible entre les traits.
Désactivé : repartir du point source à chaque trait.
Alt+clic définit un nouveau point source.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.source.1">
      <source>Source: %1</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Source : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.alt.click.to.set.source">
      <source>Alt+click to set source</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alt+clic pour définir la source</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.alt.click.establishes.a.new.source.anchor">
      <source>
Alt+click establishes a new source anchor.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
Alt+clic définit un nouveau point source.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.no.valid.source.alt.click.the.image.to.set">
      <source>No valid source. Alt+click the image to set a source point, then paint to clone.</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucune source valide. Alt+clic sur l'image définit la source, puis peignez pour dupliquer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.size">
      <source>Size</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.opacity">
      <source>Opacity</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.hardness">
      <source>Hardness</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dureté</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.flow">
      <source>Flow</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flux</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.spacing">
      <source>Spacing</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Espacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.adaptation">
      <source>Adaptation</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Adaptation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.aligned">
      <source>Aligned</source>
      <extracomment>CloningOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aligné</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ColorDialog</name>
    <message id="color.dialog.original.color.new.color">
      <source>Original color / New color</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur d’origine / Nouvelle couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.desktop.color.picking.is.unavailable">
      <source>Desktop color picking is unavailable.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La pipette du bureau est indisponible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.could.not.start.desktop.color.picking">
      <source>Could not start desktop color picking.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Démarrage de la pipette du bureau impossible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.could.not.sample.this.screen">
      <source>Could not sample this screen.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échantillonnage de cet écran impossible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.invalid.desktop.color.response">
      <source>Invalid desktop color response.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réponse de couleur du bureau invalide.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.select.color">
      <source>Select color</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisir une couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.close">
      <source>Close</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.close.color.picker">
      <source>Close color picker</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer le sélecteur de couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.pick.screen.color">
      <source>Pick screen color</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Prélever une couleur à l’écran</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.dialog.select.a.screen.color.escape.cancels">
      <source>Select a screen color; Escape cancels.</source>
      <extracomment>ColorDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez une couleur à l’écran ; Échap pour annuler.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ColorPicker</name>
    <message id="color.picker.hue">
      <source>Hue</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Teinte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.saturation.and.brightness">
      <source>Saturation and brightness</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saturation et luminosité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.saturation.left.to.right.brightness.bottom.to.top">
      <source>Saturation left to right; brightness bottom to top</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saturation de gauche à droite ; luminosité de bas en haut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.saturation">
      <source>Saturation</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saturation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.brightness">
      <source>Brightness</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Luminosité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.red">
      <source>Red</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rouge</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.green">
      <source>Green</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vert</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.blue">
      <source>Blue</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Bleu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.hex.color">
      <source>Hex color</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur hexadécimale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.rrggbb.or.rrggbbaa">
      <source>#RRGGBB or #RRGGBBAA</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>#RRGGBB ou #RRGGBBAA</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.picker.alpha">
      <source>Alpha</source>
      <extracomment>ColorPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alpha</translation>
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
      <translation>Réinitialiser en noir et blanc</translation>
    </message>
    <message id="color.selector.reset.black.white.hint">
      <source>Reset colors ({{ResetColorsAction}})
Set primary to black and secondary to white, with primary active.</source>
      <extracomment>Tools-panel button tooltip. Preserve the configurable shortcut token.</extracomment>
      <translation>Réinitialiser les couleurs ({{ResetColorsAction}})
Définir la couleur principale sur noir et la secondaire sur blanc, avec la principale active.</translation>
    </message>
    <message id="color.selector.switch.active.color.x">
      <source>Switch active color (X)</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Changer la couleur active (X)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.selector.switch.active.color">
      <source>Switch active color</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Changer la couleur active</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.selector.working.color">
      <source>Working color</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de travail</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="color.selector.click.to.activate.click.the.active.swatch.to.edit">
      <source>
Click to activate; click the active swatch to edit.
RGBA includes sampled alpha.</source>
      <extracomment>ColorSelector presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
Cliquer pour activer ; cliquer sur la couleur active pour la modifier.
RGBA inclut l'alpha échantillonné.</translation>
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
      <translation>Effets selon l’alpha des pixels</translation>
    </message>
    <message id="effects.panel.pixel.alpha.shapes.effects.hint">
      <source>Use the original pixel transparency to shape this layer's effects. Turn off to let only the mask shape effects, when applied before rendering. Pixel content and opacity are unchanged.</source>
      <extracomment>Tooltip for a layer-wide effects geometry option. The original pixels remain transparent even when their alpha no longer shapes effects.</extracomment>
      <translation>Utiliser la transparence d’origine des pixels pour définir la forme des effets du calque. Désactiver pour laisser le masque seul définir cette forme, lorsqu’il est appliqué avant le rendu. Le contenu des pixels et leur opacité restent inchangés.</translation>
    </message>
    <message id="effects.panel.mask.effects.after.rendering">
      <source>Mask Effects After Rendering</source>
      <extracomment>Layer-wide advanced blending option. When enabled, the layer mask clips already-rendered effects instead of creating their boundaries.</extracomment>
      <translation>Masquer les effets après rendu</translation>
    </message>
    <message id="effects.panel.mask.effects.after.rendering.hint">
      <source>Apply the layer mask after rendering to hide both pixels and effects. Turn off to let the mask shape effect boundaries. The mask hides the layer's pixels in either mode.</source>
      <extracomment>Tooltip for applying the layer mask after effects versus including the mask in effects geometry.</extracomment>
      <translation>Appliquer le masque de calque après le rendu pour masquer les pixels et les effets. Désactiver pour que le masque définisse les contours des effets. Le masque agit sur les pixels du calque dans les deux modes.</translation>
    </message>
    <message id="effects.panel.reset">
      <source>Reset</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.reset.the.current.effect">
      <source>Reset the current effect</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser l’effet actuel</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.enabled">
      <source>Enabled</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.blend">
      <source>Blend</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusion</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.position">
      <source>Position</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Position</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.inside">
      <source>Inside</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intérieur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.center">
      <source>Center</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Centre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.outside">
      <source>Outside</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Extérieur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.type">
      <source>Type</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Type</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.linear">
      <source>Linear</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Linéaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.radial">
      <source>Radial</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Radial</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.reverse">
      <source>Reverse</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Inverser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.opacity">
      <source>Opacity</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.size">
      <source>Size</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.choke">
      <source>Choke</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Maigri</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.spread">
      <source>Spread</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Grossi</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.angle">
      <source>Angle</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Angle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.distance">
      <source>Distance</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Distance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.scale">
      <source>Scale</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.local.pixels.effects.stay.independent.enable.each.effect.separately">
      <source>Local pixels · effects stay independent. Enable each effect separately.</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixels locaux · effets indépendants. Activez chaque effet séparément.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.shadow">
      <source>Shadow</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ombre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.highlight">
      <source>Highlight</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Éclairage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.end">
      <source>End</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fin</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.start">
      <source>Start</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Début</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.color">
      <source>Color</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.1.2">
      <source>%1: %2</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 : %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.preparing.effects.1">
      <source>Preparing effects · %1%</source>
      <extracomment>EffectsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation des effets · %1%</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>EffectsPanelBevel</name>
    <message id="effects.panel.bevel.structure.smooth">
      <source>Structure · Smooth</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Structure · Lisse</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.style">
      <source>Style</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Style</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.inner.bevel">
      <source>Inner Bevel</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Biseau interne</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.outer.bevel">
      <source>Outer Bevel</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Biseau externe</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.emboss">
      <source>Emboss</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Estampage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.direction">
      <source>Direction</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Direction</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.up">
      <source>Up</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Haut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.down">
      <source>Down</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Bas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.depth">
      <source>Depth</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Profondeur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.size">
      <source>Size</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.soften">
      <source>Soften</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Adoucir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.lighting">
      <source>Lighting</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Éclairage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.angle">
      <source>Angle</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Angle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.altitude">
      <source>Altitude</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Élévation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.highlight.blend">
      <source>Highlight blend</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusion de l’éclairage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.highlight.opacity">
      <source>Highlight opacity</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité de l’éclairage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.shadow.blend">
      <source>Shadow blend</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusion de l’ombre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.shadow.opacity">
      <source>Shadow opacity</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité de l’ombre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.contour">
      <source>Contour</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contour</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.surface.profile">
      <source>Surface Profile</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Profil de surface</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.gloss.contour">
      <source>Gloss Contour</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contour de brillance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.enabled">
      <source>Enabled</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.linear.segments">
      <source>Linear segments</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Segments linéaires</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.smooth.curve">
      <source>Smooth curve</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Courbe lisse</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.corner.point">
      <source>Corner point</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Point anguleux</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.input">
      <source>Input</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Entrée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.output">
      <source>Output</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.remove.point">
      <source>Remove point</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le point</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.identity">
      <source>Identity</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Identité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.glossy">
      <source>Glossy</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Brillant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.ring">
      <source>Ring</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Anneau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.double.ring">
      <source>Double Ring</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Double anneau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.custom">
      <source>Custom</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Personnalisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.linear">
      <source>Linear</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Linéaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.rounded">
      <source>Rounded</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Arrondi</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.concave">
      <source>Concave</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Concave</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effects.panel.bevel.ridged">
      <source>Ridged</source>
      <extracomment>EffectsPanelBevel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>À crête</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ExportDialog</name>
    <message id="export.dialog.the.encoded.image.preview.will.appear.here">
      <source>The encoded image preview will appear here.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L'aperçu de l'image encodée s'affichera ici.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.updating.encoded.preview">
      <source>Updating encoded preview…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mise à jour de l’aperçu encodé…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.choose.a.destination.for.the.exported.image">
      <source>Choose a destination for the exported image.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez où enregistrer l’image exportée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.output.1">
      <source>Output: %1</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sortie : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.original.1.2.px.3">
      <source>Original: %1 × %2 px%3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Original : %1 × %2 px%3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.custom.proportions">
      <source> · custom proportions</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> · proportions personnalisées</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preview.disabled">
      <source>Preview disabled.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu désactivé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.the.preview.will.appear.here">
      <source>The preview will appear here.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L’aperçu s’affichera ici.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.page.preview">
      <source>Page preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu de la page</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.composite.preview">
      <source>Composite preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu composite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.encoded.preview">
      <source>Encoded preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu du fichier encodé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.canonical.page.preview.checkerboard.is.never.exported.pdf.viewers">
      <source>Canonical page preview · checkerboard is never exported. PDF viewers may rasterize text edges differently.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu de la page · le damier n'est jamais exporté. Le lissage du texte peut varier selon le lecteur PDF.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.composite.preview.checkerboard.is.not.exported">
      <source>Composite preview · Checkerboard is not exported.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu composite · le damier n'est pas exporté.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.decoded.from.the.encoded.file.checkerboard.is.preview.only">
      <source>Decoded from the encoded file · checkerboard is preview-only.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décodé depuis le fichier encodé · damier réservé à l'aperçu.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.background.color">
      <source>Export background color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de fond de l’exportation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export">
      <source>Export</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exporter</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.close.export">
      <source>Close Export</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer l’exportation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.close">
      <source>Close</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.format">
      <source>Export format</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Format d’exportation</translation>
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
      <translation>Destination</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.choose.an.export.destination">
      <source>Choose an export destination…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisir la destination d’exportation…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.browse">
      <source>Browse…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Parcourir…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.selected.layers.only">
      <source>Export selected layers</source>
      <translation>Exporter les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="export.dialog.selected.layers.hint">
      <source>Fit the image to the visible selected layers. Selecting a group includes its children.</source>
      <translation>Ajuste l’image aux calques sélectionnés visibles. Sélectionner un groupe inclut ses calques.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="export.dialog.selected.layers.empty">
      <source>Select layers with visible content to export.</source>
      <translation>Sélectionnez des calques avec du contenu visible à exporter.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="export.dialog.output.size">
      <source>Output size</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dimensions de sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.width">
      <source>Width</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Largeur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.height">
      <source>Height</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Hauteur</translation>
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
      <translation>Saisir une dimension en pixels. Entrée ou quitter le champ pour appliquer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.scale">
      <source>Scale</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.type.a.percentage.and.press.enter.or.leave.the">
      <source>Type a percentage and press Enter or leave the field to apply. Scale both original document dimensions together. Unlock aspect and edit Width/Height for custom proportions.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saisir un pourcentage, puis Entrée ou quitter le champ. Les deux dimensions changent ensemble. Déverrouiller les proportions pour modifier largeur et hauteur séparément.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lock.aspect.ratio">
      <source>Lock aspect ratio</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Verrouiller les proportions</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preserve.the.current.width.to.height.ratio.when.editing">
      <source>Preserve the current width-to-height ratio when editing either dimension</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conserver les proportions lors du changement de dimension</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.format.options">
      <source>Format options</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Options du format</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.compression.effort">
      <source>Compression effort</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effort de compression</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.flatten.transparency.over.a.color">
      <source>Flatten transparency over a color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aplatir la transparence sur une couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.png.background.color">
      <source>PNG background color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de fond du PNG</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossless.rgb.rgba.transparency.is.preserved.unless.flattened.compression">
      <source>Lossless RGB/RGBA · transparency is preserved unless flattened. Compression changes encoding effort and file size, never visual quality.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>RVB/RVBA sans perte · transparence conservée sauf aplatissement. La compression change le temps et la taille, jamais la qualité.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.quality">
      <source>Quality</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Qualité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.jpeg.matte.color">
      <source>JPEG matte color</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur du fond JPEG</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.jpeg.has.no.transparency.the.finished.document.is.flattened">
      <source>JPEG has no transparency. The finished document is flattened over this color. Inspect colored edges at 100%. Quality 91–100 uses 4:4:4 color; lower values use 4:2:0. Maximum quality is still lossy.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>JPEG ne gère pas la transparence : le document est aplati sur cette couleur. Inspectez les bords à 100 %. La qualité 91–100 utilise 4:4:4, les valeurs inférieures 4:2:0. Même la qualité maximale comporte des pertes.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.webp.compression.mode">
      <source>WebP compression mode</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode de compression WebP</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossy">
      <source>Lossy</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Avec perte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossless">
      <source>Lossless</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sans perte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.encoding.effort">
      <source>Encoding effort</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effort d’encodage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.lossless.is.an.explicit.encoding.mode.not.quality.100">
      <source>Lossless is an explicit encoding mode, not Quality 100. Alpha is encoded losslessly. Maximum output: 16383 × 16383 px.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sans perte est un mode distinct, pas la qualité 100. L'alpha est sans perte. Sortie maximale : 16383 × 16383 px.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.enable.preview">
      <source>Enable preview</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activer l’aperçu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.fit">
      <source>Fit</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajuster</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.fit.the.encoded.result.in.the.preview.without.enlarging">
      <source>Fit the encoded result in the preview without enlarging it</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajuster le résultat à l'aperçu sans l'agrandir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.one.output.pixel.per.display.pixel.use.the.scroll">
      <source>One output pixel per display pixel; use the scroll bars to inspect larger images</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Un pixel de sortie par pixel d'affichage ; utiliser le défilement pour les grandes images</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preparing.export.preview">
      <source>Preparing export preview…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de l’aperçu d’exportation…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.reset.settings">
      <source>Reset Settings</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser les réglages</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.restore.original.dimensions.100.aspect.lock.and.default.encoding">
      <source>Restore original dimensions (100%), aspect lock, and default encoding options and background colors. Keep the current format and filename.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir les dimensions (100 %), le verrouillage des proportions et les options et couleurs par défaut. Conserver le format et le nom.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.location">
      <source>Open location</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir l’emplacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.cancel">
      <source>Cancel</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.cancel.this.export.and.keep.the.export.panel.open">
      <source>Cancel this export and keep the export panel open.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler l'exportation en gardant le panneau ouvert.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.preparing.preview">
      <source>Preparing preview…</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de l’aperçu…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.destination">
      <source>Export destination</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Destination d’exportation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.no.current.encoded.preview.is.available">
      <source>No current encoded preview is available.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun aperçu encodé actuel n’est disponible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.1.2.px.actual.encoded.size.3">
      <source>%1 × %2 px · actual encoded size: %3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 × %2 px · taille encodée réelle : %3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.cancelled.you.can.adjust.the.settings.and.try">
      <source>Export cancelled. You can adjust the settings and try again.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exportation annulée. Modifiez les réglages et réessayez.</translation>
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
      <translation>Page %1 sur %2 · %3 × %4 pt · %5 × %6 px%7</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.empty.bounds.canvas.size.blank.page">
      <source> · empty bounds: canvas-size blank page</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> · limites vides : page blanche à la taille du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.exported.1.2.page.s.3">
      <source>Exported %1 · %2 page(s) · %3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 exporté · %2 page(s) · %3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.exported.1.2.3.px.4">
      <source>Exported %1 · %2 × %3 px · %4</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 exporté · %2 × %3 px · %4</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.successfully.exported">
      <source>Successfully exported</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exportation réussie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.close.export.confirmation">
      <source>Close export confirmation</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer la confirmation d’exportation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.1.2.page.s.3">
      <source>%1
%2 page(s) · %3</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1
Pages : %2 · %3</translation>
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
      <translation>Ouvrir un PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.psd">
      <source>Open PSD</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir un PSD</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.open.image">
      <source>Open image</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir une image</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.browse.location">
      <source>Browse location</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Parcourir les dossiers</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="export.dialog.export.succeeded.could.not.open.1">
      <source>Export succeeded. Could not open %1.</source>
      <extracomment>ExportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exportation réussie. Impossible d’ouvrir %1.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FeedbackDialog</name>
    <message id="feedback.dialog.unavailable">
      <source>Unavailable</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Indisponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.1.gib">
      <source>%1 GiB</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 Gio</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.os.1.gpu.2.cpu.3.ram.4">
      <source>OS: %1
GPU: %2
CPU: %3
RAM: %4</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Système : %1
GPU : %2
CPU : %3
RAM : %4</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.submit.feedback.bug.report">
      <source>Submit feedback / bug report</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoyer un commentaire / signaler un bug</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.we.appreciate.your.feedback">
      <source>We appreciate your feedback</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Merci pour vos commentaires</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.share.an.idea.or.tell.us.what.went.wrong">
      <source>Share an idea or tell us what went wrong. For bugs, include the steps and what you expected.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Partagez une idée ou signalez un problème. Pour un bug, précisez les étapes et le résultat attendu.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.category">
      <source>Category</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Catégorie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.bug.report">
      <source>Bug report</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Signalement de problème</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.feature.request">
      <source>Feature request</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Suggestion de fonctionnalité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.improvement">
      <source>Improvement</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Amélioration</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.other">
      <source>Other</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Autre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.feedback.or.bug.report">
      <source>Feedback or bug report</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Commentaires ou signalement de bug</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.describe.your.feedback.here">
      <source>Describe your feedback here…</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décrivez votre remarque ici…</translation>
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
      <translation>E-mail (facultatif, pour le suivi)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.you.example.com">
      <source>you@example.com</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>vous@exemple.com</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.submit.system.info">
      <source>Submit system info</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoyer les informations système</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.system.info.preview">
      <source>System info preview</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu des informations système</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.system.details.are.included.only.if.checked.your.message">
      <source>System details are included only if checked. Your message and optional email are sent to Vulkana; avoid sharing sensitive information.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les détails système ne sont inclus que si vous le choisissez. Votre message et votre adresse facultative sont envoyés à Vulkana ; évitez les informations sensibles.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.cancel">
      <source>Cancel</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.submit">
      <source>Submit</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoyer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.sending">
      <source>Sending…</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoi…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.feedback.is.not.configured.for.this.build">
      <source>Feedback is not configured for this build.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L’envoi de commentaires n’est pas configuré pour cette version.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.thank.you.for.your.feedback">
      <source>Thank you for your feedback!</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Merci pour vos commentaires !</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.your.report.has.been.submitted.thank.you.for.helping">
      <source>Your report has been submitted. Thank you for helping improve Vulkana.</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Votre rapport a été envoyé. Merci de contribuer à améliorer Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.dialog.ok">
      <source>OK</source>
      <extracomment>FeedbackDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>OK</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FeedbackService</name>
    <message id="feedback.service.submission.could.not.be.confirmed.check.your.connection.before">
      <source>Submission could not be confirmed. Check your connection before trying again.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoi non confirmé. Vérifiez votre connexion avant de réessayer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.choose.a.category.and.enter.feedback.up.to.2">
      <source>Choose a category and enter feedback (up to 2,000 characters).</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez une catégorie et saisissez votre message (2 000 caractères maximum).</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.sending.feedback">
      <source>Sending feedback…</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoi des commentaires…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.the.feedback.service.returned.an.unexpected.response.please.try">
      <source>The feedback service returned an unexpected response. Please try again later.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réponse inattendue du service de commentaires. Réessayez plus tard.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.too.many.reports.please.wait.before.trying.again">
      <source>Too many reports. Please wait before trying again.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trop de rapports envoyés. Patientez avant de réessayer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.the.report.was.not.accepted.check.its.contents.and">
      <source>The report was not accepted. Check its contents and try again.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rapport refusé. Vérifiez son contenu et réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.could.not.send.feedback.please.try.again.later">
      <source>Could not send feedback. Please try again later.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'envoyer le commentaire. Réessayez plus tard.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="feedback.service.submission.could.not.be.confirmed.please.try.again.later">
      <source>Submission could not be confirmed. Please try again later.</source>
      <extracomment>FeedbackService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoi non confirmé. Réessayez plus tard.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FiltersPanel</name>
    <message id="filters.panel.hold.for.before">
      <source>Hold for Before</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Maintenir pour voir avant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.bypass.this.layer.s.spatial.filters.on.canvas.only">
      <source>Bypass this layer's spatial filters on canvas only. Color adjustments remain applied. Release to return to After.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer les filtres spatiaux sur le canevas uniquement. Les réglages de couleur restent actifs. Relâcher pour revenir au résultat.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.link.horizontal.vertical">
      <source>Link horizontal / vertical</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lier les axes horizontal et vertical</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.horizontal">
      <source>Horizontal</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Horizontal</translation>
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
      <translation>Vertical</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.smooth.separable.gaussian.radius.3.zero.is.unchanged.amounts">
      <source>Smooth, separable Gaussian. Radius = 3σ; zero is unchanged. Amounts use layer-local pixels, so transforms carry the effect with the layer.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Gaussien lisse et séparable. Rayon = 3σ ; zéro est neutre. Mesures en pixels locaux : les transformations emportent l'effet.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.distance">
      <source>Distance</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Distance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.angle">
      <source>Angle</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Angle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.distance.is.the.full.centered.trail.length.in.local">
      <source>Distance is the full centered trail length in local pixels. 0° runs horizontally; 90° vertically. The layer origin does not move.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La distance est la longueur totale centrée de la traînée, en pixels locaux. 0° horizontal, 90° vertical. L'origine reste fixe.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.radius">
      <source>Radius</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rayon</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.circular.aperture">
      <source>Circular aperture</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Diaphragme circulaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.1.blades">
      <source>%1 blades</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 lamelles</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.aperture.rotation">
      <source>Aperture rotation</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation du diaphragme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.uniform.aperture.shaped.defocus.not.depth.aware.lens.simulation">
      <source>Uniform aperture-shaped defocus, not depth-aware lens simulation. Radius is the aperture's outer radius; polygon rotation is clockwise.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou uniforme en forme de diaphragme, sans profondeur de champ. Rayon extérieur du diaphragme ; rotation horaire du polygone.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.transparent.outside.the.source.captured.masks.restrict.the.result">
      <source>Transparent outside the source. Captured masks restrict the result, not the input neighborhood. Order: adjustments → Gaussian → Motion → Lens → effects → final crop/opacity.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transparent hors source. Les masques capturés limitent le résultat, pas le voisinage. Ordre : réglages → Gaussien → Mouvement → Lentille → effets → recadrage/opacité.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.cancel.processing">
      <source>Cancel processing</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler le traitement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.enabled">
      <source>Enabled</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.reset">
      <source>Reset</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.disable.this.filter.and.reset.its.settings.and.captured">
      <source>Disable this filter and reset its settings and captured selection.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Désactiver ce filtre et réinitialiser ses réglages et sa sélection capturée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.preserve.alpha">
      <source>Preserve Alpha</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préserver la transparence</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.keep.original.transparency.soften.only.color.detail.using.alpha">
      <source>Keep original transparency; soften only color detail using alpha-weighted neighbors. Off allows silhouettes and trails to spread into transparency.</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conserver la transparence ; adoucir uniquement les couleurs avec un voisinage pondéré par l'alpha. Désactiver permet l'étalement dans les zones transparentes.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.whole.layer">
      <source>Whole Layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque entier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.captured.selection">
      <source>Captured Selection</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection mémorisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.capture">
      <source>Capture</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoriser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.show.captured.region">
      <source>Show captured region</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher la zone mémorisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.1.primary.layer">
      <source>%1 · primary layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · calque principal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.select.a.raster.text.or.shape.layer">
      <source>Select a raster, text, or shape layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionnez un calque de pixels, texte ou forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.captured.empty.mask.no.affected.pixels">
      <source>Captured empty mask · no affected pixels</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque capturé vide · aucun pixel affecté</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.captured.mask.follows.this.layer">
      <source>Captured mask · follows this layer</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque capturé · suit ce calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filters.panel.preparing.layer.filters">
      <source>Preparing layer filters…</source>
      <extracomment>FiltersPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation des filtres du calque…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>FontFamilyPicker</name>
    <message id="font.family.picker.no.font.selected.click.back.into.text.to.keep">
      <source>No font selected. Click back into text to keep its existing font.</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucune police choisie. Cliquez dans le texte pour conserver sa police.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="font.family.picker.best.match.1.select.a.result.or.click.back">
      <source>Best match: %1. Select a result or click back into text to apply.</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Meilleure correspondance : %1. Choisissez un résultat ou cliquez dans le texte pour appliquer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="font.family.picker.mixed.fonts">
      <source>Mixed fonts</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Polices multiples</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="font.family.picker.search.fonts.by.name.fragments.in.any.order">
      <source>Search fonts by name fragments in any order.</source>
      <extracomment>FontFamilyPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rechercher une police par fragments de nom, dans n'importe quel ordre.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>LayerListModel</name>
    <message id="layer.list.model.clipping.mask.group.bottommost.child.is.the.base.reorder">
      <source>Clipping mask group · Bottommost child is the base · Reorder to change the base</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe d'écrêtage · L'enfant inférieur est la base · Réordonner pour changer la base</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.content.thumbnail.edit.layer.mask.thumbnail.edit.coverage.white">
      <source>Content thumbnail: edit layer · Mask thumbnail: edit coverage
White reveals · Black hides · Gray is partial · Right-click for mask actions</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vignette du contenu : modifier le calque · Vignette du masque : modifier la couverture
Blanc : visible · Noir : masqué · Gris : partiel · Clic droit : actions du masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.1.2.immediate.items.3">
      <source>%1 · %2 immediate items
%3</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · %2 éléments directs
%3</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.1.f2.to.rename.right.click.for.organization">
      <source>%1
F2 to rename · right-click for organization</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1
F2 : renommer · clic droit : organiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.folder">
      <source>Folder</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dossier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.pass.through.group">
      <source>Pass-through group</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe traversant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.organizes.content.no.opacity.or.transform.drop.inside.to">
      <source>Organizes content; no opacity or transform. Drop inside to reparent.</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Organise le contenu, sans opacité ni transformation. Déposez dedans pour changer de parent.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.move.transform.moves.all.members.including.hidden.layers.ungroup">
      <source>Move/Transform moves all members, including hidden layers. Ungroup keeps editable content.</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacement/Transformation affecte tous les membres, même masqués. Dissocier conserve le contenu modifiable.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.raster.layer">
      <source>Raster layer</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque pixellisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.editable.text.layer">
      <source>Editable text layer</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque de texte modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.model.editable.shape.layer">
      <source>Editable shape layer</source>
      <extracomment>LayerListModel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque de forme modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>LayerListView</name>
    <message id="layer.list.view.layer.name">
      <source>Layer name</source>
      <extracomment>LayerListView presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nom du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.view.enter.to.rename.escape.to.cancel.click.elsewhere.to">
      <source>Enter to rename · Escape to cancel · click elsewhere to confirm</source>
      <extracomment>LayerListView presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Entrée : renommer · Échap : annuler · cliquer ailleurs : confirmer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="layer.list.view.1.selected.items">
      <source>%1 selected items</source>
      <extracomment>LayerListView presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 éléments sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>LocalBlurOptionsPage</name>
    <message id="local.blur.options.page.brush.footprint.diameter.in.document.pixels">
      <source>Brush footprint diameter in document pixels</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Diamètre de l'empreinte en pixels du document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.brush.edge.coverage.independent.of.blur.radius">
      <source>Brush edge coverage; independent of blur radius</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couverture du bord, indépendante du rayon de flou</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.maximum.color.softening.influence.per.stroke.flow.controls.buildup">
      <source>Maximum color-softening influence per stroke; Flow controls buildup. Alpha is preserved.</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Adoucissement maximal des couleurs par trait ; le débit contrôle l'accumulation. L'alpha est préservé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.gaussian.neighborhood.radius.in.document.pixels.independent.of.layer">
      <source>Gaussian neighborhood radius in document pixels, independent of layer scale. Radius = 3σ; zero leaves pixels unchanged.</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rayon du voisinage gaussien en pixels du document, indépendant de l'échelle du calque. Rayon = 3σ ; zéro ne change rien.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.blur.radius">
      <source>Blur Radius</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rayon du flou</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.size">
      <source>Size</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.hardness">
      <source>Hardness</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dureté</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="local.blur.options.page.strength">
      <source>Strength</source>
      <extracomment>LocalBlurOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intensité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindow</name>
    <message id="main.window.invalid.transform.keep.corners.convex.and.away.from.a">
      <source>Invalid transform — keep corners convex and away from a projective horizon</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation invalide — gardez des coins convexes, loin d'un horizon projectif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.invalid.transform.last.valid.position.retained">
      <source>Invalid transform — last valid position retained</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation invalide — dernière position valide conservée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.selection">
      <source>Transform Selection</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.the.selection.boundary.without.changing.layer.pixels">
      <source>Transform the selection boundary without changing layer pixels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer le contour de sélection sans modifier les pixels du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.selected.pixels">
      <source>Transform Selected Pixels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer les pixels sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cut.and.transform.the.selected.raw.pixels.on.the">
      <source>Cut and transform the selected raw pixels on the primary raster layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Découper et transformer les pixels bruts sélectionnés du calque principal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.selected.layers">
      <source>Delete Selected Layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selected.layer.outlines">
      <source>Selected layer outlines</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contours des calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.show.each.selected.layer.s.bounds.in.move.mode">
      <source>Show each selected layer's bounds in Move mode · O</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher les limites des calques sélectionnés en mode Déplacement · O</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.close.document">
      <source>Close Document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer le document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.next.document">
      <source>Next document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Document suivant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.previous.document">
      <source>Previous document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Document précédent</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export">
      <source>Export…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exporter…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.preferences">
      <source>Preferences…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préférences…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.adjustment.layer">
      <source>New Adjustment Layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau calque de réglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.mask">
      <source>Layer Mask</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.snapping">
      <source>Snapping</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Magnétisme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.snap.to">
      <source>Snap To</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aligner sur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas">
      <source>Canvas</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Zone de travail</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layers">
      <source>Layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pixel.preview">
      <source>Pixel Preview</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu des pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.preview.the.native.document.pixels.used.by.lossless.png">
      <source>Preview the native document pixels used by lossless PNG output; source layers remain editable.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Prévisualiser les pixels natifs utilisés pour le PNG sans perte ; les calques restent modifiables.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pixel.preview.shift.p">
      <source>Pixel Preview · Shift+P</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu des pixels · Shift+P</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.exit">
      <source>Exit</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Quitter</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.exit.pixel.preview.shift.p">
      <source>Exit Pixel Preview · Shift+P</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Quitter l’aperçu des pixels · Shift+P</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pixel.preview.unavailable.1.source.layers.are.unchanged">
      <source>Pixel Preview unavailable: %1. Source layers are unchanged.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu des pixels indisponible : %1. Calques source inchangés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.swatches">
      <source>Swatches</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nuancier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters">
      <source>Filters</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Filtres</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.help">
      <source>&amp;Help</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ai&amp;de</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documentation">
      <source>Documentation</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Documentation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documentation.will.be.available.here.in.a.future.update">
      <source>Documentation will be available here in a future update.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La documentation sera disponible ici dans une prochaine mise à jour.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.submit.feedback.bug.report">
      <source>Submit feedback / bug report…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Envoyer un avis / signaler un problème…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.about.vulkana">
      <source>About Vulkana</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>À propos de Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.add.raster.layer">
      <source>Add raster layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter un calque pixellisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.selected.layers.2">
      <source>Delete selected layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.add.layer.mask">
      <source>Add layer mask</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter un masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.effects">
      <source>Layer effects</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effets de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.adjustment.layer.2">
      <source>New adjustment layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau calque de réglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.source.1">
      <source>Source: %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Source : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.alt.click.to.set.a.clone.source">
      <source>Alt-click to set a clone source</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alt+clic pour définir la source du clone</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.alt.click.sets.a.new.source.changing.the.destination">
      <source>
Alt-click sets a new source. Changing the destination keeps this anchor.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
Alt+clic définit une source. Changer la cible conserve ce point.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.the.source.layer.then.alt.click.a.source">
      <source>Select the source layer, then Alt-click a source point on the canvas.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez le calque source, puis Alt+clic sur un point du canevas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.automatic.source">
      <source>Spot Heal · automatic source</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée · source automatique</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.mark.a.blemish.or.scratch.and.release.to.repair">
      <source>Mark a blemish or scratch and release to repair. No source anchor needed. Escape cancels.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Marquez le défaut puis relâchez pour réparer, sans point source. Échap annule.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.strength">
      <source>Strength: </source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intensité : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.opacity">
      <source>Opacity: </source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité: </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.undo.selected.pixel.transform">
      <source>Undo selected-pixel transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler la transformation des pixels sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.undo.selection.transform">
      <source>Undo selection transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler la transformation de sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.redo.selected.pixel.transform">
      <source>Redo selected-pixel transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir la transformation des pixels sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.redo.selection.transform">
      <source>Redo selection transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir la transformation de sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.convert.to.ordinary.group">
      <source>Convert to Ordinary Group</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Convertir en groupe ordinaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.convert.to.clipping.mask.group">
      <source>Convert to Clipping Mask Group</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Convertir en groupe d’écrêtage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.add.to.clipping.mask.group">
      <source>Add to Clipping Mask Group</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter au groupe d’écrêtage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.editing.mask.white.reveals.black.hides">
      <source>  ·  Editing MASK — white reveals / black hides</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>  ·  Modification du MASQUE — blanc visible / noir masqué</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.use.brush.eraser.or.fill.on.a.layer.mask">
      <source>Use Brush, Eraser or Fill on a layer mask. Click the content thumbnail for other pixel tools.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Utilisez Pinceau, Gomme ou Remplissage sur un masque. Cliquez sur le contenu pour les autres outils.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.layer">
      <source>Transform layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.ctrl.t.enter.applies.escape.cancels">
      <source>Transform · Ctrl+T · Enter applies · Escape cancels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation · Ctrl+T · Entrée applique · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.decrease.brush.size">
      <source>Decrease brush size</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réduire la taille du pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.increase.brush.size">
      <source>Increase brush size</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Agrandir le pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.document">
      <source>&amp;New Document…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Nouveau document…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.open">
      <source>&amp;Open…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Ouvrir…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.save">
      <source>&amp;Save</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Enregistrer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.save.as">
      <source>Save &amp;As…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer &amp;sous…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.again">
      <source>Export Again…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exporter à nouveau…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.reuse.the.last.successful.export.settings.always.confirm.before">
      <source>Reuse the last successful export settings; always confirm before replacing an existing image.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réutiliser les réglages de la dernière exportation réussie ; confirmer tout remplacement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.open.recent">
      <source>Open &amp;Recent</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fichiers &amp;récents</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.import.as.layer">
      <source>Import as Layer…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer comme calque…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.quit">
      <source>Quit</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Quitter</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.paste.image.as.layer">
      <source>Paste Image as Layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Coller l’image comme calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.raster.layer">
      <source>New Raster Layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau calque pixellisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.change.canvas.size">
      <source>Change Canvas Size…</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier la taille de la zone de travail…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.rulers">
      <source>Rulers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règles</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.horizontal.ruler">
      <source>Horizontal ruler</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle horizontale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vertical.ruler">
      <source>Vertical ruler</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle verticale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fit.canvas">
      <source>Fit Canvas</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajuster à la fenêtre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.panels">
      <source>Panels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Panneaux</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color">
      <source>Color</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.properties">
      <source>Properties</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Propriétés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments">
      <source>Adjustments</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglages</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.tool.rail.position">
      <source>Tool Rail Position</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Position de la barre d’outils</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.shift.r.hold.r.for.temporary.measurement">
      <source>Measure (Shift+R) · Hold R for temporary measurement</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mesure (Maj+R) · Maintenir R pour mesurer temporairement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.switch.active.color">
      <source>Switch active color</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Changer la couleur active</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blend.mode">
      <source>Blend Mode</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode de fusion</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.how.the.active.layer.blends.with.visible.layers.underneath">
      <source>How the active layer blends with visible layers underneath</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusion du calque actif avec les calques visibles en dessous</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.opacity">
      <source>Layer opacity</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.opacity.drag.type.a.number.or.use.the">
      <source>Layer opacity — drag, type a number, or use the arrows</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité du calque — glisser, saisir une valeur ou utiliser les flèches</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.new.folder.organizes.layers.without.changing.compositing">
      <source>New folder · organizes layers without changing compositing</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau dossier · organiser les calques sans changer leur composition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pass.through">
      <source>Pass Through</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transfert</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.no.document">
      <source>No document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.file">
      <source>&amp;File</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Fichier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.edit">
      <source>&amp;Edit</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Édition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layers.2">
      <source>&amp;Layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select">
      <source>&amp;Select</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.image">
      <source>&amp;Image</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Image</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.view">
      <source>&amp;View</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>&amp;Affichage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.drag.to.dock.the.tool.rail">
      <source>Drag to dock the tool rail</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Faites glisser pour ancrer la barre d’outils</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.actual.vulkan.canvas.submissions.over.the.last.sample.window">
      <source>Actual Vulkan canvas submissions over the last sample window. The demand-driven canvas should read 0 FPS while idle.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Soumissions réelles au canevas Vulkan sur la dernière période. Au repos, le rendu à la demande doit afficher 0 FPS.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas.frame.rate">
      <source>Canvas frame rate</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fréquence d’affichage du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.fps">
      <source>%1 FPS</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 i/s</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="files.filter.all"><source>All files (*)</source><translation>Tous les fichiers (*)</translation></message>
    <message id="main.window.images.and.pdf.1.all.files">
      <source>Images and PDF (%1);;All files (*)</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Images et PDF (%1);;Tous les fichiers (*)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.local.blur">
      <source>Local Blur</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.by.color">
      <source>Select by Color</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.select">
      <source>Smart Select</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.crop">
      <source>Layer Crop</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Recadrage du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vulkana.image.editor">
      <source>Vulkana Image Editor</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vulkana Image Editor</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.group.selected.ungroup.or.explicitly.select.a.child.to">
      <source>Group selected · Ungroup or explicitly select a child to edit its text.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe sélectionné · Dissociez-le ou choisissez un enfant pour modifier son texte.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.organize.layers">
      <source>Organize layers</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Organiser les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.cancelled">
      <source>Smart selection cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente annulée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.cancelled">
      <source>Color selection cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur annulée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.layer">
      <source>Delete layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.horizontal.position">
      <source>Horizontal position</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Position horizontale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vertical.position">
      <source>Vertical position</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Position verticale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.inside.right.panels">
      <source>Inside Right Panels</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dans les panneaux de droite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.edit.text">
      <source>Edit text</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier le texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.edit.the.selected.text.layer.including.an.empty.layer">
      <source>Edit the selected text layer, including an empty layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier le calque de texte sélectionné, même vide</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.erase.mode">
      <source>Erase mode</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode gomme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.open.document">
      <source>Open document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir un document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.vulkana.project.vulkana">
      <source>Vulkana project (*.vulkana)</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Projet Vulkana (*.vulkana)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.create.document">
      <source>Unable to create document</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Création du document impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas.size.unchanged">
      <source>Canvas size unchanged</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille du canevas inchangée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.canvas.changed.from.1.2.to.3.4.px">
      <source>Canvas changed from %1 × %2 to %3 × %4 px</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Canevas redimensionné de %1 × %2 à %3 × %4 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.change.canvas.size">
      <source>Unable to change canvas size</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Redimensionnement du canevas impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.import.image.as.layer">
      <source>Import image as layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer une image comme calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.import.image">
      <source>Unable to import image</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importation de l’image impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.the.image.could.not.be.added.to.the.current">
      <source>The image could not be added to the current document.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L’image n’a pas pu être ajoutée au document actuel.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.imported.1.as.a.new.layer">
      <source>Imported %1 as a new layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 importé comme nouveau calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pasted.image.as.a.new.layer">
      <source>Pasted image as a new layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Image collée comme nouveau calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.add.layer">
      <source>Unable to add layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajout de calque impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.tool">
      <source>%1 tool</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Outil %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.undo.1">
      <source>Undo %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.redo.1">
      <source>Redo %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.selection.2">
      <source>Transform selection</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.delete.selected.layers.1">
      <source>Delete selected layers · %1</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les calques sélectionnés · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.a.document.must.keep.at.least.one.layer">
      <source>A document must keep at least one layer</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Un document doit conserver au moins un calque</translation>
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
      <translation>  ·  Sélection vide — édition bloquée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.1.2.px">
      <source>  ·  Selection %1 × %2 px</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>  ·  Sélection %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.a.raster.layer.before.painting">
      <source>Select a raster layer before painting</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionnez un calque pixellisé avant de peindre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.stroke.cancelled.too.many.source.pixels.at.this.layer">
      <source>Stroke cancelled: too many source pixels at this layer scale. Reduce brush size or enlarge the layer.</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait annulé : trop de pixels à cette échelle. Réduisez le pinceau ou agrandissez le calque.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.unable.to.begin.brush.stroke">
      <source>Unable to begin brush stroke</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Démarrage du trait impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.1.stroke.2.dabs.3.dirty.batches">
      <source>%1 stroke · %2 dabs · %3 dirty batches</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait %1 · %2 touches · %3 lots modifiés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.eraser.stroke.cancelled">
      <source>Eraser stroke cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait de gomme annulé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.brush.stroke.cancelled">
      <source>Brush stroke cancelled</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait de pinceau annulé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.brush.size.1.px">
      <source>Brush size: %1 px</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille du pinceau : %1 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.move">
      <source>Move</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform">
      <source>Transform</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.brush">
      <source>Brush</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.text">
      <source>Text</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.select.2">
      <source>Select</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso">
      <source>Lasso</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lasso</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning">
      <source>Cloning</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Duplication</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.eraser">
      <source>Eraser</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Gomme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill">
      <source>Fill</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fond</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.eyedropper">
      <source>Eyedropper</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pipette</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape">
      <source>Shape</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure">
      <source>Measure</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mesure</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.right">
      <source>Right</source>
      <translation>Droite</translation>
    </message>
    <message id="main.window.left">
      <source>Left</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Gauche</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.top">
      <source>Top</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Haut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.bottom">
      <source>Bottom</source>
      <extracomment>MainWindow presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Bas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowBlur</name>
    <message id="main.window.blur.local.blur">
      <source>Local Blur</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.edits.raster.source.colors.select.a.raster">
      <source>Local Blur edits raster source colors. Select a raster layer first.</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le Flou local modifie les couleurs source. Sélectionnez un calque pixellisé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.preparing.original.source.and.neighborhood">
      <source>Local Blur · preparing original source and neighborhood…</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local · préparation de la source et du voisinage…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.unable.to.start.local.blur.at.this.target.scale">
      <source>Unable to start Local Blur at this target scale.</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de démarrer le Flou local à cette échelle.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.source.colors.alpha.preserved.escape.cancels">
      <source>Local Blur · source colors, alpha preserved · Escape cancels</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local · couleurs source, alpha préservé · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.cancelled">
      <source>Local Blur cancelled</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local annulé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.no.changed.pixels">
      <source>Local Blur · no changed pixels</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local · aucun pixel modifié</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.blur.local.blur.applied">
      <source>Local Blur applied</source>
      <extracomment>MainWindowBlur presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local appliqué</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowCloning</name>
    <message id="main.window.cloning.cloning">
      <source>Cloning</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Duplication</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.alt.click.inside.the.canvas.with.a.source.layer">
      <source>Alt-click inside the canvas with a source layer selected.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alt+clic dans le canevas avec un calque source sélectionné.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.alt.click.within.the.visible.bounds.of.the.selected">
      <source>Alt-click within the visible bounds of the selected source layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Alt+clic dans les limites visibles du calque source.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.set.a.cloning.source.first.alt.click.on.the">
      <source>Set a cloning source first: Alt-click on the selected source layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Définissez la source : Alt+clic sur le calque source sélectionné.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.cloning.writes.to.raster.layers.select.or.create.a">
      <source>Cloning writes to raster layers. Select or create a raster retouch layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La duplication modifie des pixels. Sélectionnez ou créez un calque pixellisé de retouche.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.preparing.immutable.clone.reference.escape.cancels">
      <source>Preparing immutable clone reference… · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de la référence de duplication… · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.clone.stroke.cancelled">
      <source>Clone stroke cancelled</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait de clonage annulé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.unable.to.start.clone.stroke.at.this.target.scale">
      <source>Unable to start clone stroke at this target scale.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de commencer le trait de duplication à cette échelle.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.destination.effects.will.be.applied.again.for.matching.appearance">
      <source>Destination effects will be applied again. For matching appearance use a Normal, 100%, unadjusted retouch layer.</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les effets cibles seront réappliqués. Pour préserver l'aspect, utilisez un calque Normal à 100 %, sans réglages.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.healing.region.release.to.reconstruct.escape.cancels">
      <source>Healing region · release to reconstruct · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Zone de correction · relâcher pour reconstruire · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.clone.stamp.escape.cancels">
      <source>Clone stamp · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tampon de duplication · Échap pour annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.reconstructing.heal.escape.cancels">
      <source>Reconstructing Heal… · Escape cancels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calcul de la correction… · Échap pour annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.clone.stroke.no.changed.pixels">
      <source>Clone stroke · no changed pixels</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait de clonage · aucun pixel modifié</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.1.stroke.2.ms">
      <source>%1 stroke · %2 ms</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tracé %1 · %2 ms</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.heal">
      <source>Heal</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Corriger</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.cloning.stamp">
      <source>Stamp</source>
      <extracomment>MainWindowCloning presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tampon</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowColorSelection</name>
    <message id="main.window.color.selection.fuzziness">
      <source>Fuzziness</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tolérance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.fuzziness.2">
      <source>Fuzziness: </source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tolérance : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.color.alpha.distance.0.closest.match.255.all.eligible">
      <source>Color/alpha distance · 0 closest match, 255 all eligible colors. Transparent/nontransparent pixels never cross-match.</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Distance couleur/alpha · 0 : plus proche, 255 : toutes les couleurs admises. Pixels transparents et opaques restent distincts.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.sampled.reference.only.does.not.change.either.painting.color">
      <source>Sampled reference only — does not change either painting color</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Référence échantillonnée uniquement — ne change pas les couleurs de peinture</translation>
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
      <translation>{{ToolAction_colorselect}} · Sélection par couleur ; clic : prélever (même dans une sélection)
Maj : ajouter ; Alt : soustraire ; Maj+Alt : intersection (fixé au clic)
Échap : annuler le travail en cours
{{SelectAllAction}} / {{DeselectAction}} · Tout sélectionner / désélectionner
{{InvertSelectionAction}} · Inverser ; {{LayerTransformAction}} · Transformer la sélection
{{LayerViaCopyAction}} · Copier les pixels sélectionnés vers un calque
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir

Visible fusionné utilise le document visible. Calque actif ignore son opacité et sa visibilité ; prélevez dans ses limites. Les échantillons transparents ne correspondent qu'aux pixels transparents. Une tolérance élevée inclut des couleurs moins proches et affine le dernier échantillon. Après un changement de source ou de sélection, cliquez à nouveau.

{{PanCanvasAction}} + glisser gauche / glisser milieu · Panoramique ; molette · Zoom</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques visibles fusionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.match.the.active.raster.text.or.shape.image.ignoring">
      <source>Match the active raster, text or shape image, ignoring layer visibility/opacity</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échantillonner le calque actif (pixels, texte ou forme), sans sa visibilité ni son opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.match.the.visible.composited.document.including.hierarchy.and.layer">
      <source>Match the visible composited document, including hierarchy and layer opacity</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échantillonner le document visible, avec hiérarchie et opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.select.by.color">
      <source>Select by Color</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.click.a.color.to.select.matching.document.pixels.everywhere">
      <source>Click a color to select matching document pixels everywhere, including disconnected areas.</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cliquez une couleur pour sélectionner les pixels correspondants, même dans des zones séparées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.sampling.document.colors.escape.cancels">
      <source>Sampling document colors… · Escape cancels</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échantillonnage des couleurs… · Échap pour annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.refining.color.selection.escape.cancels">
      <source>Refining color selection… · Escape cancels</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Affinage de la sélection par couleur… · Échap pour annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.color.selection.applied">
      <source>Color selection applied</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur appliquée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.selection.unchanged">
      <source>Selection unchanged</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection inchangée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.color.selection.select.by.color.1">
      <source>Select by Color: %1</source>
      <extracomment>MainWindowColorSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowDocuments</name>
    <message id="main.window.documents.open.an.image.or.start.a.new.canvas">
      <source>Open an image or start a new canvas</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir une image ou créer un canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="document.tabs.open.folder">
      <source>Open Containing Folder</source>
      <translation>Ouvrir le dossier contenant le fichier</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="document.tabs.duplicate">
      <source>Duplicate</source>
      <translation>Dupliquer</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="document.tabs.folder.failed">
      <source>Could not open folder %1.</source>
      <translation>Impossible d’ouvrir le dossier %1.</translation>
      <translatorcomment>AI-assisted draft; native-speaker review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.new.canvas">
      <source>New Canvas</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouvelle zone de travail</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.open.document">
      <source>Open Document…</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir un document…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.unable.to.copy.layers.1">
      <source>Unable to copy layers: %1</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Copie des calques impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.documents.unsaved.document">
      <source>Unsaved document</source>
      <extracomment>MainWindowDocuments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Document non enregistré</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowEffects</name>
    <message id="main.window.effects.effects.preview.failed.1">
      <source>Effects preview failed: %1</source>
      <extracomment>MainWindowEffects presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de l’aperçu des effets : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.effects.could.not.finish.effects.1">
      <source>Could not finish effects: %1</source>
      <extracomment>MainWindowEffects presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation des effets impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.effects.effect.color">
      <source>Effect color</source>
      <extracomment>MainWindowEffects presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de l’effet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowExport</name>
    <message id="main.window.export.match.image.extension">
      <source>Match image extension?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Adapter l’extension de l’image ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.the.selected.encoding.is.1.use.the.matching.filename">
      <source>The selected encoding is %1. Use the matching filename %2?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le format choisi est %1. Utiliser le nom de fichier correspondant %2 ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.choose.a.different.destination.the.imported.source.pdf.is">
      <source>Choose a different destination; the imported source PDF is never overwritten.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez une autre destination : le PDF source importé ne peut pas être écrasé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.replace.source.psd">
      <source>Replace source PSD?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer le PSD source ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.this.is.the.imported.source.psd.vulkana.exports.its">
      <source>This is the imported source PSD. Vulkana exports its supported subset, not a lossless PSD round-trip. Replace the original?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>C'est le PSD source importé. Vulkana n'exporte que les fonctions prises en charge, sans garantir un aller-retour sans perte. Remplacer l'original ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.replace.exported.image">
      <source>Replace exported image?</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer l’image exportée ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.replace.1.the.existing.file.remains.intact.unless.export">
      <source>Replace %1? The existing file remains intact unless export finishes successfully.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer %1 ? Le fichier existant reste intact si l'exportation n'aboutit pas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.preparing.export">
      <source>Preparing export…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de l’exportation…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.rendering.document">
      <source>Rendering document…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rendu du document…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.encoding.1.and.decoding.preview">
      <source>Encoding %1 and decoding preview…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Encodage de %1 et décodage de l’aperçu…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing.psd">
      <source>Writing PSD…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Écriture du PSD…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.preparing.psd.export.review">
      <source>Preparing PSD export review…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de la vérification PSD…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.exporting.psd.layer.1.of.2">
      <source>Exporting PSD · layer %1 of %2…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exportation PSD · calque %1 sur %2…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing.pdf">
      <source>Writing PDF…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Écriture du PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.preparing.pdf.page.preview">
      <source>Preparing PDF page preview…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de l’aperçu PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.1.pdf.page.2.of.3">
      <source>%1 PDF · page %2 of %3…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PDF %1 · page %2 sur %3…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing">
      <source>Writing</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Écriture</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.rendering">
      <source>Rendering</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rendu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.writing.image">
      <source>Writing image…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Écriture de l’image…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.pdf.export">
      <source>Cancelling PDF export…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annulation de l’exportation PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.psd.export">
      <source>Cancelling PSD export…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annulation de l’exportation PSD…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.encoding">
      <source>Cancelling encoding…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annulation de l’encodage…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.cancelling.write">
      <source>Cancelling write…</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annulation de l’écriture…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.finish.or.cancel.the.current.selection.shape.interaction.before">
      <source>Finish or cancel the current selection/shape interaction before exporting.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Terminez ou annulez l'opération de sélection ou de forme avant d'exporter.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.export.an.image.first.to.establish.export.again.settings">
      <source>Export an image first to establish Export Again settings.</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exportez d'abord une image pour définir les réglages de réexportation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.exported.1.2.bytes">
      <source>Exported %1 · %2 bytes</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 exporté · %2 octets</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.export.exported.1.2.3.px.4.bytes">
      <source>Exported %1 · %2 × %3 px · %4 bytes</source>
      <extracomment>MainWindowExport presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 exporté · %2 × %3 px · %4 octets</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowFiles</name>
    <message id="main.window.files.the.updated.appimage.is.unavailable.check.its.location.and">
      <source>The updated AppImage is unavailable. Check its location and permissions.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le fichier AppImage mis à jour est introuvable. Vérifiez son emplacement et ses droits.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.failed.to.restart.vulkana.your.open.documents.are.still">
      <source>Failed to restart Vulkana. Your open documents are still available.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec du redémarrage de Vulkana. Vos documents restent ouverts.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.finish.or.cancel.spot.heal.before.saving">
      <source>Finish or cancel Spot Heal before saving.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Terminez ou annulez la correction avant d’enregistrer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.that.project.is.already.open.in.another.tab.choose">
      <source>That project is already open in another tab. Choose a different Save As destination.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ce projet est déjà ouvert dans un autre onglet. Choisissez une autre destination.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.open">
      <source>Open</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.remove.from.recent.files">
      <source>Remove from recent files</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Retirer des fichiers récents</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.no.recent.files">
      <source>No recent files</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun fichier récent</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.clear.recent.files">
      <source>Clear recent files</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effacer les fichiers récents</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.projects.images.pdf.and.psd.vulkana.pdf.pdf.psd">
      <source>Projects, images, PDF and PSD (*.vulkana *.pdf *.PDF *.psd *.PSD *.psb *.PSB %1);;Vulkana project (*.vulkana);;PDF (*.pdf *.PDF);;PSD (*.psd *.PSD *.psb *.PSB);;Images (%1)</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Projets, images, PDF et PSD (*.vulkana *.pdf *.PDF *.psd *.PSD *.psb *.PSB %1);;Projet Vulkana (*.vulkana);;PDF (*.pdf *.PDF);;PSD (*.psd *.PSD *.psb *.PSB);;Images (%1)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.document.operation.failed">
      <source>Document operation failed</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de l’opération sur le document</translation>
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
      <translation>Terminez le trait, le remplissage ou le déplacement avant de continuer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.unable.to.finish.transform.history.your.edits.are.retained">
      <source>Unable to finish transform history. Your edits are retained; retry or cancel the transform explicitly.</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de finaliser l'historique de transformation. Vos modifications sont conservées ; réessayez ou annulez la transformation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.cannot.finish.the.current.edit.1">
      <source>Cannot finish the current edit: %1</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation de la modification impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.save.changes">
      <source>Save changes?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer les modifications ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.save.changes.to.1.before.continuing">
      <source>Save changes to %1 before continuing?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer les modifications de %1 avant de continuer ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.save.vulkana.project">
      <source>Save Vulkana project</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer un projet Vulkana</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.vulkana.project.vulkana">
      <source>Vulkana project (*.vulkana)</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Projet Vulkana (*.vulkana)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.replace.project">
      <source>Replace project?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer le projet ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.replace.1">
      <source>Replace %1?</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer %1 ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.saving.and.verifying.project">
      <source>Saving and verifying project…</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrement et vérification du projet…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.could.not.save.1.the.previous.file.was.not">
      <source>Could not save %1. The previous file was not replaced.
%2</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'enregistrer %1. Le fichier précédent n'a pas été remplacé.
%2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.saved.1">
      <source>Saved %1</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 enregistré</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.opening.project">
      <source>Opening project…</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouverture du projet…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.could.not.open.1.the.current.document.was.kept">
      <source>Could not open %1. The current document was kept.
%2</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'ouvrir %1. Le document actuel a été conservé.
%2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.opened.1">
      <source>Opened %1</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 ouvert</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.files.project.font.substitutions">
      <source>Project font substitutions</source>
      <extracomment>MainWindowFiles presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Polices de remplacement du projet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowFill</name>
    <message id="main.window.fill.fill.mode">
      <source>Fill mode</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode de remplissage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill.opacity.combined.once.with.color.alpha.and.selection">
      <source>Fill opacity, combined once with color alpha and selection coverage</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité du remplissage, combinée une seule fois à l'alpha et à la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.maximum.seed.relative.premultiplied.rgba.difference.0.exact.255">
      <source>Maximum seed-relative premultiplied RGBA difference · 0 exact · 255 all colors</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Écart RVBA prémultiplié maximal depuis le point initial · 0 exact · 255 toutes les couleurs</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.updating.pixels">
      <source>Updating pixels…</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mise à jour des pixels…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill.with.background">
      <source>Fill with Background</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplir avec l’arrière-plan</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill.with.foreground">
      <source>Fill with Foreground</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplir avec le premier plan</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.selection.layer.click.to.fill.all.selected.coverage.or">
      <source>Selection / Layer — click to fill all selected coverage, or the layer inside the canvas</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection / Calque — cliquer pour remplir la sélection ou le calque dans le canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.contiguous.click.to.fill.a.connected.region.on.the">
      <source>Contiguous — click to fill a connected region on the active layer</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contigu — cliquer pour remplir une zone connectée du calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques visibles fusionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.active.layer.sample.its.pixels.without.visibility.or.layer">
      <source>Active Layer — sample its pixels without visibility or layer opacity</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif — échantillonner sans sa visibilité ni son opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.merged.visible.sample.the.visible.composited.document">
      <source>Merged Visible — sample the visible composited document</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Visible fusionné — échantillonner le document visible composé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.cancel.fill.and.restore.original.pixels.escape">
      <source>Cancel fill and restore original pixels · Escape</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler le remplissage et rétablir les pixels · Échap</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.1.failed.2">
      <source>%1 failed: %2</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de %1 : %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.1.applied">
      <source>%1 applied</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 appliqué</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.1.made.no.changes">
      <source>%1 made no changes</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 : aucune modification</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.pixel.edit.cancelled">
      <source>Pixel edit cancelled</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modification des pixels annulée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.cancel">
      <source>Cancel</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.fill">
      <source>Fill</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fond</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.eyedropper">
      <source>Eyedropper</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pipette</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.opacity">
      <source>Opacity</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.tolerance">
      <source>Tolerance</source>
      <extracomment>MainWindowFill presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tolérance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowFilters</name>
    <message id="main.window.filters.could.not.begin.filter.1">
      <source>Could not begin filter: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Démarrage du filtre impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.filter.preview.failed.1">
      <source>Filter preview failed: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de l’aperçu du filtre : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.could.not.record.the.filter.preview.retained.retry.or">
      <source>Could not record the filter. Preview retained; retry or Escape to cancel.</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'enregistrer le filtre. Aperçu conservé ; réessayez ou appuyez sur Échap pour annuler.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.could.not.finish.filter.1">
      <source>Could not finish filter: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation du filtre impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.could.not.capture.filter.mask.1">
      <source>Could not capture filter mask: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Capture du masque de filtre impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.filtering.1">
      <source>Filtering %1…</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Filtrage de %1…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.filters.filter.preparation.failed.1">
      <source>Filter preparation failed: %1</source>
      <extracomment>MainWindowFilters presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de préparation du filtre : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowLayerMasks</name>
    <message id="main.window.layer.masks.add.layer.mask">
      <source>Add Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter un masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.add.mask.from.selection">
      <source>Add Mask from Selection</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter un masque depuis la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.delete.layer.mask">
      <source>Delete Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.disable.layer.mask">
      <source>Disable Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Désactiver le masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.apply.layer.mask">
      <source>Apply Layer Mask…</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer le masque de calque…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.add.mask.to.selection">
      <source>Add Mask to Selection</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter le masque à la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.invert.layer.mask">
      <source>Invert Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Inverser le masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.enable.layer.mask">
      <source>Enable Layer Mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activer le masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.editing.layer.mask.white.reveals.black.hides.brush.eraser">
      <source>Editing layer mask · White reveals, black hides · Brush, Eraser and Fill</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modification du masque · Blanc visible, noir masqué · Pinceau, Gomme et Remplissage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.editing.layer.content">
      <source>Editing layer content</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modification du contenu du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.layer.mask.active.white.reveals.black.hides.click.the">
      <source>Layer mask active · White reveals, black hides · Click the content thumbnail to edit the layer</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque actif · Blanc visible, noir masqué · Cliquez sur le contenu pour modifier le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.apply.layer.mask.2">
      <source>Apply layer mask</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer le masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.commit.this.layer.s.masked.appearance.to.raster.pixels">
      <source>Commit this layer’s masked appearance to raster pixels, including its transforms and effects? Text and shapes will become pixels. Layer opacity and blend mode are retained. Undo restores the editable original.</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixelliser l'aspect masqué du calque, transformations et effets inclus ? Texte et formes deviendront des pixels. Opacité et mode de fusion seront conservés. Annuler rétablit l'original modifiable.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.masks.selection.exceeds.64.megapixels">
      <source>Selection exceeds 64 megapixels</source>
      <extracomment>MainWindowLayerMasks presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La sélection dépasse 64 mégapixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowLayerOrganization</name>
    <message id="main.window.layer.organization.new.folder">
      <source>New Folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau dossier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.group.selected.items">
      <source>Group Selected Items</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Grouper les éléments sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.clipping.mask.group">
      <source>Add to Clipping Mask Group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter au groupe d’écrêtage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.ungroup">
      <source>Ungroup</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dissocier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merge.layers">
      <source>Merge Layers…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusionner les calques…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.bake.selected.content.together.over.transparency.unselected.backdrop.layers">
      <source>Bake selected content together over transparency; unselected backdrop layers are not included.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusionner le contenu sélectionné sur fond transparent, sans les calques non sélectionnés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rasterize.layer">
      <source>Rasterize Layer</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixelliser le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.commit.selected.layers.to.native.document.pixels.separately.retaining">
      <source>Commit selected layers to native document pixels separately, retaining their opacity and blend modes.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixelliser séparément les calques sélectionnés à la résolution du document, en conservant opacité et fusion.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.duplicate.selected.layers">
      <source>Duplicate Selected Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dupliquer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rename">
      <source>Rename</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Renommer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.hide.selected">
      <source>Hide Selected</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.reveal.selected">
      <source>Reveal Selected</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.isolate.selected">
      <source>Isolate Selected</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Isoler la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.show.all.layers">
      <source>Show All Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher tous les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.could.not.change.layer.visibility.1">
      <source>Could not change layer visibility: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modification de visibilité impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.layers.updated.but.display.refresh.failed.1">
      <source>Layers updated, but display refresh failed: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques mis à jour, mais échec de l'affichage : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.layer.organization.failed.document.unchanged.1">
      <source>Layer organization failed; document unchanged: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec d'organisation des calques ; document inchangé : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.new.folder.2">
      <source>New folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau dossier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.new.folder">
      <source>Add to new folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter à un nouveau dossier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.group.requires.consecutive.items.in.the.same.folder.reorder">
      <source>Group requires consecutive items in the same folder. Reorder or reparent them first.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le groupe nécessite des éléments consécutifs dans le même dossier. Réordonnez-les ou déplacez-les d'abord.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.group.layers">
      <source>Group layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Grouper les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.release.clipping">
      <source>Release clipping</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Libérer l’écrêtage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.convert.to.clipping.mask.group">
      <source>Convert to clipping mask group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Convertir en groupe d’écrêtage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.clipping.mask.group.2">
      <source>Add to clipping mask group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter au groupe d’écrêtage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.remove.folder.keep.contents">
      <source>Remove folder, keep contents</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le dossier, garder le contenu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.could.not.duplicate.layers.1">
      <source>Could not duplicate layers: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Duplication des calques impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.a.document.must.keep.at.least.one.content.layer">
      <source>A document must keep at least one content layer.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le document doit conserver au moins un calque de contenu.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.selected.items">
      <source>Delete selected items?</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les éléments sélectionnés ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.the.selected.containers.and.layers.including.their.contents">
      <source>Delete the selected containers and layers, including their contents? This can be undone.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les conteneurs et calques sélectionnés, avec leur contenu ? Cette action est annulable.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.selected.layers">
      <source>Delete selected layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.contents">
      <source>Delete contents?</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le contenu ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.this.container.and.its.1.content.layers.this">
      <source>Delete this container and its %1 content layers? This can be undone.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer ce conteneur et ses %1 calques ? Cette action est annulable.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.container.and.contents">
      <source>Delete container and contents</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le conteneur et son contenu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.layer">
      <source>Delete layer</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.adjustment.scope">
      <source>Adjustment Scope</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Portée du réglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.all.below">
      <source>All Below</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tous les calques inférieurs</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.this.group">
      <source>This Group</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ce groupe</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.add.to.new.folder.2">
      <source>Add to New Folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter à un nouveau dossier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.color.label">
      <source>Color label</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Étiquette de couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.none">
      <source>None</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.red">
      <source>Red</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rouge</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.orange">
      <source>Orange</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Orange</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.yellow">
      <source>Yellow</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Jaune</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.green">
      <source>Green</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vert</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.blue">
      <source>Blue</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Bleu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.purple">
      <source>Purple</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Violet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.select.immediate.layers">
      <source>Select Immediate Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionner les calques directs</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.select.all.descendant.layers">
      <source>Select All Descendant Layers</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionner tous les calques descendants</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.remove.empty.folder">
      <source>Remove empty folder</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le dossier vide</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.delete.container.and.contents.2">
      <source>Delete container and contents…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le conteneur et son contenu…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.select.at.least.two.layers.or.one.folder.or">
      <source>Select at least two layers, or one folder or group, to merge.</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionnez au moins deux calques, un dossier ou un groupe à fusionner.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merge.discards.hidden.content">
      <source>Merge discards hidden content</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La fusion supprime le contenu masqué</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.1.hidden.layers.will.be.discarded.by.this.merge">
      <source>%1 hidden layers will be discarded by this merge. Undo can restore them, but saved merge results are rasterized. Continue?</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cette fusion supprimera %1 calques masqués. Annuler pourra les rétablir, mais le résultat enregistré sera pixellisé. Continuer ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merging.authoritative.layer.content">
      <source>Merging authoritative layer content…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusion du contenu original des calques…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.cancel">
      <source>Cancel</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.merge.failed.1">
      <source>Merge failed: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de la fusion : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rasterizing.authoritative.layer.content">
      <source>Rasterizing authoritative layer content…</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixellisation du contenu original du calque…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.layer.organization.rasterize.failed.1">
      <source>Rasterize failed: %1</source>
      <extracomment>MainWindowLayerOrganization presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de la pixellisation : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowMeasure</name>
    <message id="main.window.measure.bounds.w.h">
      <source>Bounds W × H: —</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dimensions L × H : —</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.document.aligned.bounds.of.selected.layers.groups.including.hidden">
      <source>Document-aligned bounds of selected layers/groups, including hidden members. Not local geometry dimensions.</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Limites alignées sur le document des calques/groupes sélectionnés, éléments masqués inclus. Pas les dimensions locales.</translation>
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
      <translation>{{ToolAction_measure}} · Mesurer ; maintenir {{TemporaryMeasureAction}} · Mesure temporaire
Relâcher {{TemporaryMeasureAction}} · Revenir à l'outil (annule le glissement inachevé)
Maj · Contraindre aux directions de 45°
Échap / clic droit · Effacer la mesure

Angle horaire depuis la droite ; un point n'a pas d'angle. L × H indique les limites alignées des calques sélectionnés. Préférences → Général active ΔX/ΔY.

Affichage → Règles · Visibilité / position ; glisser la poignée · Ancrer
{{PanCanvasAction}} + glisser gauche / glisser milieu · Panoramique ; molette · Zoom</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.drag.a.b.to.measure.document.pixels.including.outside">
      <source>Drag A → B to measure document pixels, including outside the canvas. Drag either endpoint to adjust the last line.</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Glissez A → B pour mesurer en pixels, même hors canevas. Déplacez une extrémité pour ajuster la ligne.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.bounds.w.h.1.2.px">
      <source>Bounds W × H: %1 × %2 px</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dimensions L × H : %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.1.selected.items">
      <source>%1 selected items</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 éléments sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.1.selected.layers">
      <source>%1 selected layers</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.clipping.mask.group">
      <source>Clipping Mask Group</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe d’écrêtage</translation>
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
Limites alignées sur le document (L × H), contenu masqué des groupes/dossiers inclus.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.measure.measure">
      <source>Measure</source>
      <extracomment>MainWindowMeasure presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mesure</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowPdf</name>
    <message id="main.window.pdf.the.pdf.destination.changed.while.rendering.nothing.was.imported">
      <source>The PDF destination changed while rendering. Nothing was imported; please try again.</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La destination PDF a changé pendant le rendu. Rien n'a été importé ; réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pdf.pdf.pages.exceed.the.history.budget.choose.fewer.pages">
      <source>PDF pages exceed the history budget. Choose fewer pages or lower the PPI.</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les pages PDF dépassent le budget mémoire de l'historique. Réduisez le nombre de pages ou les ppp.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pdf.imported.1.pdf.page.s.at.2.ppi">
      <source>Imported %1 PDF page(s) at %2 PPI</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 page(s) PDF importée(s) à %2 PPP</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.pdf.unable.to.prepare.pdf.layers.check.available.memory.and">
      <source>Unable to prepare PDF layers. Check available memory and try fewer pages or a lower PPI.</source>
      <extracomment>MainWindowPdf presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de préparer les calques PDF. Vérifiez la mémoire et réduisez les pages ou les ppp.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowPsd</name>
    <message id="main.window.psd.the.psd.destination.changed.nothing.was.imported.please.try">
      <source>The PSD destination changed. Nothing was imported; please try again.</source>
      <extracomment>MainWindowPsd presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La destination PSD a changé. Rien n'a été importé ; réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.psd.imported.psd.as.independent.editable.vulkana.content">
      <source>Imported PSD as independent editable Vulkana content</source>
      <extracomment>MainWindowPsd presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD importé en contenu Vulkana indépendant et modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.psd.unable.to.insert.psd.content.safely.no.partial.import">
      <source>Unable to insert PSD content safely. No partial import was kept.</source>
      <extracomment>MainWindowPsd presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'insérer le PSD en toute sécurité. Aucun import partiel conservé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowRefinement</name>
    <message id="main.window.refinement.refine.mask">
      <source>Refine Mask</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer le masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refine.selection">
      <source>Refine Selection</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.mask.1">
      <source>Mask: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.selection">
      <source>Selection</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.view">
      <source>View</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vue</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.overlay">
      <source>Overlay</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Incrustation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.on.black">
      <source>On Black</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sur noir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.on.white">
      <source>On White</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sur blanc</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.transparency">
      <source>Transparency</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transparence</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.grayscale.mask">
      <source>Grayscale Mask</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque en niveaux de gris</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.overlay.opacity">
      <source>Overlay opacity</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité de l’incrustation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.hold.for.original">
      <source>Hold for Original</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Maintenir pour voir l’original</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.show.refinement.region">
      <source>Show Analysis Area</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>Show Refinement Region</oldsource>
      <translation>Afficher la zone d’analyse</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.reference">
      <source>Reference</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Référence</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques visibles fusionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.merged.visible.uses.the.visible.composition.active.layer.uses">
      <source>Merged Visible uses the visible composition. Active Layer uses the layer in isolation, without its visibility, opacity or blend mode. Refine Mask bypasses only the target mask in this reference.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Visible fusionné utilise la composition visible. Calque actif isole le calque sans visibilité, opacité ni fusion. Affiner le masque contourne uniquement le masque cible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.edge.refinement">
      <source>Edge Refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Amélioration des contours</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.radius.px">
      <source>Radius (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rayon (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.global.refinement">
      <source>Global Refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Amélioration globale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.smooth">
      <source>Smooth</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lisser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.feather.px">
      <source>Feather (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contour progressif (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.contrast">
      <source>Contrast (%)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contraste (%)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.shift.edge.px">
      <source>Shift Edge (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décalage du contour (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.brush">
      <source>Brush</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refine.edge">
      <source>Refine Edge</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer le contour</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.add.coverage">
      <source>Add Coverage</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter au masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.subtract.coverage">
      <source>Subtract Coverage</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Soustraire du masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.size.px">
      <source>Size (px)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Taille (px)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.hardness">
      <source>Hardness (%)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dureté (%)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.strength">
      <source>Strength (%)</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intensité (%)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.replace.layer.mask.1">
      <source>Replace Layer Mask — %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer le masque de calque — %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.layer.mask.1">
      <source>Layer Mask — %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque de calque — %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.new.layer.with.mask.original.kept">
      <source>New Layer with Mask — original kept</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau calque avec masque — original conservé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refine.edge.analyzes.the.brushed.region.add.subtract.corrections">
      <source>Refine Edge updates the current mask locally. Add/Subtract guides later strokes. Source colors stay unchanged.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>Refine Edge analyzes the brushed region. Add/Subtract corrections are applied last. Source colors stay unchanged.</oldsource>
      <translation>« Améliorer le contour » ajuste localement le masque actuel. Les corrections Ajouter/Soustraire guident les coups de pinceau suivants. Les couleurs source restent inchangées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.output">
      <source>Output</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.preparing.reference">
      <source>Preparing reference…</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de la référence…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.reset">
      <source>Reset</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.cancel">
      <source>Cancel</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.apply">
      <source>Apply</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.cannot.refine.1">
      <source>Cannot refine: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d’améliorer : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refining">
      <source>Refining…</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Amélioration…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.undo.refinement">
      <source>Undo refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler l’amélioration</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.redo.refinement">
      <source>Redo refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir l’amélioration</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refinement.cancelled.because.its.target.changed">
      <source>Refinement cancelled because its target changed.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Affinage annulé car sa cible a changé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.global.refinements.available.reference.1">
      <source>Global refinements available. Reference: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Affinages globaux disponibles. Référence : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.ready.limited.color.evidence.in.1.boundary.pixels.original">
      <source>Ready · %1 uncertain pixels left unchanged. Use Add/Subtract to guide refinement.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <oldsource>Ready · limited color evidence in %1 boundary pixels; original coverage retained there.</oldsource>
      <translation>Prêt · Pixels incertains laissés inchangés : %1. Utilisez Ajouter/Soustraire pour guider l’amélioration.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.ready">
      <source>Ready</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Prêt</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.reference.1.ms.analysis.2.ms.global.3.ms">
      <source>Reference %1 ms · analysis %2 ms · global %3 ms · corrections %4 ms · working limit %5 MiB</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Référence %1 ms · analyse %2 ms · global %3 ms · corrections %4 ms · limite mémoire %5 MiB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.stroke.cancelled.1">
      <source>Stroke cancelled: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tracé annulé : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.discard.refinement">
      <source>Discard refinement?</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Abandonner l’amélioration ?</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.discard.unfinished.refinement.in.1.and.continue.your.document">
      <source>Discard unfinished refinement in %1 and continue?
Your document content will be kept.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Abandonner l’amélioration en cours dans %1 et continuer ?
Le contenu du document sera conservé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.discard.refinement.2">
      <source>Discard refinement</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Abandonner l’amélioration</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.keep.refining">
      <source>Keep refining</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Continuer l’amélioration</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.wait.for.refinement.to.finish.before.applying">
      <source>Wait for refinement to finish before applying.</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Attendez la fin du traitement avant d’appliquer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.refined">
      <source> refined</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> amélioré</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.refinement.could.not.apply.1">
      <source>Could not apply: %1</source>
      <extracomment>MainWindowRefinement presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d’appliquer : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSelection</name>
    <message id="main.window.selection.grow.shrink">
      <source>Grow / Shrink</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Agrandir / Réduire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.show.selection.adjustments.in.the.top.toolbar">
      <source>Show selection adjustments in the top toolbar</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher les réglages de sélection dans la barre supérieure</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.refine.selection">
      <source>Refine Selection…</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer la sélection…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.refine.mask">
      <source>Refine Mask…</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer le masque…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.click.the.content.thumbnail.before.copying.pixels.to.a">
      <source>Click the content thumbnail before copying pixels to a new layer.</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cliquez sur le contenu avant de copier les pixels vers un nouveau calque.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.radius">
      <source>Radius: </source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rayon : </translation>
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
      <translation>Distance maximale de recherche depuis votre tracé, en pixels du document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.rotate.by">
      <source>Rotate by: </source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation de : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.clockwise.around.selection.bounds.center.one.action.per.hold">
      <source>Clockwise around selection bounds center. One action per hold/edit; resets after applying.</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation horaire autour du centre de sélection. Une action par interaction ; remise à zéro après application.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.ellipse.selection.shift.constrains.a.circle.see.properties.for">
      <source>Ellipse selection · Shift constrains a circle; see Properties for adding to an existing selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection elliptique · Maj impose un cercle ; voir Propriétés pour ajouter à une sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.rectangle.selection.shift.constrains.a.square.see.properties.for">
      <source>Rectangle selection · Shift constrains a square; see Properties for adding to an existing selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection rectangulaire · Maj impose un carré ; voir Propriétés pour ajouter à une sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques visibles fusionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.follow.edges.in.the.visible.document.pinned.when.construction">
      <source>Follow edges in the visible document (pinned when construction begins)</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Suivre les contours du document visible (référence fixée au début)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.follow.the.active.raster.layer.ignoring.its.opacity.visibility">
      <source>Follow the active raster layer, ignoring its opacity/visibility</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Suivre le calque pixellisé actif, sans opacité ni visibilité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.adjustments">
      <source>Selection adjustments</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglages de la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.adjustments.show.hide.grow.shrink.and.rotate.by">
      <source>Selection adjustments · Show/hide Grow / Shrink and Rotate by · {{LayerTransformAction}} opens transform handles</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglages de sélection · Afficher/masquer Agrandir/Réduire et Rotation · {{LayerTransformAction}} ouvre les poignées</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.grow.shrink.per.left.and.right.side.in.document">
      <source>Grow/shrink per left and right side, in document pixels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Agrandir/réduire de chaque côté gauche/droit, en pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.grow.shrink.per.top.and.bottom.side.in.document">
      <source>Grow/shrink per top and bottom side, in document pixels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Agrandir/réduire de chaque côté haut/bas, en pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.apply.signed.x.y.amounts.per.side.to.the">
      <source>Apply signed X/Y amounts per side to the actual mask</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer les valeurs X/Y signées de chaque côté au masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.select.by.color">
      <source>Select by Color</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.smart.select">
      <source>Smart Select</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.lasso.cancelled.1">
      <source>Lasso cancelled: %1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lasso annulé : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.move.selection.x.1.px.y.2.px">
      <source>Move selection · X %1 px · Y %2 px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacer la sélection · X %1 px · Y %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.1.selection.2.3.px">
      <source>%1 selection · %2 × %3 px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection %1 · %2 × %3 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.ellipse.cancelled.1">
      <source>Ellipse cancelled: %1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ellipse annulée : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.1.2.px">
      <source>Selection · %1 × %2 px</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection · %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.creating.selection.escape.cancels">
      <source>Creating selection… · Escape cancels</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Création de la sélection… · Échap pour annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.selection.cancelled.1">
      <source>Selection cancelled: %1</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection annulée : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.select">
      <source>Unable to select</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.nothing.selected.to.copy.from.this.layer">
      <source>Nothing selected to copy from this layer</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucune sélection à copier depuis ce calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.complete.selection.action">
      <source>Unable to complete selection action</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opération de sélection impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.adjust.selection">
      <source>Unable to adjust selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglage de la sélection impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.unable.to.rotate.selection">
      <source>Unable to rotate selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation de la sélection impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.select">
      <source>Select</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.lasso">
      <source>Lasso</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lasso</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.select.all">
      <source>Select All</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tout sélectionner</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.deselect">
      <source>Deselect</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Désélectionner</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.invert.selection">
      <source>Invert Selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intervertir la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.layer.via.copy">
      <source>Layer via Copy</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque par copie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.reselect.last.selection">
      <source>Reselect Last Selection</source>
      <extracomment>MainWindowSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rappeler la dernière sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSelectionTransform</name>
    <message id="main.window.selection.transform.click.the.content.thumbnail.before.transforming.selected.pixels">
      <source>Click the content thumbnail before transforming selected pixels.</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cliquez sur le contenu avant de transformer les pixels sélectionnés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.transform.selected.pixels.ctrl.corner.distorts.enter.applies.escape">
      <source>Transform selected pixels · Ctrl+corner distorts · Enter applies · Escape restores the original</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer les pixels · Ctrl+coin déforme · Entrée applique · Échap rétablit l'original</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.invalid.pixel.transform.last.valid.preview.retained">
      <source>Invalid pixel transform — last valid preview retained</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation des pixels invalide — dernier aperçu valide conservé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selected.pixels">
      <source>Selected pixels</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixels sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selection">
      <source>Selection</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.transform.target.changed.cancel.or.restore.the.target.before">
      <source>Transform target changed; cancel or restore the target before applying</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La cible a changé ; annulez ou rétablissez-la avant d'appliquer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selected.pixel.transform.applied">
      <source>Selected-pixel transform applied</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation des pixels sélectionnés appliquée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.select.some.coverage.before.transforming.the.selection">
      <source>Select some coverage before transforming the selection</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionnez une zone avant de transformer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.transform.selection.only.handles.scale.outside.corners.rotate.1">
      <source>Transform selection only · handles scale · outside corners rotate · %1 applies · Escape cancels</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer la sélection seule · poignées : échelle · hors coins : rotation · %1 applique · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.unable.to.transform.selection">
      <source>Unable to transform selection</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation de la sélection impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selection.transform.applied">
      <source>Selection transform applied</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation de sélection appliquée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.selection.transform.selection.transform.cancelled">
      <source>Selection transform cancelled</source>
      <extracomment>MainWindowSelectionTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation de sélection annulée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowShape</name>
    <message id="main.window.shape.interaction">
      <source>INTERACTION</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>INTERACTION</translation>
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
      <translation>{{ToolAction_shape}} · Forme ; glisser dans le vide · Créer
Maj au départ · Forcer une nouvelle forme (hors poignées)
Maj pendant la création · Carré / cercle / ligne à 45°
Glisser à l'intérieur · Déplacer ; poignées · Redimensionner ; hors coins · Tourner
Maj · Contraindre / rotation par 15° ; Alt · Redimensionner depuis le centre

Polygone : clic · Ajouter un sommet ; {{RemovePointAction}} · Supprimer
{{FinishOperationAction}} / clic droit / double-clic / premier sommet · Terminer le polygone
Échap · Annuler la création ou le glissement
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir

{{LayerTransformAction}} · Transformer le calque entier ; {{FinishOperationAction}} / clic droit · Appliquer ; Échap · Annuler
Les poignées modifient la géométrie sans changer l'épaisseur ; {{LayerTransformAction}} redimensionne tout, contour inclus. Les formes ignorent les sélections de pixels.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.editable.geometry.in.layer.local.pixels.use.the.top">
      <source>Editable geometry in layer-local pixels. Use the top bar for shape modes, fill and stroke.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Géométrie modifiable en pixels locaux. La barre supérieure règle le mode, le fond et le contour.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.polygon.vertex.limit.reached.finish.or.cancel.the.shape">
      <source>Polygon vertex limit reached; finish or cancel the shape.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Limite de sommets atteinte ; terminez ou annulez la forme.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.group.selected.use.move.1.or.ungroup.to.edit">
      <source>Group selected · Use Move/%1, or Ungroup to edit shapes. Shift creates a new shape.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe sélectionné · Utilisez Déplacement/%1 ou dissociez pour modifier les formes. Maj crée une forme.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.cannot.start.this.shape.resize.geometry.is.unchanged">
      <source>Cannot start this shape resize; geometry is unchanged.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de redimensionner ; géométrie inchangée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.resize.could.not.allocate.memory.restoring.its.starting">
      <source>Shape resize could not allocate memory; restoring its starting geometry.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoire insuffisante pour redimensionner ; restauration de la géométrie initiale.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.resize.could.not.be.recorded.original.geometry.restored">
      <source>Shape resize could not be recorded; original geometry restored.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Redimensionnement non enregistré ; géométrie initiale rétablie.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.this.shape.exceeds.the.full.resolution.preview.budget.its">
      <source>This shape exceeds the full-resolution preview budget. Its editable data is retained.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cette forme dépasse le budget d'aperçu pleine résolution. Ses données modifiables sont conservées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.not.enough.memory.to.render.this.shape.its.editable">
      <source>Not enough memory to render this shape. Its editable data is retained.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoire insuffisante pour afficher la forme. Ses données modifiables sont conservées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.preview.could.not.allocate.memory.creation.cancelled">
      <source>Shape preview could not allocate memory; creation cancelled.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoire insuffisante pour l'aperçu ; création annulée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.could.not.create.shape.no.layer.was.added">
      <source>Could not create shape; no layer was added.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de créer la forme ; aucun calque ajouté.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.edit.could.not.be.recorded.original.style.restored">
      <source>Shape edit could not be recorded; original style restored.</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modification non enregistrée ; style initial rétabli.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.fill.color">
      <source>Shape fill color</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de fond de la forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape.stroke.color">
      <source>Shape stroke color</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur du contour de la forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shape.shape">
      <source>Shape</source>
      <extracomment>MainWindowShape presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Forme</translation>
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
%1 applique · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shortcuts.pixel.preview.1">
      <source>Pixel Preview · %1</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu des pixels · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shortcuts.exit.pixel.preview.1">
      <source>Exit Pixel Preview · %1</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Quitter l’aperçu des pixels · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.shortcuts.delete.selected.layers.1">
      <source>Delete selected layers · %1</source>
      <extracomment>MainWindowShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les calques sélectionnés · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSmartSelection</name>
    <message id="main.window.smart.selection.object.selection">
      <source>Object Selection</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection d’objet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.object.selection.draw.a.rectangle.click.to.include.alt">
      <source>Object Selection · draw a rectangle; click to include, Alt-click to exclude. Runs locally and offline.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection d'objet · tracez un rectangle ; clic pour inclure, Alt+clic pour exclure. Traitement local, hors ligne.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.finishing.object.selection.escape.cancels">
      <source>Finishing Object Selection — Escape cancels</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation de la sélection d'objet — Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.draw.a.rectangle.around.the.intended.object.first">
      <source>Draw a rectangle around the intended object first</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tracez d'abord un rectangle autour de l'objet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.only.the.brushed.area.could.be.resolved.add.evidence">
      <source>Only the brushed area could be resolved. Add evidence across the region or supply an exclusion stroke.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Seule la zone brossée a pu être identifiée. Brossez d'autres zones ou ajoutez un trait d'exclusion.</translation>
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
      <translation>Diamètre en pixels du document. La sélection reste près du tracé ; un grand pinceau autorise une zone plus large.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.edge.sensitivity.higher.strengthens.soft.monotone.boundaries.lower.prioritizes">
      <source>Edge sensitivity · higher strengthens soft, monotone boundaries; lower prioritizes fine pixel contrast. Applies to the next Quick Selection stroke; does not change brush reach or Magic Wand fuzziness.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sensibilité des contours · élevée : contours doux et uniformes ; faible : contrastes fins. S'applique au prochain trait, sans changer la portée ni la tolérance de la Baguette magique.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.premultiplied.rgb.alpha.distance.0.closest.255.all.eligible">
      <source>Premultiplied RGB/alpha distance · 0 closest, 255 all eligible connected colors</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Distance RVB prémultiplié/alpha · 0 proche, 255 toutes les couleurs connexes admissibles</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.sampled.reference.does.not.change.painting.colors">
      <source>Sampled reference; does not change painting colors</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Référence échantillonnée ; ne change pas les couleurs de peinture</translation>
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
      <translation>Sélection rapide · Brosser la zone pour suivre les contours voisins ; poursuivre pour étendre. Ajouter agrandit, Soustraire corrige. Les nouveaux traits remplacent les indications contradictoires. Contours élevés : limites douces ; faibles : contrastes fins. Les limites faibles peuvent nécessiter des corrections.
Baguette magique · Cliquer une zone de couleur connectée ; la tolérance affine ce clic.

Sélection d'objet · Tracer un rectangle approximatif. Clic pour inclure, Alt+clic pour exclure ; nouveau rectangle pour un autre objet. Modèle fourni, local et hors ligne. Utiliser Affiner la sélection pour les contours doux ; le modèle ne récupère pas la transparence.

{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} · Taille du pinceau de sélection
Maj · Ajouter ; Alt · Soustraire ; Maj+Alt · Intersection (fixé au départ)
Échap : annuler le travail en cours
{{SelectAllAction}} / {{DeselectAction}} · Tout sélectionner / désélectionner
{{InvertSelectionAction}} · Inverser ; {{LayerTransformAction}} · Transformer la sélection
{{LayerViaCopyAction}} · Copier les pixels sélectionnés
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir, corrections incluses

Visible fusionné échantillonne le document visible. Calque actif échantillonne son aspect réglé/recadré, sans les autres calques. Cliquez dans ses limites. Modifier la source réinitialise les indications.

{{PanCanvasAction}} + glisser gauche / glisser milieu · Panoramique ; molette · Zoom</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.magic.wand">
      <source>Magic Wand</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Baguette magique</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.quick.selection">
      <source>Quick Selection</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection rapide</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.magic.wand.click.a.contiguous.matching.color.region">
      <source>Magic Wand · click a contiguous matching color region</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Baguette magique · cliquer une zone contiguë de couleur similaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.quick.selection.brush.foreground.or.exclusion.evidence.grow.along">
      <source>Quick Selection · brush foreground or exclusion evidence; grow along appearance and edges</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection rapide · brosser les zones à inclure ou exclure ; suivre l'aspect et les contours</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.active.layer">
      <source>Active Layer</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.merged.visible">
      <source>Merged Visible</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques visibles fusionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.active.layer.visible.adjusted.cropped.layer.appearance.including.opacity">
      <source>Active Layer · visible adjusted/cropped layer appearance, including opacity, against transparency</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif · aspect réglé/recadré du calque, avec opacité, sur transparence</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.merged.visible.rendered.document.content.including.blending.and.hierarchy">
      <source>Merged Visible · rendered document content including blending and hierarchy</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Visible fusionné · rendu du document avec fusion et hiérarchie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.select">
      <source>Smart Select</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.toolaction.smartselect.quick.selection.magic.wand.and.object.selection">
      <source>{{ToolAction_smartselect}} · Quick Selection, Magic Wand and Object Selection create ordinary selections.</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>{{ToolAction_smartselect}} · Sélection rapide, Baguette magique et Sélection d'objet créent des sélections ordinaires.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.finishing.queued.selections.please.wait.before.the.next.stroke">
      <source>Finishing queued selections — please wait before the next stroke</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation des sélections — patientez avant le prochain trait</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.select.preparing.reference.refining.edges.escape.cancels">
      <source>Smart Select · preparing reference / refining edges… · Escape cancels</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente · préparation / affinage… · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.selection.applied">
      <source>Smart selection applied</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente appliquée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.selection.unchanged">
      <source>Selection unchanged</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection inchangée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.smart.selection.smart.select.1">
      <source>Smart Select: %1</source>
      <extracomment>MainWindowSmartSelection presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowSpotHeal</name>
    <message id="main.window.spot.heal.spot.heal.needs.a.raster.layer.text.and.shapes">
      <source>Spot Heal needs a raster layer. Text and shapes remain editable.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le Correcteur local nécessite un calque pixellisé. Texte et formes restent modifiables.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.the.active.selection.is.empty">
      <source>Spot Heal · the active selection is empty.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée · la sélection active est vide.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.capture.cancelled">
      <source>Spot Heal capture cancelled</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Capture de correction localisée annulée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.unable.to.mark.a.repair.at.this.target.scale">
      <source>Unable to mark a repair at this target scale.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de marquer une réparation à cette échelle.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.unable.to.start.spot.heal.1">
      <source>Unable to start Spot Heal: %1</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Démarrage de la correction impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.mark.the.whole.blemish.release.to.repair.escape.cancels">
      <source>Mark the whole blemish · release to repair · Escape cancels</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Marquer tout le défaut · relâcher pour réparer · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.mark.exceeds.the.preview.memory.budget.try">
      <source>Spot Heal mark exceeds the preview memory budget. Try a smaller repair.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La marque dépasse le budget mémoire d'aperçu. Réduisez la zone à réparer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.no.writable.pixels">
      <source>Spot Heal · no writable pixels</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée · aucun pixel modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.reconstructing.spot.heal">
      <source>Reconstructing Spot Heal…</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calcul de la correction localisée…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.unable.to.prepare.spot.heal.1">
      <source>Unable to prepare Spot Heal: %1</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de la correction impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.cancelling.spot.heal">
      <source>Cancelling Spot Heal…</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annulation de la correction…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.no.changed.pixels">
      <source>Spot Heal · no changed pixels</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée · aucun pixel modifié</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.could.not.publish.the.repair.no.changes">
      <source>Spot Heal could not publish the repair; no changes were kept.</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'appliquer la réparation ; aucune modification conservée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.cancelled.no.pixels.changed">
      <source>Spot Heal cancelled · no pixels changed</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée annulée · aucun pixel modifié</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.spot.heal.spot.heal.1.ms">
      <source>Spot Heal · %1 ms</source>
      <extracomment>MainWindowSpotHeal presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée · %1 ms</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowTransform</name>
    <message id="main.window.transform.could.not.duplicate.layers.1">
      <source>Could not duplicate layers: %1</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Duplication des calques impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.finish.duplicate.move.1">
      <source>Could not finish duplicate move: %1</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation du déplacement de copie impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.finish.the.transform.action.your.preview.is">
      <source>Could not finish the transform action. Your preview is retained; retry or cancel.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de terminer la transformation. Aperçu conservé ; réessayez ou annulez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.finish.the.move.your.edits.are.retained">
      <source>Could not finish the move. Your edits are retained; retry or cancel.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de terminer le déplacement. Modifications conservées ; réessayez ou annulez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.requires.available.invertible.layer.geometry">
      <source>Transform requires available, invertible layer geometry</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La transformation nécessite une géométrie de calque disponible et inversible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.drag.inside.to.move.handles.to.scale.outside">
      <source>Transform · drag inside to move, handles to scale, outside corners to rotate · %1 applies · Escape cancels</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation · intérieur : déplacer, poignées : échelle, hors coins : rotation · %1 applique · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.start.the.transform.no.group.edit.was">
      <source>Could not start the transform. No group edit was applied.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de commencer la transformation. Aucun groupe modifié.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.could.not.apply.the.transform.your.edits.are.retained">
      <source>Could not apply the transform. Your edits are retained; retry or cancel.</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'appliquer la transformation. Modifications conservées ; réessayez ou annulez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.layer.transform.applied">
      <source>Layer transform applied</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation du calque appliquée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.unchanged">
      <source>Transform unchanged</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation inchangée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.transform.target.is.no.longer.available">
      <source>Transform target is no longer available</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La cible de transformation n’est plus disponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.transform.layer.transform.cancelled">
      <source>Layer transform cancelled</source>
      <extracomment>MainWindowTransform presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation du calque annulée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowUpdates</name>
    <message id="main.window.updates.update.available">
      <source>Update available</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mise à jour disponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.vulkana.1.is.available">
      <source>Vulkana %1 is available.</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vulkana %1 est disponible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.test.update.only.downloads.and.installation.are.disabled">
      <source>Test update only. Downloads and installation are disabled.</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Test de mise à jour uniquement. Le téléchargement et l’installation sont désactivés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.dismiss">
      <source>Dismiss</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.updates.view.update">
      <source>Update</source>
      <extracomment>MainWindowUpdates presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mettre à jour</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MemoryStatusLabel</name>
    <message id="memory.status.label.application.memory.usage">
      <source>Application memory usage</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoire utilisée par l’application</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.unavailable">
      <source>unavailable</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>indisponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.ram.1">
      <source>RAM %1</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>RAM %1</translation>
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
      <translation>RAM : %1 — mémoire résidente de l'application selon le système, onglets, historique et caches CPU inclus. Ni mémoire virtuelle ni taille compressée du projet.
Cache de textures GPU : %2 — textures des calques, pas toute la mémoire vidéo.
Transfert : %3 — tampons réservés, pouvant déjà figurer dans la RAM. N'additionnez pas ces valeurs.
Actualisé chaque seconde lorsque visible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="memory.status.label.vram.detail">
      <source>VRAM %1 — Estimated editor usage / current driver budget. %2 remaining.</source>
      <extracomment>MemoryStatusLabel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>VRAM %1 — Utilisation estimée de l’éditeur / budget actuel du pilote. Il reste %2.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>NewDocumentDialog</name>
    <message id="new.document.dialog.custom">
      <source>Custom</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Personnalisé</translation>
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
      <translation>Fichiers récents</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.clear.recent">
      <source>Clear recent</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effacer les fichiers récents</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.remove.the.recent.list.files.are.not.deleted">
      <source>Remove the recent list. Files are not deleted.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vider la liste récente, sans supprimer les fichiers.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.activate.a.file.or.double.click.to.open.right">
      <source>Activate a file or double-click to open. Right-click to remove it from this list.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activez un fichier ou double-cliquez pour l'ouvrir. Clic droit pour le retirer de la liste.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.no.recent.files.yet">
      <source>No recent files yet.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun fichier récent pour le moment.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.remove.from.recent.files">
      <source>Remove from recent files</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Retirer des fichiers récents</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.open.image">
      <source>Open image…</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir une image…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.open.project">
      <source>Open project…</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir un projet…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.existing.layer.storage.will.not.be.resized.or.resampled">
      <source>Existing layer storage will not be resized or resampled.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les données des calques ne seront ni redimensionnées ni rééchantillonnées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.canvas.must.not.exceed.40.megapixels">
      <source>Canvas must not exceed 40 megapixels.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le canevas ne doit pas dépasser 40 mégapixels.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.change.canvas.size">
      <source>Change canvas size</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier la taille du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.new.document">
      <source>New document</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.change.the.canvas.boundary">
      <source>Change the canvas boundary</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier les limites du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.create.a.new.canvas">
      <source>Create a new canvas</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Créer un canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.the.top.left.document.origin.stays.fixed.layers.keep">
      <source>The top-left document origin stays fixed. Layers keep their pixels and transforms; content outside the new boundary is clipped, not deleted.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L'origine en haut à gauche reste fixe. Pixels et transformations sont conservés ; le contenu hors limites est masqué, pas supprimé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.v1.documents.use.8.bit.rgba.in.the.srgb">
      <source>V1 documents use 8-bit RGBA in the sRGB color space.</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les documents V1 utilisent RVBA 8 bits en sRGB.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.open.document">
      <source>Open document…</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir un document…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.base.layer.memory.approximately.1.mib">
      <source>Base layer memory: approximately %1 MiB</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoire du calque de base : environ %1 Mio</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.transparent">
      <source>Transparent</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transparent</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.white">
      <source>White</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Blanc</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.black">
      <source>Black</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Noir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.preset">
      <source>Preset</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préréglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.width">
      <source>Width</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Largeur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.height">
      <source>Height</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Hauteur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.resolution">
      <source>Resolution</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Résolution</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="new.document.dialog.background">
      <source>Background</source>
      <extracomment>NewDocumentDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Arrière-plan</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>OverlayDockWorkspace</name>
    <message id="overlay.dock.workspace.new.tab">
      <source>New tab</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouvel onglet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.top.ruler">
      <source>Top ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle du haut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.bottom.ruler">
      <source>Bottom ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle du bas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.left.ruler">
      <source>Left ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle de gauche</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.right.ruler">
      <source>Right ruler</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle de droite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.drag.a.panel.here.to.dock.it">
      <source>Drag a panel here to dock it</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Glissez un panneau ici pour l’ancrer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="overlay.dock.workspace.drag.to.resize.panels">
      <source>Drag to resize panels</source>
      <extracomment>OverlayDockWorkspace presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Faites glisser pour redimensionner les panneaux</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>OverlayDockWorkspaceTabs</name>
    <message id="overlay.dock.workspace.tabs.drag.a.tab.to.reorder.dock.or.float.its">
      <source>Drag a tab to reorder, dock or float its panel</source>
      <extracomment>OverlayDockWorkspaceTabs presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Glisser un onglet pour réordonner, ancrer ou détacher son panneau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PdfExportPanel</name>
    <message id="pdf.export.panel.single.composite">
      <source>Single Composite</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Image composite unique</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.layers.as.pages">
      <source>Layers as Pages</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques en pages</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.canvas.page.size">
      <source>Canvas page size</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Page aux dimensions du document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.fit.each.layer.group">
      <source>Fit Each Layer / Group</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajuster à chaque calque / groupe</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.preserve.text.where.possible">
      <source>Preserve text where possible</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conserver le texte si possible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.rasterize.all.text">
      <source>Rasterize all text</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixelliser tous les textes</translation>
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
      <translation>Ignorer les calques masqués</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.reverse.order">
      <source>Reverse Order</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Inverser l’ordre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.replace.transparency.with.color">
      <source>Replace Transparency with Color</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplacer la transparence par une couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.pages.are.independent.composites.over.transparency.raster.images.and">
      <source>Pages are independent composites over transparency. Raster images and supported text only; no editable PDF layers. PPI changes raster detail, not physical page size.</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pages composées indépendamment sur transparence. Images et texte compatible uniquement, sans calques PDF modifiables. Les ppp changent le détail, pas la taille physique.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.text.details">
      <source>Text details</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Détails du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.all.items">
      <source>All items</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tous les éléments</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.current.layer.selection">
      <source>Current layer selection</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques actuellement sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.custom.selection">
      <source>Custom selection</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection personnalisée</translation>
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
      <translation>Numéros source stables, avant filtrage des masqués ou inversion</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.pdf.background.color">
      <source>PDF background color</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de fond du PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.hidden">
      <source> (hidden)</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> (masqué)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.document">
      <source>Document</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.page.1.2.3.4.px">
      <source>Page %1 · %2 · %3 × %4 px</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Page %1 · %2 · %3 × %4 px</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.1.page.s.2.mib.raster.data.estimated.peak">
      <source>%1 page(s) · %2 MiB raster data
Estimated peak working memory: %3 MiB
Text: %4 preserved / %5 rasterized</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pages : %1 · %2 MiB de pixels
Pic mémoire estimé : %3 MiB
Texte : %4 préservés / %5 pixellisés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.export.panel.eligible.text.uses.its.resolved.fonts.and.existing.layout">
      <source>Eligible text uses its resolved fonts and existing layout. Imported PDF page images remain images.</source>
      <extracomment>PdfExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le texte compatible utilise ses polices résolues et sa mise en page. Les pages PDF importées en images restent des images.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PdfImportDialog</name>
    <message id="pdf.import.dialog.pages">
      <source>Pages</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pages</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.select.all">
      <source>Select All</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tout sélectionner</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.resolution">
      <source>Resolution</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Résolution</translation>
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
      <translation>Préréglages…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.render.annotations">
      <source>Render annotations</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Inclure les annotations</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.cropped.page.area.including.existing.print.marks.no.automatic">
      <source>Cropped page area, including existing print marks. No automatic trim. Annotation appearances are optional. Interactive form widgets are not rendered.</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Zone recadrée, repères d'impression inclus. Aucun rognage automatique. Annotations facultatives ; formulaires interactifs non rendus.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.pdf.password">
      <source>PDF password</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mot de passe du PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.unlock">
      <source>Unlock</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déverrouiller</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.reading.pdf">
      <source>Reading PDF…</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lecture du PDF…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.cancel">
      <source>Cancel</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.import">
      <source>Import</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.import.pdf">
      <source>Import PDF</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer un PDF</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.import.pdf.1">
      <source>Import PDF · %1</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer un PDF · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.white.paper">
      <source>White paper</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Papier blanc</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.layers.in.a.new.document">
      <source>Layers in a new document</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques dans un nouveau document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.separate.document.tabs">
      <source>Separate document tabs</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Onglets de document séparés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.layers.in.the.current.document">
      <source>Layers in the current document</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques dans le document actuel</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.page.1">
      <source>Page %1</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Page %1</translation>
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
      <translation>%1 sélectionnées · %2 MiB de pixels · mémoire estimée : %3 MiB</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.rendering.page.1.cancel.discards.the.result.when.this">
      <source>Rendering page %1… Cancel discards the result when this page finishes.</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rendu de la page %1… Annuler abandonnera le résultat à la fin de cette page.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="pdf.import.dialog.transparent">
      <source>Transparent</source>
      <extracomment>PdfImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transparent</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PreferencesDialog</name>
    <message id="preferences.dialog.preferences">
      <source>Preferences</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préférences</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.preset">
      <source>Preset</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préréglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.customize.preset">
      <source>Customize preset</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Personnaliser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.copy.this.preset.s.colors.into.custom">
      <source>Copy this preset's colors into Custom.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Copier les couleurs de ce préréglage dans Personnalisé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.preview.a.preset.or.customize.its.colors.apply.saves">
      <source>Preview a preset or customize its colors. Apply saves your changes. Workspace colors never affect your artwork.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Prévisualisez un thème ou modifiez ses couleurs. Appliquer enregistre les changements. Les couleurs d'interface n'affectent jamais l'image.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.choose.1">
      <source>Choose %1</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisir %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.canvas.measurement">
      <source>Canvas &amp; measurement</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Zone de travail et mesures</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.advanced.measurement.readout">
      <source>Advanced measurement readout</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mesures détaillées</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.show.signed.x.and.y.in.addition.to.distance">
      <source>Show signed ΔX and ΔY in addition to distance and angle.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher ΔX et ΔY signés en plus de la distance et de l'angle.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.selected.layer.outlines.in.move.mode">
      <source>Selected layer outlines in Move mode</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contours des calques sélectionnés en mode Déplacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.show.each.selected.layer.s.transformed.bounds.togglelayeroutlinesaction.toggles">
      <source>Show each selected layer's transformed bounds · {{ToggleLayerOutlinesAction}} toggles. Darker outside the canvas.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher les limites transformées des calques · {{ToggleLayerOutlinesAction}} bascule. Assombries hors canevas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.keep.only.the.last.selected.layer.when.clicking.empty">
      <source>Keep only the last-selected layer when clicking empty space</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ne garder que le dernier calque sélectionné lors d'un clic dans le vide</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.collapse.multiple.selected.layers.when.clicking.outside.the.canvas">
      <source>Collapse multiple selected layers when clicking outside the canvas or in empty Layers-panel space. The primary layer remains selected.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réduire la sélection multiple lors d'un clic hors canevas ou dans le vide du panneau Calques. Le calque principal reste sélectionné.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.shift.nudge.distance">
      <source>Shift + nudge distance</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Distance de déplacement avec Maj</translation>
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
      <translation>Déplacer en pixels du document. Sans Maj, les touches de déplacement avancent toujours de 1 px.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.bottom.tool.notifications">
      <source>Bottom tool notifications</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Notifications des outils en bas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.left">
      <source>Left</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Gauche</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.center">
      <source>Center</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Centre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.disabled">
      <source>Disabled</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Désactivé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.general">
      <source>General</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Général</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.themes">
      <source>Themes</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Thèmes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.shortcuts">
      <source>Shortcuts</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Raccourcis</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.finish.or.cancel.the.pending.key.binding.first">
      <source>Finish or cancel the pending key binding first.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Terminez ou annulez d’abord l’attribution du raccourci.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="preferences.dialog.preferences.could.not.be.saved.check.permissions.or.available">
      <source>Preferences could not be saved. Check permissions or available disk space, then retry.</source>
      <extracomment>PreferencesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d’enregistrer les préférences. Vérifiez les autorisations et l’espace disque, puis réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PropertiesPanel</name>
    <message id="properties.panel.clipping.mask.group.the.bottommost.child.is.the.base">
      <source>Clipping mask group · The bottommost child is the base. Upper members share its coverage.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe d'écrêtage · L'enfant inférieur est la base. Les autres partagent sa couverture.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pass.through.group.move.transform.affects.every.member.including">
      <source>Pass-through group · Move/Transform affects every member, including hidden layers.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Groupe traversant · Déplacement/Transformation affecte tous les membres, même masqués.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.organizational.folder.select.its.layers.to.move.or.transform">
      <source>Organizational folder · select its layers to move or transform content.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dossier d'organisation · sélectionnez ses calques pour les déplacer ou transformer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.adjustment.layer.edits.the.lower.composite.select.its.mask">
      <source>Adjustment layer · edits the lower composite. Select its mask thumbnail to paint coverage.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque de réglage · modifie le composite inférieur. Sélectionnez son masque pour peindre la couverture.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.no.layer.selected">
      <source>No layer selected</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun calque sélectionné</translation>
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
      <translation>{{LayerTransformAction}} · Transformer le masque de sélection
{{TransformSelectedPixelsAction}} · Découper et transformer les pixels du calque principal
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} · Déplacer de 1 px ; Maj · Grand pas (Préférences)
Glisser dedans · Déplacer ; poignées · Échelle ; hors coins · Tourner
Ctrl + coin · Déformer ; Ctrl en déplaçant · Ignorer le magnétisme
Maj · Inverser le verrouillage des proportions / rotation par 15°
Alt · Redimensionner depuis le centre
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir l'aperçu
{{FinishOperationAction}} / clic droit · Appliquer
Échap · Annuler la session</translation>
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
      <translation>{{ToolAction_move}} · Déplacer
Clic · Sélectionner ; glisser · Déplacer les calques sélectionnés
Alt+glisser · Dupliquer et déplacer les calques sélectionnés
Ctrl en glissant · Ignorer le magnétisme (Affichage → Magnétisme / Magnétiser)
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} · Déplacer de 1 px ; Maj · Grand pas (Préférences)
Maj+clic sur le canevas · Ajouter/retirer un calque
Calques : Ctrl+clic · Basculer ; Maj+clic · Plage ; flèches · Naviguer
Cliquer sur le canevas · Rendre les flèches au déplacement
{{RenameLayerItemAction}} · Renommer
H / {{ShowSelectedLayersAction}} · Masquer / afficher la sélection
{{DuplicateLayersAction}} · Dupliquer ; {{DeleteSelectedLayersAction}} · Supprimer les calques sélectionnés
{{IsolateSelectedLayersAction}} · Isoler ; {{ShowAllLayersAction}} · Tout afficher
O · Afficher/masquer les contours des calques sélectionnés

{{LayerTransformAction}} · Transformer les calques sélectionnés
Poignées · Échelle ; hors coins · Rotation
Ctrl + coin · Déformer (texte/formes restent modifiables)
Maj · Inverser le verrouillage des proportions / rotation par 15°
Alt · Redimensionner depuis le centre
{{FinishOperationAction}} / clic droit · Appliquer la transformation
Échap · Annuler le glissement ou la transformation
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir

{{PanCanvasAction}} + glisser gauche / milieu · Panoramique
Molette · Zoom ; {{FitCanvasAction}} · Ajuster ; {{ActualSizeAction}} · 100 %</translation>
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
      <translation>{{ToolAction_cloning}} · Duplication
Alt+clic · Source Tampon/Correcteur ; glisser · Peindre
Tampon copie ; Correcteur adapte la texture aux tons environnants.
Correcteur local · Marquer tout le défaut ; relâcher pour réparer (sans point source)
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} · Taille ; Maj · Contraindre la direction
Échap / Annuler · Annuler la réparation
Aligné conserve le décalage ; désactivé repart du point source.
Brut préserve couleurs et alpha. Pour un rendu, utilisez un calque Normal à 100 %, sans réglages, au-dessus d'un contenu opaque.
L'adaptation règle les tons, pas la couverture. Les réglages de pinceau ci-dessous sont partagés.</translation>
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
      <translation>{{ToolAction_local_blur}} · Flou local
Glisser · Adoucir les couleurs ; alpha inchangé
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} · Taille ; Maj · Contraindre la direction
Échap · Annuler le trait
L'intensité limite l'effet, le débit règle l'accumulation, le rayon définit le voisinage en pixels du document.
Les réglages/filtres affichés ne sont pas incorporés. Les commandes de pinceau ci-dessous sont partagées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.reset">
      <source>Reset</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réinitialiser</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.save.copy">
      <source>Save Copy</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer une copie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pressure.controls.size">
      <source>Pressure controls size</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La pression contrôle la taille</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pressure.controls.flow">
      <source>Pressure controls flow</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La pression contrôle le débit</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.repeatable.stamp.variation.and.grain.placement.saved.by.save">
      <source>Repeatable stamp variation and grain placement. Saved by Save Copy.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Variation des empreintes et position du grain reproductibles. Conservées par Enregistrer une copie.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.variation.seed">
      <source>Variation seed</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Graine de variation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.reseed">
      <source>Reseed</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouvelle graine</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.seed">
      <source>Seed</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Graine</translation>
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
      <translation>{{ToolAction_brush}} choisit Pinceau · {{ToolAction_eraser}} bascule la gomme
{{DecreaseBrushSizeAction}} / {{IncreaseBrushSizeAction}} changent la taille
Maintenir Maj pour une direction droite par pas de 45° ; relâcher pour tracer librement
Alt prélève temporairement · {{SwapColorsAction}} change la couleur active
Échap annule un trait
{{UndoAction}} / {{RedoAction}} annulent / rétablissent
{{PanCanvasAction}} + glisser ou glisser milieu déplace ; la molette zoome
{{FitCanvasAction}} ajuste · {{ActualSizeAction}} affiche à 100 %</translation>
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
      <translation>{{ToolAction_fill}} · Remplissage ; clic · Appliquer la couleur active
Alt · Pipette temporaire
{{SwapColorsAction}} · Changer la couleur active
{{FillForegroundAction}} / {{FillBackgroundAction}} · Remplir avec premier plan / arrière-plan
Échap · Annuler le remplissage en cours
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir

Sélection / Calque remplit toutes les zones sélectionnées, ou le calque dans le canevas sans sélection. Une sélection vide ne fait rien. Contigu remplit les pixels connectés similaires : 0 exact, 255 toutes couleurs. Les deux respectent la couverture et l'opacité de la barre supérieure.

{{PanCanvasAction}} + glisser gauche / milieu · Panoramique
Molette · Zoom ; {{FitCanvasAction}} · Ajuster ; {{ActualSizeAction}} · 100 %</translation>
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
      <translation>{{ToolAction_eyedropper}} · Pipette ; clic / glisser · Prélever
Alt avec Pinceau / Gomme / Remplissage · Pipette temporaire
{{SwapColorsAction}} · Changer la couleur active
Échap · Terminer le prélèvement

Visible fusionné prélève le document visible. Calque actif ignore visibilité et opacité. L'alpha est conservé. L'anneau montre la couleur survolée en haut, l'actuelle en bas.

{{PanCanvasAction}} + glisser gauche / milieu · Panoramique
Molette · Zoom ; {{FitCanvasAction}} · Ajuster ; {{ActualSizeAction}} · 100 %</translation>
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
      <translation>{{ToolAction_text}} · Cliquer pour créer / modifier ; double-clic en Déplacement · Modifier le texte
Bouton Modifier le texte · Rouvrir le texte sélectionné, même vide

Sélectionnez des caractères pour les formater. Sans sélection, les réglages ne modifient que la saisie suivante. Tailles en pixels du document.

Entrée · Nouvelle ligne
{{FinishTextAction}} / Terminé · Finir
Échap · Annuler d'abord la composition, sinon terminer (garder les modifications)
Ctrl+A/C/X/V · Tout sélectionner / Copier / Couper / Coller
{{UndoAction}} / {{RedoAction}} · Annuler / Rétablir
Maj+flèches · Sélectionner
Ctrl+flèches · Parcourir les mots

Cliquer hors de la zone · Terminer sans créer de texte

Après modification : {{ToolAction_move}} · Déplacer ; {{LayerTransformAction}} · Transformer
La couleur du texte reste indépendante des couleurs de peinture.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.target">
      <source>Target</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.controls.shortcuts">
      <source>Controls &amp; shortcuts</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Commandes et raccourcis</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.smoothing">
      <source>Smoothing</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lissage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pressure">
      <source>Pressure</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pression</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.texture.grain">
      <source>Texture / Grain</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Texture / Grain</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.shortcuts">
      <source>Shortcuts</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Raccourcis</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.strength">
      <source>Strength</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intensité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.scale">
      <source>Scale</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.rotation">
      <source>Rotation</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.create.and.combine.selections.layertransformaction.transforms.the.selection.mask">
      <source>Create and combine selections. {{LayerTransformAction}} transforms the selection mask, not the layer.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Créer et combiner des sélections. {{LayerTransformAction}} transforme le masque, pas le calque.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.freehand.polygonal.and.magnetic.share.one.selection.mask.layertransformaction">
      <source>Freehand, Polygonal and Magnetic share one selection mask. {{LayerTransformAction}} transforms the mask, not the layer.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Main levée, Polygonal et Magnétique partagent un masque. {{LayerTransformAction}} transforme ce masque, pas le calque.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.raster.layer">
      <source>Raster layer</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque pixellisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.editable.shape.layer">
      <source>Editable shape layer</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque de forme modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.editable.text.layer">
      <source>Editable text layer</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque de texte modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.selection.boundary.selected.pixels.or.layer.geometry.according.to">
      <source>Selection boundary, selected pixels, or layer geometry — according to the command used.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contour de sélection, pixels sélectionnés ou géométrie du calque — selon la commande.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.under.mouse.picks.a.layer.active.layer.keeps.the">
      <source>Under mouse picks a layer; Active layer keeps the current target.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sous la souris choisit un calque ; Calque actif conserve la cible.</translation>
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
      <translation>{{ToolAction_lasso}} · Lasso
Main levée · Glisser pour tracer ; relâcher pour fermer
Polygonal · Cliquer les sommets
Magnétique · Suivre les contours ; clic pour ancrer
Ctrl+clic (Magnétique) · Segment droit
Polygonal / Magnétique : {{FinishOperationAction}}, clic droit, double-clic ou premier point · Fermer
{{RemovePointAction}} · Retirer le dernier point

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
      <translation>{{ToolAction_marquee}} · Sélection ; choisir Rectangle ou Ellipse près du nom
Glisser · Tracer la sélection
Maj · Contraindre carré/cercle
Avec une sélection, commencer avec Maj ajoute. Relâchez et appuyez de nouveau sur Maj pendant le tracé pour contraindre.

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
      <translation>Au départ : Maj · Ajouter ; Alt · Soustraire ; Maj+Alt · Intersection
Mode Remplacer : glisser la zone sélectionnée · Déplacer le masque
Échap · Annuler
{{NudgeLeftAction}} / {{NudgeRightAction}} / {{NudgeUpAction}} / {{NudgeDownAction}} · Déplacer le masque de 1 px ; Maj · Grand pas (Préférences)
{{ErasePixelsAction}} · Effacer les pixels sélectionnés ; sans sélection, vider le calque principal
{{ReselectAction}} · Reprendre la dernière sélection (enregistrée dans les projets)
{{SelectAllAction}} · Tout sélectionner ; {{DeselectAction}} · Désélectionner
{{InvertSelectionAction}} · Inverser ; {{LayerViaCopyAction}} · Calque par copie
{{LayerTransformAction}} · Transformer le masque ; {{FinishOperationAction}} / clic droit · Appliquer
Icône de réglage · Agrandir/réduire par côté ou tourner le masque
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir
{{FillForegroundAction}} / {{FillBackgroundAction}} · Remplissage premier plan / arrière-plan

{{PanCanvasAction}} + glisser gauche / milieu · Panoramique
Molette · Zoom ; {{FitCanvasAction}} · Ajuster ; {{ActualSizeAction}} · 100 %</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.light.weighted">
      <source>Light weighted</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pondération légère</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.custom.brush">
      <source>Custom Brush</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pinceau personnalisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.save.brush.preset.copy">
      <source>Save Brush Preset Copy</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer une copie du préréglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.preset.name">
      <source>Preset name</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nom du préréglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.unable.to.save.brush.preset">
      <source>Unable to Save Brush Preset</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrement du préréglage impossible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush.grain.unavailable">
      <source>Brush Grain Unavailable</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Texture de pinceau indisponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.unknown.brush.asset.1">
      <source>Unknown brush asset: %1</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ressource de pinceau inconnue : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush.preset.unavailable">
      <source>Brush Preset Unavailable</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préréglage de pinceau indisponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush.preset.storage.is.unavailable">
      <source>Brush preset storage is unavailable.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le stockage des préréglages est indisponible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.fill.the.active.layer.or.current.selection">
      <source>Fill the active layer or current selection.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplir le calque actif ou la sélection actuelle.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.pick.the.document.color.including.alpha.hold.alt.with">
      <source>Pick the document color, including alpha. Hold Alt with Brush, Eraser or Fill for temporary picking.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échantillonner la couleur et l'alpha. Maintenir Alt avec Pinceau, Gomme ou Remplissage pour prélever temporairement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.create.editable.text.without.baking.it.into.pixels">
      <source>Create editable text without baking it into pixels.</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Créer du texte modifiable sans le pixelliser.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.transform">
      <source>Transform</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.move">
      <source>Move</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.fill">
      <source>Fill</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fond</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.eyedropper">
      <source>Eyedropper</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pipette</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.text">
      <source>Text</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.select">
      <source>Select</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.lasso">
      <source>Lasso</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lasso</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.brush">
      <source>Brush</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="properties.panel.none">
      <source>None</source>
      <extracomment>PropertiesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PsdExportPanel</name>
    <message id="psd.export.panel.layered.psd">
      <source>Layered PSD</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD avec calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.flattened.psd">
      <source>Flattened PSD</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>PSD aplati</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.preserve.editable.text.where.supported">
      <source>Preserve editable text where supported</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conserver le texte modifiable si possible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.rasterize.all.text">
      <source>Rasterize all text</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixelliser tous les textes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.layer.conversion">
      <source>Layer conversion</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conversion des calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.attention.needed.only">
      <source>Attention needed only</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>À vérifier uniquement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.hide.groups">
      <source>Hide groups</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer les groupes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.layer">
      <source>Layer</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.output">
      <source>Output</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sortie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.one.visible.composite.pixel.layer.no.hidden.copies">
      <source>One visible-composite pixel layer; no hidden copies.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Un calque pixellisé du composite visible, sans copies masquées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.1.editable.2.pixel.consolidation.choices.3.omitted">
      <source>%1 editable · %2 pixel/consolidation choices · %3 omitted</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 modifiables · %2 pixellisés/regroupés · %3 omis</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.recommended.conversion">
      <source>Recommended conversion</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conversion recommandée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.keep.editable">
      <source>Keep editable</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conserver les éléments modifiables</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.consolidate.this.subtree.into.pixels">
      <source>Consolidate this subtree into pixels</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusionner cette arborescence en pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.bake.this.layer.into.pixels">
      <source>Bake this layer into pixels</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Convertir ce calque en pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.omit.from.this.export">
      <source>Omit from this export</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Omettre de cette exportation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.use.the.recommended.conversion.for.this.group">
      <source>Use the recommended conversion for this group.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Utiliser la conversion recommandée pour ce groupe.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.project.layer.appearance">
      <source>PSD stores the Project Layer as pixels. The source link stays in the Vulkana project.</source>
      <extracomment>Layer conversion details for a linked Vulkana project.</extracomment>
      <translation>Le PSD enregistre le calque de projet sous forme de pixels. Le lien vers la source est conservé dans le projet Vulkana.</translation>
    </message>
    <message id="psd.export.panel.keep.this.layer.editable.where.possible.otherwise.export.it">
      <source>Keep this layer editable where possible; otherwise export it as pixels.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Garder ce calque modifiable si possible ; sinon le pixelliser.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.keep.this.group.and.its.layers.editable">
      <source>Keep this group and its layers editable.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Garder ce groupe et ses calques modifiables.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.keep.this.layer.editable">
      <source>Keep this layer editable.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Garder ce calque modifiable.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.its.appearance.may.differ.outside.vulkana">
      <source> Its appearance may differ outside Vulkana.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> Son apparence peut différer en dehors de Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.combine.this.group.into.one.pixel.layer.in.the">
      <source>Combine this group into one pixel layer in the PSD.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusionner ce groupe en un calque pixellisé dans le PSD.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.export.this.layer.s.appearance.as.pixels">
      <source>Export this layer’s appearance as pixels.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exporter l’apparence de ce calque en pixels.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.leave.this.group.and.its.layers.out.of.the">
      <source>Leave this group and its layers out of the PSD.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exclure ce groupe et ses calques du PSD.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.leave.this.layer.out.of.the.psd">
      <source>Leave this layer out of the PSD.</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exclure ce calque du PSD.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.omit">
      <source>Omit</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Omettre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.consolidate">
      <source>Consolidate</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Regrouper en pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.export.panel.pixels">
      <source>Pixels</source>
      <extracomment>PsdExportPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>PsdImportDialog</name>
    <message id="psd.import.dialog.inspecting.document">
      <source>Inspecting document…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Analyse du document…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.attention.needed.only">
      <source>Attention needed only</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>À vérifier uniquement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.hide.groups">
      <source>Hide groups</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer les groupes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.all.text.as.raster">
      <source>Import all text as raster</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer tout le texte en pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.enable.preview">
      <source>Enable preview</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activer l’aperçu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.editable.conversion">
      <source>Editable conversion</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conversion modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.new.document.tab">
      <source>New document tab</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouvel onglet de document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.layers.in.the.current.document">
      <source>Layers in the current document</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques dans le document actuel</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.technical.report">
      <source>Technical report</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rapport technique</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.reading.metadata.and.checking.saved.raster.availability">
      <source>Reading metadata and checking saved raster availability…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lecture des métadonnées et vérification des images enregistrées…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.cancel">
      <source>Cancel</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.validate.import">
      <source>Validate Import</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Valider l’importation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.action">
      <source>Choose action…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisir une action…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.editable">
      <source>Import editable</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer comme élément modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.as.raster">
      <source>Import as raster</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer comme pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.base.pixels.only">
      <source>Base pixels only</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixels de base uniquement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.don.t.import">
      <source>Don’t import</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ne pas importer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.validating.and.preparing.proposed.import">
      <source>Validating and preparing proposed import…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Validation et préparation de l’importation proposée…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.rendering.proposed.preview">
      <source>Rendering proposed preview…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calcul de l’aperçu proposé…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.ready">
      <source>Import ready</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importation prête</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.confirm">
      <source>Confirm</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Confirmer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.saved.composite.as.one.image">
      <source>Saved composite as one image</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Composite enregistré en une image</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.psd.1">
      <source>Import PSD · %1</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer un PSD · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.1.layers.ready.2.mib.layer.mask.pixels.3">
      <source>%1 layers ready · %2 MiB layer/mask pixels · %3 MiB estimated working memory.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques prêts : %1 · %2 MiB de pixels/masques · mémoire estimée : %3 MiB.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.psd">
      <source>Import PSD</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer un PSD</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.layer.detected.type">
      <source>Layer / detected type</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque / type détecté</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.conversion">
      <source>Conversion</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Conversion</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.settings.then.validate.to.preview.the.import">
      <source>Choose settings, then validate to preview the import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez les réglages, puis validez pour prévisualiser l'importation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.preview.disabled">
      <source>Preview disabled.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu désactivé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.preparing.preview">
      <source>Preparing preview…</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préparation de l’aperçu…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.this.layer.is.excluded.with.its.group">
      <source>This layer is excluded with its group.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ce calque est exclu avec son groupe.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.how.to.bring.this.content.into.vulkana">
      <source>Choose how to bring this content into Vulkana.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez comment importer ce contenu dans Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.keep.this.layer.editable.in.vulkana">
      <source>Keep this layer editable in Vulkana.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Garder ce calque modifiable dans Vulkana.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.the.saved.layer.image.as.pixels.instead.of">
      <source>Import the saved layer image as pixels instead of editable text or shapes.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer l'image enregistrée du calque en pixels, au lieu de texte ou de formes modifiables.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.import.only.the.original.pixels.without.unsupported.effects.or">
      <source>Import only the original pixels, without unsupported effects or clipping.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer uniquement les pixels d'origine, sans effets ni écrêtage non pris en charge.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.leave.this.group.and.its.layers.out.of.the">
      <source>Leave this group and its layers out of the import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exclure ce groupe et ses calques de l'importation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.leave.this.layer.out.of.the.import">
      <source>Leave this layer out of the import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exclure ce calque de l'importation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.ancestor.excluded">
      <source>Ancestor excluded</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Parent exclu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.clipping.base.omitted">
      <source>Clipping base omitted</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Base d'écrêtage exclue</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.ready.to.validate.your.import.settings">
      <source>Ready to validate your import settings.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Prêt à valider les réglages d'importation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.an.action.for.each.unsupported.layer.or.group">
      <source>Choose an action for each unsupported layer or group.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisissez une action pour chaque calque ou groupe non pris en charge.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.choose.action.2">
      <source>Choose action</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Choisir une action</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.raster">
      <source>Raster</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.automatic">
      <source>Automatic</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Automatique</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.substitution">
      <source>Substitution</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Substitution</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.one.saved.image.layer.choices.are.ignored">
      <source>
One saved image; layer choices are ignored.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>
Une image enregistrée ; les choix de calques sont ignorés.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.its.appearance.may.differ.from.the.original">
      <source> Its appearance may differ from the original.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> Son apparence peut différer de l'original.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="psd.import.dialog.include.the.clipping.base.or.choose.base.pixels.only">
      <source> Include the clipping base, or choose Base pixels only or Don’t import.</source>
      <extracomment>PsdImportDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> Incluez la base d'écrêtage, ou choisissez Pixels de base uniquement ou Ne pas importer.</translation>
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
      <translation>GÉOMÉTRIE LOCALE</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.intrinsic.geometry.before.layer.transforms.changes.geometry.not.stroke">
      <source>Intrinsic geometry before layer transforms. Changes geometry, not stroke width; {{LayerTransformAction}} scales both together.</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Géométrie avant transformation du calque. Ne change pas l'épaisseur du contour ; {{LayerTransformAction}} redimensionne les deux.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.vertices">
      <source>VERTICES</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>SOMMETS</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.line.and.polygon.vertices.use.the.local.geometry.frame">
      <source>Line and polygon vertices use the local geometry frame. X points right; Y points down. Enlarge Width/Height to extend this frame. Whole-layer transforms preserve these coordinates.</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les sommets utilisent le repère local : X vers la droite, Y vers le bas. Augmentez Largeur/Hauteur pour l'étendre. Les transformations du calque préservent ces coordonnées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.1.create.a.new.editable.shape">
      <source>%1 — create a new editable shape</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 — créer une forme modifiable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.fill.color">
      <source>Fill color</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur de fond</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.independent.shape.fill.color.and.alpha">
      <source>Independent shape fill color and alpha</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur et opacité indépendantes du fond de la forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.stroke.color">
      <source>Stroke color</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur du contour</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.independent.shape.stroke.color.and.alpha">
      <source>Independent shape stroke color and alpha</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur et opacité indépendantes du contour de la forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.explicit.transform.session.layertransformaction.finishoperationaction.applies.escape.cancels.the">
      <source>Explicit transform session · {{LayerTransformAction}} · {{FinishOperationAction}} applies · Escape cancels the session</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Session de transformation · {{LayerTransformAction}} · {{FinishOperationAction}} applique · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shape.options.page.transform">
      <source>Transform</source>
      <extracomment>ShapeOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ShortcutsPanel</name>
    <message id="shortcuts.panel.find.a.command">
      <source>Find a command…</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rechercher une commande…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.command">
      <source>Command</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Commande</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.category">
      <source>Category</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Catégorie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.binding">
      <source>Binding</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Raccourci</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.hold.to.activate.release.restores.the.previous.state">
      <source>Hold to activate; release restores the previous state.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Maintenir pour activer ; relâcher rétablit l'état précédent.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.shared.by.layers.and.pixel.selections.hold.shift.for">
      <source>Shared by layers and pixel selections. Hold Shift for the larger step.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Commun aux calques et sélections. Maintenir Maj pour le grand pas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.lasso.anchor.polygon.vertex.or.focused.curve.point.text">
      <source>Lasso anchor, polygon vertex, or focused curve point. Text deletion is unchanged.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Point de lasso, sommet de polygone ou point de courbe actif. Suppression de texte inchangée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.apply.transform.crop.or.finish.a.lasso.polygon.enter">
      <source>Apply Transform / Crop or finish a lasso / polygon. Enter in text still inserts a new line.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer Transformation/Recadrage ou terminer un lasso/polygone. Entrée dans le texte insère toujours une ligne.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.focused.text.fields.and.panel.navigation.keep.their.ordinary">
      <source>Focused text fields and panel navigation keep their ordinary editing keys.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les champs de texte et la navigation conservent leurs touches habituelles.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.change">
      <source>Change…</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.clear.binding">
      <source>Clear binding</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le raccourci</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.restore.defaults">
      <source>Restore defaults</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir les valeurs par défaut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.assign.and.clear.conflicts">
      <source>Assign and clear conflicts</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Attribuer et supprimer les conflits</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.cancel.binding">
      <source>Cancel binding</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler l’attribution</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.escape.always.cancels.and.cannot.be.rebound.gesture.modifiers">
      <source>Escape always cancels and cannot be rebound. Gesture modifiers (Shift, Alt, Ctrl) and field navigation stay fixed. The same key is allowed in non-overlapping editing contexts.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échap annule toujours et ne peut être réassigné. Maj, Alt, Ctrl et la navigation restent fixes. Une touche peut servir dans des contextes distincts.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.press.a.key.combination.for.1.escape.cancels">
      <source>Press a key combination for %1. Escape cancels.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appuyez sur une combinaison pour %1. Échap annule.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.try.another.key.or.escape.to.cancel">
      <source> Try another key, or Escape to cancel.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation> Essayez une autre touche, ou Échap pour annuler.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="shortcuts.panel.1.is.already.assigned.to.2.in.an.overlapping">
      <source>%1 is already assigned to %2 in an overlapping context. Assigning it here clears those bindings.</source>
      <extracomment>ShortcutsPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 est déjà assigné à %2 dans un contexte commun. L'assigner ici supprime ces raccourcis.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>SwatchesPanel</name>
    <message id="swatches.panel.swatches">
      <source>Swatches</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nuancier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.default.color.swatches">
      <source>Default color swatches</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nuancier par défaut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.custom">
      <source>Custom</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Personnalisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.add.custom.color">
      <source>Add custom color</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter une couleur personnalisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.delete.selected.custom.color">
      <source>Delete selected custom color</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer la couleur personnalisée sélectionnée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.custom.color.swatches">
      <source>Custom color swatches</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nuancier personnalisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="swatches.panel.edit.custom.color">
      <source>Edit custom color</source>
      <extracomment>SwatchesPanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier la couleur personnalisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>TextController</name>
    <message id="text.controller.font.family.selected.characters.or.insertion.style">
      <source>Font family • selected characters or insertion style</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Police • caractères sélectionnés ou style de saisie</translation>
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
      <translation>Taille de police en pixels du document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.text.color.independent.of.the.global.colors">
      <source>Text color • independent of the global colors</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur du texte • indépendante des couleurs globales</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.mixed.styles">
      <source>Mixed styles</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Styles multiples</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.text.color">
      <source>Text color</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couleur du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.align.current.paragraphs.left">
      <source>Align current paragraphs left</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aligner les paragraphes actuels à gauche</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.align.current.paragraphs.center">
      <source>Align current paragraphs center</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Centrer les paragraphes actuels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.align.current.paragraphs.right">
      <source>Align current paragraphs right</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aligner les paragraphes actuels à droite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.finish.editing.finishtextaction.enter.inserts.a.new.line">
      <source>Finish editing ({{FinishTextAction}}). Enter inserts a new line.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Terminer ({{FinishTextAction}}). Entrée insère une ligne.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.unable.to.finish.text.history.keep.editing.and.retry">
      <source>Unable to finish text history; keep editing and retry.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de finaliser l'historique du texte ; continuez et réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.text.limit.256.kib.per.layer">
      <source>Text limit: 256 KiB per layer</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Limite de texte : 256 Kio par calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.this.text.exceeds.the.full.resolution.preview.budget.its">
      <source>This text exceeds the full-resolution preview budget. Its editable data is retained.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ce texte dépasse le budget d'aperçu pleine résolution. Ses données modifiables sont conservées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.not.enough.memory.to.render.this.text.its.editable">
      <source>Not enough memory to render this text. Its editable data is retained.</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mémoire insuffisante pour afficher ce texte. Ses données modifiables sont conservées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.done">
      <source>Done</source>
      <extracomment>TextController presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Terminé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ThirdPartyNoticesDialog</name>
    <message id="third.party.notices.dialog.third.party.notices">
      <source>Third-party Notices</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mentions des tiers</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.close">
      <source>Close</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.search.components.or.license.text">
      <source>Search components or license text…</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rechercher un composant ou une licence…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.open.full.local.notices">
      <source>Open full local notices</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir les notices locales complètes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.back.to.components">
      <source>Back to components</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Retour aux composants</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.sources.details.online">
      <source>Sources &amp;&amp; details online</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sources et détails en ligne</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.the.local.notices.could.not.be.opened">
      <source>The local notices could not be opened.</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d’ouvrir les notices locales.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.vulkana.1.qt.uses.lgpl.v3.full.license.copies">
      <source>Vulkana %1 · Qt uses LGPL v3; full license copies are available below.</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vulkana %1 · Qt utilise la LGPL v3 ; licences complètes ci-dessous.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="third.party.notices.dialog.no.matching.components">
      <source>No matching components.</source>
      <extracomment>ThirdPartyNoticesDialog presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aucun composant correspondant.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>TransformOptionsPage</name>
    <message id="transform.options.page.scale.x">
      <source>Scale X: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle X : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.scale.y">
      <source>Scale Y: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle Y : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.w">
      <source>W: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>L : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.h">
      <source>H: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>H : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.local.scale.at.the.quad.center.edits.preserve.the">
      <source>Local scale at the quad center; edits preserve the distortion. Negative values flip.</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle locale au centre du quadrilatère ; déformation préservée. Les valeurs négatives retournent.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.scale.relative.to.original.pixels.negative.values.flip">
      <source>Scale relative to original pixels; negative values flip</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échelle par rapport aux pixels d'origine ; valeurs négatives pour retourner</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.selection.mode">
      <source>Selection mode</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode de sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.rotate.by">
      <source>Rotate by: </source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation de : </translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.rotate.the.selected.set.clockwise.about.its.shared.center">
      <source>Rotate the selected set clockwise about its shared center; resets after each action</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tourner la sélection dans le sens horaire autour du centre commun ; remise à zéro après chaque action</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.clockwise.rotation.in.document.space">
      <source>Clockwise rotation in document space</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rotation horaire dans l’espace du document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.active.layer">
      <source>Active layer</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.active.layer.move.the.selected.set.without.picking.another">
      <source>Active layer — move the selected set without picking another layer</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque actif — déplacer la sélection sans choisir un autre calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.under.mouse">
      <source>Under mouse</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sous le pointeur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.under.mouse.click.content.to.select.shift.click.toggles">
      <source>Under mouse — click content to select; Shift-click toggles; drag selected layers together</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sous la souris — clic pour sélectionner ; Maj+clic bascule ; glisser déplace les calques ensemble</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.lock.ratio">
      <source>Lock ratio</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Verrouiller les proportions</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.lock.ratio.keep.aspect.ratio.shift.temporarily.toggles.while">
      <source>Lock ratio — keep aspect ratio; Shift temporarily toggles while scaling</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Verrouiller les proportions — Maj inverse temporairement lors du redimensionnement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.horizontally">
      <source>Flip horizontally</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Symétrie horizontale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.horizontally.in.target.local.space">
      <source>Flip horizontally in target-local space</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Symétrie horizontale dans l’espace local de la cible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.vertically">
      <source>Flip vertically</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Symétrie verticale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.flip.vertically.in.target.local.space">
      <source>Flip vertically in target-local space</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Symétrie verticale dans l’espace local de la cible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.transform.layer.layertransformaction">
      <source>Transform layer · {{LayerTransformAction}}</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer le calque · {{LayerTransformAction}}</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.apply.transform.finishoperationaction">
      <source>Apply transform · {{FinishOperationAction}}</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer la transformation · {{FinishOperationAction}}</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.cancel.transform.escape">
      <source>Cancel transform · Escape</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler la transformation · Échap</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.transform.active.finishoperationaction.applies.escape.cancels">
      <source>Transform active · {{FinishOperationAction}} applies · Escape cancels</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation active · {{FinishOperationAction}} applique · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="transform.options.page.transform">
      <source>Transform</source>
      <extracomment>TransformOptionsPage presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>UpdateService</name>
    <message id="update.service.invalid.portable.zip">
      <source>The download is not a ZIP archive. No file was saved.</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le téléchargement n’est pas une archive ZIP. Aucun fichier n’a été enregistré.</translation>
    </message>
    <message id="update.service.portable.zip.saved">
      <source>ZIP saved and SHA-256 verified.</source>
      <extracomment>Windows portable download. Preserve ZIP, SHA-256 and file patterns. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>ZIP enregistré et SHA-256 vérifié.</translation>
    </message>
    <message id="update.service.the.request.timed.out.please.try.again">
      <source>The request timed out. Please try again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La demande a expiré. Veuillez réessayer.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.update.verified.and.ready.restart.when.you.re.ready">
      <source>Update verified and ready. Restart when you're ready.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mise à jour vérifiée et prête. Redémarrez quand vous le souhaitez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.this.build.has.no.comparable.release.version.to.simulate">
      <source>This build has no comparable release version to simulate.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cette compilation n'a pas de version comparable à simuler.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.vulkana.1.is.available">
      <source>Vulkana %1 is available.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vulkana %1 est disponible.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.this.build.s.version.cannot.be.incremented.for.the">
      <source>This build's version cannot be incremented for the update preview.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'incrémenter cette version pour simuler la mise à jour.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.update.information.exceeds.the.size.limit">
      <source>The update information exceeds the size limit.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les informations de mise à jour dépassent la taille autorisée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.update.information.is.invalid.try.again.or.open">
      <source>The update information is invalid. Try again or open the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Informations de mise à jour invalides. Réessayez ou ouvrez la page de téléchargement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.updates.are.not.configured.for.this.build">
      <source>Updates are not configured for this build.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les mises à jour ne sont pas configurées pour cette version.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.this.build.has.no.comparable.release.version.please.use">
      <source>This build has no comparable release version. Please use the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cette compilation n'a pas de version comparable. Utilisez la page de téléchargement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.checking.for.updates">
      <source>Checking for updates…</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Recherche de mises à jour…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.use.the.appimage.update.action.to.replace.the.running">
      <source>Use the AppImage update action to replace the running image.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Utilisez la commande de mise à jour AppImage pour remplacer le fichier en cours.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.run.a.user.owned.appimage.from.a.writable.folder">
      <source>Run a user-owned AppImage from a writable folder to update it. Extracted builds can use the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pour mettre à jour, lancez un fichier AppImage vous appartenant depuis un dossier accessible en écriture. Pour une version extraite, utilisez la page de téléchargement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.cannot.lock.the.appimage.for.update.check.folder.permissions">
      <source>Cannot lock the AppImage for update. Check folder permissions or finish the other update.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de verrouiller le fichier AppImage. Vérifiez les droits du dossier ou terminez l'autre mise à jour.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.running.appimage.file.could.not.be.verified.use">
      <source>The running AppImage file could not be verified. Use the download page.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de vérifier le fichier AppImage en cours. Utilisez la page de téléchargement.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.failed.to.write.the.download.check.the.folder.permissions">
      <source>Failed to write the download. Check the folder permissions and free space.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec d'écriture du téléchargement. Vérifiez les droits du dossier et l'espace libre.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.downloading.vulkana.1">
      <source>Downloading Vulkana %1…</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Téléchargement de Vulkana %1…</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.cancelled.no.download.was.saved">
      <source>Cancelled. No download was saved.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annulé. Aucun téléchargement enregistré.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.server.returned.http.1.please.try.again">
      <source>The server returned HTTP %1. Please try again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le serveur a renvoyé HTTP %1. Réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.server.response.exceeds.the.download.size.limit">
      <source>The server response exceeds the download size limit.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>La réponse du serveur dépasse la taille de téléchargement autorisée.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.could.not.complete.the.request.1">
      <source>Could not complete the request: %1</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de terminer la demande : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.you.have.the.latest.version">
      <source>You have the latest version.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vous disposez de la dernière version.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.checksum.verification.failed.no.download.was.saved.please.try">
      <source>Checksum verification failed. No download was saved. Please try again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de vérification de l'empreinte. Aucun téléchargement enregistré. Réessayez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.verified.download.is.not.a.supported.deb.package">
      <source>The verified download is not a supported DEB package. No download was saved.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le téléchargement vérifié n'est pas un paquet DEB pris en charge. Aucun fichier enregistré.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.verified.download.is.not.an.x86.64.type">
      <source>The verified download is not an x86-64 Type 2 AppImage. The current image is unchanged.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le téléchargement vérifié n'est pas un fichier AppImage x86-64 de type 2. Le fichier actuel reste inchangé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.the.appimage.changed.during.download.it.was.not.replaced">
      <source>The AppImage changed during download. It was not replaced. Check for updates again.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le fichier AppImage a changé pendant le téléchargement. Il n'a pas été remplacé. Recherchez à nouveau les mises à jour.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.failed.to.make.the.update.executable.the.current.image">
      <source>Failed to make the update executable. The current image is unchanged.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible de rendre la mise à jour exécutable. Le fichier actuel reste inchangé.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.failed.to.save.the.download.check.the.folder.permissions">
      <source>Failed to save the download. Check the folder permissions and free space.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec d'enregistrement du téléchargement. Vérifiez les droits et l'espace libre.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.appimage.replaced.and.sha.256.verified.restart.when.you">
      <source>AppImage replaced and SHA-256 verified. Restart when you're ready.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fichier AppImage remplacé, empreinte SHA-256 vérifiée. Redémarrez quand vous le souhaitez.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="update.service.download.saved.and.sha.256.verified.install.the.1">
      <source>Download saved and SHA-256 verified. Install the %1 manually when ready; Vulkana will not run it.</source>
      <extracomment>UpdateService presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Téléchargement enregistré, empreinte SHA-256 vérifiée. Installez le fichier %1 manuellement ; Vulkana ne l'exécutera pas.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Blend names</name>
    <message id="blend.normal">
      <source>Normal</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Normal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.multiply">
      <source>Multiply</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Produit</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.screen">
      <source>Screen</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Superposition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.overlay">
      <source>Overlay</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Incrustation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.soft-light">
      <source>Soft Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Lumière tamisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.hard-light">
      <source>Hard Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Lumière crue</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.darken">
      <source>Darken</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Obscurcir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.lighten">
      <source>Lighten</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Éclaircir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.difference">
      <source>Difference</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Différence</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.exclusion">
      <source>Exclusion</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Exclusion</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.hue">
      <source>Hue</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Teinte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.saturation">
      <source>Saturation</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Saturation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.color">
      <source>Color</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.luminosity">
      <source>Luminosity</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Luminosité</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.color-dodge">
      <source>Color Dodge</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Densité couleur −</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.linear-dodge">
      <source>Linear Dodge (Add)</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Densité linéaire − (Ajout)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.color-burn">
      <source>Color Burn</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Densité couleur +</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.linear-burn">
      <source>Linear Burn</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Densité linéaire +</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.subtract">
      <source>Subtract</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Soustraction</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.divide">
      <source>Divide</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Division</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.dissolve">
      <source>Dissolve</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Dissolution</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.darker-color">
      <source>Darker Color</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Couleur plus foncée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.lighter-color">
      <source>Lighter Color</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Couleur plus claire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.vivid-light">
      <source>Vivid Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Lumière vive</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.linear-light">
      <source>Linear Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Lumière linéaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.pin-light">
      <source>Pin Light</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Lumière ponctuelle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="blend.hard-mix">
      <source>Hard Mix</source>
      <extracomment>Native blend name; stable document identifiers are not translated.</extracomment>
      <translation>Mélange maximal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Adjustment names</name>
    <message id="adjustment.exposure">
      <source>Exposure</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Exposition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.brightness-contrast">
      <source>Brightness / Contrast</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Luminosité / Contraste</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.levels">
      <source>Levels</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Niveaux</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.curves">
      <source>Curves</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Courbes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.hue-saturation">
      <source>Hue / Saturation</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Teinte / Saturation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.vibrance">
      <source>Vibrance</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Vibrance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.color-balance">
      <source>Color Balance</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Balance des couleurs</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.warmth-tint">
      <source>Warmth / Tint</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Chaleur / Nuance</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.black-white">
      <source>Black &amp; White</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Noir et blanc</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="adjustment.invert">
      <source>Invert</source>
      <extracomment>Native adjustment name; stable document identifiers are not translated.</extracomment>
      <translation>Négatif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Effect names</name>
    <message id="effect.stroke">
      <source>Stroke</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Contour</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.drop-shadow">
      <source>Drop Shadow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Ombre portée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.inner-shadow">
      <source>Inner Shadow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Ombre interne</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.outer-glow">
      <source>Outer Glow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Lueur externe</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.inner-glow">
      <source>Inner Glow</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Lueur interne</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.color-overlay">
      <source>Color Overlay</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Incrustation de couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.gradient-overlay">
      <source>Gradient Overlay</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Incrustation en dégradé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="effect.bevel-emboss">
      <source>Bevel &amp; Emboss</source>
      <extracomment>Native effect name; stable document identifiers are not translated.</extracomment>
      <translation>Biseautage et estampage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Filter names</name>
    <message id="filter.gaussian-blur">
      <source>Gaussian Blur</source>
      <extracomment>Native filter name; stable document identifiers are not translated.</extracomment>
      <translation>Flou gaussien</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filter.motion-blur">
      <source>Motion Blur</source>
      <extracomment>Native filter name; stable document identifiers are not translated.</extracomment>
      <translation>Flou directionnel</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="filter.lens-blur">
      <source>Lens / Bokeh Blur</source>
      <extracomment>Native filter name; stable document identifiers are not translated.</extracomment>
      <translation>Flou d’objectif / Bokeh</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>WorkspacePanel</name>
    <message id="workspace.panel.drag.to.move.or.dock.this.panel">
      <source>Drag to move or dock this panel</source>
      <extracomment>WorkspacePanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Glissez pour déplacer ou ancrer ce panneau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="workspace.panel.drag.to.resize.panel">
      <source>Drag to resize panel</source>
      <extracomment>WorkspacePanel presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Faites glisser pour redimensionner le panneau</translation>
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
Indisponible : %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.unavailable.1">
      <source>Unavailable · %1</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Indisponible · %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.missing.brush.asset.id.1">
      <source>Missing brush asset ID: %1</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ressource de pinceau manquante : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.1.unavailable">
      <source>%1 · Unavailable</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 · Indisponible</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.current.1.2">
      <source>Current %1: %2</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>%1 actuel : %2</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.brush.tip">
      <source>brush tip</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>pointe de pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="brush.component.picker.brush.grain">
      <source>brush grain</source>
      <extracomment>BrushComponentPicker presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>texture du pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ToolOptionsBar</name>
    <message id="tool.options.bar.tool.options">
      <source>Tool Options</source>
      <extracomment>ToolOptionsBar presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Options de l’outil</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="tool.options.bar.previous.tool.settings">
      <source>Previous tool settings</source>
      <extracomment>ToolOptionsBar presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglages précédents de l’outil</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="tool.options.bar.more.tool.settings">
      <source>More tool settings</source>
      <extracomment>ToolOptionsBar presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Autres réglages de l’outil</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>RulerStrip</name>
    <message id="ruler.strip.horizontal.ruler">
      <source>Horizontal ruler</source>
      <extracomment>RulerStrip presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle horizontale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="ruler.strip.vertical.ruler">
      <source>Vertical ruler</source>
      <extracomment>RulerStrip presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle verticale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="ruler.strip.drag.ruler.to.its.opposite.workspace.edge">
      <source>Drag ruler to its opposite workspace edge</source>
      <extracomment>RulerStrip presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Glissez la règle vers le bord opposé de l’espace de travail</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>EditorShortcuts</name>
    <message id="editor.shortcuts.use.one.key.or.key.combination.not.a.multi">
      <source>Use one key or key combination, not a multi-step sequence.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Utilisez une touche ou combinaison, pas une séquence successive.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.escape.is.reserved.for.cancellation">
      <source>Escape is reserved for cancellation.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échap est réservé à l’annulation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.modifier.keys.on.their.own.are.reserved">
      <source>Modifier keys on their own are reserved.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Les touches de modification seules sont réservées.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.keep.typing.and.enter.available.for.text.use.a">
      <source>Keep typing and Enter available for text. Use a modified key or a function key.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réservez la saisie et Entrée au texte. Utilisez un modificateur ou une touche de fonction.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.that.key.combination.is.reserved.for.text.editing.and">
      <source>That key combination is reserved for text editing and navigation.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cette combinaison est réservée au texte et à la navigation.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.shift.is.reserved.for.the.larger.nudge.step.choose">
      <source>Shift is reserved for the larger nudge step. Choose the base binding without Shift.</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Maj est réservé au grand pas. Choisissez le raccourci de base sans Maj.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.new.document">
      <source>New document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.file">
      <source>File</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fichier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.open.document">
      <source>Open document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ouvrir un document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.close.document">
      <source>Close document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fermer le document</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.next.document">
      <source>Next document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Document suivant</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.view">
      <source>View</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vue</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.previous.document">
      <source>Previous document</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Document précédent</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.save">
      <source>Save</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.save.as">
      <source>Save as</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Enregistrer sous</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.import.image.as.layer">
      <source>Import image as layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Importer une image comme calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.export">
      <source>Export</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exporter</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.export.again">
      <source>Export again</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Exporter à nouveau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.quit">
      <source>Quit</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Quitter</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.undo">
      <source>Undo</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.edit">
      <source>Edit</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Édition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.redo">
      <source>Redo</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rétablir</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.paste.image.as.layer">
      <source>Paste image as layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Coller l’image comme calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.preferences">
      <source>Preferences</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Préférences</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.transform.layers.selection">
      <source>Transform layers / selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer les calques / la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.transform.selection">
      <source>Transform Selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.select">
      <source>Select</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.transform.selected.pixels">
      <source>Transform Selected Pixels</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer les pixels sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.erase.selection.clear.raster.layer">
      <source>Erase selection / clear raster layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effacer la sélection / vider le calque pixellisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fill.with.foreground">
      <source>Fill with foreground</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplir avec le premier plan</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fill.with.background">
      <source>Fill with background</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Remplir avec l’arrière-plan</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.apply.finish.canvas.operation">
      <source>Apply / finish canvas operation</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Appliquer / terminer l’opération sur le canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.editing.operations">
      <source>Editing operations</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opérations d’édition</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.remove.point.last.anchor">
      <source>Remove point / last anchor</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le point / le dernier ancrage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.finish.text.editing">
      <source>Finish text editing</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Terminer l’édition du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.left">
      <source>Nudge layers / selection left</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décaler les calques / la sélection vers la gauche</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.right">
      <source>Nudge layers / selection right</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décaler les calques / la sélection vers la droite</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.up">
      <source>Nudge layers / selection up</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décaler les calques / la sélection vers le haut</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.nudge.layers.selection.down">
      <source>Nudge layers / selection down</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Décaler les calques / la sélection vers le bas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.new.raster.layer">
      <source>New raster layer</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau calque pixellisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.layers">
      <source>Layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.delete.selected.layers">
      <source>Delete selected layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.duplicate.selected.layers">
      <source>Duplicate selected layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dupliquer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.rename.layer.folder.group">
      <source>Rename layer / folder / group</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Renommer le calque / dossier / groupe</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.new.folder">
      <source>New folder</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Nouveau dossier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.group.selected">
      <source>Group selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Regrouper la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.ungroup">
      <source>Ungroup</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Dissocier</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.merge.selected">
      <source>Merge selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fusionner la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.rasterize.layers">
      <source>Rasterize layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pixelliser les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.hide.selected">
      <source>Hide selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.reveal.selected">
      <source>Reveal selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.isolate.selected">
      <source>Isolate selected</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Isoler la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.show.all.layers">
      <source>Show all layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher tous les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.select.all.pixels">
      <source>Select all pixels</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélectionner tous les pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.selection">
      <source>Selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.deselect">
      <source>Deselect</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Désélectionner</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.invert.selection">
      <source>Invert selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Intervertir la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.reselect.last.selection">
      <source>Reselect last selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Rappeler la dernière sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.show.grow.shrink.controls">
      <source>Show Grow / Shrink controls</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher les commandes Dilater / Contracter</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.refine.selection">
      <source>Refine Selection</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.refine.mask">
      <source>Refine Mask</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer le masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.layer.via.copy">
      <source>Layer via copy</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque par copie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.move">
      <source>Move</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacement</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.tools">
      <source>Tools</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Outils</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.layer.crop">
      <source>Layer crop</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Recadrage du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.lasso">
      <source>Lasso</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lasso</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.select.by.color">
      <source>Select by color</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection par couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.smart.select">
      <source>Smart select</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Sélection intelligente</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.brush">
      <source>Brush</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.toggle.erase.mode">
      <source>Toggle erase mode</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activer/désactiver la gomme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.cloning">
      <source>Cloning</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Duplication</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.local.blur">
      <source>Local blur</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Flou local</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fill">
      <source>Fill</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fond</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.text">
      <source>Text</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.shape">
      <source>Shape</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.measure.tool">
      <source>Measure tool</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Outil de mesure</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.temporary.measure.hold">
      <source>Temporary Measure (hold)</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mesure temporaire (maintenir)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.eyedropper">
      <source>Eyedropper</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Pipette</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.decrease.brush.tool.size">
      <source>Decrease brush / tool size</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réduire la taille du pinceau / de l’outil</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.increase.brush.tool.size">
      <source>Increase brush / tool size</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Agrandir le pinceau / l’outil</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.switch.active.color">
      <source>Switch active color</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Changer la couleur active</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.change.canvas.size">
      <source>Change canvas size</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier la taille du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.view.canvas">
      <source>View &amp; canvas</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Affichage et canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.fit.canvas">
      <source>Fit canvas</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajuster à la fenêtre</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.100.zoom">
      <source>100% zoom</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Zoom à 100 %</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.pan.canvas.hold">
      <source>Pan canvas (hold)</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacer la vue (maintenir)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.pixel.preview">
      <source>Pixel preview</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aperçu des pixels</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.selected.layer.outlines">
      <source>Selected-layer outlines</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Contours des calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.toggle.snapping">
      <source>Toggle snapping</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Activer/désactiver le magnétisme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.snap.to.canvas">
      <source>Snap to canvas</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Magnétisme du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.snap.to.layers">
      <source>Snap to layers</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Magnétisme des calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.horizontal.ruler">
      <source>Horizontal ruler</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle horizontale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="editor.shortcuts.vertical.ruler">
      <source>Vertical ruler</source>
      <extracomment>EditorShortcuts presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Règle verticale</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowAdjustments</name>
    <message id="main.window.adjustments.could.not.begin.adjustment.1">
      <source>Could not begin adjustment: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Démarrage du réglage impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.adjustment.preview.failed.1">
      <source>Adjustment preview failed: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Échec de l’aperçu du réglage : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.could.not.record.the.adjustment.preview.retained.retry.or">
      <source>Could not record the adjustment. Preview retained; retry or Escape to cancel.</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Impossible d'enregistrer le réglage. Aperçu conservé ; réessayez ou appuyez sur Échap pour annuler.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.could.not.finish.adjustment.1">
      <source>Could not finish adjustment: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Finalisation du réglage impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.could.not.capture.adjustment.mask.1">
      <source>Could not capture adjustment mask: %1</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Capture du masque de réglage impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.adjustments.adjustments">
      <source>Adjustments</source>
      <extracomment>MainWindowAdjustments presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglages</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowCrop</name>
    <message id="main.window.crop.layer.crop">
      <source>Layer Crop</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Recadrage du calque</translation>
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
      <translation>{{ToolAction_crop}} · Recadrer le calque principal sans supprimer les pixels
Poignées · Redimensionner ; glisser dedans · Déplacer le cadre
Maj · Inverser le verrouillage des proportions ; Alt · Depuis le centre
{{FinishOperationAction}} / Appliquer / clic droit · Terminer
Échap · Annuler toute la session de recadrage
{{UndoAction}} / {{RedoAction}} · Annuler / rétablir

Chanfrein : tirer les coins vers l'intérieur ; Alt change aussi le coin opposé. Les poignées latérales redimensionnent. Désactiver Chanfrein conserve les coupes. Réinitialiser révèle la source complète ; l'œil la prévisualise. Dimensions en pixels locaux. {{LayerTransformAction}} transforme le calque, pas le cadre.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.crop.layer.crop.needs.a.primary.raster.text.or.shape">
      <source>Layer Crop needs a primary raster, text or shape layer with available, invertible content. Select a child instead of a folder/group.</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Le recadrage nécessite un calque de pixels, texte ou forme avec contenu inversible. Sélectionnez un enfant plutôt qu'un groupe/dossier.</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.crop.could.not.start.layer.crop.1">
      <source>Could not start layer crop: %1</source>
      <extracomment>MainWindowCrop presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Démarrage du recadrage impossible : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>MainWindowLasso</name>
    <message id="main.window.lasso.click.anchors.1.removes.2.double.click.closes.escape">
      <source>Click anchors · %1 removes · %2/double-click closes · Escape cancels</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Cliquer pour ancrer · %1 supprime · %2/double-clic ferme · Échap annule</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.lasso.cancelled.1">
      <source>Lasso cancelled: %1</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Lasso annulé : %1</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.is.catching.up.wait.before.placing.more.anchors">
      <source>Magnetic is catching up; wait before placing more anchors</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calcul magnétique en cours ; attendez avant d'ajouter des points</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.is.catching.up.wait.before.closing">
      <source>Magnetic is catching up; wait before closing</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calcul magnétique en cours ; attendez avant de fermer</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.manual.segment.weak.outside.large.search.ctrl.click">
      <source>Magnetic: manual segment (weak/outside/large search) · Ctrl+click forces straight</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Magnétique : segment manuel (faible/hors zone/recherche étendue) · Ctrl+clic impose une ligne</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.lasso.magnetic.edge.following.click.anchors.ctrl.click.straight.1">
      <source>Magnetic: edge following · Click anchors · Ctrl+click straight · %1 removes · %2 closes</source>
      <extracomment>MainWindowLasso presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Magnétique : suivi des contours · clic ancre · Ctrl+clic trace droit · %1 supprime · %2 ferme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>History</name>
    <message id="history.hide.selected.layers">
      <source>Hide selected layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masquer les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.show.selected.layers">
      <source>Show selected layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.isolate.selected.layers">
      <source>Isolate selected layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Isoler les calques sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.show.all.layers">
      <source>Show all layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Afficher tous les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.transform.layers">
      <source>Transform layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.transform">
      <source>Layer transform</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformation du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.crop">
      <source>Layer crop</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Recadrage du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.remove.layer.crop">
      <source>Remove layer crop</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le recadrage du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.transform.selected.pixels">
      <source>Transform selected pixels</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Transformer les pixels sélectionnés</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.visibility">
      <source>Layer visibility</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Visibilité du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.opacity">
      <source>Layer opacity</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Opacité du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.blend.mode">
      <source>Layer blend mode</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mode de fusion du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.add.layer">
      <source>Add layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Ajouter un calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.delete.layer">
      <source>Delete layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.reorder.layer">
      <source>Reorder layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réordonner le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.change.canvas.size">
      <source>Change canvas size</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier la taille du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.via.copy">
      <source>Layer via copy</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Calque par copie</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.erase.selection">
      <source>Erase selection</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effacer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.clear.layer">
      <source>Clear layer</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Vider le calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.fill">
      <source>Fill</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Fond</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.edit.shape">
      <source>Edit shape</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Modifier la forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.resize.shape">
      <source>Resize shape</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Redimensionner la forme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.item.name.color.label">
      <source>item name / color label</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>nom / étiquette de couleur</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.adjustment.scope">
      <source>Adjustment scope</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Portée du réglage</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.adjustments">
      <source>Layer adjustments</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Réglages du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.filters">
      <source>Layer filters</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Filtres du calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.effects">
      <source>Layer effects</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Effets de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.brush.stroke">
      <source>Brush stroke</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait de pinceau</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.eraser.stroke">
      <source>Eraser stroke</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Trait de gomme</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.type.text">
      <source>Type text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Saisir du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.compose.text">
      <source>Compose text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Composer du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.paste.text">
      <source>Paste text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Coller du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.cut.text">
      <source>Cut text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Couper du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.delete.text">
      <source>Delete text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Supprimer du texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.format.text">
      <source>Format text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Mettre en forme le texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.align.text">
      <source>Align text</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Aligner le texte</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.spot.heal">
      <source>Spot Heal</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Correction localisée</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.clone.stamp">
      <source>Clone stamp</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Tampon de duplication</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.heal">
      <source>Heal</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Corriger</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.move.layers">
      <source>Move layers</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Déplacer les calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.mask">
      <source>Layer mask</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Masque de calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.refine.selection">
      <source>Refine selection</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer la sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.refine.mask">
      <source>Refine mask</source>
      <extracomment>History presentation. Keep placeholders and shortcut tokens unchanged. AI-assisted drafts welcome contributor review.</extracomment>
      <translation>Améliorer le masque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="history.layer.pixel.opacity">
      <source>Layer pixel opacity</source>
      <extracomment>Core history label: Layer pixel opacity</extracomment>
      <translation>Opacité des pixels du calque</translation>
    </message>
  </context>
  <context>
    <name>Theme</name>
    <message id="theme.color.background">
      <source>Primary background</source>
      <translation>Fond principal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.surface">
      <source>Panel / toolbar background</source>
      <translation>Fond des panneaux et barres d'outils</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.control">
      <source>Controls</source>
      <translation>Commandes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.text">
      <source>Primary text</source>
      <translation>Texte principal</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.secondarytext">
      <source>Secondary text</source>
      <translation>Texte secondaire</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.accent">
      <source>Accent</source>
      <translation>Accentuation</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.selection">
      <source>Selection highlight</source>
      <translation>Surbrillance de sélection</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.layerselection">
      <source>Layer selection</source>
      <translation>Sélection des calques</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.selectedtext">
      <source>Selected text</source>
      <translation>Texte sélectionné</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.border">
      <source>Borders</source>
      <translation>Bordures</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.canvas">
      <source>Canvas surround</source>
      <translation>Pourtour du canevas</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.checkerlight">
      <source>Checkerboard light</source>
      <translation>Damier clair</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.checkerdark">
      <source>Checkerboard dark</source>
      <translation>Damier foncé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.thumbnail">
      <source>Default thumbnail color</source>
      <translation>Couleur par défaut des vignettes</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.documenttabactive">
      <source>Active document tab</source>
      <translation>Onglet de document actif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.color.documenttabinactive">
      <source>Inactive document tab</source>
      <translation>Onglet de document inactif</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.dark">
      <source>Dark (Default)</source>
      <translation>Sombre (par défaut)</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.light">
      <source>Light</source>
      <translation>Clair</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.midnight">
      <source>Midnight · Blue</source>
      <translation>Minuit · Bleu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.graphite">
      <source>Graphite · Silver</source>
      <translation>Graphite · Argent</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.forest">
      <source>Forest · Green</source>
      <translation>Forêt · Vert</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.lagoon">
      <source>Lagoon · Teal</source>
      <translation>Lagon · Sarcelle</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.aubergine">
      <source>Aubergine · Violet</source>
      <translation>Aubergine · Violet</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.rose">
      <source>Rose · Pink</source>
      <translation>Rose · Rose</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.ember">
      <source>Ember · Coral</source>
      <translation>Braise · Corail</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.coffee">
      <source>Coffee · Sand</source>
      <translation>Café · Sable</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.olive">
      <source>Olive · Gold</source>
      <translation>Olive · Or</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.arctic">
      <source>Arctic · Ice</source>
      <translation>Arctique · Glace</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="theme.preset.custom">
      <source>Custom</source>
      <translation>Personnalisé</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>ToolSettings</name>
    <message id="text.controller.bold">
      <source>Bold</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>Gras</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="text.controller.italic">
      <source>Italic</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>Italique</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.selection.or.layer">
      <source>Selection / Layer</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>Sélection / Calque</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="main.window.fill.contiguous">
      <source>Contiguous</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>Contigu</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
    <message id="cloning.options.page.current.and.below">
      <source>Current &amp; Below</source>
      <extracomment>Tool settings or accessibility label, not a document value.</extracomment>
      <translation>Calque actif et inférieurs</translation>
      <translatorcomment>AI-assisted draft; owner linguistic review pending.</translatorcomment>
    </message>
  </context>
  <context>
    <name>Navigator</name>
    <message id="navigator.reset.view">
      <source>Reset view (center and fit canvas)</source>
      <translation>Réinitialiser la vue (centrer et ajuster)</translation>
    </message>
    <message id="navigator.title">
      <source>Navigator</source>
      <translation>Navigateur</translation>
    </message>
    <message id="navigator.pan.hint">
      <source>Drag to move around the canvas</source>
      <translation>Faites glisser pour parcourir l’image</translation>
    </message>
    <message id="navigator.zoom">
      <source>Zoom</source>
      <translation>Zoom</translation>
    </message>
    <message id="navigator.preparing">
      <source>Preparing preview…</source>
      <translation>Préparation de l’aperçu…</translation>
    </message>
    <message id="navigator.unavailable">
      <source>Preview unavailable</source>
      <translation>Aperçu indisponible</translation>
    </message>
  </context>
  <context>
    <name>Project file integration</name>
    <message id="project.integration.title">
      <source>Register Vulkana project files?</source>
      <translation>Associer les fichiers projet Vulkana ?</translation>
    </message>
    <message id="project.integration.description">
      <source>Show saved canvas previews in File Explorer and add Vulkana to Open with for .vulkana files. This applies only to your Windows account and does not need administrator access. Your existing default app stays unchanged.</source>
      <translation>Affiche les aperçus enregistrés dans l’Explorateur de fichiers et ajoute Vulkana à « Ouvrir avec » pour les fichiers .vulkana. Uniquement pour votre compte Windows, sans droits administrateur. L’application par défaut ne change pas.</translation>
    </message>
    <message id="project.integration.location">
      <source>Newer portable versions update registration when launched. Keep the registered folder in place. If you move the same version, use Register Vulkana project files in Preferences → General.</source>
      <translation>Les versions portables plus récentes actualisent l’association au lancement. Conservez le dossier associé à son emplacement. Si vous déplacez la même version, utilisez « Associer les fichiers projet Vulkana » dans Préférences → Général.</translation>
    </message>
    <message id="project.integration.register">
      <source>Register</source>
      <translation>Associer</translation>
    </message>
    <message id="project.integration.remove">
      <source>Remove registration</source>
      <translation>Supprimer l’association</translation>
    </message>
    <message id="project.integration.decline">
      <source>No thanks</source>
      <translation>Non merci</translation>
    </message>
    <message id="project.integration.close">
      <source>Close</source>
      <translation>Fermer</translation>
    </message>
    <message id="project.integration.preferences">
      <source>Register Vulkana project files…</source>
      <translation>Associer les fichiers projet Vulkana…</translation>
    </message>
  </context>
  <context>
    <name>Canvas clipboard</name>
    <message id="clipboard.copy.canvas">
      <source>Copy canvas to clipboard</source>
      <translation>Copier la zone de travail</translation>
    </message>
    <message id="clipboard.copy.canvas.hint">
      <source>Copy the full canvas at its original size, including visible layers and transparency.</source>
      <translation>Copie toute la zone de travail à sa taille d’origine, avec les calques visibles et la transparence.</translation>
    </message>
    <message id="clipboard.copy.canvas.preparing">
      <source>Preparing canvas for clipboard…</source>
      <translation>Préparation de la copie…</translation>
    </message>
    <message id="clipboard.copy.canvas.finish.edit">
      <source>Finish or cancel the current selection or shape edit before copying the canvas.</source>
      <translation>Terminez ou annulez la modification de sélection ou de forme avant de copier la zone de travail.</translation>
    </message>
    <message id="clipboard.copy.canvas.failed">
      <source>Could not copy the canvas: %1</source>
      <translation>Impossible de copier la zone de travail : %1</translation>
    </message>
    <message id="clipboard.copy.canvas.done">
      <source>Canvas copied to clipboard · %1 × %2 px</source>
      <translation>Zone de travail copiée dans le presse-papiers · %1 × %2 px</translation>
    </message>
  </context>
  <context>
    <name>Screenshot capture</name>
    <message id="screenshot.action">
      <source>Take Screenshot…</source>
      <translation>Faire une capture d’écran…</translation>
    </message>
    <message id="screenshot.title">
      <source>Screenshot</source>
      <translation>Capture d’écran</translation>
    </message>
    <message id="screenshot.document">
      <source>Screenshot</source>
      <translation>Capture d’écran</translation>
    </message>
    <message id="screenshot.preview">
      <source>Screenshot crop preview</source>
      <translation>Aperçu du recadrage</translation>
    </message>
    <message id="screenshot.close">
      <source>Close screenshot</source>
      <translation>Fermer la capture</translation>
    </message>
    <message id="screenshot.desktop.chooser">
      <source>Desktop chooser</source>
      <translation>Sélecteur du bureau</translation>
    </message>
    <message id="screenshot.entire.desktop">
      <source>Entire desktop</source>
      <translation>Bureau entier</translation>
    </message>
    <message id="screenshot.active.window">
      <source>Active window</source>
      <translation>Fenêtre active</translation>
    </message>
    <message id="screenshot.target">
      <source>Capture source</source>
      <translation>Source de capture</translation>
    </message>
    <message id="screenshot.delay">
      <source>Delay: </source>
      <translation>Délai : </translation>
    </message>
    <message id="screenshot.capture">
      <source>Capture</source>
      <translation>Capturer</translation>
    </message>
    <message id="screenshot.retake">
      <source>Retake</source>
      <translation>Recapturer</translation>
    </message>
    <message id="screenshot.reset.crop">
      <source>Reset Crop</source>
      <translation>Réinitialiser le recadrage</translation>
    </message>
    <message id="screenshot.reset.zoom">
      <source>Reset Zoom</source>
      <translation>Réinitialiser le zoom</translation>
    </message>
    <message id="screenshot.add.layer">
      <source>Add as Layer</source>
      <translation>Ajouter comme calque</translation>
    </message>
    <message id="screenshot.add.layer.hint">
      <source>Add the crop to the current document as an undoable raster layer.</source>
      <translation>Ajoute la zone recadrée au document courant comme calque pixellisé. L’opération est annulable.</translation>
    </message>
    <message id="screenshot.stop">
      <source>Cancel Capture</source>
      <translation>Annuler la capture</translation>
    </message>
    <message id="screenshot.cancel">
      <source>Cancel</source>
      <translation>Annuler</translation>
    </message>
    <message id="screenshot.open">
      <source>Open as New Document</source>
      <translation>Ouvrir comme nouveau document</translation>
    </message>
    <message id="screenshot.chooser.hint">
      <source>Vulkana minimizes while you choose what to capture using your desktop's screenshot chooser.</source>
      <translation>Vulkana se réduit pendant que vous choisissez la capture dans le sélecteur de votre bureau.</translation>
    </message>
    <message id="screenshot.native.hint">
      <source>Vulkana minimizes during capture. For Active Window, switch to your target during the delay. Restore Vulkana to cancel.</source>
      <translation>Vulkana se réduit pendant la capture. Pour « Fenêtre active », activez la fenêtre voulue pendant le délai. Restaurez Vulkana pour annuler.</translation>
    </message>
    <message id="screenshot.crop.hint">
      <source>Scroll to zoom; middle mouse to pan. Drag to crop or adjust its corners. Arrow keys move the crop; Shift moves 10 pixels.</source>
      <oldsource>Drag to crop. Move the crop or drag its corners to adjust it. Arrow keys move it; Shift moves 10 pixels.</oldsource>
      <translation>Molette : zoom ; bouton central : déplacement. Faites glisser pour recadrer ou ajuster les coins. Les flèches déplacent le cadre ; Shift le déplace de 10 pixels.</translation>
    </message>
    <message id="screenshot.empty">
      <source>Capture a screenshot to preview and crop it here.</source>
      <translation>Faites une capture pour l’apercevoir et la recadrer ici.</translation>
    </message>
    <message id="screenshot.countdown">
      <source>Capturing in %1 s…</source>
      <translation>Capture dans %1 s…</translation>
    </message>
    <message id="screenshot.waiting">
      <source>Waiting for capture…</source>
      <translation>En attente de la capture…</translation>
    </message>
    <message id="screenshot.cancelled">
      <source>Capture cancelled.</source>
      <translation>Capture annulée.</translation>
    </message>
    <message id="screenshot.dimensions">
      <source>%1 × %2 px</source>
      <translation>%1 × %2 px</translation>
    </message>
    <message id="screenshot.failed">
      <source>Could not capture or open the screenshot: %1</source>
      <translation>Impossible de capturer ou d’ouvrir la capture : %1</translation>
    </message>
  </context>
  <context>
    <name>Performance preferences</name>
    <message id="performance.title">
      <source>Performance</source>
      <translation>Performances</translation>
    </message>
    <message id="performance.gpu">
      <source>Graphics device</source>
      <translation>Carte graphique</translation>
    </message>
    <message id="performance.undo">
      <source>Undo memory per document</source>
      <translation>Mémoire d’annulation par document</translation>
    </message>
    <message id="performance.cpu.cache">
      <source>Document cache per window</source>
      <translation>Cache des documents par fenêtre</translation>
    </message>
    <message id="performance.gpu.cache">
      <source>GPU texture cache per window</source>
      <translation>Cache de textures GPU par fenêtre</translation>
    </message>
    <message id="performance.threads">
      <source>Image-processing threads</source>
      <translation>Threads de traitement d’image</translation>
    </message>
    <message id="performance.object.threads">
      <source>Object Selection threads</source>
      <translation>Threads de sélection d’objet</translation>
    </message>
    <message id="performance.auto">
      <source>Auto</source>
      <translation>Auto</translation>
    </message>
    <message id="performance.auto.memory">
      <source>Auto (%1 MiB)</source>
      <translation>Auto (%1 MiB)</translation>
    </message>
    <message id="performance.auto.threads">
      <source>Auto (up to %1)</source>
      <translation>Auto (jusqu’à %1)</translation>
    </message>
    <message id="performance.restart.note">
      <source>GPU and thread changes require a restart. Object Selection runs on the CPU.</source>
      <translation>Changer de GPU ou de nombre de threads nécessite un redémarrage. La sélection d’objet utilise le CPU.</translation>
    </message>
    <message id="performance.memory.note">
      <source>Budgets are retention targets, not total RAM/VRAM limits. Undo trims on later edits.</source>
      <translation>Ces budgets visent les données conservées, pas l’usage total de RAM/VRAM. L’historique sera réduit lors des prochaines modifications.</translation>
    </message>
    <message id="performance.usage">
      <source>RAM (process): %1
Undo: %2 (current), %3 (all tabs)
Document cache: %4 · GPU texture cache: %5
Rendering GPU: %6</source>
      <translation>RAM (processus) : %1
Annulation : %2 (document courant), %3 (tous les onglets)
Cache des documents : %4 · Cache de textures GPU : %5
GPU de rendu : %6</translation>
    </message>
    <message id="performance.clear">
      <source>Clear Inactive Caches</source>
      <translation>Vider les caches inactifs</translation>
    </message>
    <message id="performance.clear.hint">
      <source>Release cached previews and textures for inactive tabs in this window. Source pixels and undo history stay intact.</source>
      <translation>Libère les aperçus et textures des onglets inactifs de cette fenêtre. Les pixels source et l’historique d’annulation restent intacts.</translation>
    </message>
    <message id="performance.defaults">
      <source>Restore Defaults</source>
      <translation>Valeurs par défaut</translation>
    </message>
    <message id="performance.gpu.changed.title">
      <source>Graphics device changed</source>
      <translation>Carte graphique changée</translation>
    </message>
    <message id="performance.gpu.changed.message">
      <source>The selected GPU (%1) could not be used. Falling back to %2.</source>
      <translation>Le GPU choisi (%1) n’a pas pu être utilisé. Vulkana utilise %2 à la place.</translation>
    </message>
    <message id="performance.gpu.changed.unknown">
      <source>The selected GPU could not be used. Falling back to %1.</source>
      <translation>Le GPU choisi n’a pas pu être utilisé. Vulkana utilise %1 à la place.</translation>
    </message>
    <message id="performance.gpu.unavailable">
      <source>Saved device (unavailable)</source>
      <translation>Carte enregistrée (indisponible)</translation>
    </message>
    <message id="performance.gpu.check.hint">
      <source>GPU availability is checked on restart. If a device cannot display the canvas, Vulkana uses another GPU.</source>
      <translation>La disponibilité du GPU est vérifiée au redémarrage. Si une carte ne peut pas afficher la zone de travail, Vulkana en utilise une autre.</translation>
    </message>
    <message id="performance.gpu.failed.item">
      <source>%1 — startup check failed</source>
      <translation>%1 — échec du test au démarrage</translation>
    </message>
    <message id="performance.gpu.unsupported.item">
      <source>%1 — unavailable for this display</source>
      <translation>%1 — indisponible pour cet affichage</translation>
    </message>
    <message id="performance.unknown">
      <source>Unavailable</source>
      <translation>Indisponible</translation>
    </message>
    <message id="performance.undo.warning.title">
      <source>Reduce Undo Memory?</source>
      <translation>Réduire la mémoire d’annulation ?</translation>
    </message>
    <message id="performance.undo.warning">
      <source>Older undo steps may be discarded as you make new edits. This cannot be reversed by raising the budget later. Continue?</source>
      <translation>Les anciennes étapes d’annulation pourront être supprimées lors de nouvelles modifications. Augmenter le budget ensuite ne les rétablira pas. Continuer ?</translation>
    </message>
  </context>
  <context>
    <name>LayerMaskClipboard</name>
    <message id="layer.mask.copy">
      <source>Copy layer mask</source>
      <translation>Copier le masque de calque</translation>
    </message>
    <message id="layer.mask.paste">
      <source>Paste layer mask</source>
      <translation>Coller le masque de calque</translation>
    </message>
    <message id="layer.mask.paste.hint">
      <source>Replace masks on the selected layers, keeping the copied mask's canvas position. Undo restores the previous masks.</source>
      <translation>Remplacer les masques des calques sélectionnés en conservant la position du masque copié sur le canevas. Annuler restaure les masques précédents.</translation>
    </message>
    <message id="layer.mask.copy.done">
      <source>Layer mask copied.</source>
      <translation>Masque de calque copié.</translation>
    </message>
    <message id="layer.mask.paste.failed">
      <source>The layer mask could not be pasted at its original position.</source>
      <translation>Impossible de coller le masque de calque à sa position d’origine.</translation>
    </message>
  </context>
  <context>
    <name>LayerOpacity</name>
    <message id="layer.opacity.layer.prefix">
      <source>Layer opacity: </source>
      <translation>Opacité du calque : </translation>
    </message>
    <message id="layer.opacity.pixel.prefix">
      <source>Pixel opacity: </source>
      <translation>Opacité des pixels : </translation>
    </message>
    <message id="layer.opacity.pixel">
      <source>Pixel opacity</source>
      <translation>Opacité des pixels</translation>
    </message>
    <message id="layer.opacity.switch">
      <source>Switch opacity control</source>
      <translation>Changer le contrôle d’opacité</translation>
    </message>
    <message id="layer.opacity.switch.layer">
      <source>Show Layer opacity</source>
      <translation>Afficher l’opacité du calque</translation>
    </message>
    <message id="layer.opacity.switch.pixel">
      <source>Show Pixel opacity (Fill)</source>
      <translation>Afficher l’opacité des pixels (Fond)</translation>
    </message>
    <message id="layer.opacity.layer.help">
      <source>Fade the entire layer, including its effects.</source>
      <translation>Atténuer tout le calque, y compris ses effets.</translation>
    </message>
    <message id="layer.opacity.pixel.help">
      <source>Photoshop Fill: fade the layer content while keeping its effects. Some blend modes respond differently than Layer opacity.</source>
      <translation>Fond Photoshop : atténuer le contenu du calque en conservant ses effets. Certains modes de fusion réagissent différemment de l’opacité du calque.</translation>
    </message>
  </context>
  <context>
    <name>GraphicsStartup</name>
    <message id="graphics.startup.aborting">
      <source>Aborting…</source>
      <translation>Annulation…</translation>
    </message>
    <message id="graphics.startup.closing">
      <source>Waiting for the graphics driver before closing.</source>
      <translation>En attente du pilote graphique avant la fermeture.</translation>
    </message>
    <message id="graphics.startup.title">
      <source>Initializing graphics…</source>
      <translation>Initialisation graphique…</translation>
    </message>
    <message id="graphics.startup.detail">
      <source>Preparing shaders. This may take a few seconds.</source>
      <translation>Préparation des shaders. Cela peut prendre quelques secondes.</translation>
    </message>
  </context>
  <context>
    <name>LayerInfo</name>
    <message id="preferences.layer.info">
      <source>Show layer info</source>
      <translation>Afficher les infos des calques</translation>
    </message>
    <message id="preferences.layer.info.hint">
      <source>Show non-Normal blend modes and active effect icons on layer rows.</source>
      <translation>Afficher les modes de fusion autres que Normal et les icônes des effets actifs sur les lignes de calques.</translation>
    </message>
  </context>
  <context>
    <name>CanvasResize</name>
    <message id="canvas.resize.action">
      <source>Quick canvas resize</source>
      <translation>Redimensionnement rapide du canevas</translation>
    </message>
    <message id="canvas.resize.to.layer">
      <source>Canvas size to selected layer</source>
      <translation>Adapter la toile au calque sélectionné</translation>
    </message>
    <message id="canvas.resize.to.layer.hint">
      <source>Fit the canvas to the selected layer's bounds without resampling its pixels.</source>
      <translation>Ajuster la toile aux limites du calque sélectionné sans rééchantillonner ses pixels.</translation>
    </message>
    <message id="canvas.resize.hint">
      <source>Drag an edge or corner to resize the canvas, or drag inside to reposition it. Layer pixels are preserved. Apply: {{FinishOperationAction}} · Cancel: Escape.</source>
      <translation>Faites glisser un bord ou un coin pour redimensionner le canevas, ou l’intérieur pour le déplacer. Les pixels des calques sont conservés. Appliquer : {{FinishOperationAction}} · Annuler : Échap.</translation>
    </message>
    <message id="canvas.resize.ratio">
      <source>Keep the canvas aspect ratio; Shift temporarily toggles the constraint.</source>
      <translation>Conserver les proportions du canevas ; Maj inverse temporairement cette contrainte.</translation>
    </message>
    <message id="canvas.resize.reset">
      <source>Reset to the original canvas bounds</source>
      <translation>Rétablir les limites initiales du canevas</translation>
    </message>
    <message id="canvas.resize.apply">
      <source>Apply canvas resize · {{FinishOperationAction}} / right-click</source>
      <translation>Appliquer le redimensionnement · {{FinishOperationAction}} / clic droit</translation>
    </message>
    <message id="canvas.resize.cancel">
      <source>Cancel canvas resize · Escape</source>
      <translation>Annuler le redimensionnement · Échap</translation>
    </message>
    <message id="canvas.resize.done">
      <source>Canvas resized to %1 × %2 px</source>
      <translation>Canevas redimensionné à %1 × %2 px</translation>
    </message>
    <message id="canvas.resize.undo">
      <source>Undo canvas resize adjustment</source>
      <translation>Annuler l’ajustement du canevas</translation>
    </message>
    <message id="canvas.resize.redo">
      <source>Redo canvas resize adjustment</source>
      <translation>Rétablir l’ajustement du canevas</translation>
    </message>
  </context>
  <context>
    <name>CompactProperties</name>
    <message id="properties.info.title">
      <source>Layer Info</source>
      <translation>Infos du calque</translation>
    </message>
    <message id="properties.info.size">
      <source>Size</source>
      <translation>Taille</translation>
    </message>
    <message id="properties.info.angle">
      <source>Angle</source>
      <translation>Angle</translation>
    </message>
    <message id="properties.info.position">
      <source>Position</source>
      <translation>Position</translation>
    </message>
    <message id="properties.info.font">
      <source>Font</source>
      <translation>Police</translation>
    </message>
    <message id="properties.info.color">
      <source>Color</source>
      <translation>Couleur</translation>
    </message>
    <message id="properties.info.whole.text">
      <source>Changes apply to the entire text layer.</source>
      <translation>Les modifications s’appliquent à tout le calque de texte.</translation>
    </message>
    <message id="properties.info.folder">
      <source>Folder</source>
      <translation>Dossier</translation>
    </message>
    <message id="properties.info.group">
      <source>Group</source>
      <translation>Groupe</translation>
    </message>
    <message id="properties.info.adjustment">
      <source>Adjustment layer</source>
      <translation>Calque de réglage</translation>
    </message>
    <message id="properties.info.brush.settings">
      <source>Brush settings</source>
      <translation>Réglages du pinceau</translation>
    </message>
    <message id="properties.info.width">
      <source>Width</source>
      <translation>Largeur</translation>
    </message>
    <message id="properties.info.height">
      <source>Height</source>
      <translation>Hauteur</translation>
    </message>
    <message id="properties.info.text.color">
      <source>Text color</source>
      <translation>Couleur du texte</translation>
    </message>
    <message id="properties.info.mixed">
      <source>Mixed</source>
      <translation>Mixte</translation>
    </message>
    <message id="properties.shortcuts.sample">
      <source>Sample color (hold)</source>
      <translation>Prélever une couleur (maintenir)</translation>
    </message>
    <message id="properties.shortcuts.source">
      <source>Set clone/heal source</source>
      <translation>Définir la source du clone/correcteur</translation>
    </message>
    <message id="properties.shortcuts.add">
      <source>Add to selection</source>
      <translation>Ajouter à la sélection</translation>
    </message>
    <message id="properties.shortcuts.subtract">
      <source>Subtract from selection</source>
      <translation>Soustraire de la sélection</translation>
    </message>
    <message id="properties.shortcuts.intersect">
      <source>Intersect selection</source>
      <translation>Intersection avec la sélection</translation>
    </message>
    <message id="properties.shortcuts.constrain">
      <source>Constrain direction or proportions</source>
      <translation>Contraindre la direction ou les proportions</translation>
    </message>
    <message id="properties.shortcuts.ratio">
      <source>Toggle aspect constraint</source>
      <translation>Activer/désactiver les proportions fixes</translation>
    </message>
    <message id="properties.shortcuts.center">
      <source>Resize from center</source>
      <translation>Redimensionner depuis le centre</translation>
    </message>
    <message id="properties.shortcuts.cancel">
      <source>Cancel current operation</source>
      <translation>Annuler l’opération en cours</translation>
    </message>
    <message id="properties.shortcuts.middle">
      <source>Middle mouse</source>
      <translation>Bouton central</translation>
    </message>
    <message id="properties.shortcuts.pan">
      <source>Pan canvas</source>
      <translation>Déplacer la vue</translation>
    </message>
  </context>
  <context>
    <name>GradientEditor</name>
    <message id="effects.gradient.editor">
      <source>Gradient colors</source>
      <translation>Couleurs du dégradé</translation>
    </message>
    <message id="effects.gradient.editor.hint">
      <source>Click the gradient to add a color. Drag a stop to move it, click a stop to edit its color, or right-click to remove it.</source>
      <translation>Cliquez sur le dégradé pour ajouter une couleur. Faites glisser un repère pour le déplacer, cliquez dessus pour modifier sa couleur, ou faites un clic droit pour le supprimer.</translation>
    </message>
    <message id="effects.gradient.stop.color">
      <source>Gradient color</source>
      <translation>Couleur du dégradé</translation>
    </message>
    <message id="swatches.panel.gradient">
      <source>Gradient</source>
      <translation>Dégradé</translation>
    </message>
    <message id="swatches.panel.gradient.swatches">
      <source>Gradient presets</source>
      <translation>Dégradés prédéfinis</translation>
    </message>
    <message id="swatches.panel.gradient.apply.hint">
      <source>Apply a gradient overlay. Adjust its colors in Effects.</source>
      <translation>Appliquer une incrustation en dégradé. Ajustez ses couleurs dans Effets.</translation>
    </message>
    <message id="swatches.panel.gradient.disabled.hint">
      <source>Select a compatible layer to apply a gradient overlay.</source>
      <translation>Sélectionnez un calque compatible pour appliquer une incrustation en dégradé.</translation>
    </message>
    <message id="swatches.panel.gradient.preset">
      <source>Gradient %1</source>
      <translation>Dégradé %1</translation>
    </message>
  </context>
  <context>
    <name>BackgroundRemoval</name>
    <message id="background.removal.timings">
      <source>Load %1 · Inference %2
Prepare %3 · Finish %4 · Total %5</source>
      <translation>Chargement %1 · Inférence %2
Préparation %3 · Finition %4 · Total %5</translation>
    </message>
    <message id="background.removal.title">
      <source>Remove Background</source>
      <translation>Supprimer l’arrière-plan</translation>
    </message>
    <message id="background.removal.action">
      <source>Remove Background…</source>
      <translation>Supprimer l’arrière-plan…</translation>
    </message>
    <message id="background.removal.help">
      <source>Remove the background and add an editable layer mask.</source>
      <translation>Supprime l’arrière-plan et ajoute un masque de calque modifiable.</translation>
    </message>
    <message id="background.removal.model">
      <source>Model</source>
      <translation>Modèle</translation>
    </message>
    <message id="background.removal.mask.only">
      <source>Mask Only</source>
      <translation>Masque seul</translation>
    </message>
    <message id="background.removal.mask.raw.tooltip">
      <source>Generated mask, before image transparency and the existing layer mask.</source>
      <translation>Masque généré, avant la transparence de l’image et le masque existant.</translation>
    </message>
    <message id="background.removal.preview.tooltip">
      <source>Isolated image with the generated mask and any existing mask.</source>
      <translation>Image isolée avec le masque généré et tout masque existant.</translation>
    </message>
    <message id="background.removal.original.hint">
      <source>Hold the mouse button or Space to compare with the original layer.</source>
      <translation>Maintenez le bouton de la souris ou Espace pour comparer avec le calque original.</translation>
    </message>
    <message id="background.removal.mask.combine">
      <source>Apply combines the result with the existing mask.</source>
      <translation>Appliquer combine le résultat avec le masque existant.</translation>
    </message>
    <message id="background.removal.mask.add">
      <source>Apply adds an editable layer mask.</source>
      <translation>Appliquer ajoute un masque de calque modifiable.</translation>
    </message>
    <message id="background.removal.preview.hint">
      <source>Preview shows this layer without opacity, adjustments or effects. Image pixels and the active selection stay unchanged.</source>
      <translation>L’aperçu ignore l’opacité, les réglages et les effets du calque. Les pixels et la sélection active restent inchangés.</translation>
    </message>
    <message id="background.removal.retry">
      <source>Retry</source>
      <translation>Réessayer</translation>
    </message>
    <message id="background.removal.unavailable">
      <source>Background removal models are unavailable. Please reinstall the app.</source>
      <translation>Les modèles de suppression d’arrière-plan sont indisponibles. Réinstallez l’application.</translation>
    </message>
    <message id="background.removal.preparing">
      <source>Preparing layer…</source>
      <translation>Préparation du calque…</translation>
    </message>
    <message id="background.removal.processing">
      <source>Removing background…</source>
      <translation>Suppression de l’arrière-plan…</translation>
    </message>
    <message id="background.removal.cancelled">
      <source>Cancelled.</source>
      <translation>Annulé.</translation>
    </message>
    <message id="background.removal.ready">
      <source>Preview ready</source>
      <translation>Aperçu prêt</translation>
    </message>
    <message id="background.removal.empty">
      <source>No foreground found. Nothing will be applied.</source>
      <translation>Aucun sujet détecté. Rien ne sera appliqué.</translation>
    </message>
    <message id="background.removal.duration">
      <source>%1 s</source>
      <translation>%1 s</translation>
    </message>
    <message id="background.removal.elapsed">
      <source>%1 · %2</source>
      <translation>%1 · %2</translation>
    </message>
    <message id="background.removal.time">
      <source>Time: %1</source>
      <translation>Durée : %1</translation>
    </message>
    <message id="background.removal.mask.disabled">
      <source>Enable or remove the existing layer mask before removing the background.</source>
      <translation>Activez ou supprimez le masque existant avant de supprimer l’arrière-plan.</translation>
    </message>
    <message id="background.removal.cancelling.previous">
      <source>Cancelling previous model…</source>
      <translation>Annulation du modèle précédent…</translation>
    </message>
    <message id="background.removal.applied">
      <source>Background removed. Layer mask added.</source>
      <translation>Arrière-plan supprimé. Masque de calque ajouté.</translation>
    </message>
    <message id="background.removal.failed">
      <source>Background removal failed: %1</source>
      <translation>Échec de la suppression de l’arrière-plan : %1</translation>
    </message>
    <message id="background.removal.limit">
      <source>Background removal supports layers up to 64 megapixels.</source>
      <translation>La suppression d’arrière-plan accepte des calques jusqu’à 64 mégapixels.</translation>
    </message>
    <message id="background.removal.source.empty">
      <source>This layer has no visible pixels.</source>
      <translation>Ce calque n’a aucun pixel visible.</translation>
    </message>
    <message id="background.removal.mask.empty">
      <source>The result would hide the entire layer. Nothing will be applied.</source>
      <translation>Le résultat masquerait tout le calque. Rien ne sera appliqué.</translation>
    </message>
    <message id="history.remove.background">
      <source>Remove Background</source>
      <translation>Supprimer l’arrière-plan</translation>
    </message>
  </context>
  <context>
    <name>NewDocumentClipboard</name>
    <message id="new.document.dialog.from.clipboard">
      <source>From clipboard</source>
      <translation>Depuis le presse-papiers</translation>
    </message>
    <message id="new.document.dialog.from.clipboard.hint">
      <source>Create a new document from a copied image or local image file.</source>
      <translation>Crée un document à partir d’une image copiée ou d’un fichier image local.</translation>
    </message>
  </context>
  <context>
    <name>SnapshotTimeline</name>
    <message id="snapshot.timeline.play">
      <source>Play</source>
      <translation>Lire</translation>
    </message>
    <message id="snapshot.timeline.pause">
      <source>Pause</source>
      <translation>Pause</translation>
    </message>
    <message id="gif.import.preparing">
      <source>Opening GIF…</source>
      <translation>Ouverture du GIF…</translation>
    </message>
    <message id="history.snapshot.add">
      <source>Add snapshot frame</source>
      <translation>Ajouter une image</translation>
    </message>
    <message id="history.snapshot.delete">
      <source>Delete snapshot frame</source>
      <translation>Supprimer une image</translation>
    </message>
    <message id="history.snapshot.reorder">
      <source>Reorder snapshot frames</source>
      <translation>Réorganiser les images</translation>
    </message>
    <message id="history.snapshot.duration">
      <source>Change frame duration</source>
      <translation>Modifier la durée de l’image</translation>
    </message>
    <message id="history.snapshot.capture">
      <source>Capture canvas snapshot</source>
      <translation>Capturer le canevas</translation>
    </message>
    <message id="snapshot.timeline.title">
      <source>Snapshot Timeline</source>
      <translation>Chronologie des captures</translation>
    </message>
    <message id="snapshot.timeline.capture">
      <source>Capture Canvas</source>
      <translation>Capturer le canevas</translation>
    </message>
    <message id="snapshot.timeline.replace">
      <source>Replace with current canvas</source>
      <translation>Remplacer par le canevas actuel</translation>
    </message>
    <message id="snapshot.timeline.add">
      <source>Add frame</source>
      <translation>Ajouter une image</translation>
    </message>
    <message id="snapshot.timeline.delete">
      <source>Delete frame</source>
      <translation>Supprimer l’image</translation>
    </message>
    <message id="snapshot.timeline.preview">
      <source>Preview snapshot</source>
      <translation>Aperçu de la capture</translation>
    </message>
    <message id="snapshot.timeline.insert">
      <source>Insert snapshot as layer</source>
      <translation>Insérer la capture comme calque</translation>
    </message>
    <message id="snapshot.timeline.export">
      <source>Export snapshot</source>
      <translation>Exporter la capture</translation>
    </message>
    <message id="snapshot.timeline.duration">
      <source>Frame Duration</source>
      <translation>Durée</translation>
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
      <translation>Fermer la chronologie des captures</translation>
    </message>
    <message id="snapshot.timeline.empty">
      <source>Empty</source>
      <translation>Vide</translation>
    </message>
    <message id="snapshot.timeline.unavailable">
      <source>Unavailable</source>
      <translation>Indisponible</translation>
    </message>
    <message id="snapshot.timeline.frame">
      <source>Frame %1</source>
      <translation>Image %1</translation>
    </message>
    <message id="snapshot.timeline.preview.title">
      <source>Snapshot preview · Frame %1</source>
      <translation>Aperçu · Image %1</translation>
    </message>
    <message id="snapshot.timeline.back">
      <source>Back to canvas</source>
      <translation>Retour au canevas</translation>
    </message>
    <message id="snapshot.timeline.preparing">
      <source>Capturing canvas…</source>
      <translation>Capture du canevas…</translation>
    </message>
    <message id="snapshot.timeline.captured">
      <source>Captured frame %1</source>
      <translation>Image %1 capturée</translation>
    </message>
    <message id="snapshot.timeline.layer">
      <source>Snapshot %1</source>
      <translation>Capture %1</translation>
    </message>
    <message id="snapshot.timeline.export.title">
      <source>Export Snapshot</source>
      <translation>Exporter la capture</translation>
    </message>
    <message id="snapshot.timeline.export.filter">
      <source>PNG image (*.png)</source>
      <translation>Image PNG (*.png)</translation>
    </message>
    <message id="snapshot.timeline.export.done">
      <source>Snapshot exported</source>
      <translation>Capture exportée</translation>
    </message>
    <message id="snapshot.timeline.failed">
      <source>Snapshot failed: %1</source>
      <translation>Échec de la capture : %1</translation>
    </message>
    <message id="snapshot.timeline.finish.edit">
      <source>Finish the current edit before using the timeline.</source>
      <translation>Terminez la modification en cours avant d’utiliser la chronologie.</translation>
    </message>
  </context>
  <context>
    <name>GifExport</name>
    <message id="snapshot.timeline.loop">
      <source>Loop animation</source>
      <translation>Lire en boucle</translation>
    </message>
    <message id="gif.export.title">
      <source>Export GIF…</source>
      <translation>Exporter en GIF…</translation>
    </message>
    <message id="gif.export.colors">
      <source>Colors</source>
      <translation>Couleurs</translation>
    </message>
    <message id="gif.export.dither">
      <source>Dithering</source>
      <translation>Tramage</translation>
    </message>
    <message id="gif.export.none">
      <source>None</source>
      <translation>Aucun</translation>
    </message>
    <message id="gif.export.diffusion">
      <source>Diffusion</source>
      <translation>Diffusion</translation>
    </message>
    <message id="gif.export.pattern">
      <source>Pattern</source>
      <translation>Motif</translation>
    </message>
    <message id="gif.export.noise">
      <source>Noise</source>
      <translation>Bruit</translation>
    </message>
    <message id="gif.export.strength">
      <source>Strength</source>
      <translation>Intensité</translation>
    </message>
    <message id="gif.export.transparency">
      <source>Keep transparency</source>
      <translation>Garder la transparence</translation>
    </message>
    <message id="gif.export.background">
      <source>Background color</source>
      <translation>Couleur de fond</translation>
    </message>
    <message id="gif.export.ready">
      <source>Frames: %1 · %2 KiB</source>
      <translation>Images : %1 · %2 Kio</translation>
    </message>
    <message id="gif.export.filter">
      <source>GIF animation (*.gif)</source>
      <translation>Animation GIF (*.gif)</translation>
    </message>
    <message id="gif.export.saved">
      <source>GIF exported.</source>
      <translation>GIF exporté.</translation>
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
      <translation>Démarrer MCP</translation>
    </message>
    <message id="mcp.preferences.stop">
      <source>Stop MCP</source>
      <translation>Arrêter MCP</translation>
    </message>
    <message id="mcp.preferences.stopped">
      <source>Stopped</source>
      <translation>Arrêté</translation>
    </message>
    <message id="mcp.preferences.listening">
      <source>Listening</source>
      <translation>En attente</translation>
    </message>
    <message id="mcp.preferences.connected">
      <source>Connected · Clients: %1</source>
      <translation>Connecté · Clients : %1</translation>
    </message>
    <message id="mcp.preferences.stopping">
      <source>Stopping…</source>
      <translation>Arrêt en cours…</translation>
    </message>
    <message id="mcp.preferences.error">
      <source>Error</source>
      <translation>Erreur</translation>
    </message>
    <message id="mcp.preferences.autostart">
      <source>Start automatically with Vulkana</source>
      <translation>Démarrer automatiquement avec Vulkana</translation>
    </message>
    <message id="mcp.preferences.security">
      <source>Only connect clients you trust. MCP clients can modify documents and read or write files with your Vulkana host-user permissions. A client running in a container is not limited to that container's files.</source>
      <translation>Connectez uniquement des clients de confiance. Les clients MCP peuvent modifier les documents et lire ou écrire des fichiers avec les droits du compte qui exécute Vulkana sur votre machine. Un client exécuté dans un conteneur n’est pas limité aux fichiers de ce conteneur.</translation>
    </message>
    <message id="mcp.preferences.connection">
      <source>Connection</source>
      <translation>Connexion</translation>
    </message>
    <message id="mcp.preferences.local">
      <source>MCP uses local communication, without a network port. Multiple trusted clients can connect; editing commands run one at a time. Copy the configuration into OpenCode V2; Vulkana does not edit its configuration files.</source>
      <translation>MCP communique localement, sans port réseau. Plusieurs clients de confiance peuvent se connecter ; les commandes de modification s’exécutent une par une. Copiez la configuration dans OpenCode V2 ; Vulkana ne modifie pas ses fichiers de configuration.</translation>
    </message>
    <message id="mcp.preferences.command">
      <source>Bridge command</source>
      <translation>Commande de connexion</translation>
    </message>
    <message id="mcp.preferences.endpoint">
      <source>Endpoint</source>
      <translation>Adresse locale</translation>
    </message>
    <message id="mcp.preferences.copy">
      <source>Copy Configuration · OpenCode V2</source>
      <translation>Copier la configuration · OpenCode V2</translation>
    </message>
    <message id="mcp.preferences.copied">
      <source>Copied</source>
      <translation>Copié</translation>
    </message>
    <message id="mcp.preferences.advanced">
      <source>Advanced Settings</source>
      <translation>Réglages avancés</translation>
    </message>
    <message id="mcp.preferences.custom">
      <source>Use a custom endpoint</source>
      <translation>Utiliser une adresse locale personnalisée</translation>
    </message>
    <message id="mcp.preferences.next.start">
      <source>Endpoint changes take effect on the next Start. While MCP is running, Copy Configuration uses its current endpoint.</source>
      <translation>Le changement d’adresse prend effet au prochain démarrage de MCP. Lorsque MCP fonctionne, Copier la configuration utilise son adresse actuelle.</translation>
    </message>
    <message id="mcp.preferences.apply.note">
      <source>Start and Stop affect this session immediately. Apply saves automatic startup and endpoint settings; it does not restart an active connection.</source>
      <translation>Démarrer et Arrêter agissent immédiatement sur cette session. Appliquer enregistre le démarrage automatique et l’adresse locale, sans redémarrer une connexion active.</translation>
    </message>
    <message id="mcp.preferences.finishing">
      <source>Waiting for the current command to finish before disconnecting. Its changes are not cancelled or rolled back.</source>
      <translation>Déconnexion après la fin de la commande en cours. Ses modifications ne seront pas annulées.</translation>
    </message>
  </context>
  <context>
    <name>ShapePreview</name>
    <message id="main.window.shape.preview.limit.named">
      <source>Shape “%1” (layer %2) exceeds the preview limit. Its editable data is retained.</source>
      <translation>La forme « %1 » (calque %2) dépasse la limite d’aperçu. Elle reste modifiable.</translation>
    </message>
    <message id="main.window.shape.preview.memory.named">
      <source>Not enough memory to render shape “%1” (layer %2). Its editable data is retained.</source>
      <translation>Mémoire insuffisante pour afficher la forme « %1 » (calque %2). Elle reste modifiable.</translation>
    </message>
    <message id="main.window.shape.preview.failed.named">
      <source>Could not render shape “%1” (layer %2): %3. Its editable data is retained.</source>
      <translation>Impossible d’afficher la forme « %1 » (calque %2) : %3. Elle reste modifiable.</translation>
    </message>
    <message id="main.window.shape.preview.reduced.named">
      <source>Shape “%1” (layer %2) is shown at reduced preview resolution. Its editable data is retained.</source>
      <translation>La forme « %1 » (calque %2) est affichée avec un aperçu de résolution réduite. Elle reste modifiable.</translation>
    </message>
  </context>
  <context>
    <name>LayerSelectionFocus</name>
    <message id="preferences.layer.focus.label">
      <source>Auto-scroll to selected layer</source>
      <translation>Défilement vers le calque sélectionné</translation>
    </message>
    <message id="preferences.layer.focus.normal">
      <source>Focus</source>
      <translation>Afficher</translation>
    </message>
    <message id="preferences.layer.focus.expand">
      <source>Focus and Expand</source>
      <translation>Afficher et déplier</translation>
    </message>
    <message id="preferences.layer.focus.hint">
      <source>Focus scrolls to the selected layer or its visible parent. Focus and Expand also opens collapsed parents.</source>
      <translation>Afficher fait défiler la liste jusqu’au calque sélectionné ou à son parent visible. Afficher et déplier ouvre aussi les parents repliés.</translation>
    </message>
  </context>
  <context>
    <name>ArcShape</name>
    <message id="shape.arc">
      <source>Arc</source>
      <translation>Arc</translation>
    </message>
    <message id="shape.arc.start">
      <source>Start</source>
      <translation>Début</translation>
    </message>
    <message id="shape.arc.sweep">
      <source>Sweep</source>
      <translation>Étendue</translation>
    </message>
    <message id="shape.arc.start.hint">
      <source>Start angle in degrees. Zero points right; positive angles run clockwise.</source>
      <translation>Angle de départ en degrés. Zéro pointe à droite ; les angles positifs tournent dans le sens horaire.</translation>
    </message>
    <message id="shape.arc.sweep.hint">
      <source>Arc length in degrees. Positive runs clockwise; negative runs counterclockwise. 360 makes a full ellipse.</source>
      <translation>Étendue de l’arc en degrés. Positive : sens horaire. Négative : sens inverse. 360 forme une ellipse complète.</translation>
    </message>
  </context>
  <context>
    <name>McpHistory</name>
    <message id="history.add.layers">
      <source>Add layers</source>
      <translation>Ajouter des calques</translation>
    </message>
    <message id="history.paint.strokes">
      <source>Paint strokes</source>
      <translation>Peindre des traits</translation>
    </message>
    <message id="history.repeat.layers">
      <source>Repeat layers</source>
      <translation>Répéter les calques</translation>
    </message>
    <message id="history.style.layers">
      <source>Style layers</source>
      <translation>Modifier le style des calques</translation>
    </message>
    <message id="history.edit.layer.properties">
      <source>Edit layer properties</source>
      <translation>Modifier les propriétés des calques</translation>
    </message>
  </context>
  <context>
    <name>McpStatus</name>
    <message id="mcp.status.connected">
      <source>MCP connected (%1)</source>
      <translation>MCP connecté (%1)</translation>
    </message>
    <message id="mcp.status.stopping">
      <source>MCP stopping…</source>
      <translation>Arrêt de MCP…</translation>
    </message>
    <message id="mcp.status.error">
      <source>MCP error</source>
      <translation>Erreur MCP</translation>
    </message>
    <message id="mcp.status.enabled">
      <source>MCP enabled</source>
      <translation>MCP activé</translation>
    </message>
    <message id="mcp.status.endpoint.hint">
      <source>Local document automation. Endpoint: %1</source>
      <translation>Automatisation locale des documents. Adresse : %1</translation>
    </message>
  </context>
  <context>
    <name>ChannelGroups</name>
    <message id="channels.action.convert">
      <source>Convert to Channel Group</source>
      <translation>Convertir en groupe de canaux</translation>
    </message>
    <message id="channels.action.recombine">
      <source>Convert Channel Group to Raster</source>
      <translation>Convertir le groupe de canaux en image matricielle</translation>
    </message>
    <message id="channels.action.inspect.alpha">
      <source>Show alpha as transparency</source>
      <translation>Afficher l’alpha comme transparence</translation>
    </message>
    <message id="channels.action.copy">
      <source>Copy channel pixels</source>
      <translation>Copier les pixels du canal</translation>
    </message>
    <message id="channels.action.cut">
      <source>Cut channel pixels</source>
      <translation>Couper les pixels du canal</translation>
    </message>
    <message id="channels.action.open">
      <source>Open data texture…</source>
      <translation>Ouvrir une texture de données…</translation>
    </message>
    <message id="channels.action.export">
      <source>Export channel data…</source>
      <translation>Exporter les données des canaux…</translation>
    </message>
    <message id="channels.convert.to.edit">
      <source>Convert to a Channel Group to edit numeric data.</source>
      <translation>Convertissez en groupe de canaux pour modifier les valeurs numériques.</translation>
    </message>
    <message id="channels.operation.unavailable">
      <source>Unavailable for numeric channels.</source>
      <translation>Indisponible pour les canaux numériques.</translation>
    </message>
    <message id="channels.clipboard.copied">
      <source>Channel pixels copied.</source>
      <translation>Pixels du canal copiés.</translation>
    </message>
    <message id="channels.clipboard.required">
      <source>Copy channel pixels or an 8-bit straight grayscale image to paste into a channel.</source>
      <translation>Copiez les pixels d’un canal ou une image en niveaux de gris 8 bits non prémultipliée pour coller dans un canal.</translation>
    </message>
    <message id="channels.clipboard.target.changed">
      <source>The paste target changed. Try pasting again.</source>
      <translation>La destination du collage a changé. Réessayez.</translation>
    </message>
    <message id="channels.clipboard.failed">
      <source>Could not paste into the channel. No pixels were changed.</source>
      <translation>Impossible de coller dans le canal. Aucun pixel n’a été modifié.</translation>
    </message>
    <message id="channels.open.title">
      <source>Open data texture</source>
      <translation>Ouvrir une texture de données</translation>
    </message>
    <message id="channels.open.filter">
      <source>Lossless images (*.png *.tif *.tiff *.bmp *.tga);;All files (*)</source>
      <translation>Images sans perte (*.png *.tif *.tiff *.bmp *.tga);;Tous les fichiers (*)</translation>
    </message>
    <message id="channels.value">
      <source>Value</source>
      <translation>Valeur</translation>
    </message>
    <message id="channels.value.prefix">
      <source>Value: </source>
      <translation>Valeur : </translation>
    </message>
    <message id="channels.value.hint">
      <source>Stored channel value. Black is 0; white is 255.</source>
      <translation>Valeur stockée dans le canal. Noir : 0 ; blanc : 255.</translation>
    </message>
    <message id="channels.group.hint">
      <source>Packed channel data. Select a channel to inspect and edit its numeric values.</source>
      <translation>Données de canaux regroupées. Sélectionnez un canal pour consulter et modifier ses valeurs.</translation>
    </message>
    <message id="channels.layer.hint">
      <source>Numeric channel: 0–255. Rename the label without changing its channel identity.</source>
      <translation>Canal numérique : 0–255. Renommer le libellé ne change pas l’identité du canal.</translation>
    </message>
    <message id="channels.type.group">
      <source>Channel Group</source>
      <translation>Groupe de canaux</translation>
    </message>
    <message id="channels.type.scalar">
      <source>Numeric channel · R8</source>
      <translation>Canal numérique · R8</translation>
    </message>
    <message id="channels.type.packed">
      <source>Packed data · RGBA8</source>
      <translation>Données regroupées · RGBA8</translation>
    </message>
    <message id="channels.levels.hint">
      <source>Adjust stored channel values without colour conversion.</source>
      <translation>Ajuster les valeurs du canal sans conversion des couleurs.</translation>
    </message>
    <message id="channels.invert.hint">
      <source>Invert channel values: 0 becomes 255, and 255 becomes 0.</source>
      <translation>Inverser les valeurs du canal : 0 devient 255, et 255 devient 0.</translation>
    </message>
    <message id="channels.effects.unavailable">
      <source>Colour effects are unavailable for numeric channels.</source>
      <translation>Les effets de couleur sont indisponibles pour les canaux numériques.</translation>
    </message>
    <message id="channels.color.adjustments.unavailable">
      <source>Colour adjustments are unavailable for numeric channels.</source>
      <translation>Les réglages de couleur sont indisponibles pour les canaux numériques.</translation>
    </message>
    <message id="channels.histogram.sampled">
      <source>Sampled input · %1 numeric samples</source>
      <translation>Entrée échantillonnée · %1 valeurs</translation>
    </message>
    <message id="channels.histogram.source">
      <source>Source input · %1 numeric samples</source>
      <translation>Entrée source · %1 valeurs</translation>
    </message>
    <message id="channels.export.title">
      <source>Export channel data</source>
      <translation>Exporter les données des canaux</translation>
    </message>
    <message id="channels.export.hint">
      <source>Native pixel values · PNG · no colour conversion</source>
      <translation>Valeurs d’origine · PNG · sans conversion des couleurs</translation>
    </message>
    <message id="channels.clone.source.hint">
      <source>Numeric channels sample an explicit channel layer. Rendered colour sources are unavailable.</source>
      <translation>Les canaux numériques utilisent un calque de canal précis comme source. Les sources de couleur rendues sont indisponibles.</translation>
    </message>
    <message id="channels.psd.unsupported">
      <source>Save a Vulkana project or export channel data as PNG to preserve numeric channels.</source>
      <translation>Enregistrez un projet Vulkana ou exportez les données en PNG pour conserver les canaux numériques.</translation>
    </message>
    <message id="history.channels.recombine">
      <source>Convert Channel Group to raster</source>
      <translation>Convertir le groupe de canaux en image matricielle</translation>
    </message>
    <message id="history.channels.paste">
      <source>Paste channel pixels</source>
      <translation>Coller les pixels du canal</translation>
    </message>
  </context>
  <context>
    <name>DiffusionPanel</name>
    <message id="diffusion.override.reset.hint">
      <source>Reset to configuration default: %1</source>
      <translation>Rétablir la valeur de la configuration : %1</translation>
    </message>
    <message id="diffusion.vae.tiling.required">
      <source>Available when VAE tiling is enabled.</source>
      <translation>Disponible lorsque le traitement VAE par tuiles est activé.</translation>
    </message>
    <message id="diffusion.progress.preview.required">
      <source>Available when progress previews are enabled.</source>
      <translation>Disponible lorsque les aperçus de progression sont activés.</translation>
    </message>
  </context>
  <context>
    <name>PsdImportReview</name>
    <message id="psd.review.type.smart.object">
      <source>Smart Object</source>
      <translation>Objet dynamique</translation>
    </message>
    <message id="psd.review.reason.smart.object">
      <source>Smart object</source>
      <translation>Objet dynamique</translation>
    </message>
    <message id="psd.review.reason.font">
      <source>Missing font</source>
      <translation>Police manquante</translation>
    </message>
    <message id="psd.review.reason.text">
      <source>Text layout</source>
      <translation>Mise en page du texte</translation>
    </message>
    <message id="psd.review.reason.shape">
      <source>Shape geometry</source>
      <translation>Géométrie de la forme</translation>
    </message>
    <message id="psd.review.reason.effects">
      <source>Layer effects</source>
      <translation>Effets du calque</translation>
    </message>
    <message id="psd.review.reason.mask">
      <source>Layer mask</source>
      <translation>Masque de calque</translation>
    </message>
    <message id="psd.review.reason.blending">
      <source>Blending</source>
      <translation>Fusion</translation>
    </message>
    <message id="psd.review.reason.group">
      <source>Group blending</source>
      <translation>Fusion du groupe</translation>
    </message>
    <message id="psd.review.reason.clipping">
      <source>Clipping</source>
      <translation>Écrêtage</translation>
    </message>
    <message id="psd.review.reason.adjustment">
      <source>Adjustment</source>
      <translation>Réglage</translation>
    </message>
    <message id="psd.review.reason.unsupported">
      <source>Unsupported feature</source>
      <translation>Fonction non prise en charge</translation>
    </message>
    <message id="psd.review.reason.appearance">
      <source>Appearance</source>
      <translation>Apparence</translation>
    </message>
    <message id="psd.import.dialog.fallback.summary">
      <source>Omitted items: %1 · Base pixels only: %2</source>
      <translation>Éléments omis : %1 · Pixels de base seuls : %2</translation>
    </message>
    <message id="psd.import.dialog.reason">
      <source>Reason</source>
      <translation>Motif</translation>
    </message>
    <message id="psd.import.dialog.reason.excluded">
      <source>Group omitted</source>
      <translation>Groupe omis</translation>
    </message>
    <message id="psd.import.dialog.apply.similar">
      <source>Apply to similar (%1)</source>
      <translation>Appliquer aux similaires (%1)</translation>
    </message>
    <message id="psd.import.dialog.apply.similar.hint">
      <source>Apply this conversion to matching layers. Font choices stay unchanged.</source>
      <translation>Appliquer cette conversion aux calques correspondants. Les choix de police restent inchangés.</translation>
    </message>
    <message id="psd.import.dialog.smart.object.raster.hint">
      <source>Import the saved Smart Object appearance as editable pixels. Embedded source editing is not retained.</source>
      <translation>Importer l’apparence enregistrée de l’objet dynamique en pixels modifiables. Sa source intégrée ne restera pas modifiable.</translation>
    </message>
  </context>
  <context>
    <name>AIImageEditor</name>
    <message id="diffusion.ui.restore.the.full.layer.input">
      <source>Restore the full layer input</source>
      <translation>Rétablir le calque entier en entrée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.crop.this.layer.input.to.its.canvas">
      <source>Crop this layer input to its canvas</source>
      <translation>Recadrer ce calque aux limites de sa toile</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.create">
      <source>Create</source>
      <translation>Créer</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.that.name.is.already.in.use">
      <source>That name is already in use.</source>
      <translation>Ce nom est déjà utilisé.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.delete.configuration">
      <source>Delete configuration</source>
      <translation>Supprimer la configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.duplicate.configuration">
      <source>Duplicate configuration</source>
      <translation>Dupliquer la configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.new.configuration">
      <source>New configuration</source>
      <translation>Nouvelle configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.name">
      <source>Name</source>
      <translation>Nom</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.images.and.region.guides.exceed.this.model">
      <source>Images and region guides exceed this model's %1-reference limit. Remove an image or region before generating.</source>
      <translation>Les images et guides de régions dépassent la limite de %1 références du modèle. Retirez une image ou une région avant de générer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reference.limit.satisfied">
      <source>Reference limit satisfied.</source>
      <translation>Limite de références respectée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.linked.region.transfers.are.available.with.flux">
      <source>Linked region transfers are available with FLUX.3. Unlink the destinations or select a FLUX configuration.</source>
      <translation>Les transferts de régions liées nécessitent FLUX.3. Déliez les destinations ou choisissez une configuration FLUX.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.linked.transfers.need.at.least.two.input">
      <source>Linked transfers need at least two input images. Add the missing input or unlink the destinations.</source>
      <translation>Les transferts liés nécessitent au moins deux images en entrée. Ajoutez l’image manquante ou déliez les destinations.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.an.available.output.scene.before.generating">
      <source>Choose an available output scene before generating.</source>
      <translation>Choisissez une scène de sortie disponible avant de générer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.source.region.1.is.outside.the.cropped">
      <source>Source region %1 is outside the cropped input. Restore the input to use or unlink it.</source>
      <translation>La région source %1 est hors de l’image recadrée. Rétablissez l’entrée pour l’utiliser ou déliez-la.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.the.destination.for.1.is.missing.choose">
      <source>The destination for %1 is missing. Choose another target or unlink it.</source>
      <translation>La destination de %1 est introuvable. Choisissez une autre cible ou déliez-la.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.output.scene">
      <source>Choose output scene…</source>
      <translation>Choisir la scène de sortie…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.layout.1.2.px">
      <source>Output layout · %1 × %2 px</source>
      <translation>Disposition de sortie · %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.layout">
      <source>Output layout</source>
      <translation>Disposition de sortie</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fit.to.canvas">
      <source>Fit to canvas</source>
      <translation>Adapter à la toile</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fit.to.selected.layer">
      <source>Fit to selected layer</source>
      <translation>Adapter au calque sélectionné</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fit.to.original.bounds">
      <source>Fit to original bounds</source>
      <translation>Adapter aux limites d’origine</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generative.fill.stays.aligned.to.its.captured">
      <source>Generative Fill stays aligned to its captured canvas and soft selection.</source>
      <translation>Le remplissage génératif reste aligné sur la toile capturée et sa sélection progressive.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.replacement.fits.the.selected.layer.use.add">
      <source>Replacement fits the selected layer. Use Add new layer for a result at its generated size.</source>
      <translation>Le remplacement s’adapte au calque sélectionné. Choisissez Ajouter un calque pour conserver la taille générée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.new.documents.use.the.generated.pixel.dimensions">
      <source>New documents use the generated pixel dimensions.</source>
      <translation>Les nouveaux documents utilisent les dimensions de l’image générée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fit.the.result.to.the.original.input">
      <source>Fit the result to the original input bounds. Uncheck for 1:1 pixels, keeping position and orientation.</source>
      <translation>Adapter le résultat aux limites de l’entrée d’origine. Décochez pour conserver les pixels à 1:1, la position et l’orientation.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.scale.the.result.to.the.current.canvas">
      <source>Scale the result to the current canvas. Uncheck to keep its generated size.</source>
      <translation>Adapter le résultat à la toile actuelle. Décochez pour conserver la taille générée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.current.configuration">
      <source>Current configuration</source>
      <translation>Configuration actuelle</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.missing.configuration">
      <source>No configuration</source>
      <oldsource>&lt;Missing configuration&gt;</oldsource>
      <translation>Aucune configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cancel">
      <source>Cancel</source>
      <translation>Annuler</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate">
      <source>Generate</source>
      <translation>Générer</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cancel.generation">
      <source>Cancel generation</source>
      <translation>Annuler la génération</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.a.cropped.layer.is.outside.its.canvas">
      <source>A cropped layer is outside its canvas. Restore or remove that input.</source>
      <translation>Un calque recadré se trouve hors de sa toile. Rétablissez ou retirez cette entrée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.remove.an.image.or.region.to.stay">
      <source>Remove an image or region to stay within the model's reference limit.</source>
      <translation>Retirez une image ou une région pour respecter la limite de références du modèle.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.model.files.in.the.configuration.tab">
      <source>Add model files in the Configuration tab.</source>
      <translation>Ajoutez les fichiers du modèle dans l’onglet Configuration.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.preview">
      <source>Preview</source>
      <translation>Aperçu</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.preview.1">
      <source>Preview · %1</source>
      <translation>Aperçu · %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.stored">
      <source>This model generates from text only. Stored inputs will be available when you switch to a compatible model.</source>
      <translation>Ce modèle génère uniquement à partir de texte. Vos entrées restent disponibles pour un modèle compatible.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.regions">
      <source>Regions</source>
      <translation>Régions</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.regions.1">
      <source>Regions · %1</source>
      <translation>Régions · %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.use.image.1.for.this.image.and">
      <source>Use &lt;Image%1&gt; for this image and &lt;Image%1/Region1&gt; for a named region.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translation>Utilisez &lt;Image%1&gt; pour cette image et &lt;Image%1/Region1&gt; pour une région nommée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.with.one.input.region1.also.works">
      <source> With one input, &lt;Region1&gt; also works.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translation> Avec une seule entrée, &lt;Region1&gt; fonctionne aussi.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.refer.to.output.regions.as.output.region1">
      <source>Refer to output regions as &lt;Output/Region1&gt;. Regions guide placement; they do not protect pixels.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translation>Référez-vous aux régions de sortie avec &lt;Output/Region1&gt;. Elles guident le placement sans protéger les pixels.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.placement.guide.use.generative.fill.to">
      <source>Output placement guide. Use Generative Fill to protect pixels outside a selection.</source>
      <translation>Guide de placement en sortie. Utilisez le remplissage génératif pour protéger les pixels hors de la sélection.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.region.guidance.is.unavailable.for.this.model">
      <source>Region guidance is unavailable for this model.</source>
      <translation>Le guidage par régions est indisponible pour ce modèle.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generating">
      <source>Generating…</source>
      <translation>Génération…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.in.progress.a.live.draft.appears">
      <source>Generation in progress. A live draft appears here when available. Pending previews cannot be applied.</source>
      <translation>Génération en cours. Un brouillon apparaît ici dès qu’il est disponible. Les aperçus provisoires ne peuvent pas être appliqués.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.unsaved.configuration">
      <source>Unsaved configuration</source>
      <translation>Configuration non enregistrée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.in.progress">
      <source>Generation in progress</source>
      <translation>Génération en cours</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.pending.preview.approximate">
      <source>Pending preview — approximate</source>
      <translation>Aperçu provisoire — approximatif</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.image.preview">
      <source>AI image preview</source>
      <translation>Aperçu de l’image IA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generated.previews.appear.here">
      <source>Generated previews appear here</source>
      <translation>Les aperçus générés apparaissent ici</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.no.image">
      <source>No image</source>
      <translation>Aucune image</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.image">
      <source>This model generates from text only. Image-to-image denoising is unavailable.</source>
      <translation>Ce modèle génère uniquement à partir de texte. Le débruitage image à image est indisponible.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.always.used.for.generative.fill.the.canvas">
      <source>Always used for Generative Fill. The canvas is the starting image; the selection limits where the result is applied.</source>
      <translation>Toujours utilisé pour le remplissage génératif. La toile sert d’image de départ ; la sélection limite la zone d’application.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.off.edit.using.image.references.on.start">
      <source>Off: edit using image references. On: start from Image 1 and use Denoising strength.</source>
      <translation>Désactivé : modifier avec des images de référence. Activé : partir d’Image 1 avec une intensité de débruitage.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.starts.denoising.from.an.input.image.available">
      <source>Starts denoising from an input image. Available in Edit layer; always used for Generative Fill.</source>
      <translation>Démarre le débruitage depuis une image en entrée. Disponible en mode Modifier le calque ; toujours utilisé pour le remplissage génératif.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.denoising.strength.is.available.for.models.that">
      <source>Denoising strength is available for models that edit input images.</source>
      <translation>L’intensité de débruitage est disponible pour les modèles qui modifient des images en entrée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.lower.values.retain.more.of.the.starting">
      <source>Lower values retain more of the starting image. Try 1.0 for larger changes or new objects.</source>
      <translation>Une valeur basse conserve davantage l’image de départ. Essayez 1.0 pour de grands changements ou de nouveaux objets.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.enable.image.to.image.denoising.to.use">
      <source>Enable image-to-image denoising to use strength. Reference-only edits do not use this value.</source>
      <translation>Activez le débruitage image à image pour utiliser cette intensité. Les modifications par références seules l’ignorent.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.available.in.generative.fill.or.edit.layer">
      <source>Available in Generative Fill, or Edit layer with image-to-image denoising enabled.</source>
      <translation>Disponible pour le remplissage génératif ou la modification de calque avec débruitage image à image.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.the.fixed.turbo.sigma.schedule.uses.8">
      <source>The fixed Turbo sigma schedule uses 8 steps. Choose Auto sigma schedule to try other step counts.</source>
      <translation>Le programme sigma Turbo fixe utilise 8 étapes. Choisissez Auto pour essayer un autre nombre d’étapes.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.number.of.denoising.steps">
      <source>Number of denoising steps.</source>
      <translation>Nombre d’étapes de débruitage.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.enter.steps.1.descending.values.ending.in">
      <source>Enter steps + 1 descending values ending in zero. Available with a custom sigma schedule.</source>
      <translation>Saisissez étapes + 1 valeurs décroissantes terminant par zéro. Disponible avec un programme sigma personnalisé.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.controls.how.noise.levels.are.spaced.available">
      <source>Controls how noise levels are spaced. Available with the auto sigma schedule.</source>
      <translation>Règle l’espacement des niveaux de bruit. Disponible avec le programme sigma automatique.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.flow.shift.does.not.apply.to.this">
      <source>Flow shift does not apply to this model.</source>
      <translation>Le décalage du flux ne s’applique pas à ce modèle.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.adjusts.the.flow.schedule.available.with.the">
      <source>Adjusts the flow schedule. Available with the auto sigma schedule. Auto uses the model default (%1).</source>
      <translation>Ajuste le programme du flux. Disponible avec le programme sigma automatique. Auto utilise la valeur du modèle (%1).</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.controls.added.sampler.noise.available.for.samplers">
      <source>Controls added sampler noise. Available for samplers that use eta.</source>
      <translation>Règle le bruit ajouté par l’échantillonneur. Disponible avec les échantillonneurs utilisant eta.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.available.when.approximate.cache.is.enabled">
      <source>Available when Approximate cache is enabled.</source>
      <translation>Disponible lorsque le cache approximatif est activé.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.checkpoint">
      <source>Checkpoint</source>
      <translation>Checkpoint</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.diffusion.weights">
      <source>Diffusion weights</source>
      <translation>Poids de diffusion</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vae.override.optional">
      <source>VAE override (optional)</source>
      <translation>VAE de remplacement (facultatif)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.use.checkpoint.vae">
      <source>Use checkpoint VAE</source>
      <translation>Utiliser le VAE du checkpoint</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.mode.is.unavailable.for.the.selected">
      <source>This mode is unavailable for the selected model.</source>
      <translation>Ce mode est indisponible pour le modèle sélectionné.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.width.and.height.must.be.multiples">
      <source>%1: width and height must be multiples of %2.</source>
      <translation>%1 : la largeur et la hauteur doivent être des multiples de %2.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.auto.1">
      <source>Auto (%1)</source>
      <translation>Auto (%1)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.auto.uses.the.selected.model.s.required">
      <source>Auto uses the selected model's required multiple.</source>
      <translation>Auto utilise le multiple requis par le modèle sélectionné.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.where.weights.are.kept.available.when">
      <source>Choose where weights are kept. Available when Keep weights in is manual.</source>
      <translation>Choisissez où conserver les poids. Disponible lorsque leur stockage est réglé sur Manuel.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reuse.text.encoder.prefix.data.available.for">
      <source>Reuse text-encoder prefix data. Available for Qwen models.</source>
      <translation>Réutiliser les données de préfixe de l’encodeur de texte. Disponible pour les modèles Qwen.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.for.image.editing.add.a.separate.vision">
      <source>For image editing, add a separate vision projector only if the text encoder does not include vision weights.</source>
      <translation>Pour modifier des images, ajoutez un projecteur de vision séparé uniquement si l’encodeur de texte ne contient pas de poids de vision.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.does.not.need.a.separate">
      <source>This model does not need a separate vision component.</source>
      <translation>Ce modèle n’a pas besoin d’un composant de vision séparé.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.does.not.support.a.negative">
      <source>This model does not support a negative prompt.</source>
      <translation>Ce modèle ne prend pas en charge les prompts négatifs.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.describe.what.to.avoid.requires.guidance.cfg">
      <source>Describe what to avoid. Requires Guidance (CFG) above 1.</source>
      <translation>Décrivez ce qu’il faut éviter. Nécessite un guidage (CFG) supérieur à 1.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.describe.what.to.avoid.in.the.generated">
      <source>Describe what to avoid in the generated image.</source>
      <translation>Décrivez ce qu’il faut éviter dans l’image générée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.no.configurations">
      <source>No configurations</source>
      <translation>Aucune configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.configuration">
      <source>Select configuration</source>
      <translation>Choisir une configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.input.image">
      <source>Add input image</source>
      <translation>Ajouter une image en entrée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.regions.image.1.2.3.4.px">
      <source>Regions — Image%1 · %2 · %3 × %4 px</source>
      <translation>Régions — Image%1 · %2 · %3 × %4 px</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.prompt.preset">
      <source>Prompt preset…</source>
      <translation>Préréglage de prompt…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.previous.preview">
      <source>Previous preview</source>
      <translation>Aperçu précédent</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.next.preview">
      <source>Next preview</source>
      <translation>Aperçu suivant</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fit.to.view">
      <source>Fit to view</source>
      <translation>Adapter à la vue</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.actual.pixels.1.1">
      <source>Actual pixels (1:1)</source>
      <translation>Pixels réels (1:1)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.close.preview">
      <source>Close preview</source>
      <translation>Fermer l’aperçu</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.drag.to.draw.or.move.shift.drag">
      <source>Drag to draw or move · Shift-drag adds a region · Middle mouse pans</source>
      <translation>Glisser pour dessiner ou déplacer · Maj-glisser ajoute une région · Bouton central pour déplacer la vue</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.mouse.wheel.zooms.middle.mouse.pans">
      <source>Mouse wheel zooms · Middle mouse pans</source>
      <translation>Molette pour zoomer · Bouton central pour déplacer la vue</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.compare.with.layer">
      <source>Compare with layer</source>
      <translation>Comparer avec un calque</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.canvas.alignment">
      <source>Canvas Alignment</source>
      <translation>Alignement sur la toile</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.center.alignment">
      <source>Center Alignment</source>
      <translation>Alignement au centre</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fit.to.result">
      <source>Fit to Result</source>
      <translation>Adapter au résultat</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.canvas.document.positions.and.scale.center.native">
      <source>Canvas: document positions and scale. Center: native pixel sizes. Fit: proportional reference scaling.</source>
      <translation>Toile : positions et échelle du document. Centre : taille réelle des pixels. Adapter : redimensionnement proportionnel de la référence.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.stop.comparing">
      <source>Stop comparing</source>
      <translation>Arrêter la comparaison</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.search.layers">
      <source>Search layers…</source>
      <translation>Rechercher des calques…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.no.matching.layers">
      <source>No matching layers</source>
      <translation>Aucun calque correspondant</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.draw.the.destination.box.scene.is.fitted">
      <source>Draw the destination box. Scene is fitted as a guide; coordinates belong to the output frame.</source>
      <translation>Dessinez la zone de destination. La scène sert de guide ajusté ; les coordonnées appartiennent à l’image de sortie.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.scene.is.fitted.as.a.guide.boxes">
      <source>Scene is fitted as a guide · Boxes use output coordinates · Middle mouse pans</source>
      <translation>Scène ajustée comme guide · Coordonnées de sortie · Bouton central pour déplacer la vue</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.region.label">
      <source>Region label</source>
      <translation>Nom de la région</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.description.optional">
      <source>Description (optional)</source>
      <translation>Description (facultative)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.optional.semantic.guidance.sent.as.desc.the">
      <source>Optional semantic guidance sent as desc. The region name is only an alias.</source>
      <translation>Guidage sémantique facultatif envoyé dans desc. Le nom de région n’est qu’un alias.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.remove.selected.region">
      <source>Remove selected region</source>
      <translation>Supprimer la région sélectionnée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.destination">
      <source>Destination</source>
      <translation>Destination</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.edit">
      <source>Edit…</source>
      <translation>Modifier…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.target.location.no.object.description">
      <source>Target location — no object description</source>
      <translation>Emplacement cible — sans description d’objet</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.none">
      <source>None</source>
      <translation>Aucun</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.missing.target.choose.another">
      <source>Missing target — choose another</source>
      <translation>Cible manquante — choisissez-en une autre</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.new.target">
      <source>New target…</source>
      <translation>Nouvelle cible…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.mouse.wheel.zooms.middle.mouse.pans.browse">
      <source>Mouse wheel zooms · Middle mouse pans · ← / → browse previews</source>
      <translation>Molette pour zoomer · Bouton central pour déplacer la vue · ← / → pour parcourir les aperçus</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.an.output.scene.first">
      <source>Choose an output scene first.</source>
      <translation>Choisissez d’abord une scène de sortie.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.destination.for.image.1.2">
      <source>Destination for Image%1/%2</source>
      <translation>Destination pour Image%1/%2</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.image.editor">
      <source>AI Image Editor</source>
      <translation>Éditeur d’images IA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.close.ai.image.editor">
      <source>Close AI Image Editor</source>
      <translation>Fermer l’éditeur d’images IA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.configuration">
      <source>Configuration</source>
      <translation>Configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.edit.layer">
      <source>Edit layer</source>
      <translation>Modifier le calque</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generative.fill">
      <source>Generative Fill</source>
      <translation>Remplissage génératif</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.configuration">
      <source>Add configuration</source>
      <translation>Ajouter une configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.model.files">
      <source>Model files</source>
      <translation>Fichiers du modèle</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.family">
      <source>Family</source>
      <translation>Famille</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.variant">
      <source>Variant</source>
      <translation>Variante</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.file">
      <source>Choose file</source>
      <translation>Choisir un fichier</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.checkpoint">
      <source>Choose checkpoint</source>
      <translation>Choisir un checkpoint</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.model.component">
      <source>Choose model component</source>
      <translation>Choisir un composant du modèle</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.checkpoints.safetensors.all.files">
      <source>Checkpoints (*.safetensors);;All files (*)</source>
      <translation>Checkpoints (*.safetensors);;Tous les fichiers (*)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.models.gguf.safetensors.all.files">
      <source>Models (*.gguf *.safetensors);;All files (*)</source>
      <translation>Modèles (*.gguf *.safetensors);;Tous les fichiers (*)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.text.encoder">
      <source>Text encoder</source>
      <translation>Encodeur de texte</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vision.optional">
      <source>Vision (optional)</source>
      <translation>Vision (facultatif)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.auto">
      <source>Auto</source>
      <translation>Auto</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.auto.prefers.an.available.cuda.worker.then">
      <source>Auto prefers an available CUDA worker, then Vulkan. Explicit backends require the matching installed worker.</source>
      <translation>Auto privilégie le moteur CUDA disponible, puis Vulkan. Un choix explicite nécessite le moteur correspondant installé.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.backend">
      <source>Backend</source>
      <translation>Moteur</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.save.custom.prompt.preset">
      <source>Save custom prompt preset</source>
      <translation>Enregistrer un préréglage de prompt</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.delete.custom.prompt.preset">
      <source>Delete custom prompt preset</source>
      <translation>Supprimer le préréglage de prompt</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.describe.the.image.or.the.changes.you">
      <source>Describe the image or the changes you want…</source>
      <translation>Décrivez l’image ou les changements souhaités…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.negative.prompt">
      <source>Negative prompt</source>
      <translation>Prompt négatif</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.describe.what.to.avoid">
      <source>Describe what to avoid…</source>
      <translation>Décrivez ce qu’il faut éviter…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.size">
      <source>Size</source>
      <translation>Taille</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.scale.output">
      <source>Scale Output</source>
      <translation>Échelle de sortie</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reset.output.scale">
      <source>Reset output scale to 100%</source>
      <translation>Rétablir l’échelle de sortie à 100 %</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.measured.megapixels">
      <source>%1 × %2 is %3 decimal MP. Presets use 1024 × 1024 pixels per MP.</source>
      <translation>%1 × %2 correspond à %3 MP décimaux. Les préréglages comptent 1024 × 1024 pixels par MP.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.width.in.pixels">
      <source>Output width in pixels</source>
      <translation>Largeur de sortie en pixels</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.height.in.pixels">
      <source>Output height in pixels</source>
      <translation>Hauteur de sortie en pixels</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.match.layer.canvas.size">
      <source>Match layer / canvas size</source>
      <translation>Reprendre la taille du calque / de la toile</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.match.selected.input.layer.size">
      <source>Match selected input / layer size</source>
      <translation>Reprendre la taille de l’entrée / du calque sélectionné</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.match.the.selected.input.including.its.canvas">
      <source>Match the selected input, including its canvas crop. With no input selected, use the active layer.</source>
      <translation>Reprendre la taille de l’entrée sélectionnée, y compris son recadrage à la toile. Sans entrée sélectionnée, utiliser le calque actif.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.resolution.selector">
      <source>Resolution Selector</source>
      <translation>Sélecteur de résolution</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.1.square">
      <source>1:1 (Square)</source>
      <translation>1:1 (Carré)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.2.3.portrait.photo">
      <source>2:3 (Portrait Photo)</source>
      <translation>2:3 (Photo portrait)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.3.2.photo">
      <source>3:2 (Photo)</source>
      <translation>3:2 (Photo)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.3.4.portrait.standard">
      <source>3:4 (Portrait Standard)</source>
      <translation>3:4 (Portrait standard)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.4.3.standard">
      <source>4:3 (Standard)</source>
      <translation>4:3 (Standard)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.9.16.portrait.widescreen">
      <source>9:16 (Portrait Widescreen)</source>
      <translation>9:16 (Portrait large)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.16.9.widescreen">
      <source>16:9 (Widescreen)</source>
      <translation>16:9 (Écran large)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.21.9.ultrawide">
      <source>21:9 (Ultrawide)</source>
      <translation>21:9 (Ultra-large)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.custom">
      <source>Custom</source>
      <translation>Personnalisé</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.a.ratio.to.calculate.the.output">
      <source>Choose a ratio to calculate the output size. Custom keeps the current dimensions.</source>
      <translation>Choisissez un rapport pour calculer la taille de sortie. Personnalisé conserve les dimensions actuelles.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.aspect.ratio">
      <source>Aspect Ratio</source>
      <translation>Rapport largeur/hauteur</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.approximate.pixel.count.1.0.mp.is">
      <source>Approximate pixel count. 1.0 MP is 1024 × 1024 for Square. Rounding can change the total.</source>
      <translation>Nombre approximatif de pixels. En carré, 1.0 MP correspond à 1024 × 1024. L’arrondi peut modifier le total.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.megapixels">
      <source>Megapixels</source>
      <translation>Mégapixels</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.round.each.dimension.to.the.nearest.multiple">
      <source>Round each dimension to the nearest multiple.</source>
      <translation>Arrondir chaque dimension au multiple le plus proche.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.multiple">
      <source>Multiple</source>
      <translation>Multiple</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.overrides">
      <source>Overrides</source>
      <translation>Valeurs temporaires</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.seed">
      <source>Seed</source>
      <translation>Graine</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.use.the.same.seed.to.reproduce.a">
      <source>Use the same seed to reproduce a result.</source>
      <translation>Réutilisez la même graine pour reproduire un résultat.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate.a.random.seed">
      <source>Generate a random seed</source>
      <translation>Choisir une graine aléatoire</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate.a.random.seed.random.mode.also">
      <source>Generate a random seed. Random mode also chooses a new seed for each generation.</source>
      <translation>Choisir une graine aléatoire. Le mode Aléatoire en choisit aussi une nouvelle à chaque génération.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.random">
      <source>Random</source>
      <translation>Aléatoire</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.fixed">
      <source>Fixed</source>
      <translation>Fixe</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.increment">
      <source>Increment</source>
      <translation>Incrémenter</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.random.new.seed.per.job.fixed.reuse">
      <source>Random: new seed per job. Fixed: reuse the seed. Increment: advance it by the number of generated images.</source>
      <translation>Aléatoire : nouvelle graine par tâche. Fixe : réutiliser la graine. Incrémenter : avancer du nombre d’images générées.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.input.images">
      <source>Input images</source>
      <translation>Images en entrée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.max.input.1.px">
      <source>Max input: %1 px</source>
      <translation>Entrée max. : %1 px</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.limit.the.longest.side.of.input.images">
      <source>Limit the longest side of input images after canvas cropping, keeping their proportions. Output size is separate.</source>
      <translation>Limite le côté le plus long des entrées après recadrage à la toile, en conservant leurs proportions. La taille de sortie est indépendante.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.current.layer.appearance">
      <source>Current layer — appearance</source>
      <translation>Calque actuel — apparence</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.current.layer.raw.pixels">
      <source>Current layer — raw pixels</source>
      <translation>Calque actuel — pixels bruts</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.another.document.layer.appearance">
      <source>Another document layer — appearance</source>
      <translation>Autre calque du document — apparence</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.another.document.layer.raw.pixels">
      <source>Another document layer — raw pixels</source>
      <translation>Autre calque du document — pixels bruts</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.rendered.visible.canvas">
      <source>Rendered visible canvas</source>
      <translation>Rendu de la toile visible</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.image.file">
      <source>Image file…</source>
      <translation>Fichier image…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.scene">
      <source>Output scene</source>
      <translation>Scène de sortie</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.use.scene.in.your.prompt.to.reference">
      <source>Use &lt;Scene&gt; in your prompt to reference this image. It is the backdrop for destination boxes; input order and your instructions are not changed.</source>
      <extracomment>Keep image/region/scene aliases inside angle brackets unchanged; they are prompt tokens, not translated names.</extracomment>
      <translation>Utilisez &lt;Scene&gt; dans le prompt pour désigner cette image. Elle sert de fond aux zones de destination ; l’ordre des entrées et vos instructions restent inchangés.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.an.input.image.to.identify.objects">
      <source>Choose an input image to identify objects, or Output layout to guide placement.</source>
      <translation>Choisissez une image en entrée pour identifier des objets, ou Disposition de sortie pour guider leur placement.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.edit.regions">
      <source>Edit regions…</source>
      <translation>Modifier les régions…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.remove.regions.from.this.image.or.output">
      <source>Remove regions from this image or output layout</source>
      <translation>Supprimer les régions de cette image ou disposition de sortie</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.extra.crop.guidance.experimental">
      <source>Extra crop guidance (experimental)</source>
      <translation>Guidage par recadrages (expérimental)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.optional.vulkana.guidance.also.send.each.input">
      <source>Optional Vulkana guidance: also send each input region as a cropped reference. Uses extra memory and reference slots. Leave off to use FLUX's native bounding-box format alone.</source>
      <translation>Guidage Vulkana facultatif : envoie aussi chaque région en référence recadrée. Consomme plus de mémoire et de références. Désactivez pour utiliser uniquement les cadres natifs FLUX.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.advanced.generation">
      <source>Advanced generation</source>
      <translation>Génération avancée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.steps">
      <source>Steps</source>
      <translation>Étapes</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.guidance.cfg">
      <source>Guidance (CFG)</source>
      <translation>Guidage (CFG)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.sampler">
      <source>Sampler</source>
      <translation>Échantillonneur</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.scheduler">
      <source>Scheduler</source>
      <translation>Planificateur</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.sigma.schedule">
      <source>Sigma schedule</source>
      <translation>Programme sigma</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.custom.sigmas">
      <source>Custom sigmas</source>
      <translation>Sigmas personnalisés</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.flow.shift">
      <source>Flow shift</source>
      <translation>Décalage du flux</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.use.image.to.image.denoising">
      <source>Use image-to-image denoising</source>
      <translation>Utiliser le débruitage image à image</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.denoising.strength">
      <source>Denoising strength</source>
      <translation>Intensité du débruitage</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.images.per.job">
      <source>Images per job</source>
      <translation>Images par tâche</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vae.tiling">
      <source>VAE tiling</source>
      <translation>VAE par tuiles</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vae.tile.size">
      <source>VAE tile size</source>
      <translation>Taille des tuiles VAE</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vae.tile.overlap">
      <source>VAE tile overlap</source>
      <translation>Chevauchement des tuiles VAE</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.progress.previews">
      <source>Progress previews</source>
      <translation>Aperçus de progression</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.preview.every.n.steps">
      <source>Preview every N steps</source>
      <translation>Aperçu toutes les N étapes</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.sampler.noise.eta">
      <source>Sampler noise (eta)</source>
      <translation>Bruit d’échantillonnage (eta)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.approximate.cache.experimental">
      <source>Approximate cache (experimental)</source>
      <translation>Cache approximatif (expérimental)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cache.reuse.threshold">
      <source>Cache reuse threshold</source>
      <translation>Seuil de réutilisation du cache</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cache.start.fraction">
      <source>Cache start fraction</source>
      <translation>Début du cache (fraction)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cache.end.fraction">
      <source>Cache end fraction</source>
      <translation>Fin du cache (fraction)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.restore.recommended.generation.settings">
      <source>Restore recommended generation settings</source>
      <translation>Rétablir les réglages de génération recommandés</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.memory.and.performance">
      <source>Memory and performance</source>
      <translation>Mémoire et performances</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.inference.device">
      <source>Inference device</source>
      <translation>Périphérique d’inférence</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vram.budget.gib">
      <source>VRAM budget (GiB)</source>
      <translation>Budget VRAM (GiB)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.budget.for.managed.weights.workspaces.not.a">
      <source>Budget for managed weights/workspaces, not a physical VRAM cap. Leave room for Vulkana and the desktop.</source>
      <translation>Budget des poids et espaces de travail gérés, pas une limite de VRAM physique. Gardez de la marge pour Vulkana et le bureau.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cpu.threads">
      <source>CPU threads</source>
      <translation>Threads CPU</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.keep.weights.in">
      <source>Keep weights in</source>
      <translation>Stockage des poids</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.text.encoder.weights">
      <source>Text encoder weights</source>
      <translation>Poids de l’encodeur de texte</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vae.weights">
      <source>VAE weights</source>
      <translation>Poids du VAE</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.text.encoder.compute">
      <source>Text encoder compute</source>
      <translation>Calcul de l’encodeur de texte</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.vae.compute">
      <source>VAE compute</source>
      <translation>Calcul du VAE</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.flash.attention">
      <source>Flash attention</source>
      <translation>Flash Attention</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.direct.convolution">
      <source>Direct convolution</source>
      <translation>Convolution directe</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.sage.attention.experimental">
      <source>Sage attention (experimental)</source>
      <translation>Sage Attention (expérimental)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.memory.mapped.loading">
      <source>Memory mapped loading</source>
      <translation>Chargement mappé en mémoire</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.prefetch.weights">
      <source>Prefetch weights</source>
      <translation>Précharger les poids</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.segmented.computation">
      <source>Segmented computation</source>
      <translation>Calcul segmenté</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.prepare.weights.at.load">
      <source>Prepare weights at load</source>
      <translation>Préparer les poids au chargement</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cached.prompts">
      <source>Cached prompts</source>
      <translation>Prompts en cache</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.qwen.prefix.cache">
      <source>Qwen prefix cache</source>
      <translation>Cache de préfixe Qwen</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.prefix.cache.format">
      <source>Prefix cache format</source>
      <translation>Format du cache de préfixe</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.session">
      <source>Session</source>
      <translation>Session</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.loaded.models">
      <source>Loaded models</source>
      <translation>Modèles chargés</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.no.models.loaded">
      <source>No models loaded</source>
      <translation>Aucun modèle chargé</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.model.files.and.enter.a.prompt">
      <source>Choose model files and enter a prompt to begin.</source>
      <translation>Choisissez les fichiers du modèle et saisissez un prompt pour commencer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.new.layer">
      <source>Add new layer</source>
      <translation>Ajouter un calque</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.replace.selected.layer">
      <source>Replace selected layer</source>
      <translation>Remplacer le calque sélectionné</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.open.new.document">
      <source>Open new document</source>
      <translation>Ouvrir un nouveau document</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.apply">
      <source>Apply</source>
      <translation>Appliquer</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate.again">
      <source>Generate again</source>
      <translation>Générer à nouveau</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.discard">
      <source>Discard</source>
      <translation>Abandonner</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.image.details">
      <source>Image details</source>
      <translation>Détails de l’image</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.model">
      <source>Model</source>
      <translation>Modèle</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.resolution">
      <source>Resolution</source>
      <translation>Résolution</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.copy.seed">
      <source>Copy seed</source>
      <translation>Copier la graine</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generated">
      <source>Generated</source>
      <translation>Généré le</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.save.prompt.preset">
      <source>Save prompt preset</source>
      <translation>Enregistrer le préréglage de prompt</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.prompt.preset.saved">
      <source>Prompt preset saved.</source>
      <translation>Préréglage de prompt enregistré.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.a.custom.preset.to.remove">
      <source>Choose a custom preset to remove.</source>
      <translation>Choisissez un préréglage personnalisé à supprimer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.images.and.region.guides.exceed.the.model">
      <source>Images and region guides exceed the model's reference limit. Remove an image or region.</source>
      <translation>Les images et guides de régions dépassent la limite de références du modèle. Retirez une image ou une région.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.unload">
      <source>Unload</source>
      <translation>Décharger</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.unload.this.configuration.and.its.components.to">
      <source>Unload this configuration and its components to release memory. Generated images are kept.</source>
      <translation>Décharger cette configuration et ses composants pour libérer de la mémoire. Les images générées sont conservées.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.choose">
      <source>This model generates from text only. Choose a compatible model to add input images.</source>
      <translation>Ce modèle génère uniquement à partir de texte. Choisissez un modèle compatible pour ajouter des images en entrée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.accepts.1.references.in.total">
      <source>This model accepts %1 references in total, including input images and region guides.</source>
      <translation>Ce modèle accepte %1 références au total, images en entrée et guides de régions compris.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.layer.is.outside.its.source.canvas">
      <source>This layer is outside its source canvas. Restore or remove the input.</source>
      <translation>Ce calque se trouve hors de sa toile source. Rétablissez ou retirez l’entrée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.regions.outside.the.canvas.are.hidden.until">
      <source>Regions outside the canvas are hidden until the full input is restored.</source>
      <translation>Les régions hors de la toile restent masquées jusqu’au rétablissement de l’entrée entière.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.output.layout.regions">
      <source>Output layout regions</source>
      <translation>Régions de disposition de sortie</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.regions.image.1.2">
      <source>Regions — Image%1 · %2</source>
      <translation>Régions — Image%1 · %2</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.pending">
      <source>Pending</source>
      <translation>En cours</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.live.draft.approximate.final.detail.appears.after">
      <source>Live draft — approximate. Final detail appears after generation finishes.</source>
      <translation>Brouillon en direct — approximatif. Les détails définitifs apparaissent à la fin de la génération.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.lora.strength.1.00.uses.its.full">
      <source>LoRA strength. 1.00 uses its full effect; 0.00 has no effect.</source>
      <translation>Intensité du LoRA. 1.00 donne son effet maximal ; 0.00 n’a aucun effet.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.lora.strength">
      <source>LoRA strength</source>
      <translation>Intensité du LoRA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.unnamed.lora">
      <source>Unnamed LoRA</source>
      <translation>LoRA sans nom</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.loras.1.2.enabled">
      <source>LoRAs (%1/%2 enabled)</source>
      <translation>LoRAs (%1/%2 activés)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.enable.this.lora.for.generation">
      <source>Enable this LoRA for generation</source>
      <translation>Activer ce LoRA pour la génération</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reset.loras.to.configuration.defaults">
      <source>Reset LoRAs to configuration defaults</source>
      <translation>Rétablir les LoRAs de la configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.lora">
      <source>Choose LoRA</source>
      <translation>Choisir un LoRA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.lora.models.safetensors.gguf.all.files">
      <source>LoRA models (*.safetensors *.gguf);;All files (*)</source>
      <translation>Modèles LoRA (*.safetensors *.gguf);;Tous les fichiers (*)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.lora.file">
      <source>LoRA file…</source>
      <translation>Fichier LoRA…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.choose.lora.file">
      <source>Choose LoRA file</source>
      <translation>Choisir un fichier LoRA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.remove.lora">
      <source>Remove LoRA</source>
      <translation>Supprimer le LoRA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.enabled.by.default">
      <source>Enabled by default</source>
      <translation>Activé par défaut</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.lora.enabled.by.default">
      <source>LoRA enabled by default</source>
      <translation>LoRA activé par défaut</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.friendly.name">
      <source>Friendly name</source>
      <translation>Nom d’affichage</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.lora">
      <source>Add LoRA</source>
      <translation>Ajouter un LoRA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.loras.optional">
      <source>LoRAs (optional)</source>
      <translation>LoRAs (facultatifs)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate.image">
      <source>Generate Image…</source>
      <translation>Générer une image…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.edit.current.layer">
      <source>Edit Current Layer…</source>
      <translation>Modifier le calque actuel…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generative.fill.2">
      <source>Generative Fill…</source>
      <translation>Remplissage génératif…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.image.editor.2">
      <source>AI Image Editor…</source>
      <translation>Éditeur d’images IA…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.unloading.model">
      <source>Unloading model…</source>
      <translation>Déchargement du modèle…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.variation.1">
      <source>Variation %1</source>
      <translation>Variation %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.done">
      <source>Generation done</source>
      <translation>Génération terminée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ready.1.s.inspect.the.result.before">
      <source>Generation done in %1 s.</source>
      <oldsource>Ready · %1 s — inspect the result before applying.</oldsource>
      <translation>Génération terminée en %1 s.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.failed">
      <source>Generation failed</source>
      <translation>Échec de la génération</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cancelled.previous.successful.variations.are.still.available">
      <source>Cancelled. Previous successful variations are still available.</source>
      <translation>Annulé. Les variations réussies restent disponibles.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.cancelled">
      <source>Generation cancelled</source>
      <translation>Génération annulée</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate.again.to.restart.the.worker">
      <source> Generate again to restart the worker.</source>
      <translation> Générez à nouveau pour redémarrer le moteur.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.model.unloaded.generate.again.to.load.a">
      <source>Model unloaded. Generate again to load a configuration.</source>
      <translation>Modèle déchargé. Générez à nouveau pour charger une configuration.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.model.generates.from.text.only.choose.2">
      <source>This model generates from text only. Choose an editing model to edit a layer or selection.</source>
      <translation>Ce modèle génère uniquement à partir de texte. Choisissez un modèle d’édition pour modifier un calque ou une sélection.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.a.raster.layer.to.start.an">
      <source>Select a raster layer to start an editing session.</source>
      <translation>Sélectionnez un calque matriciel pour commencer une session d’édition.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.make.a.selection.before.using.generative.fill">
      <source>Make a selection before using Generative Fill.</source>
      <translation>Créez une sélection avant d’utiliser le remplissage génératif.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.target.visible.canvas">
      <source>Target · visible canvas</source>
      <translation>Cible · toile visible</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.target.raw.layer.pixels">
      <source>Target · raw layer pixels</source>
      <translation>Cible · pixels bruts du calque</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.target.captured.you.can.keep.editing.changed">
      <source>Target captured. You can keep editing; changed targets are checked before generation and Apply.</source>
      <translation>Cible capturée. Vous pouvez continuer à modifier ; les changements de cible sont vérifiés avant de générer et d’appliquer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.an.input.image.before.generating.an">
      <source>Add an input image before generating an edit.</source>
      <translation>Ajoutez une image en entrée avant de générer une modification.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.a.raster.layer.and.a.selection">
      <source>Select a raster layer and a selection for Generative Fill.</source>
      <translation>Sélectionnez un calque matriciel et une sélection pour le remplissage génératif.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.enter.a.prompt.before.generating">
      <source>Enter a prompt before generating.</source>
      <translation>Saisissez un prompt avant de générer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.preparing.inference">
      <source>Preparing inference…</source>
      <translation>Préparation de l’inférence…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.preparing.generation">
      <source>Preparing generation…</source>
      <translation>Préparation de la génération…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.loras">
      <source>Update the inference worker to use LoRAs.</source>
      <translation>Mettez à jour le moteur d’inférence pour utiliser les LoRAs.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.could.not.start">
      <source>Generation could not start</source>
      <translation>Impossible de lancer la génération</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.native">
      <source>Update the inference worker to use native FLUX.3 image and region references.</source>
      <translation>Mettez à jour le moteur d’inférence pour utiliser les références natives d’images et de régions FLUX.3.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.the">
      <source>Update the inference worker to use the input-size limit.</source>
      <translation>Mettez à jour le moteur d’inférence pour limiter la taille des entrées.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.update.the.inference.worker.to.use.region">
      <source>Update the inference worker to use region descriptions, output scenes and linked destinations.</source>
      <translation>Mettez à jour le moteur d’inférence pour utiliser les descriptions de régions, scènes de sortie et destinations liées.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.the.installed.inference.worker.does.not.support">
      <source>The installed inference worker does not support per-image regions. Update the worker before generating with input regions.</source>
      <translation>Le moteur d’inférence installé ne gère pas les régions par image. Mettez-le à jour avant de générer avec ces régions.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.is.unavailable.the.installed.worker.provides">
      <source>%1 is unavailable: the installed worker provides %2.</source>
      <translation>%1 est indisponible : le moteur installé fournit %2.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.loading.the.selected.model">
      <source>Loading the selected model…</source>
      <translation>Chargement du modèle sélectionné…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.loading.ai.model">
      <source>Loading AI model…</source>
      <translation>Chargement du modèle IA…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generating.you.can.inspect.previous.variations.while">
      <source>Generating… You can inspect previous variations while this job runs.</source>
      <translation>Génération… Vous pouvez consulter les variations précédentes pendant cette tâche.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.the.generated.image.is.no.longer.available">
      <source>The generated image is no longer available.</source>
      <translation>L’image générée n’est plus disponible.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.image">
      <source>AI image</source>
      <translation>Image IA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.open.a.document.or.choose.create.new">
      <source>Open a document or choose Create New Document.</source>
      <translation>Ouvrez un document ou choisissez Créer un nouveau document.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.finish.the.current.document.interaction.before.applying">
      <source>Finish the current document interaction before applying this result.</source>
      <translation>Terminez l’interaction en cours dans le document avant d’appliquer ce résultat.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.a.raster.layer.to.replace">
      <source>Select a raster layer to replace.</source>
      <translation>Sélectionnez un calque matriciel à remplacer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.result.applied">
      <source>AI result applied</source>
      <translation>Résultat IA appliqué</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cancelling">
      <source>Cancelling…</source>
      <translation>Annulation…</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generation.cancelled.2">
      <source>Generation cancelled.</source>
      <translation>Génération annulée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.this.input.has.no.pixels.inside.its">
      <source>This input has no pixels inside its canvas.</source>
      <translation>Cette entrée ne contient aucun pixel dans sa toile.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.an.input.image.or.a.layer">
      <source>Select an input image or a layer first.</source>
      <translation>Sélectionnez d’abord une image en entrée ou un calque.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.an.image.layer.rather.than.a">
      <source>Select an image layer rather than a container.</source>
      <translation>Sélectionnez un calque d’image plutôt qu’un conteneur.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.the.selected.layer.has.no.visible.bounds">
      <source>The selected layer has no visible bounds.</source>
      <translation>Le calque sélectionné n’a pas de limites visibles.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.add.reference.image">
      <source>Add reference image</source>
      <translation>Ajouter une image de référence</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.images.png.jpg.jpeg.webp.bmp.tif">
      <source>Images (*.png *.jpg *.jpeg *.webp *.bmp *.tif *.tiff)</source>
      <translation>Images (*.png *.jpg *.jpeg *.webp *.bmp *.tif *.tiff)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.file">
      <source>File</source>
      <translation>Fichier</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reference.layer">
      <source>Reference layer</source>
      <translation>Calque de référence</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.document.layer">
      <source>Document / layer</source>
      <translation>Document / calque</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.open.a.document.before.adding.this.input">
      <source>Open a document before adding this input.</source>
      <translation>Ouvrez un document avant d’ajouter cette entrée.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.visible.canvas">
      <source>Visible canvas</source>
      <translation>Toile visible</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.select.a.layer.first">
      <source>Select a layer first.</source>
      <translation>Sélectionnez d’abord un calque.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.raw.pixels">
      <source>Raw pixels</source>
      <translation>Pixels bruts</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.rendered.appearance.isolated.layer">
      <source>Rendered appearance · isolated layer</source>
      <translation>Apparence rendue · calque isolé</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.close.document">
      <source>Close document?</source>
      <translation>Fermer le document ?</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.quit.vulkana">
      <source>Quit Vulkana?</source>
      <translation>Quitter Vulkana ?</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.generation.is.using.an.image.captured">
      <source>AI generation is using an image captured from this document. Generation will continue if you close it. You can still add the result to another document or open it as a new document.</source>
      <translation>La génération IA utilise une image capturée dans ce document. Elle continuera si vous le fermez. Vous pourrez ajouter le résultat à un autre document ou l’ouvrir dans un nouveau.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.generation.is.still.running.quitting.vulkana">
      <source>AI generation is still running. Quitting Vulkana will cancel it.</source>
      <translation>La génération IA est en cours. Quitter Vulkana l’annulera.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.close.document.2">
      <source>Close document</source>
      <translation>Fermer le document</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.quit">
      <source>Quit</source>
      <translation>Quitter</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.view.latest.preview">
      <source>View latest preview</source>
      <translation>Voir le dernier aperçu</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.dismiss.notification">
      <source>Dismiss notification</source>
      <translation>Fermer la notification</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.target">
      <source> · Target</source>
      <translation> · Cible</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai">
      <source>AI</source>
      <translation>IA</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.loras">
      <source>LoRAs</source>
      <translation>LoRAs</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.delete.1">
      <source>Delete “%1”?</source>
      <translation>Supprimer « %1 » ?</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.show.1.in.generate">
      <source>Show %1 in Generate</source>
      <translation>Afficher %1 dans Générer</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.override">
      <source>%1 override</source>
      <translation>Valeur temporaire : %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.reset.1.to.configuration.default">
      <source>Reset %1 to configuration default</source>
      <translation>Rétablir %1 selon la configuration</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.copy">
      <source>%1 copy</source>
      <translation>Copie de %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.unavailable">
      <source>%1 (unavailable)</source>
      <translation>%1 (indisponible)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.ai.image.preview.1">
      <source>AI image preview — %1</source>
      <translation>Aperçu de l’image IA — %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.left.1.right.result.drag.the.divider">
      <source>Left: %1 · Right: Result. Drag the divider to compare.</source>
      <translation>Gauche : %1 · Droite : résultat. Faites glisser la séparation pour comparer.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.edit.image">
      <source> · Edit image</source>
      <translation> · Modifier l’image</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.regions">
      <source> · %1 regions</source>
      <translation> · %1 régions</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.cropped.to.the.source.canvas">
      <source>
Cropped to the source canvas.</source>
      <translation>
Recadré à la toile source.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.double.click.to.inspect.and.edit.this">
      <source>
Double-click to inspect and edit this image’s regions. Image numbers follow the list order.</source>
      <translation>
Double-cliquez pour consulter et modifier les régions de cette image. Les numéros des images suivent l’ordre de la liste.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.seed.1">
      <source> · Seed %1</source>
      <translation> · Graine %1</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.requested.1.2.px">
      <source>
Requested: %1 × %2 px</source>
      <translation>
Demandé : %1 × %2 px</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.1.inference.worker.is.not.installed.choose">
      <source>%1 inference worker is not installed. Choose an available backend.</source>
      <translation>Le moteur d’inférence %1 n’est pas installé. Choisissez un moteur disponible.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.disk">
      <source>Disk</source>
      <translation>Disque</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.manual">
      <source>Manual</source>
      <translation>Manuel</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.on">
      <source>On</source>
      <translation>Activé</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.off">
      <source>Off</source>
      <translation>Désactivé</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.disabled">
      <source>Disabled</source>
      <translation>Désactivé</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.generate.image.2">
      <source>Generate image</source>
      <translation>Générer une image</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.edit.image.2">
      <source>Edit image</source>
      <translation>Modifier l’image</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.replace.background">
      <source>Replace background</source>
      <translation>Remplacer l’arrière-plan</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="diffusion.ui.remove.background">
      <source>Remove background</source>
      <translation>Supprimer l’arrière-plan</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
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
      <translation>Copier les effets</translation>
    </message>
    <message id="layer.effects.paste">
      <source>Paste Effects</source>
      <translation>Coller les effets</translation>
    </message>
    <message id="layer.effects.paste.hint">
      <source>Replace this layer’s effects with the copied effects.</source>
      <translation>Remplacer les effets de ce calque par les effets copiés.</translation>
    </message>
    <message id="layer.effects.copy.done">
      <source>Effects copied.</source>
      <translation>Effets copiés.</translation>
    </message>
    <message id="layer.effects.paste.invalid">
      <source>The copied effects could not be read.</source>
      <translation>Impossible de lire les effets copiés.</translation>
    </message>
  </context>
  <context>
    <name>Guides</name>
    <message id="guides.tool">
      <source>Guides</source>
      <translation>Repères</translation>
    </message>
    <message id="guides.horizontal">
      <source>Horizontal</source>
      <translation>Horizontal</translation>
    </message>
    <message id="guides.vertical">
      <source>Vertical</source>
      <translation>Vertical</translation>
    </message>
    <message id="guides.count">
      <source>Count: </source>
      <translation>Nombre : </translation>
    </message>
    <message id="guides.count.hint">
      <source>Number of guides. Use the mouse wheel over the canvas to adjust it.</source>
      <translation>Nombre de repères. Utilisez la molette sur la toile pour le modifier.</translation>
    </message>
    <message id="guides.show">
      <source>Show guides</source>
      <translation>Afficher les repères</translation>
    </message>
    <message id="guides.clear">
      <source>Clear guides</source>
      <translation>Effacer les repères</translation>
    </message>
    <message id="guides.key.click">
      <source>Left click</source>
      <translation>Clic gauche</translation>
    </message>
    <message id="guides.key.drag">
      <source>Drag</source>
      <translation>Faire glisser</translation>
    </message>
    <message id="guides.key.right">
      <source>Right click</source>
      <translation>Clic droit</translation>
    </message>
    <message id="guides.key.wheel">
      <source>Mouse wheel</source>
      <translation>Molette</translation>
    </message>
    <message id="guides.hint.place">
      <source>Place guides</source>
      <translation>Placer des repères</translation>
    </message>
    <message id="guides.hint.move">
      <source>Move a guide</source>
      <translation>Déplacer un repère</translation>
    </message>
    <message id="guides.hint.remove">
      <source>Remove a guide</source>
      <translation>Supprimer un repère</translation>
    </message>
    <message id="guides.hint.count">
      <source>Change guide count</source>
      <translation>Modifier le nombre de repères</translation>
    </message>
  </context>
  <context>
    <name>MirroredLayers</name>
    <message id="layers.mirror.create">
      <source>Create mirrored layer</source>
      <translation>Créer un calque miroir</translation>
    </message>
    <message id="layers.mirror.promote">
      <source>Promote to full layer</source>
      <translation>Convertir en calque indépendant</translation>
    </message>
    <message id="layers.mirror.sync">
      <source>Sync with source</source>
      <translation>Synchroniser avec la source</translation>
    </message>
    <message id="layers.mirror.select.source">
      <source>Select source</source>
      <translation>Sélectionner la source</translation>
    </message>
    <message id="layers.mirror.label">
      <source>Mirrored</source>
      <translation>Miroir</translation>
    </message>
    <message id="layers.cleanup.transparency">
      <source>Clean Up Transparency</source>
      <translation>Nettoyer la transparence</translation>
    </message>
    <message id="layers.cleanup.delete.inverted">
      <source>Delete Inverted</source>
      <translation>Effacer la sélection inversée</translation>
    </message>
    <message id="layers.cleanup.trim">
      <source>Trim to Canvas Bounds</source>
      <translation>Rogner aux limites du canevas</translation>
    </message>
    <message id="layers.cleanup.threshold">
      <source>Clear pixels with alpha at or below this value (0–255)</source>
      <translation>Effacer les pixels dont l’alpha est inférieur ou égal à cette valeur (0–255)</translation>
    </message>
    <message id="layers.cleanup.decrease.threshold">
      <source>Decrease threshold</source>
      <translation>Diminuer le seuil</translation>
    </message>
    <message id="layers.cleanup.increase.threshold">
      <source>Increase threshold</source>
      <translation>Augmenter le seuil</translation>
    </message>
    <message id="layers.cleanup.preview.mask">
      <source>Show cleanup mask</source>
      <translation>Afficher le masque de nettoyage</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.layer">
      <source>Preview layer</source>
      <translation>Calque en aperçu</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.all">
      <source>Preview one layer at a time. Cleanup applies to all selected layers.</source>
      <translation>L’aperçu montre un calque à la fois. Le nettoyage s’applique à tous les calques sélectionnés.</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.clear">
      <source>Clear (%1)</source>
      <translation>Effacer (%1)</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.keep">
      <source>Keep</source>
      <translation>Conserver</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.zoom.in">
      <source>Zoom in</source>
      <translation>Zoom avant</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.zoom.out">
      <source>Zoom out</source>
      <translation>Zoom arrière</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.preview.navigation">
      <source>Wheel to zoom · Left- or middle-drag to pan</source>
      <translation>Molette pour zoomer · Glisser avec le bouton gauche ou central pour déplacer la vue</translation>
      <translatorcomment>AI-assisted draft; contributor review welcome.</translatorcomment>
    </message>
    <message id="layers.cleanup.no.pixels">
      <source>No pixels to clear.</source>
      <translation>Aucun pixel à effacer.</translation>
    </message>
    <message id="project.paint.label">
      <source>Paint overlay</source>
      <translation>Surcouche de peinture</translation>
    </message>
    <message id="project.paint.clear">
      <source>Clear Paint Overlay</source>
      <translation>Effacer la surcouche de peinture</translation>
    </message>
    <message id="project.layer.add">
      <source>Add Project as Layer…</source>
      <translation>Ajouter un projet comme calque…</translation>
    </message>
    <message id="project.layer.open">
      <source>Open Source Project</source>
      <translation>Ouvrir le projet source</translation>
    </message>
    <message id="project.layer.relink">
      <source>Relink Project Layer…</source>
      <translation>Rétablir le lien du calque de projet…</translation>
    </message>
    <message id="project.layer.refresh">
      <source>Refresh Project Layer</source>
      <translation>Actualiser le calque de projet</translation>
    </message>
    <message id="project.layer.convert">
      <source>Convert to Raster Layer</source>
      <translation>Convertir en calque pixellisé</translation>
    </message>
    <message id="project.layer.choose">
      <source>Choose a source project</source>
      <translation>Choisir un projet source</translation>
    </message>
    <message id="project.layer.filter">
      <source>Vulkana projects (*.vulkana)</source>
      <translation>Projets Vulkana (*.vulkana)</translation>
    </message>
    <message id="project.layer.rendering">
      <source>Rendering project layer…</source>
      <translation>Rendu du calque de projet…</translation>
    </message>
    <message id="project.layer.missing">
      <source>Source project missing. Relink the project layer to open its source.</source>
      <translation>Projet source introuvable. Rétablissez le lien du calque de projet pour ouvrir sa source.</translation>
    </message>
    <message id="layers.project.label">
      <source>Project Layer</source>
      <translation>Calque de projet</translation>
    </message>
    <message id="layers.project.missing.label">
      <source>Project Layer · File missing</source>
      <translation>Calque de projet · Fichier introuvable</translation>
    </message>
    <message id="layers.project.missing.hint">
      <source>Source file missing. The saved appearance is available. Use Relink to choose its new location.</source>
      <translation>Fichier source introuvable. L’aspect enregistré reste disponible. Utilisez « Rétablir le lien du calque de projet » pour choisir son nouvel emplacement.</translation>
    </message>
    <message id="layers.project.read.only">
      <source>Project layer pixels are linked. Edit the source project or convert the layer to raster.</source>
      <translation>Les pixels du calque de projet sont liés à sa source. Modifiez le projet source ou convertissez le calque en calque pixellisé.</translation>
    </message>
    <message id="layers.mirror.read.only">
      <source>Mirrored layers are read-only. Promote to a full layer to edit the content.</source>
      <translation>Les calques miroir sont en lecture seule. Convertissez ce calque en calque indépendant pour modifier son contenu.</translation>
    </message>
    <message id="layers.mirror.link.opacity">
      <source>Link layer opacity to the source</source>
      <translation>Lier l’opacité du calque à la source</translation>
    </message>
    <message id="layers.mirror.link.fill">
      <source>Link pixel opacity to the source</source>
      <translation>Lier l’opacité des pixels à la source</translation>
    </message>
  </context>
  <context>
    <name>BrushSymmetry</name>
    <message id="brush.symmetry.title">
      <source>Brush Symmetry</source>
      <translation>Symétrie du pinceau</translation>
    </message>
    <message id="brush.symmetry.hint">
      <source>Toggle brush symmetry. Use the menu to choose an axis or reposition the target.</source>
      <translation>Activez ou désactivez la symétrie du pinceau. Utilisez le menu pour choisir un axe ou déplacer le centre de symétrie.</translation>
    </message>
    <message id="brush.symmetry.placing">
      <source>Click or drag to place the symmetry target. Esc cancels.</source>
      <translation>Cliquez ou faites glisser pour placer le centre de symétrie. Appuyez sur Échap pour annuler.</translation>
    </message>
    <message id="brush.symmetry.vertical">
      <source>Vertical — mirror left/right</source>
      <translation>Verticale — symétrie gauche/droite</translation>
    </message>
    <message id="brush.symmetry.horizontal">
      <source>Horizontal — mirror top/bottom</source>
      <translation>Horizontale — symétrie haut/bas</translation>
    </message>
    <message id="brush.symmetry.reposition">
      <source>Reposition target</source>
      <translation>Déplacer le centre de symétrie</translation>
    </message>
    <message id="brush.symmetry.short">
      <source>Symmetry</source>
      <translation>Symétrie</translation>
    </message>
    <message id="brush.symmetry.options">
      <source>Symmetry options</source>
      <translation>Options de symétrie</translation>
    </message>
  </context>
  <context>
    <name>DiffusionDecomposition</name>
    <message id="diffusion.decompose.apply">
      <source>Apply as folder</source>
      <translation>Appliquer comme dossier</translation>
    </message>
    <message id="diffusion.decompose.action">
      <source>Decompose</source>
      <translation>Décomposer</translation>
    </message>
    <message id="diffusion.decompose.prompt">
      <source>Describe the source image (optional)</source>
      <translation>Décrivez l’image source (facultatif)</translation>
    </message>
    <message id="diffusion.decompose.add.input">
      <source>Add a raster layer to Input images.</source>
      <translation>Ajoutez un calque pixellisé dans « Images en entrée ».</translation>
    </message>
    <message id="diffusion.decompose.empty.source">
      <source>The captured layer contains no pixels.</source>
      <translation>Le calque capturé ne contient aucun pixel.</translation>
    </message>
    <message id="diffusion.decompose.aspect.ratio">
      <source>The source aspect ratio exceeds the worker's 8192 px limit at this resolution.</source>
      <translation>Avec ce rapport d’aspect, l’image source dépasse la limite du moteur de 8192 px à cette résolution.</translation>
    </message>
    <message id="diffusion.decompose.mode">
      <source>Decompose into Layers</source>
      <translation>Décomposer en calques</translation>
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
      <translation>Image composite</translation>
    </message>
    <message id="diffusion.decompose.layer">
      <source>Layer %1</source>
      <translation>Calque %1</translation>
    </message>
    <message id="diffusion.decompose.inspect">
      <source>Inspect layer</source>
      <translation>Inspecter le calque</translation>
    </message>
    <message id="diffusion.decompose.count">
      <source>Decomposition layer count</source>
      <translation>Nombre de calques de la décomposition</translation>
    </message>
    <message id="diffusion.decompose.resolution">
      <source>Processing resolution</source>
      <translation>Résolution de traitement</translation>
    </message>
    <message id="diffusion.decompose.resolution.hint">
      <source>Target area at the source aspect ratio, rounded to the model grid.</source>
      <translation>Surface cible au rapport d’aspect de l’image source. Les dimensions sont arrondies selon la grille du modèle.</translation>
    </message>
    <message id="diffusion.decompose.one.input">
      <source>Decomposition accepts one raster layer.</source>
      <translation>La décomposition accepte un seul calque pixellisé.</translation>
    </message>
    <message id="diffusion.decompose.worker.update">
      <source>Update the inference worker to decompose images into layers.</source>
      <translation>Mettez à jour le moteur d’inférence pour décomposer les images en calques.</translation>
    </message>
    <message id="diffusion.decompose.result" numerus="yes">
      <source>Decomposition · %n layer(s)</source>
      <translation>
        <numerusform>Décomposition · %n calque</numerusform>
        <numerusform>Décomposition · %n calques</numerusform>
      </translation>
    </message>
  </context>
</TS>