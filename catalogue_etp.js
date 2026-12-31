// Généré automatiquement par harness/generer_bibliotheque_etp.py
// Source unique de vérité : docs/fiches_sources/ et ateliers/
// 100 % PRIVÉ — Aucune donnée patient.
window.HARNAIS_ETP_DATA = {
  "generatedAt": "2026-12-31 14:23 UTC",
  "stats": {
    "fichesTotal": 20,
    "fichesValidees": 4,
    "fichesACompleter": 16,
    "ateliersValides": 0,
    "ateliersBrouillons": 3
  },
  "ateliers": [
    {
      "id": "brouillon_atelier_etp_medicaments_psychotropes",
      "fichier": "ateliers/brouillons/atelier_etp_medicaments_psychotropes.md",
      "dossier": "brouillon",
      "titre": "Atelier ETP (Brouillon) — Comprendre et sécuriser ses médicaments psychotropes",
      "statutRaw": "Brouillon (Boucle 2 — basé en partie sur des fiches-sources au statut `À compléter` ; relecture soignant requise avant passage en `ateliers/valides/`)",
      "estValide": false,
      "contientAlerte": false,
      "publicCible": "Patients adultes en HDJ ou suivi psychiatrique (séance de groupe 60 min ou module individuel)",
      "posture": "Éducative, non culpabilisante, centrée sur l'autonomie, l'observance éclairée et la sécurité",
      "nbSequences": 5,
      "sequences": [
        {
          "titre": "Séquence 1 : Comment le corps transforme le médicament (Premier Passage & Voies d'administration)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant)",
              "contenu": "- *Niveau infirmier :* Par voie orale, le médicament absorbé par l'intestin passe par le foie avant d'entrer dans la circulation générale : c'est l'**effet de premier passage (EPP)**, qui détruit ou transforme une part du produit (`pharmacocinetique_3.pdf > p.23-24`). Par voie sublinguale, le passage se fait directement vers la veine cave supérieure sans EPP (`p.24`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Voie orale` ➔ filtre hépatique (EPP) ➔ dose utile ajustée et délai d'action plus long.\n  2. `Voie sublinguale` ➔ passage direct dans la circulation générale sans EPP ➔ action plus rapide."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient) *(distincte du fait biologique)*",
              "contenu": "- « Quand vous avalez un comprimé, il passe d'abord par le foie qui fait un premier tri avant qu'il n'atteigne le cerveau. C'est pour cela que la dose est calculée en tenant compte de ce passage, et qu'il ne faut ni modifier la dose soi-même, ni avaler tout de suite un comprimé prévu pour fondre sous la langue. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Avez-vous déjà eu l'impression qu'un traitement mettait longtemps à agir, ou vous êtes-vous déjà demandé pourquoi certains comprimés se prennent sous la langue ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 2 : Repas, Formes à Libération Prolongée (LP) & Transport sanguin (Albumine)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant)",
              "contenu": "- *Prise alimentaire, graisses & formes LP (`fiches RCP 4.2, 4.5, 5.2`) :* Certains psychotropes se prennent **au repas** (`Zoloft` : aliments ↑ biodisponibilité `RCP 4.2, 5.2` ; `Effexor LP` `RCP 4.2` ; `Téralithe` `RCP 4.2` ; `Deroxat` au petit déjeuner `RCP 4.2`). À l'inverse, **`Xeroquel LP` (ex. 400 mg)** doit être pris **en dehors des repas** (≥ 1 h avant un repas en schizophrénie/manie `RCP 4.2`) : un **repas riche en graisses** augmente la **$C_{max}$ d'environ +50 %** et l'**ASC d'environ +20 %** (`RCP 5.2`), exposant à un pic plasmatique excessif (jus de pamplemousse déconseillé `RCP 4.5`). Les formes LP vérifiées dans nos fiches RCP (`Xeroquel LP`, `Effexor LP`) doivent être avalées entières, jamais écrasées, coupées ni mâchées (`RCP 4.2`).\n  - *Liaison aux protéines plasmatiques (`pharmacocinetique_3.pdf > p.28-30` ; Pharmacomédicale CNPM ; HAS 2021 ; Benet & Hoener 2002 `PMID 11907485`) :* Dans le sang, le médicament est en équilibre entre **forme liée** aux protéines (albumine — inactive, en réserve) et **forme libre** (seule active et éliminée). **Attention au raccourci faux :** sauter des repas ne fait **pas** baisser l'albumine (HAS Dénutrition 2007/2021), et même en hypoalbuminémie, l'élimination accrue du surplus libre laisse généralement inchangée la concentration libre active des médicaments oraux (`PMC3856649`). **Exceptions cliniques réelles en psychiatrie :** **valproate (`Dépakote`)** (liaison saturable ~90 % : risque démontré de neurotoxicité si hypoalbuminémie sévère ≤ 30 g/L malgré un taux total faussement rassurant `PMID 33835518`, ou défixation par aspirine `BDPM`) et **insuffisance hépatique associée** (ex. `Risperdal` +37 % fraction libre si IH `RCP 5.2`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Repas riche en graisses avec Xeroquel LP` ➔ +50 % du pic sanguin ($C_{max}$) ➔ majoration brutale de la sédation et de l'hypotension orthostatique.\n  2. `Écraser ou mâcher un comprimé LP (Xeroquel LP, Effexor LP)` ➔ destruction du système à libération lente ➔ libération rapide de la dose ➔ pic excessif.\n  3. `Hypoalbuminémie sévère durable (≤ 30 g/L) ou insuffisance hépatique sous Dépakote` ➔ hausse disproportionnée de la fraction libre active ➔ risque de neurotoxicité malgré un dosage total parfois faussement normal."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Les consignes de repas ne sont pas là par hasard : certains traitements se prennent au repas pour mieux passer ou être mieux absorbés (`Zoloft`, `Deroxat`, `Effexor LP`, `Téralithe`), alors que pour le `Xeroquel LP`, un repas gras fait passer le médicament trop vite et trop fort (+50 % au pic) — d'où sa prise à distance du repas et toujours entier, sans jamais l'écraser. »\n  - « Dans le sang, des protéines-transporteurs (l'albumine) gardent une partie du médicament en réserve et seule la part libre agit. Sauter un repas ne fait pas baisser ces protéines ; en revanche, en cas de dénutrition sévère durable, de maladie du foie ou avec certains traitements particuliers comme le `Dépakote`, le médecin adapte ses prises de sang pour surveiller l'équilibre. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Comment s'organisent vos prises par rapport à vos repas (notamment le soir avec `Xeroquel LP` ou le matin avec `Deroxat`) ? Avez-vous parfois du mal à avaler un gros comprimé entier ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 3 : Effets Métaboliques, Syndromes Extrapyramidaux (SEP), Thymorégulateurs & Correctifs",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant)",
              "contenu": "- *Antidépresseurs (`RCP 4.2, 4.4` ; `les_psychotropes_2022_0.pdf > p.43-44`) :* Délai d'action progressif, maintien ≥ 6 mois, arrêt progressif (≥ 1–2 sem. ; `Prozac` persiste **5–6 sem.** `RCP 5.2`). Éviter automédication **tramadol / millepertuis** (risque de syndrome sérotoninergique).\n  - *Risque métabolique (`RCP 4.4` `Zyprexa`, `Xeroquel LP`, `Risperdal`, `Abilify`) :* Risque de **prise de poids**, **hyperglycémie / diabète** et **dyslipidémie** (hausse triglycérides, LDL et cholestérol total, baisse HDL) ➔ bilan métabolique (poids, glycémie, lipides) à l'initiation puis régulier.\n  - *Syndromes extrapyramidaux (SEP) & Correctifs (`rcp_correctifs_lepticur_sulfarlem.md > 1`) :* Tremblements, rigidité, ralentissement ou impatiences motrices (akathisie) peuvent survenir sous neuroleptiques/antipsychotiques. **`Lepticur` 10 mg (tropatépine)** corrige les syndromes parkinsoniens induits (2–3 cp/j en moyenne), contre-indiqué si glaucome à angle fermé ou rétention urinaire, expose à l'iléus paralytique et ne doit pas être arrêté brutalement.\n  - *Hyposialie & Correctif salivaire (`Sulfarlem S 25 mg`, `RCP 4.1–4.4`) :* La sécheresse buccale médicamenteuse favorise les caries (`Effexor LP RCP 4.4`). `Sulfarlem S 25` (1 cp 3×/j **au repas**) agit après quelques jours ; **la coloration plus foncée des urines est normale** (`RCP 4.4`).\n  - *Thymorégulateurs (`rcp_thymoregulateurs_teralithe_depakote.md`, `rcp_thymoregulateurs_lamictal.md`) :* **`Téralithe`** : hydratation et apport en sel stables (chaleur/gastro-entérite = risque de surdosage ; éviter AINS/diurétiques ; dosage 12 h après prise du soir). **`Lamictal`** : titration lente (toute éruption cutanée = avis urgent). **`Dépakote`** : programme de prévention grossesse (femmes & hommes)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Antipsychotiques atypiques` ➔ modifications métaboliques (appétit, glycémie, lipides) ➔ suivi régulier poids/bilan sanguin = détection précoce et ajustement.\n  2. `Déshydratation / fièvre / AINS sous Téralithe` ➔ rétention rénale du lithium ➔ montée brutale de la lithiémie ➔ risque d'intoxication."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Certains traitements peuvent modifier le métabolisme (poids, sucre, graisses dans le sang), raidir les mouvements (syndrome extrapyramidal) ou assécher la bouche. Surveiller son poids et ses prises de sang n'est pas une punition : c'est un filet de sécurité. Si un correctif est prescrit — comme le `Lepticur` contre les tremblements/raideurs ou le `Sulfarlem` (au repas) contre la bouche sèche — il a aussi ses repères (par ex., avec le `Sulfarlem`, des urines plus foncées sont normales). »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Avez-vous remarqué des changements depuis le début du traitement (poids, appétit, raideurs, tremblements, bouche sèche, constipation) ? Savez-vous quels signes justifient d'en parler vite à l'équipe ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 4 : Alcool, Tabac / Cannabis / CBD & Psychotropes — Les pièges invisibles",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `interactions_alcool_cannabis_psychotropes.md`, `rcp_leponex_apap_ritaline.md`, `rcp_addictologie_tso_alcool.md`, RCP BDPM, ANSM 2025/2026, VIDAL/Réseau PIC 2025)*",
              "contenu": "- **Alcool + dépresseurs du SNC (synergie pharmacodynamique) :** l'alcool potentialise la sédation et la dépression respiratoire des **BZD / apparentés Z** (`Xanax`, `Seresta`, `Lexomil`, `Temesta`, `Stilnox`, `Imovane`), de l'`Atarax`, des **antipsychotiques** (`Leponex`, `Zyprexa`, `Xeroquel`, `Risperdal`, `Haldol`, `Xeplion`, `Abilify`), des **antidépresseurs sédatifs** (`Norset`) et des **TSO** (`Subutex`, `Méthadone` ➔ risque de coma et décès).\n  - **Cas critiques RCP avec l'alcool :** sous `Effexor LP` (venlafaxine), les surdosages mortels impliquent majoritairement l'alcool (`RCP 4.4/4.5`) ; sous `Ritaline LP`, une forte dose d'alcool transforme le profil LP en libération immédiate (`RCP 4.5`).\n  - **Tabac / Cannabis fumé (induction `CYP1A2`, `interactions_alcool_cannabis_psychotropes.md > 1`) :** les hydrocarbures de combustion induisent le `CYP1A2` ➔ accélèrent l'élimination de `Leponex` (clozapine) et `Zyprexa` (olanzapine : $t_{1/2}$ 30,4 h fumeur vs 38,6 h non-fumeur). Un **arrêt brutal du tabac ou des joints** fait remonter brutalement les taux sanguins ➔ **surdosage toxique** (`RCP Leponex 4.5`).\n  - **CBD (cannabidiol — inhibition CYP) :** le CBD inhibe fortement `CYP2B6`, `CYP2C19`, `CYP3A4` (`VIDAL 2025`, `ANSM`) ➔ risque d'accumulation toxique avec **méthadone** (mention explicite `RCP 4.5`), **clozapine**, **lithium**, **valproate/lamotrigine**, **BZD**, **antidépresseurs** et **antipsychotiques**."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Alcool + BZD / TSO / Antipsychotiques` ➔ addition de freins sur les centres nerveux et respiratoires ➔ somnolence profonde, chutes, apnées, risque de coma/décès.\n  2. `Fumée (tabac/cannabis)` ➔ activation du `CYP1A2` ➔ élimination accélérée de `Leponex`/`Zyprexa` ➔ arrêt brutal de la fumée sans ajustement = accumulation toxique du médicament.\n  3. `CBD (même sans ordonnance)` ➔ blocage des enzymes `CYP3A4/2C19/2B6` ➔ ralentissement de l'élimination hépatique ➔ hausse des concentrations sanguines."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « L'alcool et les traitements sédatifs appuient sur la même pédale de frein du cerveau : ensemble, le freinage peut bloquer le réveil et la respiration. »\n  - « Pour le foie, la fumée (tabac ou joint) et le CBD ont des effets opposés : la fumée accélère le \"ménage\" de certains médicaments, alors que le CBD le freine. Si vous changez vos habitudes — même en arrêtant de fumer ou en prenant du CBD sans ordonnance — la dose qui arrive dans votre sang change : prévenez toujours l'équipe pour adapter le traitement en sécurité. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Vous arrive-t-il d'utiliser du CBD, du cannabis, du tabac ou de l'alcool pour calmer une tension ? Saviez-vous que même l'arrêt brutal du tabac peut modifier l'effet d'un traitement comme le `Leponex` ou le `Zyprexa` ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 5 : Intoxication Médicamenteuse Volontaire (IMV) — Toxiques retardés & Réflexes vitaux",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `toxicologie_imv_psychotropes.md`, RFE SRLF–SFMU 2020, CE-MIR Item 337, RCP ANSM `Flumazénil`, `3114` / `ameli.fr`)*",
              "contenu": "- **Co-ingestions & psychotropes (`CE-MIR`) :** ~85 % des IMV impliquent des psychotropes (en premier lieu **BZD/hypnotiques**, puis antalgiques dont **paracétamol** et morphiniques), très souvent associés à l'**alcool** (synergie dépressive respiratoire).\n  - **Toxiques « silencieux » ou retardés (`SRLF–SFMU`, `CE-MIR`) :**\n    - **Paracétamol :** souvent asymptomatique les 24 premières heures avant une atteinte hépatique grave ➔ dosage sanguin systématique aux urgences (entre H4 et H8) + antidote spécifique **N-acétylcystéine (NAC)** d'autant plus efficace qu'il est administré tôt.\n    - **Formes LP (`Xeroquel LP`, `Effexor LP`, `Ritaline LP`, `Téralithe LP`, `toxicologie_imv_psychotropes.md > 1`) :** absorption étalée ➔ aggravation possible plusieurs heures après l'ingestion.\n    - **Toxiques cardiaques & rénaux :** **Lithium** (`Téralithe` : toxicité neurologique/rénale, hémodialyse si grave, charbon activé inefficace) ; **Venlafaxine / Tricycliques / Antipsychotiques** (risque de troubles du rythme à l'ECG, élargissement QRS/QTc, convulsions).\n  - **Limites des antidotes (`RCP Flumazénil`, `CE-MIR`) :** **`Flumazénil`** (`Anexate`) **contre-indiqué** en cas de co-ingestion d'antidépresseurs (risque de convulsions et d'arythmie) et durée d'action courte (40–80 min ➔ ré-endormissement). **`Naloxone`** : durée d'action très courte ➔ perfusion continue hospitalière souvent nécessaire. **Charbon activé :** uniquement < 2 h chez un patient conscient sans trouble de déglutition, et inefficace sur le lithium."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Prise massive de paracétamol ou comprimés LP` ➔ absence de somnolence immédiate ➔ retard d'appel aux secours ➔ atteinte hépatique ou cardiaque retardée mais grave.\n  2. `IMV mixte (BZD + antidépresseur + alcool)` ➔ le flumazénil lève le frein BZD ➔ démasquage brutal de la toxicité de l'antidépresseur ➔ **convulsions / arythmie** ➔ surveillance hospitalière indispensable.\n  3. `Conservation des boîtes/blisters` ➔ identification précise des molécules (LP vs LI, paracétamol caché) ➔ dosage ciblé + antidote adapté à temps."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient) *(Patient en post-hospitalisation / HDJ & Repères Entourage)*",
              "contenu": "- « En cas de surdosage, **ne pas dormir ne veut pas dire qu'il n'y a pas de danger** : certains médicaments (comme le paracétamol ou les comprimés \"LP\") agissent à retardement sur le foie, les reins ou le cœur. Il n'existe pas d'antidote universel sans risque : seul l'hôpital peut surveiller le cœur (ECG) et protéger les organes. »\n  - **Repères vitaux entourage :** « En cas de prise massive ou de doute : appelez immédiatement le **`15` ou le `112`**, ne faites **jamais vomir**, ne donnez rien à boire, mettez la personne en **PLS** si elle somnole, et **gardez toutes les boîtes / plaquettes vides** pour les secours. »\n  - **Avant le passage à l'acte :** « La crise suicidaire est un état aigu et **réversible** : en cas d'idées envahissantes, appelez le **`3114`** (gratuit 24h/24, 7j/7) ou votre équipe soignante. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Saviez-vous pourquoi il ne faut jamais attendre l'apparition de symptômes après une prise importante de paracétamol ou de comprimés LP ? »*\n  - *« Avec votre entourage, avez-vous identifié les réflexes simples en cas de crise (`3114`, `15`, sécurisation des boîtes à la maison) ? »*"
            }
          ]
        }
      ],
      "anglesMorts": "Consulter rapidement un médecin en cas de :\n- **Fièvre / angine inexpliquée** (sous `Norset`, `Xeroquel LP`, `Risperdal`, **`Leponex`** : risque d'agranulocytose `RCP 4.4`) ;\n- **Distension et douleurs abdominales / constipation sévère** (sous `Lepticur` ou antipsychotiques, surtout **`Leponex`** : risque d'iléus paralytique `RCP 4.4`) ;\n- **Éruption cutanée / plaques** (sous **`Lamictal`** ou **`Norset`** : risque SSJ/Lyell/DRESS `RCP 4.4`) ;\n- **Soif intense + urines abondantes, tremblements, diarrhées/vomissements** (`Téralithe` `RCP 4.4`, ou dépistage diabète sous antipsychotiques `RCP 4.4`) ;\n- **Hyperthermie + rigidité musculaire** (SMN `RCP 4.4`) ou **agitation + sueurs + tremblements** (syndrome sérotoninergique `RCP 4.4`).",
      "audit": "- **Fichiers mobilisés :** `pharmacocinetique_3.pdf`, `les_psychotropes_2022_0.pdf`, `rcp_antidepresseurs_deroxat_prozac_effexor_norset.md`, `rcp_antidepresseurs_zoloft_seroplex.md`, `rcp_antipsychotiques_xeroquel_abilify.md`, `rcp_antipsychotiques_zyprexa_risperdal_haldol.md`, `rcp_thymoregulateurs_teralithe_depakote.md`, `rcp_thymoregulateurs_lamictal.md`, `rcp_leponex_apap_ritaline.md`, `rcp_addictologie_tso_alcool.md`, `rcp_correctifs_lepticur_sulfarlem.md`, `interactions_alcool_cannabis_psychotropes.md`, `toxicologie_imv_psychotropes.md`.\n- **Critère de réfutabilité (Popper) :** si une posologie, un effet repas gras (`+50 % Cmax`), une interaction alcool/tabac/CBD, une contre-indication d'antidote (`Flumazénil`) ou un drapeau rouge diverge du RCP officiel lors de votre relecture, la séquence concernée doit être corrigée avant passage en `ateliers/valides/`.\n- **Validation humaine requise :** adapter la sélection des séquences au groupe du jour (en particulier la **Séquence 5 IMV** selon la vulnérabilité suicidaire actuelle du groupe) et valider les fiches-sources encore au statut `À compléter` avant de déplacer en `ateliers/valides/`.",
      "autresSections": [],
      "searchBlob": "# atelier etp (brouillon) — comprendre et sécuriser ses médicaments psychotropes\n\n- **statut :** brouillon (boucle 2 — basé en partie sur des fiches-sources au statut `à compléter` ; relecture soignant requise avant passage en `ateliers/valides/`)\n- **public cible :** patients adultes en hdj ou suivi psychiatrique (séance de groupe 60 min ou module individuel)\n- **posture :** éducative, non culpabilisante, centrée sur l'autonomie, l'observance éclairée et la sécurité\n\n---\n\n## séquence 1 : comment le corps transforme le médicament (premier passage & voies d'administration)\n\n- **📚 [fait clinique]**\n  - *niveau infirmier :* par voie orale, le médicament absorbé par l'intestin passe par le foie avant d'entrer dans la circulation générale : c'est l'**effet de premier passage (epp)**, qui détruit ou transforme une part du produit (`pharmacocinetique_3.pdf > p.23-24`). par voie sublinguale, le passage se fait directement vers la veine cave supérieure sans epp (`p.24`).\n- **🔗 [chaîne causale]**\n  1. `voie orale` ➔ filtre hépatique (epp) ➔ dose utile ajustée et délai d'action plus long.\n  2. `voie sublinguale` ➔ passage direct dans la circulation générale sans epp ➔ action plus rapide.\n- **💡 [vulgarisation etp]** *(distincte du fait biologique)*\n  - « quand vous avalez un comprimé, il passe d'abord par le foie qui fait un premier tri avant qu'il n'atteigne le cerveau. c'est pour cela que la dose est calculée en tenant compte de ce passage, et qu'il ne faut ni modifier la dose soi-même, ni avaler tout de suite un comprimé prévu pour fondre sous la langue. »\n- **💬 [relance participative etp]**\n  - *« avez-vous déjà eu l'impression qu'un traitement mettait longtemps à agir, ou vous êtes-vous déjà demandé pourquoi certains comprimés se prennent sous la langue ? »*\n\n---\n\n## séquence 2 : repas, formes à libération prolongée (lp) & transport sanguin (albumine)\n\n- **📚 [fait clinique]**\n  - *prise alimentaire, graisses & formes lp (`fiches rcp 4.2, 4.5, 5.2`) :* certains psychotropes se prennent **au repas** (`zoloft` : aliments ↑ biodisponibilité `rcp 4.2, 5.2` ; `effexor lp` `rcp 4.2` ; `téralithe` `rcp 4.2` ; `deroxat` au petit déjeuner `rcp 4.2`). à l'inverse, **`xeroquel lp` (ex. 400 mg)** doit être pris **en dehors des repas** (≥ 1 h avant un repas en schizophrénie/manie `rcp 4.2`) : un **repas riche en graisses** augmente la **$c_{max}$ d'environ +50 %** et l'**asc d'environ +20 %** (`rcp 5.2`), exposant à un pic plasmatique excessif (jus de pamplemousse déconseillé `rcp 4.5`). les formes lp vérifiées dans nos fiches rcp (`xeroquel lp`, `effexor lp`) doivent être avalées entières, jamais écrasées, coupées ni mâchées (`rcp 4.2`).\n  - *liaison aux protéines plasmatiques (`pharmacocinetique_3.pdf > p.28-30` ; pharmacomédicale cnpm ; has 2021 ; benet & hoener 2002 `pmid 11907485`) :* dans le sang, le médicament est en équilibre entre **forme liée** aux protéines (albumine — inactive, en réserve) et **forme libre** (seule active et éliminée). **attention au raccourci faux :** sauter des repas ne fait **pas** baisser l'albumine (has dénutrition 2007/2021), et même en hypoalbuminémie, l'élimination accrue du surplus libre laisse généralement inchangée la concentration libre active des médicaments oraux (`pmc3856649`). **exceptions cliniques réelles en psychiatrie :** **valproate (`dépakote`)** (liaison saturable ~90 % : risque démontré de neurotoxicité si hypoalbuminémie sévère ≤ 30 g/l malgré un taux total faussement rassurant `pmid 33835518`, ou défixation par aspirine `bdpm`) et **insuffisance hépatique associée** (ex. `risperdal` +37 % fraction libre si ih `rcp 5.2`).\n- **🔗 [chaîne causale]**\n  1. `repas riche en graisses avec xeroquel lp` ➔ +50 % du pic sanguin ($c_{max}$) ➔ majoration brutale de la sédation et de l'hypotension orthostatique.\n  2. `écraser ou mâcher un comprimé lp (xeroquel lp, effexor lp)` ➔ destruction du système à libération lente ➔ libération rapide de la dose ➔ pic excessif.\n  3. `hypoalbuminémie sévère durable (≤ 30 g/l) ou insuffisance hépatique sous dépakote` ➔ hausse disproportionnée de la fraction libre active ➔ risque de neurotoxicité malgré un dosage total parfois faussement normal.\n- **💡 [vulgarisation etp]**\n  - « les consignes de repas ne sont pas là par hasard : certains traitements se prennent au repas pour mieux passer ou être mieux absorbés (`zoloft`, `deroxat`, `effexor lp`, `téralithe`), alors que pour le `xeroquel lp`, un repas gras fait passer le médicament trop vite et trop fort (+50 % au pic) — d'où sa prise à distance du repas et toujours entier, sans jamais l'écraser. »\n  - « dans le sang, des protéines-transporteurs (l'albumine) gardent une partie du médicament en réserve et seule la part libre agit. sauter un repas ne fait pas baisser ces protéines ; en revanche, en cas de dénutrition sévère durable, de maladie du foie ou avec certains traitements particuliers comme le `dépakote`, le médecin adapte ses prises de sang pour surveiller l'équilibre. »\n- **💬 [relance participative etp]**\n  - *« comment s'organisent vos prises par rapport à vos repas (notamment le soir avec `xeroquel lp` ou le matin avec `deroxat`) ? avez-vous parfois du mal à avaler un gros comprimé entier ? »*\n\n---\n\n## séquence 3 : effets métaboliques, syndromes extrapyramidaux (sep), thymorégulateurs & correctifs\n\n- **📚 [fait clinique]**\n  - *antidépresseurs (`rcp 4.2, 4.4` ; `les_psychotropes_2022_0.pdf > p.43-44`) :* délai d'action progressif, maintien ≥ 6 mois, arrêt progressif (≥ 1–2 sem. ; `prozac` persiste **5–6 sem.** `rcp 5.2`). éviter automédication **tramadol / millepertuis** (risque de syndrome sérotoninergique).\n  - *risque métabolique (`rcp 4.4` `zyprexa`, `xeroquel lp`, `risperdal`, `abilify`) :* risque de **prise de poids**, **hyperglycémie / diabète** et **dyslipidémie** (hausse triglycérides, ldl et cholestérol total, baisse hdl) ➔ bilan métabolique (poids, glycémie, lipides) à l'initiation puis régulier.\n  - *syndromes extrapyramidaux (sep) & correctifs (`rcp_correctifs_lepticur_sulfarlem.md > 1`) :* tremblements, rigidité, ralentissement ou impatiences motrices (akathisie) peuvent survenir sous neuroleptiques/antipsychotiques. **`lepticur` 10 mg (tropatépine)** corrige les syndromes parkinsoniens induits (2–3 cp/j en moyenne), contre-indiqué si glaucome à angle fermé ou rétention urinaire, expose à l'iléus paralytique et ne doit pas être arrêté brutalement.\n  - *hyposialie & correctif salivaire (`sulfarlem s 25 mg`, `rcp 4.1–4.4`) :* la sécheresse buccale médicamenteuse favorise les caries (`effexor lp rcp 4.4`). `sulfarlem s 25` (1 cp 3×/j **au repas**) agit après quelques jours ; **la coloration plus foncée des urines est normale** (`rcp 4.4`).\n  - *thymorégulateurs (`rcp_thymoregulateurs_teralithe_depakote.md`, `rcp_thymoregulateurs_lamictal.md`) :* **`téralithe`** : hydratation et apport en sel stables (chaleur/gastro-entérite = risque de surdosage ; éviter ains/diurétiques ; dosage 12 h après prise du soir). **`lamictal`** : titration lente (toute éruption cutanée = avis urgent). **`dépakote`** : programme de prévention grossesse (femmes & hommes).\n- **🔗 [chaîne causale]**\n  1. `antipsychotiques atypiques` ➔ modifications métaboliques (appétit, glycémie, lipides) ➔ suivi régulier poids/bilan sanguin = détection précoce et ajustement.\n  2. `déshydratation / fièvre / ains sous téralithe` ➔ rétention rénale du lithium ➔ montée brutale de la lithiémie ➔ risque d'intoxication.\n- **💡 [vulgarisation etp]**\n  - « certains traitements peuvent modifier le métabolisme (poids, sucre, graisses dans le sang), raidir les mouvements (syndrome extrapyramidal) ou assécher la bouche. surveiller son poids et ses prises de sang n'est pas une punition : c'est un filet de sécurité. si un correctif est prescrit — comme le `lepticur` contre les tremblements/raideurs ou le `sulfarlem` (au repas) contre la bouche sèche — il a aussi ses repères (par ex., avec le `sulfarlem`, des urines plus foncées sont normales). »\n- **💬 [relance participative etp]**\n  - *« avez-vous remarqué des changements depuis le début du traitement (poids, appétit, raideurs, tremblements, bouche sèche, constipation) ? savez-vous quels signes justifient d'en parler vite à l'équipe ? »*\n\n---\n\n## séquence 4 : alcool, tabac / cannabis / cbd & psychotropes — les pièges invisibles\n\n- **📚 [fait clinique]** *(sources : `interactions_alcool_cannabis_psychotropes.md`, `rcp_leponex_apap_ritaline.md`, `rcp_addictologie_tso_alcool.md`, rcp bdpm, ansm 2025/2026, vidal/réseau pic 2025)*\n  - **alcool + dépresseurs du snc (synergie pharmacodynamique) :** l'alcool potentialise la sédation et la dépression respiratoire des **bzd / apparentés z** (`xanax`, `seresta`, `lexomil`, `temesta`, `stilnox`, `imovane`), de l'`atarax`, des **antipsychotiques** (`leponex`, `zyprexa`, `xeroquel`, `risperdal`, `haldol`, `xeplion`, `abilify`), des **antidépresseurs sédatifs** (`norset`) et des **tso** (`subutex`, `méthadone` ➔ risque de coma et décès).\n  - **cas critiques rcp avec l'alcool :** sous `effexor lp` (venlafaxine), les surdosages mortels impliquent majoritairement l'alcool (`rcp 4.4/4.5`) ; sous `ritaline lp`, une forte dose d'alcool transforme le profil lp en libération immédiate (`rcp 4.5`).\n  - **tabac / cannabis fumé (induction `cyp1a2`, `interactions_alcool_cannabis_psychotropes.md > 1`) :** les hydrocarbures de combustion induisent le `cyp1a2` ➔ accélèrent l'élimination de `leponex` (clozapine) et `zyprexa` (olanzapine : $t_{1/2}$ 30,4 h fumeur vs 38,6 h non-fumeur). un **arrêt brutal du tabac ou des joints** fait remonter brutalement les taux sanguins ➔ **surdosage toxique** (`rcp leponex 4.5`).\n  - **cbd (cannabidiol — inhibition cyp) :** le cbd inhibe fortement `cyp2b6`, `cyp2c19`, `cyp3a4` (`vidal 2025`, `ansm`) ➔ risque d'accumulation toxique avec **méthadone** (mention explicite `rcp 4.5`), **clozapine**, **lithium**, **valproate/lamotrigine**, **bzd**, **antidépresseurs** et **antipsychotiques**.\n- **🔗 [chaîne causale]**\n  1. `alcool + bzd / tso / antipsychotiques` ➔ addition de freins sur les centres nerveux et respiratoires ➔ somnolence profonde, chutes, apnées, risque de coma/décès.\n  2. `fumée (tabac/cannabis)` ➔ activation du `cyp1a2` ➔ élimination accélérée de `leponex`/`zyprexa` ➔ arrêt brutal de la fumée sans ajustement = accumulation toxique du médicament.\n  3. `cbd (même sans ordonnance)` ➔ blocage des enzymes `cyp3a4/2c19/2b6` ➔ ralentissement de l'élimination hépatique ➔ hausse des concentrations sanguines.\n- **💡 [vulgarisation etp]**\n  - « l'alcool et les traitements sédatifs appuient sur la même pédale de frein du cerveau : ensemble, le freinage peut bloquer le réveil et la respiration. »\n  - « pour le foie, la fumée (tabac ou joint) et le cbd ont des effets opposés : la fumée accélère le \"ménage\" de certains médicaments, alors que le cbd le freine. si vous changez vos habitudes — même en arrêtant de fumer ou en prenant du cbd sans ordonnance — la dose qui arrive dans votre sang change : prévenez toujours l'équipe pour adapter le traitement en sécurité. »\n- **💬 [relance participative etp]**\n  - *« vous arrive-t-il d'utiliser du cbd, du cannabis, du tabac ou de l'alcool pour calmer une tension ? saviez-vous que même l'arrêt brutal du tabac peut modifier l'effet d'un traitement comme le `leponex` ou le `zyprexa` ? »*\n\n---\n\n## séquence 5 : intoxication médicamenteuse volontaire (imv) — toxiques retardés & réflexes vitaux\n\n- **📚 [fait clinique]** *(sources : `toxicologie_imv_psychotropes.md`, rfe srlf–sfmu 2020, ce-mir item 337, rcp ansm `flumazénil`, `3114` / `ameli.fr`)*\n  - **co-ingestions & psychotropes (`ce-mir`) :** ~85 % des imv impliquent des psychotropes (en premier lieu **bzd/hypnotiques**, puis antalgiques dont **paracétamol** et morphiniques), très souvent associés à l'**alcool** (synergie dépressive respiratoire).\n  - **toxiques « silencieux » ou retardés (`srlf–sfmu`, `ce-mir`) :**\n    - **paracétamol :** souvent asymptomatique les 24 premières heures avant une atteinte hépatique grave ➔ dosage sanguin systématique aux urgences (entre h4 et h8) + antidote spécifique **n-acétylcystéine (nac)** d'autant plus efficace qu'il est administré tôt.\n    - **formes lp (`xeroquel lp`, `effexor lp`, `ritaline lp`, `téralithe lp`, `toxicologie_imv_psychotropes.md > 1`) :** absorption étalée ➔ aggravation possible plusieurs heures après l'ingestion.\n    - **toxiques cardiaques & rénaux :** **lithium** (`téralithe` : toxicité neurologique/rénale, hémodialyse si grave, charbon activé inefficace) ; **venlafaxine / tricycliques / antipsychotiques** (risque de troubles du rythme à l'ecg, élargissement qrs/qtc, convulsions).\n  - **limites des antidotes (`rcp flumazénil`, `ce-mir`) :** **`flumazénil`** (`anexate`) **contre-indiqué** en cas de co-ingestion d'antidépresseurs (risque de convulsions et d'arythmie) et durée d'action courte (40–80 min ➔ ré-endormissement). **`naloxone`** : durée d'action très courte ➔ perfusion continue hospitalière souvent nécessaire. **charbon activé :** uniquement < 2 h chez un patient conscient sans trouble de déglutition, et inefficace sur le lithium.\n- **🔗 [chaîne causale]**\n  1. `prise massive de paracétamol ou comprimés lp` ➔ absence de somnolence immédiate ➔ retard d'appel aux secours ➔ atteinte hépatique ou cardiaque retardée mais grave.\n  2. `imv mixte (bzd + antidépresseur + alcool)` ➔ le flumazénil lève le frein bzd ➔ démasquage brutal de la toxicité de l'antidépresseur ➔ **convulsions / arythmie** ➔ surveillance hospitalière indispensable.\n  3. `conservation des boîtes/blisters` ➔ identification précise des molécules (lp vs li, paracétamol caché) ➔ dosage ciblé + antidote adapté à temps.\n- **💡 [vulgarisation etp]** *(patient en post-hospitalisation / hdj & repères entourage)*\n  - « en cas de surdosage, **ne pas dormir ne veut pas dire qu'il n'y a pas de danger** : certains médicaments (comme le paracétamol ou les comprimés \"lp\") agissent à retardement sur le foie, les reins ou le cœur. il n'existe pas d'antidote universel sans risque : seul l'hôpital peut surveiller le cœur (ecg) et protéger les organes. »\n  - **repères vitaux entourage :** « en cas de prise massive ou de doute : appelez immédiatement le **`15` ou le `112`**, ne faites **jamais vomir**, ne donnez rien à boire, mettez la personne en **pls** si elle somnole, et **gardez toutes les boîtes / plaquettes vides** pour les secours. »\n  - **avant le passage à l'acte :** « la crise suicidaire est un état aigu et **réversible** : en cas d'idées envahissantes, appelez le **`3114`** (gratuit 24h/24, 7j/7) ou votre équipe soignante. »\n- **💬 [relance participative etp]**\n  - *« saviez-vous pourquoi il ne faut jamais attendre l'apparition de symptômes après une prise importante de paracétamol ou de comprimés lp ? »*\n  - *« avec votre entourage, avez-vous identifié les réflexes simples en cas de crise (`3114`, `15`, sécurisation des boîtes à la maison) ? »*\n\n---\n\n## ⚠️ [angles morts / omissions] & drapeaux rouges patient\nconsulter rapidement un médecin en cas de :\n- **fièvre / angine inexpliquée** (sous `norset`, `xeroquel lp`, `risperdal`, **`leponex`** : risque d'agranulocytose `rcp 4.4`) ;\n- **distension et douleurs abdominales / constipation sévère** (sous `lepticur` ou antipsychotiques, surtout **`leponex`** : risque d'iléus paralytique `rcp 4.4`) ;\n- **éruption cutanée / plaques** (sous **`lamictal`** ou **`norset`** : risque ssj/lyell/dress `rcp 4.4`) ;\n- **soif intense + urines abondantes, tremblements, diarrhées/vomissements** (`téralithe` `rcp 4.4`, ou dépistage diabète sous antipsychotiques `rcp 4.4`) ;\n- **hyperthermie + rigidité musculaire** (smn `rcp 4.4`) ou **agitation + sueurs + tremblements** (syndrome sérotoninergique `rcp 4.4`).\n\n---\n\n## 🔍 [audit]\n- **fichiers mobilisés :** `pharmacocinetique_3.pdf`, `les_psychotropes_2022_0.pdf`, `rcp_antidepresseurs_deroxat_prozac_effexor_norset.md`, `rcp_antidepresseurs_zoloft_seroplex.md`, `rcp_antipsychotiques_xeroquel_abilify.md`, `rcp_antipsychotiques_zyprexa_risperdal_haldol.md`, `rcp_thymoregulateurs_teralithe_depakote.md`, `rcp_thymoregulateurs_lamictal.md`, `rcp_leponex_apap_ritaline.md`, `rcp_addictologie_tso_alcool.md`, `rcp_correctifs_lepticur_sulfarlem.md`, `interactions_alcool_cannabis_psychotropes.md`, `toxicologie_imv_psychotropes.md`.\n- **critère de réfutabilité (popper) :** si une posologie, un effet repas gras (`+50 % cmax`), une interaction alcool/tabac/cbd, une contre-indication d'antidote (`flumazénil`) ou un drapeau rouge diverge du rcp officiel lors de votre relecture, la séquence concernée doit être corrigée avant passage en `ateliers/valides/`.\n- **validation humaine requise :** adapter la sélection des séquences au groupe du jour (en particulier la **séquence 5 imv** selon la vulnérabilité suicidaire actuelle du groupe) et valider les fiches-sources encore au statut `à compléter` avant de déplacer en `ateliers/valides/`.\n"
    },
    {
      "id": "brouillon_atelier_etp_medicaments_seance1_voyage",
      "fichier": "ateliers/brouillons/atelier_etp_medicaments_seance1_voyage.md",
      "dossier": "brouillon",
      "titre": "Atelier ETP (Brouillon) — Médicaments psychotropes · Séance 1 : Représentations & Voyage du comprimé (1h30)",
      "statutRaw": "Brouillon (Boucle 2 — basé sur `medicaments_observance_iatrogenie.md` et `pharmacodynamie_bases_etp.md` au statut `À compléter` ; relecture soignant requise avant passage en `ateliers/valides/`)",
      "estValide": false,
      "contientAlerte": false,
      "publicCible": "Patients adultes en HDJ santé mentale (Séance 1/3 du cycle Médicaments — durée 1h30, pause incluse)",
      "posture": "Participative, éducative, non culpabilisante ; on part des représentations avant tout apport biologique et on distingue toujours analogie et fait clinique",
      "nbSequences": 5,
      "sequences": [
        {
          "titre": "Séquence 1 : Accueil, cadre sécurisant & Météo du jour (`00 – 15 min` | 15 min)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `harnais-etp/harness/system_v3_1.md > 1`)*",
              "contenu": "- *Cadre ETP :* La sécurité psychologique (confidentialité, non-jugement, droit au silence, absence de réglage d'ordonnance individuelle en groupe) conditionne la liberté d'expression sur le vécu du traitement."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Cadre explicite + météo courte (1 mot / carte)` ➔ sécurisation du groupe sans déborder sur le temps d'atelier ➔ disponibilité cognitive pour la suite."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Ici, on ne vient pas faire un contrôle de connaissances ni changer vos ordonnances : on vient mettre nos questions sur la table pour mieux comprendre comment nos traitements fonctionnent dans le corps. Chacun participe à son rythme, avec le droit de passer son tour. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« En un mot (ou une météo : soleil, nuages, brouillard, vent…), comment arrivez-vous ce matin ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 2 : Brainstorming — « C'est quoi les médicaments pour vous ? » (`15 – 35 min` | 20 min)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `medicaments_observance_iatrogenie.md > 2` ; `pharmacodynamie_bases_etp.md > 2` ; `Pharmacodynamie.pdf > p.5, 51-55`)*",
              "contenu": "- *Intrication corps-esprit & observance :* Les représentations personnelles, la peur des effets indésirables ou de la dépendance influencent directement le ressenti corporel et l'adhésion au traitement (`Pharmacodynamie.pdf > p.5, 51-55`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Expression libre de l'ambivalence (aide vs contrainte/craintes)` ➔ reconnaissance du vécu patient sans posture défensive ➔ alliance thérapeutique et curiosité pour comprendre les mécanismes."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- *Animation active :* Distribuer 2 à 3 post-it par participant (ou noter en direct au tableau dans 2 colonnes neutres : **« Ce que ça m'apporte / m'aide »** et **« Ce qui m'inquiète, me gêne ou m'agace »**). Accueillir sans corriger les mots forts (*« béquille », « contrainte », « poison », « soulagement »*)."
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Quand vous entendez le mot \"médicament\", quels mots ou images vous viennent spontanément — en positif comme en négatif ? »*\n  - *« Est-ce que ce regard a changé depuis le début de votre suivi ? »*\n\n*(☕ `35 – 42 min` : Micro-pause de 7 min fortement recommandée en HDJ pour relancer l'attention avant le puzzle.)*"
            }
          ]
        },
        {
          "titre": "Séquence 3 : Atelier participatif — Le Puzzle du Chemin du Comprimé (`42 – 64 min` | 22 min)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `medicaments_observance_iatrogenie.md > 1` ; `pharmacocinetique_3.pdf > p.23-24, 42-57`)*",
              "contenu": "- *Trajet oral physiologique exact :* **Bouche ➔ Estomac ➔ Intestin grêle** (site principal d'absorption) ➔ **Foie** (**effet de premier passage hépatique = EPP**, perte d'une fraction avant la circulation générale, maximal par voie orale `p.23`) ➔ **Circulation sanguine générale** (distribution) ➔ **Cerveau** (organe cible) ➔ retour vers le **Foie** (biotransformation par enzymes CYP450 `p.42-44`) et les **Reins** (élimination urinaire `p.47-57`, et/ou biliaire/fécale).\n  - *Voie sublinguale vraie vs orodispersible (`p.24`, `medicaments_observance_iatrogenie.md > 2`) :* Par **voie sublinguale vraie** (ex. `Subutex`), le passage se fait directement vers la veine cave supérieure sans EPP ➔ action rapide. **Distinction clinique importante :** un comprimé **orodispersible** (qui fond sur la langue puis est avalé avec la salive) suit bien le trajet digestif (estomac ➔ intestin ➔ foie).\n  - *Précision terminologique :* Ne pas utiliser l'expression inexistante de « 2e passage hépatique » : distinguer le **1er passage (EPP avant le sang)** puis la **transformation/élimination** ultérieure par le foie et les reins."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Comprimé avalé` ➔ estomac (dissolution) ➔ intestin (absorption) ➔ foie (1er tri / EPP) ➔ sang ➔ cerveau ➔ délai plus progressif et dose calibrée en tenant compte du foie.\n  2. `Voie sublinguale vraie` ➔ passage direct dans le sang sans 1er tri hépatique ➔ action plus rapide.\n  3. `Foie (transformation) + Reins (élimination)` ➔ nettoyage progressif du sang ➔ nécessité d'adapter les doses ou surveiller les bilans si foie/reins fragiles (`p.57`)."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient) *(Support : planche imprimable `cartes_organes_seance1.html`)*",
              "contenu": "- *Consigne active (10 min) :* Poser les **7 cartes-organes mélangées** (`Bouche`, `Estomac`, `Intestin`, `Foie`, `Sang`, `Cerveau`, `Reins`) sur la table + les **2 jetons** (`Comprimé avalé` / `Sous la langue`). Demander au groupe de reconstruire ensemble le trajet dans l'ordre, puis ajuster avec bienveillance (`Bouche ➔ Estomac ➔ Intestin ➔ Foie [1er tri] ➔ Sang ➔ Cerveau ➔ Foie & Reins [station d'épuration]`).\n  - *Image claire :* « Le foie joue deux rôles : un **premier contrôle à l'entrée** pour les comprimés avalés, puis une **usine de transformation**. Les reins fonctionnent comme une **station d'épuration** qui évacue le médicament dans les urines. Certains médicaments prévus **sous la langue** (voie sublinguale vraie, à ne pas confondre avec les comprimés qui fondent sur la langue avant d'être avalés) prennent un raccourci direct vers le sang. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Avant cet exercice, où pensiez-vous que le médicament passait dans le sang ? »*\n  - *« Avez-vous déjà remarqué une différence de rapidité selon la manière de prendre un traitement ? »*\n  - *« En voyant le rôle du foie et des reins, comprenez-vous mieux pourquoi le médecin demande parfois une prise de sang ou de bien s'hydrater ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 4 : Module optionnel — L'Analogie du Bus (Transport sanguin & Albumine) (`64 – 72 min` | 8 min — ou à passer si fatigue)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `medicaments_observance_iatrogenie.md > 1, 2` ; `pharmacocinetique_3.pdf > p.28-30` ; Pharmacomédicale CNPM ; HAS Dénutrition 2007/2021 ; Benet & Hoener 2002 `PMID 11907485` ; `PMC3856649` ; `Br J Clin Pharmacol` 2021 `PMID 33835518`)*",
              "contenu": "- *Équilibre plasmatique :* `[Médicament libre] + [Protéine] ⇄ [Médicament-Protéine]` (`p.28`). La **forme liée** (albumine) est non diffusible et sert de réserve ; seule la **forme libre** agit et est éliminée (`p.30`).\n  - *Vérification de pertinence clinique (garde-fou anti-raccourci) :* **Sauter des repas ne fait PAS baisser l'albumine** (HAS 2007/2021), et pour la majorité des médicaments oraux, une baisse d'albumine est compensée par une élimination plus rapide du surplus libre (`Benet & Hoener 2002`). Les **exceptions cliniques réelles** en psychiatrie concernent surtout le **valproate (`Dépakote`)** en cas d'**hypoalbuminémie sévère durable (≤ 30 g/L)** ou de défixation (aspirine `BDPM`), ainsi que l'**insuffisance hépatique** associée (`Risperdal` +37 % fraction libre si IH `RCP 5.2`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Transport dans le sang` ➔ une part voyage fixée aux protéines-transporteurs (réserve) + une part libre agit sur le cerveau puis est éliminée ➔ équilibre stable qui maintient l'effet dans le temps.\n  2. `Situations médicales particulières (maladie du foie, dénutrition sévère prolongée, ou interaction sous Dépakote)` ➔ perturbation de cet équilibre ➔ nécessité d'une surveillance médicale et biologique adaptée."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient) *(explicitement annoncée comme comparaison — zéro extrapolation)*",
              "contenu": "- « Pour imager ce qui se passe dans le sang : imaginez des **bus** (des protéines appelées *albumine*). Tant que le médicament est assis dans le bus, il voyage en réserve ; seule la part qui **descend du bus** (la forme libre) agit sur le cerveau et est ensuite éliminée. **Précision importante :** sauter un repas ne fait pas disparaître vos bus ! En revanche, dans des situations médicales précises (maladie du foie, dénutrition sévère prolongée, ou avec certains médicaments comme le `Dépakote`), le médecin vérifie cet équilibre par des prises de sang. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Cette image de \"réserve dans le sang\" vous aide-t-elle à comprendre pourquoi un traitement ne disparaît pas d'un coup et pourquoi certains bilans sanguins sont demandés ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 5 : Ancrage ludique (Vrai/Faux) & Clôture (`72 – 90 min` | 18 min)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : synthèse des Séquences 3 et 4)*",
              "contenu": "- *Ancrage sans mise en échec :* 3 affirmations simples à main levée permettant de vérifier les 3 idées-forces de la séance :\n    1. *« Un comprimé agit dès qu'il arrive dans l'estomac. »* ➔ **Faux** (il doit passer par l'intestin, le 1er tri du foie, puis le sang jusqu'au cerveau).\n    2. *« Un médicament prévu par voie sublinguale (sous la langue) évite le premier passage par le foie et agit plus vite. »* ➔ **Vrai** (`pharmacocinetique_3.pdf > p.24`).\n    3. *« Le foie et les reins servent à transformer et éliminer le médicament. »* ➔ **Vrai** (`p.42-57`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Quiz bienveillant à main levée + tour de table de sortie` ➔ consolidation de la mémoire + valorisation des acquis ➔ envie de revenir à la Séance 2 (action au cerveau, vraies règles repas/LP, effets gênants)."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Aujourd'hui, on a suivi tout le **voyage du médicament** dans votre corps. La semaine prochaine (Séance 2), on verra **comment il agit dans le cerveau**, quelles sont les **vraies règles autour des repas et des comprimés LP**, et quoi faire face aux effets gênants. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Avec quelle découverte, image ou question vous repartez aujourd'hui ? »*"
            }
          ]
        }
      ],
      "anglesMorts": "- **Ne pas surcharger la Séance 1 :** si le groupe montre de la fatigue à `1h05`, **passer la Séquence 4 (Analogie du Bus)** : les 7 organes suffisent largement pour la Séance 1.\n- **Garde-fou scientifique sur l'albumine :** ne **jamais** dire que sauter un repas fait baisser l'albumine ou fait « taper le traitement plus fort » (faux en pharmacocinétique — HAS 2021, Benet & Hoener 2002). Si un patient dit sentir son médicament plus fort à jeun, relier cela aux vraies causes (tolérance gastrique, hypoglycémie/déshydratation/hypotension orthostatique, consignes repas propres à chaque boîte — abordées en Séance 2).\n- **Sublingual vs orodispersible :** ne pas confondre un médicament sublingual vrai (ex. `Subutex`) avec un comprimé orodispersible qui fond sur la langue puis est avalé (passage digestif + foie).\n- **Pensée concrète / littéralité :** toujours annoncer explicitement les images (*« c'est une comparaison pour comprendre »*).\n- **Aucune modification d'ordonnance en groupe :** orienter vers un temps individuel / prescripteur.",
      "audit": "- **Fichiers mobilisés :** `medicaments_observance_iatrogenie.md` (`pharmacocinetique_3.pdf > p.23-24, 28-30, 42-57`), `pharmacodynamie_bases_etp.md` (`Pharmacodynamie.pdf > p.5, 51-55`), `cartes_organes_seance1.html` + audit primaire HAS 2021, Pharmacomédicale CNPM, BDPM (`Dépakote`), Benet & Hoener 2002 (`PMID 11907485`, `PMC3856649`), *Br J Clin Pharmacol* 2021 (`PMID 33835518`).\n- **Statut des sources :** les 2 fiches-sources locales restent au statut `À compléter` jusqu'à relecture humaine ➔ cet atelier reste en `ateliers/brouillons/` jusqu'à validation soignante (Boucle 4).\n- **Critère de réfutabilité (Popper) :** ce conducteur a été audité ligne par ligne après détection du raccourci erroné sur l'albumine ; toute divergence ultérieure face à un RCP BDPM ou recommandation HAS devra être immédiatement corrigée.\n- **Validation humaine requise avant séance :** imprimer et découper les cartes de `cartes_organes_seance1.html`, décider si vous gardez ou sautez le module optionnel Bus, et vérifier la composition du groupe.",
      "autresSections": [],
      "searchBlob": "# atelier etp (brouillon) — médicaments psychotropes · séance 1 : représentations & voyage du comprimé (1h30)\n\n- **statut :** brouillon (boucle 2 — basé sur `medicaments_observance_iatrogenie.md` et `pharmacodynamie_bases_etp.md` au statut `à compléter` ; relecture soignant requise avant passage en `ateliers/valides/`)\n- **public cible :** patients adultes en hdj santé mentale (séance 1/3 du cycle médicaments — durée 1h30, pause incluse)\n- **posture :** participative, éducative, non culpabilisante ; on part des représentations avant tout apport biologique et on distingue toujours analogie et fait clinique\n\n---\n\n## séquence 1 : accueil, cadre sécurisant & météo du jour (`00 – 15 min` | 15 min)\n\n- **📚 [fait clinique]** *(sources : `harnais-etp/harness/system_v3_1.md > 1`)*\n  - *cadre etp :* la sécurité psychologique (confidentialité, non-jugement, droit au silence, absence de réglage d'ordonnance individuelle en groupe) conditionne la liberté d'expression sur le vécu du traitement.\n- **🔗 [chaîne causale]**\n  1. `cadre explicite + météo courte (1 mot / carte)` ➔ sécurisation du groupe sans déborder sur le temps d'atelier ➔ disponibilité cognitive pour la suite.\n- **💡 [vulgarisation etp]**\n  - « ici, on ne vient pas faire un contrôle de connaissances ni changer vos ordonnances : on vient mettre nos questions sur la table pour mieux comprendre comment nos traitements fonctionnent dans le corps. chacun participe à son rythme, avec le droit de passer son tour. »\n- **💬 [relance participative etp]**\n  - *« en un mot (ou une météo : soleil, nuages, brouillard, vent…), comment arrivez-vous ce matin ? »*\n\n---\n\n## séquence 2 : brainstorming — « c'est quoi les médicaments pour vous ? » (`15 – 35 min` | 20 min)\n\n- **📚 [fait clinique]** *(sources : `medicaments_observance_iatrogenie.md > 2` ; `pharmacodynamie_bases_etp.md > 2` ; `pharmacodynamie.pdf > p.5, 51-55`)*\n  - *intrication corps-esprit & observance :* les représentations personnelles, la peur des effets indésirables ou de la dépendance influencent directement le ressenti corporel et l'adhésion au traitement (`pharmacodynamie.pdf > p.5, 51-55`).\n- **🔗 [chaîne causale]**\n  1. `expression libre de l'ambivalence (aide vs contrainte/craintes)` ➔ reconnaissance du vécu patient sans posture défensive ➔ alliance thérapeutique et curiosité pour comprendre les mécanismes.\n- **💡 [vulgarisation etp]**\n  - *animation active :* distribuer 2 à 3 post-it par participant (ou noter en direct au tableau dans 2 colonnes neutres : **« ce que ça m'apporte / m'aide »** et **« ce qui m'inquiète, me gêne ou m'agace »**). accueillir sans corriger les mots forts (*« béquille », « contrainte », « poison », « soulagement »*).\n- **💬 [relance participative etp]**\n  - *« quand vous entendez le mot \"médicament\", quels mots ou images vous viennent spontanément — en positif comme en négatif ? »*\n  - *« est-ce que ce regard a changé depuis le début de votre suivi ? »*\n\n*(☕ `35 – 42 min` : micro-pause de 7 min fortement recommandée en hdj pour relancer l'attention avant le puzzle.)*\n\n---\n\n## séquence 3 : atelier participatif — le puzzle du chemin du comprimé (`42 – 64 min` | 22 min)\n\n- **📚 [fait clinique]** *(sources : `medicaments_observance_iatrogenie.md > 1` ; `pharmacocinetique_3.pdf > p.23-24, 42-57`)*\n  - *trajet oral physiologique exact :* **bouche ➔ estomac ➔ intestin grêle** (site principal d'absorption) ➔ **foie** (**effet de premier passage hépatique = epp**, perte d'une fraction avant la circulation générale, maximal par voie orale `p.23`) ➔ **circulation sanguine générale** (distribution) ➔ **cerveau** (organe cible) ➔ retour vers le **foie** (biotransformation par enzymes cyp450 `p.42-44`) et les **reins** (élimination urinaire `p.47-57`, et/ou biliaire/fécale).\n  - *voie sublinguale vraie vs orodispersible (`p.24`, `medicaments_observance_iatrogenie.md > 2`) :* par **voie sublinguale vraie** (ex. `subutex`), le passage se fait directement vers la veine cave supérieure sans epp ➔ action rapide. **distinction clinique importante :** un comprimé **orodispersible** (qui fond sur la langue puis est avalé avec la salive) suit bien le trajet digestif (estomac ➔ intestin ➔ foie).\n  - *précision terminologique :* ne pas utiliser l'expression inexistante de « 2e passage hépatique » : distinguer le **1er passage (epp avant le sang)** puis la **transformation/élimination** ultérieure par le foie et les reins.\n- **🔗 [chaîne causale]**\n  1. `comprimé avalé` ➔ estomac (dissolution) ➔ intestin (absorption) ➔ foie (1er tri / epp) ➔ sang ➔ cerveau ➔ délai plus progressif et dose calibrée en tenant compte du foie.\n  2. `voie sublinguale vraie` ➔ passage direct dans le sang sans 1er tri hépatique ➔ action plus rapide.\n  3. `foie (transformation) + reins (élimination)` ➔ nettoyage progressif du sang ➔ nécessité d'adapter les doses ou surveiller les bilans si foie/reins fragiles (`p.57`).\n- **💡 [vulgarisation etp]** *(support : planche imprimable `cartes_organes_seance1.html`)*\n  - *consigne active (10 min) :* poser les **7 cartes-organes mélangées** (`bouche`, `estomac`, `intestin`, `foie`, `sang`, `cerveau`, `reins`) sur la table + les **2 jetons** (`comprimé avalé` / `sous la langue`). demander au groupe de reconstruire ensemble le trajet dans l'ordre, puis ajuster avec bienveillance (`bouche ➔ estomac ➔ intestin ➔ foie [1er tri] ➔ sang ➔ cerveau ➔ foie & reins [station d'épuration]`).\n  - *image claire :* « le foie joue deux rôles : un **premier contrôle à l'entrée** pour les comprimés avalés, puis une **usine de transformation**. les reins fonctionnent comme une **station d'épuration** qui évacue le médicament dans les urines. certains médicaments prévus **sous la langue** (voie sublinguale vraie, à ne pas confondre avec les comprimés qui fondent sur la langue avant d'être avalés) prennent un raccourci direct vers le sang. »\n- **💬 [relance participative etp]**\n  - *« avant cet exercice, où pensiez-vous que le médicament passait dans le sang ? »*\n  - *« avez-vous déjà remarqué une différence de rapidité selon la manière de prendre un traitement ? »*\n  - *« en voyant le rôle du foie et des reins, comprenez-vous mieux pourquoi le médecin demande parfois une prise de sang ou de bien s'hydrater ? »*\n\n---\n\n## séquence 4 : module optionnel — l'analogie du bus (transport sanguin & albumine) (`64 – 72 min` | 8 min — ou à passer si fatigue)\n\n- **📚 [fait clinique]** *(sources : `medicaments_observance_iatrogenie.md > 1, 2` ; `pharmacocinetique_3.pdf > p.28-30` ; pharmacomédicale cnpm ; has dénutrition 2007/2021 ; benet & hoener 2002 `pmid 11907485` ; `pmc3856649` ; `br j clin pharmacol` 2021 `pmid 33835518`)*\n  - *équilibre plasmatique :* `[médicament libre] + [protéine] ⇄ [médicament-protéine]` (`p.28`). la **forme liée** (albumine) est non diffusible et sert de réserve ; seule la **forme libre** agit et est éliminée (`p.30`).\n  - *vérification de pertinence clinique (garde-fou anti-raccourci) :* **sauter des repas ne fait pas baisser l'albumine** (has 2007/2021), et pour la majorité des médicaments oraux, une baisse d'albumine est compensée par une élimination plus rapide du surplus libre (`benet & hoener 2002`). les **exceptions cliniques réelles** en psychiatrie concernent surtout le **valproate (`dépakote`)** en cas d'**hypoalbuminémie sévère durable (≤ 30 g/l)** ou de défixation (aspirine `bdpm`), ainsi que l'**insuffisance hépatique** associée (`risperdal` +37 % fraction libre si ih `rcp 5.2`).\n- **🔗 [chaîne causale]**\n  1. `transport dans le sang` ➔ une part voyage fixée aux protéines-transporteurs (réserve) + une part libre agit sur le cerveau puis est éliminée ➔ équilibre stable qui maintient l'effet dans le temps.\n  2. `situations médicales particulières (maladie du foie, dénutrition sévère prolongée, ou interaction sous dépakote)` ➔ perturbation de cet équilibre ➔ nécessité d'une surveillance médicale et biologique adaptée.\n- **💡 [vulgarisation etp]** *(explicitement annoncée comme comparaison — zéro extrapolation)*\n  - « pour imager ce qui se passe dans le sang : imaginez des **bus** (des protéines appelées *albumine*). tant que le médicament est assis dans le bus, il voyage en réserve ; seule la part qui **descend du bus** (la forme libre) agit sur le cerveau et est ensuite éliminée. **précision importante :** sauter un repas ne fait pas disparaître vos bus ! en revanche, dans des situations médicales précises (maladie du foie, dénutrition sévère prolongée, ou avec certains médicaments comme le `dépakote`), le médecin vérifie cet équilibre par des prises de sang. »\n- **💬 [relance participative etp]**\n  - *« cette image de \"réserve dans le sang\" vous aide-t-elle à comprendre pourquoi un traitement ne disparaît pas d'un coup et pourquoi certains bilans sanguins sont demandés ? »*\n\n---\n\n## séquence 5 : ancrage ludique (vrai/faux) & clôture (`72 – 90 min` | 18 min)\n\n- **📚 [fait clinique]** *(sources : synthèse des séquences 3 et 4)*\n  - *ancrage sans mise en échec :* 3 affirmations simples à main levée permettant de vérifier les 3 idées-forces de la séance :\n    1. *« un comprimé agit dès qu'il arrive dans l'estomac. »* ➔ **faux** (il doit passer par l'intestin, le 1er tri du foie, puis le sang jusqu'au cerveau).\n    2. *« un médicament prévu par voie sublinguale (sous la langue) évite le premier passage par le foie et agit plus vite. »* ➔ **vrai** (`pharmacocinetique_3.pdf > p.24`).\n    3. *« le foie et les reins servent à transformer et éliminer le médicament. »* ➔ **vrai** (`p.42-57`).\n- **🔗 [chaîne causale]**\n  1. `quiz bienveillant à main levée + tour de table de sortie` ➔ consolidation de la mémoire + valorisation des acquis ➔ envie de revenir à la séance 2 (action au cerveau, vraies règles repas/lp, effets gênants).\n- **💡 [vulgarisation etp]**\n  - « aujourd'hui, on a suivi tout le **voyage du médicament** dans votre corps. la semaine prochaine (séance 2), on verra **comment il agit dans le cerveau**, quelles sont les **vraies règles autour des repas et des comprimés lp**, et quoi faire face aux effets gênants. »\n- **💬 [relance participative etp]**\n  - *« avec quelle découverte, image ou question vous repartez aujourd'hui ? »*\n\n---\n\n## ⚠️ [angles morts / omissions] & vigilances d'animation (mardi matin)\n- **ne pas surcharger la séance 1 :** si le groupe montre de la fatigue à `1h05`, **passer la séquence 4 (analogie du bus)** : les 7 organes suffisent largement pour la séance 1.\n- **garde-fou scientifique sur l'albumine :** ne **jamais** dire que sauter un repas fait baisser l'albumine ou fait « taper le traitement plus fort » (faux en pharmacocinétique — has 2021, benet & hoener 2002). si un patient dit sentir son médicament plus fort à jeun, relier cela aux vraies causes (tolérance gastrique, hypoglycémie/déshydratation/hypotension orthostatique, consignes repas propres à chaque boîte — abordées en séance 2).\n- **sublingual vs orodispersible :** ne pas confondre un médicament sublingual vrai (ex. `subutex`) avec un comprimé orodispersible qui fond sur la langue puis est avalé (passage digestif + foie).\n- **pensée concrète / littéralité :** toujours annoncer explicitement les images (*« c'est une comparaison pour comprendre »*).\n- **aucune modification d'ordonnance en groupe :** orienter vers un temps individuel / prescripteur.\n\n---\n\n## 🔍 [audit]\n- **fichiers mobilisés :** `medicaments_observance_iatrogenie.md` (`pharmacocinetique_3.pdf > p.23-24, 28-30, 42-57`), `pharmacodynamie_bases_etp.md` (`pharmacodynamie.pdf > p.5, 51-55`), `cartes_organes_seance1.html` + audit primaire has 2021, pharmacomédicale cnpm, bdpm (`dépakote`), benet & hoener 2002 (`pmid 11907485`, `pmc3856649`), *br j clin pharmacol* 2021 (`pmid 33835518`).\n- **statut des sources :** les 2 fiches-sources locales restent au statut `à compléter` jusqu'à relecture humaine ➔ cet atelier reste en `ateliers/brouillons/` jusqu'à validation soignante (boucle 4).\n- **critère de réfutabilité (popper) :** ce conducteur a été audité ligne par ligne après détection du raccourci erroné sur l'albumine ; toute divergence ultérieure face à un rcp bdpm ou recommandation has devra être immédiatement corrigée.\n- **validation humaine requise avant séance :** imprimer et découper les cartes de `cartes_organes_seance1.html`, décider si vous gardez ou sautez le module optionnel bus, et vérifier la composition du groupe.\n"
    },
    {
      "id": "brouillon_atelier_etp_sommeil",
      "fichier": "ateliers/brouillons/atelier_etp_sommeil.md",
      "dossier": "brouillon",
      "titre": "Atelier ETP (Brouillon) — Comprendre et préserver son sommeil",
      "statutRaw": "Brouillon (Boucle 2 — basé sur des fiches-sources sommeil au statut `À compléter` ; relecture soignant requise avant passage en `ateliers/valides/`)",
      "estValide": false,
      "contientAlerte": true,
      "publicCible": "Patients adultes en HDJ ou suivi psychiatrique (séance de groupe 60 min ou module individuel)",
      "posture": "Éducative, non culpabilisante, centrée sur l'autonomie, les repères circadiens et le bon usage des traitements du sommeil",
      "nbSequences": 5,
      "sequences": [
        {
          "titre": "Séquence 1 : Les 2 moteurs du sommeil (Pression de sommeil & Horloge biologique)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `sommeil_hygiene_circadien.md > 1, 2` ; `exemple_sommeil_has.md > 1, 2`)*",
              "contenu": "- *Régulation physiologique :* L'alternance veille-sommeil repose sur deux processus complémentaires : la **pression homéostatique** (accumulation d'**adénosine** tout au long de l'éveil) et l'**horloge circadienne** (noyaux suprachiasmatiques et sécrétion de **mélatonine** freinée par la lumière). `⛔ [À vérifier dans la source HAS]`\n  - *Paramètres individuels :* La durée optimale de sommeil varie d'une personne à l'autre ; seuils précis de latence et d'architecture des cycles `⛔ [ABSENT DU DOSSIER — À vérifier dans la source primaire]`.\n  - *Interactions mode de vie (`sommeil_hygiene_circadien.md > 2`) :* L'exposition tardive aux **écrans / lumière bleue** freine la sécrétion de mélatonine ; les **siestes longues ou tardives** font chuter la pression homéostatique du soir ; les **grasses matinées prolongées le week-end** entraînent un décalage de phase."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Sieste longue ou tardive` ➔ vidange partielle de l'adénosine accumulée ➔ pression de sommeil insuffisante le soir ➔ difficultés d'endormissement.\n  2. `Écrans / lumière vive le soir` ➔ freinage de la mélatonine ➔ signal de nuit retardé ➔ décalage de l'horloge biologique.\n  3. `Heure de lever régulière + lumière du matin` ➔ synchronisation de l'horloge interne ➔ endormissement facilité le soir suivant."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient) *(distincte du fait biologique)*",
              "contenu": "- « Le sommeil fonctionne avec deux moteurs : la **jauge de fatigue** (qui se remplit toute la journée tant qu'on reste éveillé — une sieste trop longue ou trop tardive vide une partie de la jauge avant le coucher) et le **chef d'orchestre interne** (l'horloge biologique, qui se règle surtout sur la lumière du matin et la régularité de l'heure de lever). »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« À quel moment du soir sentez-vous vos premiers signaux de sommeil (bâillements, paupières lourdes), et que faites-vous habituellement à ce moment-là ? »*\n  - *« Votre heure de lever varie-t-elle beaucoup entre la semaine et le week-end ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 2 : Corps, esprit & habitudes du soir (Hyperéveil, caféine, alcool, pièges fréquents)",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `sommeil_hygiene_circadien.md > 1, 2` ; `interactions_alcool_cannabis_psychotropes.md > 1`)*",
              "contenu": "- *Intrication corps-esprit / somatisation :* L'**hyperéveil cognitif ou émotionnel** (ruminations, anxiété de performance du sommeil) active l'axe corticotrope et le système sympathique, maintenant un état d'alerte incompatible avec l'endormissement (`sommeil_hygiene_circadien.md > 1`).\n  - *Substances & alimentation (`sommeil_hygiene_circadien.md > 1`) :*\n    - **Caféine :** antagoniste des récepteurs à l'adénosine (masque artificiellement la pression de sommeil).\n    - **Alcool :** effet sédatif initial trompeur, puis **fragmentation de la deuxième moitié de nuit** (et aggravation des apnées/chutes `ANSM 2025`, `interactions_alcool_cannabis_psychotropes.md > 1`).\n    - **Repas copieux tardif :** élévation thermique post-prandiale et inconfort digestif. `⛔ [À vérifier dans la source HAS]`\n  - *Conditionnement défavorable (`sommeil_hygiene_circadien.md > 2`) :* Rester au lit éveillé pendant des heures associe progressivement le lit à l'éveil et à la frustration."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Vouloir absolument dormir / ruminer au lit` ➔ activation du système sympathique (alerte) ➔ blocage de l'endormissement ➔ association « lit = frustration ».\n  2. `Alcool le soir pour s'endormir` ➔ endormissement artificiel initial ➔ sommeil fragmenté en deuxième partie de nuit + fatigue matinale ➔ tentation d'augmenter les doses ou de prendre un excitant le matin."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Le sommeil ne se commande pas par la force : plus on reste au lit en s'énervant de ne pas dormir, plus le cerveau associe le lit au stress plutôt qu'au repos. Quant à l'alcool le soir, c'est un faux ami : il assomme au début, mais il casse la qualité de la deuxième moitié de nuit. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Quand vous n'arrivez pas à dormir la nuit, que se passe-t-il dans votre tête et que faites-vous en général ? »*\n  - *« Café, thé, sodas, écrans, alcool : quel facteur du soir pèse le plus sur vos nuits actuelles ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 3 : Médicaments du sommeil — Hypnotiques (BZD / Z), Antihistaminiques H1 & Mélatonine",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `medicaments_sommeil_bzd_melatonine.md > 1` ; `rcp_sommeil_circadin_stilnox_imovane.md > 1, 2` ; `les_psychotropes_2022_0.pdf > p.53-54, 59, 73-74`)*",
              "contenu": "- **BZD & apparentés Z (`Stilnox` / zolpidem, `Imovane` / zopiclone) :** modulateurs allostériques positifs du récepteur GABA (ouverture du canal Chlore ➔ baisse de l'excitabilité neuronale `p.53-54`). Durée maximale de prescription : **28 jours / 4 semaines** (`p.73`, `RCP 4.2`). `Stilnox` : ordonnance sécurisée, en toutes lettres, pas de chevauchement (`p.73`) ; posologie adulte 10 mg (**5 mg** si sujet âgé/fragilisé ou insuffisance hépatique, $t_{1/2}$ passant de 2,4 h à **~10 h si IH** `RCP 4.2, 5.2`). `Imovane` : 7,5 mg (< 65 ans) ou **3,75 mg** (> 65 ans, IH ou IR `RCP 4.2`).\n  - **Mélatonine (`Circadin` 2 mg LP, ≥ 55 ans) :** agoniste des récepteurs de la mélatonine (rythme circadien `p.74`). **2 mg 1×/j, 1 à 2 h avant le coucher et après le repas** (aliments retardent $T_{max}$ de 0,75 h à 3 h `RCP 5.2`), jusqu'à 13 sem., **avaler entier sans écraser ni mâcher** (EPP ~85 % `RCP 4.2, 5.2`).\n  - **Antihistaminiques H1 (`Atarax`, alimémazine, doxylamine) :** utilisés en insomnie (`p.74`), vigilance sur contre-indications anticholinergiques (glaucome, rétention urinaire) et prudence cardiaque (`p.74`). `⛔ [Posologies exactes H1 : à vérifier dans le RCP]`\n  - **Vigilance matinale & Conduite :** toutes BZD/Z sont classées **niveau 3 (ne pas conduire)** (`p.59`) ; sous `Stilnox`, altération psychomotrice accrue si délai **< 8 h** avant une activité exigeant de la vigilance (`RCP 4.4`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Hypnotique GABA (Stilnox/Imovane/BZD)` ➔ baisse chimique de l'excitabilité neuronale ➔ endormissement à court terme, mais ne répare pas l'horloge biologique et expose à la somnolence résiduelle si délai < 8 h.\n  2. `Circadin LP pris après le dîner, 1–2 h avant coucher et entier` ➔ libération prolongée respectée ➔ signal horaire physiologique pour l'horloge biologique."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Un somnifère classique (type `Stilnox`, `Imovane` ou benzodiazépine) appuie temporairement sur la pédale de frein du cerveau : il aide à passer un cap court (maximum 4 semaines), mais il ne répare pas l'horloge du sommeil et peut laisser un \"brouillard\" le lendemain matin (attention à la conduite, surtout si moins de 8 h de sommeil). La mélatonine (`Circadin`), elle, n'est pas un anesthésiant : c'est un **signal horaire** à prendre entier, après le repas, 1 à 2 h avant le coucher. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Prenez-vous votre traitement du soir juste avant de vous allonger, ou parfois trop tôt / trop tard ? »*\n  - *« Le matin, vous sentez-vous suffisamment alerte pour conduire ou travailler après une prise du soir ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 4 : Dépendance, effet rebond, sevrage progressif & associations à risque",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `medicaments_sommeil_bzd_melatonine.md > 2` ; `rcp_sommeil_circadin_stilnox_imovane.md > 2` ; `interactions_alcool_cannabis_psychotropes.md > 1, 2` ; `ANSM 04/2025`)*",
              "contenu": "- **Tolérance, dépendance & arrêt brutal (`les_psychotropes_2022_0.pdf > p.60, 69, 76`) :** une tolérance et une dépendance peuvent survenir **même à dose thérapeutique** (en particulier au-delà de 4 semaines). Un **arrêt brutal** expose à un **rebond d'insomnie/d'anxiété** et à un syndrome de sevrage (hypersensibilité, hallucinations, convulsions) ➔ **diminution toujours progressive** avec le prescripteur.\n  - **Synergie toxique dépressive respiratoire (`p.64`, `interactions_alcool_cannabis_psychotropes.md > 2`) :** l'association **BZD/Z + Alcool** et/ou **Opioïdes / TSO** (`Subutex`, `Méthadone`) ou autres dépresseurs du SNC expose à une dépression respiratoire sévère, coma et décès.\n  - **Terrains à risque (`p.63`, `RCP 4.3`) :** BZD/Z **contre-indiqués** en cas de **syndrome d'apnées du sommeil (SAOS)**, insuffisance respiratoire sévère, insuffisance hépatique sévère, myasthénie, ou antécédent de comportements complexes du sommeil (`Stilnox`/`Imovane`). `Imovane` CI si allergie au blé (`RCP 4.3`). `Circadin` déconseillé si insuffisance hépatique ou maladie auto-immune (`RCP 4.2, 4.4`)."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Arrêt brutal d'une BZD ou d'un hypnotique Z` ➔ déséquilibre brutal du système GABA ➔ « effet ressort » (rebond d'insomnie + anxiété + risque de sevrage grave) ➔ nécessité d'une décroissance progressive accompagnée.\n  2. `Hypnotique + Alcool / Opioïdes` ➔ cumul de freins sur les centres respiratoires ➔ apnées nocturnes, chutes, coma."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Si un somnifère est pris longtemps, le cerveau s'habitue à ce frein : si on retire le frein d'un seul coup, le cerveau repart brutalement dans l'autre sens — c'est l'**\"effet ressort\"** (insomnie encore plus forte qu'avant). C'est pour cela qu'on ne stoppe jamais seul et brutalement : on réduit par paliers avec le médecin. Et on ne mélange jamais somnifère et alcool, qui additionnent leurs freins sur la respiration. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Avez-vous déjà essayé d'arrêter un somnifère d'un coup, et qu'avez-vous ressenti les nuits suivantes ? »*\n  - *« Savez-vous comment aborder avec votre médecin l'envie de diminuer ou d'ajuster un traitement du sommeil ? »*"
            }
          ]
        },
        {
          "titre": "Séquence 5 : Construire un plan sommeil réaliste & repérer les causes cachées",
          "blocs": [
            {
              "type": "clinique",
              "label": "📚 FAIT CLINIQUE (Niveau soignant) *(Sources : `sommeil_hygiene_circadien.md > 2, 3` ; `exemple_sommeil_has.md > 2, 3`)*",
              "contenu": "- *Causes associées à ne pas manquer :* Une insomnie ou une fatigue matinale persistante peut masquer un **SAOS non dépisté**, des **douleurs chroniques**, un **trouble anxiodépressif**, un **travail posté / horaires décalés**, ou une **iatrogénie** (corticoïdes, certains antidépresseurs stimulants, diurétiques pris le soir). `⛔ [À vérifier selon protocole HDJ]`\n  - *Principe d'action ETP (`sommeil_hygiene_circadien.md > 3`) :* Privilégier **un ou deux ajustements progressifs et réalistes** (heure de lever, lumière du matin, coupure des écrans, décalage de la caféine, durée de sieste) plutôt qu'une liste d'interdits rigides génératrice d'anxiété de performance."
            },
            {
              "type": "chaine",
              "label": "🔗 CHAÎNE CAUSALE",
              "contenu": "1. `Vouloir tout changer d'un coup` ➔ pression de réussite ➔ échec rapide et culpabilité ➔ abandon.\n  2. `Choisir 1 petit levier réaliste sur 1 semaine` ➔ sentiment de maîtrise + observation concrète de son rythme ➔ amélioration progressive et durable."
            },
            {
              "type": "vulgarisation",
              "label": "💡 VULGARISATION ETP (Langage patient)",
              "contenu": "- « Améliorer son sommeil ne consiste pas à suivre 20 règles parfaites : il vaut mieux choisir **un seul petit geste réaliste** cette semaine (par exemple garder une heure de lever proche ou couper l'écran 30 minutes plus tôt) et observer ce que ça change. Et si vous êtes épuisé malgré des nuits longues (ronflements, pauses respiratoires, réveils en sursaut), il faut le signaler au médecin pour vérifier qu'il n'y a pas d'apnées du sommeil. »"
            },
            {
              "type": "relance",
              "label": "💬 RELANCE PARTICIPATIVE ETP",
              "contenu": "- *« Quel petit ajustement vous semble le plus réaliste dès cette semaine sans bouleverser tout votre quotidien ? »*\n  - *« Qui ou quoi peut vous aider à tenir ce repère dans votre semaine ? »*"
            }
          ]
        }
      ],
      "anglesMorts": "Signaler rapidement au médecin ou à l'équipe soignante en cas de :\n- **Somnolence diurne majeure, ronflements importants ou pauses respiratoires constatées** (suspicion de **SAOS** : contre-indication aux BZD/Z `RCP 4.3`) ;\n- **Comportements complexes du sommeil** (somnambulisme, conduite ou actes réalisés sans souvenir sous `Stilnox` ou `Imovane` ➔ arrêt médical impératif `RCP 4.3, 4.4`) ;\n- **Chutes nocturnes, confusion matinale ou somnolence au volant** (risque accru si sujet âgé, insuffisance hépatique ou délai < 8 h après `Stilnox`) ;\n- **Signes de sevrage après arrêt brutal d'une BZD/Z** (agitation intense, tremblements, hypersensibilité sensorielle, hallucinations, risque de convulsions `les_psychotropes_2022_0.pdf > p.60, 76`) ;\n- **Association BZD/Z + alcool ou opioïdes/TSO** (urgence vitale si somnolence profonde ou respiration ralentie ➔ **`15` / `112`**).",
      "audit": "- **Fichiers mobilisés :** `sommeil_hygiene_circadien.md`, `exemple_sommeil_has.md`, `medicaments_sommeil_bzd_melatonine.md`, `rcp_sommeil_circadin_stilnox_imovane.md`, `interactions_alcool_cannabis_psychotropes.md`, `les_psychotropes_2022_0.pdf`.\n- **Limites & marqueurs d'absence :** les 4 fiches sommeil locales sont actuellement au statut `À compléter` et certaines références primaires HAS/INSV (seuils quantitatifs de latence et d'architecture des cycles, posologies exactes des antihistaminiques H1) restent marquées `⛔ [ABSENT DU DOSSIER — À vérifier dans la source primaire]`.\n- **Critère de réfutabilité (Popper) :** si une durée de prescription, une posologie adaptée à l'âge/IH/IR, une contre-indication (`SAOS`, allergie au blé pour `Imovane`, `Circadin` et maladies auto-immunes) ou une recommandation HAS/INSV divergeait lors de votre relecture des sources primaires, la séquence correspondante devrait être corrigée avant passage en `ateliers/valides/`.\n- **Validation humaine requise avant Boucle 4 :** compléter et valider les fiches-sources sommeil avec les références exactes HAS / INSV / protocole HDJ avant de déplacer cet atelier vers `ateliers/valides/`.",
      "autresSections": [],
      "searchBlob": "# atelier etp (brouillon) — comprendre et préserver son sommeil\n\n- **statut :** brouillon (boucle 2 — basé sur des fiches-sources sommeil au statut `à compléter` ; relecture soignant requise avant passage en `ateliers/valides/`)\n- **public cible :** patients adultes en hdj ou suivi psychiatrique (séance de groupe 60 min ou module individuel)\n- **posture :** éducative, non culpabilisante, centrée sur l'autonomie, les repères circadiens et le bon usage des traitements du sommeil\n\n---\n\n## séquence 1 : les 2 moteurs du sommeil (pression de sommeil & horloge biologique)\n\n- **📚 [fait clinique]** *(sources : `sommeil_hygiene_circadien.md > 1, 2` ; `exemple_sommeil_has.md > 1, 2`)*\n  - *régulation physiologique :* l'alternance veille-sommeil repose sur deux processus complémentaires : la **pression homéostatique** (accumulation d'**adénosine** tout au long de l'éveil) et l'**horloge circadienne** (noyaux suprachiasmatiques et sécrétion de **mélatonine** freinée par la lumière). `⛔ [à vérifier dans la source has]`\n  - *paramètres individuels :* la durée optimale de sommeil varie d'une personne à l'autre ; seuils précis de latence et d'architecture des cycles `⛔ [absent du dossier — à vérifier dans la source primaire]`.\n  - *interactions mode de vie (`sommeil_hygiene_circadien.md > 2`) :* l'exposition tardive aux **écrans / lumière bleue** freine la sécrétion de mélatonine ; les **siestes longues ou tardives** font chuter la pression homéostatique du soir ; les **grasses matinées prolongées le week-end** entraînent un décalage de phase.\n- **🔗 [chaîne causale]**\n  1. `sieste longue ou tardive` ➔ vidange partielle de l'adénosine accumulée ➔ pression de sommeil insuffisante le soir ➔ difficultés d'endormissement.\n  2. `écrans / lumière vive le soir` ➔ freinage de la mélatonine ➔ signal de nuit retardé ➔ décalage de l'horloge biologique.\n  3. `heure de lever régulière + lumière du matin` ➔ synchronisation de l'horloge interne ➔ endormissement facilité le soir suivant.\n- **💡 [vulgarisation etp]** *(distincte du fait biologique)*\n  - « le sommeil fonctionne avec deux moteurs : la **jauge de fatigue** (qui se remplit toute la journée tant qu'on reste éveillé — une sieste trop longue ou trop tardive vide une partie de la jauge avant le coucher) et le **chef d'orchestre interne** (l'horloge biologique, qui se règle surtout sur la lumière du matin et la régularité de l'heure de lever). »\n- **💬 [relance participative etp]**\n  - *« à quel moment du soir sentez-vous vos premiers signaux de sommeil (bâillements, paupières lourdes), et que faites-vous habituellement à ce moment-là ? »*\n  - *« votre heure de lever varie-t-elle beaucoup entre la semaine et le week-end ? »*\n\n---\n\n## séquence 2 : corps, esprit & habitudes du soir (hyperéveil, caféine, alcool, pièges fréquents)\n\n- **📚 [fait clinique]** *(sources : `sommeil_hygiene_circadien.md > 1, 2` ; `interactions_alcool_cannabis_psychotropes.md > 1`)*\n  - *intrication corps-esprit / somatisation :* l'**hyperéveil cognitif ou émotionnel** (ruminations, anxiété de performance du sommeil) active l'axe corticotrope et le système sympathique, maintenant un état d'alerte incompatible avec l'endormissement (`sommeil_hygiene_circadien.md > 1`).\n  - *substances & alimentation (`sommeil_hygiene_circadien.md > 1`) :*\n    - **caféine :** antagoniste des récepteurs à l'adénosine (masque artificiellement la pression de sommeil).\n    - **alcool :** effet sédatif initial trompeur, puis **fragmentation de la deuxième moitié de nuit** (et aggravation des apnées/chutes `ansm 2025`, `interactions_alcool_cannabis_psychotropes.md > 1`).\n    - **repas copieux tardif :** élévation thermique post-prandiale et inconfort digestif. `⛔ [à vérifier dans la source has]`\n  - *conditionnement défavorable (`sommeil_hygiene_circadien.md > 2`) :* rester au lit éveillé pendant des heures associe progressivement le lit à l'éveil et à la frustration.\n- **🔗 [chaîne causale]**\n  1. `vouloir absolument dormir / ruminer au lit` ➔ activation du système sympathique (alerte) ➔ blocage de l'endormissement ➔ association « lit = frustration ».\n  2. `alcool le soir pour s'endormir` ➔ endormissement artificiel initial ➔ sommeil fragmenté en deuxième partie de nuit + fatigue matinale ➔ tentation d'augmenter les doses ou de prendre un excitant le matin.\n- **💡 [vulgarisation etp]**\n  - « le sommeil ne se commande pas par la force : plus on reste au lit en s'énervant de ne pas dormir, plus le cerveau associe le lit au stress plutôt qu'au repos. quant à l'alcool le soir, c'est un faux ami : il assomme au début, mais il casse la qualité de la deuxième moitié de nuit. »\n- **💬 [relance participative etp]**\n  - *« quand vous n'arrivez pas à dormir la nuit, que se passe-t-il dans votre tête et que faites-vous en général ? »*\n  - *« café, thé, sodas, écrans, alcool : quel facteur du soir pèse le plus sur vos nuits actuelles ? »*\n\n---\n\n## séquence 3 : médicaments du sommeil — hypnotiques (bzd / z), antihistaminiques h1 & mélatonine\n\n- **📚 [fait clinique]** *(sources : `medicaments_sommeil_bzd_melatonine.md > 1` ; `rcp_sommeil_circadin_stilnox_imovane.md > 1, 2` ; `les_psychotropes_2022_0.pdf > p.53-54, 59, 73-74`)*\n  - **bzd & apparentés z (`stilnox` / zolpidem, `imovane` / zopiclone) :** modulateurs allostériques positifs du récepteur gaba (ouverture du canal chlore ➔ baisse de l'excitabilité neuronale `p.53-54`). durée maximale de prescription : **28 jours / 4 semaines** (`p.73`, `rcp 4.2`). `stilnox` : ordonnance sécurisée, en toutes lettres, pas de chevauchement (`p.73`) ; posologie adulte 10 mg (**5 mg** si sujet âgé/fragilisé ou insuffisance hépatique, $t_{1/2}$ passant de 2,4 h à **~10 h si ih** `rcp 4.2, 5.2`). `imovane` : 7,5 mg (< 65 ans) ou **3,75 mg** (> 65 ans, ih ou ir `rcp 4.2`).\n  - **mélatonine (`circadin` 2 mg lp, ≥ 55 ans) :** agoniste des récepteurs de la mélatonine (rythme circadien `p.74`). **2 mg 1×/j, 1 à 2 h avant le coucher et après le repas** (aliments retardent $t_{max}$ de 0,75 h à 3 h `rcp 5.2`), jusqu'à 13 sem., **avaler entier sans écraser ni mâcher** (epp ~85 % `rcp 4.2, 5.2`).\n  - **antihistaminiques h1 (`atarax`, alimémazine, doxylamine) :** utilisés en insomnie (`p.74`), vigilance sur contre-indications anticholinergiques (glaucome, rétention urinaire) et prudence cardiaque (`p.74`). `⛔ [posologies exactes h1 : à vérifier dans le rcp]`\n  - **vigilance matinale & conduite :** toutes bzd/z sont classées **niveau 3 (ne pas conduire)** (`p.59`) ; sous `stilnox`, altération psychomotrice accrue si délai **< 8 h** avant une activité exigeant de la vigilance (`rcp 4.4`).\n- **🔗 [chaîne causale]**\n  1. `hypnotique gaba (stilnox/imovane/bzd)` ➔ baisse chimique de l'excitabilité neuronale ➔ endormissement à court terme, mais ne répare pas l'horloge biologique et expose à la somnolence résiduelle si délai < 8 h.\n  2. `circadin lp pris après le dîner, 1–2 h avant coucher et entier` ➔ libération prolongée respectée ➔ signal horaire physiologique pour l'horloge biologique.\n- **💡 [vulgarisation etp]**\n  - « un somnifère classique (type `stilnox`, `imovane` ou benzodiazépine) appuie temporairement sur la pédale de frein du cerveau : il aide à passer un cap court (maximum 4 semaines), mais il ne répare pas l'horloge du sommeil et peut laisser un \"brouillard\" le lendemain matin (attention à la conduite, surtout si moins de 8 h de sommeil). la mélatonine (`circadin`), elle, n'est pas un anesthésiant : c'est un **signal horaire** à prendre entier, après le repas, 1 à 2 h avant le coucher. »\n- **💬 [relance participative etp]**\n  - *« prenez-vous votre traitement du soir juste avant de vous allonger, ou parfois trop tôt / trop tard ? »*\n  - *« le matin, vous sentez-vous suffisamment alerte pour conduire ou travailler après une prise du soir ? »*\n\n---\n\n## séquence 4 : dépendance, effet rebond, sevrage progressif & associations à risque\n\n- **📚 [fait clinique]** *(sources : `medicaments_sommeil_bzd_melatonine.md > 2` ; `rcp_sommeil_circadin_stilnox_imovane.md > 2` ; `interactions_alcool_cannabis_psychotropes.md > 1, 2` ; `ansm 04/2025`)*\n  - **tolérance, dépendance & arrêt brutal (`les_psychotropes_2022_0.pdf > p.60, 69, 76`) :** une tolérance et une dépendance peuvent survenir **même à dose thérapeutique** (en particulier au-delà de 4 semaines). un **arrêt brutal** expose à un **rebond d'insomnie/d'anxiété** et à un syndrome de sevrage (hypersensibilité, hallucinations, convulsions) ➔ **diminution toujours progressive** avec le prescripteur.\n  - **synergie toxique dépressive respiratoire (`p.64`, `interactions_alcool_cannabis_psychotropes.md > 2`) :** l'association **bzd/z + alcool** et/ou **opioïdes / tso** (`subutex`, `méthadone`) ou autres dépresseurs du snc expose à une dépression respiratoire sévère, coma et décès.\n  - **terrains à risque (`p.63`, `rcp 4.3`) :** bzd/z **contre-indiqués** en cas de **syndrome d'apnées du sommeil (saos)**, insuffisance respiratoire sévère, insuffisance hépatique sévère, myasthénie, ou antécédent de comportements complexes du sommeil (`stilnox`/`imovane`). `imovane` ci si allergie au blé (`rcp 4.3`). `circadin` déconseillé si insuffisance hépatique ou maladie auto-immune (`rcp 4.2, 4.4`).\n- **🔗 [chaîne causale]**\n  1. `arrêt brutal d'une bzd ou d'un hypnotique z` ➔ déséquilibre brutal du système gaba ➔ « effet ressort » (rebond d'insomnie + anxiété + risque de sevrage grave) ➔ nécessité d'une décroissance progressive accompagnée.\n  2. `hypnotique + alcool / opioïdes` ➔ cumul de freins sur les centres respiratoires ➔ apnées nocturnes, chutes, coma.\n- **💡 [vulgarisation etp]**\n  - « si un somnifère est pris longtemps, le cerveau s'habitue à ce frein : si on retire le frein d'un seul coup, le cerveau repart brutalement dans l'autre sens — c'est l'**\"effet ressort\"** (insomnie encore plus forte qu'avant). c'est pour cela qu'on ne stoppe jamais seul et brutalement : on réduit par paliers avec le médecin. et on ne mélange jamais somnifère et alcool, qui additionnent leurs freins sur la respiration. »\n- **💬 [relance participative etp]**\n  - *« avez-vous déjà essayé d'arrêter un somnifère d'un coup, et qu'avez-vous ressenti les nuits suivantes ? »*\n  - *« savez-vous comment aborder avec votre médecin l'envie de diminuer ou d'ajuster un traitement du sommeil ? »*\n\n---\n\n## séquence 5 : construire un plan sommeil réaliste & repérer les causes cachées\n\n- **📚 [fait clinique]** *(sources : `sommeil_hygiene_circadien.md > 2, 3` ; `exemple_sommeil_has.md > 2, 3`)*\n  - *causes associées à ne pas manquer :* une insomnie ou une fatigue matinale persistante peut masquer un **saos non dépisté**, des **douleurs chroniques**, un **trouble anxiodépressif**, un **travail posté / horaires décalés**, ou une **iatrogénie** (corticoïdes, certains antidépresseurs stimulants, diurétiques pris le soir). `⛔ [à vérifier selon protocole hdj]`\n  - *principe d'action etp (`sommeil_hygiene_circadien.md > 3`) :* privilégier **un ou deux ajustements progressifs et réalistes** (heure de lever, lumière du matin, coupure des écrans, décalage de la caféine, durée de sieste) plutôt qu'une liste d'interdits rigides génératrice d'anxiété de performance.\n- **🔗 [chaîne causale]**\n  1. `vouloir tout changer d'un coup` ➔ pression de réussite ➔ échec rapide et culpabilité ➔ abandon.\n  2. `choisir 1 petit levier réaliste sur 1 semaine` ➔ sentiment de maîtrise + observation concrète de son rythme ➔ amélioration progressive et durable.\n- **💡 [vulgarisation etp]**\n  - « améliorer son sommeil ne consiste pas à suivre 20 règles parfaites : il vaut mieux choisir **un seul petit geste réaliste** cette semaine (par exemple garder une heure de lever proche ou couper l'écran 30 minutes plus tôt) et observer ce que ça change. et si vous êtes épuisé malgré des nuits longues (ronflements, pauses respiratoires, réveils en sursaut), il faut le signaler au médecin pour vérifier qu'il n'y a pas d'apnées du sommeil. »\n- **💬 [relance participative etp]**\n  - *« quel petit ajustement vous semble le plus réaliste dès cette semaine sans bouleverser tout votre quotidien ? »*\n  - *« qui ou quoi peut vous aider à tenir ce repère dans votre semaine ? »*\n\n---\n\n## ⚠️ [angles morts / omissions] & drapeaux rouges sommeil\nsignaler rapidement au médecin ou à l'équipe soignante en cas de :\n- **somnolence diurne majeure, ronflements importants ou pauses respiratoires constatées** (suspicion de **saos** : contre-indication aux bzd/z `rcp 4.3`) ;\n- **comportements complexes du sommeil** (somnambulisme, conduite ou actes réalisés sans souvenir sous `stilnox` ou `imovane` ➔ arrêt médical impératif `rcp 4.3, 4.4`) ;\n- **chutes nocturnes, confusion matinale ou somnolence au volant** (risque accru si sujet âgé, insuffisance hépatique ou délai < 8 h après `stilnox`) ;\n- **signes de sevrage après arrêt brutal d'une bzd/z** (agitation intense, tremblements, hypersensibilité sensorielle, hallucinations, risque de convulsions `les_psychotropes_2022_0.pdf > p.60, 76`) ;\n- **association bzd/z + alcool ou opioïdes/tso** (urgence vitale si somnolence profonde ou respiration ralentie ➔ **`15` / `112`**).\n\n---\n\n## 🔍 [audit]\n- **fichiers mobilisés :** `sommeil_hygiene_circadien.md`, `exemple_sommeil_has.md`, `medicaments_sommeil_bzd_melatonine.md`, `rcp_sommeil_circadin_stilnox_imovane.md`, `interactions_alcool_cannabis_psychotropes.md`, `les_psychotropes_2022_0.pdf`.\n- **limites & marqueurs d'absence :** les 4 fiches sommeil locales sont actuellement au statut `à compléter` et certaines références primaires has/insv (seuils quantitatifs de latence et d'architecture des cycles, posologies exactes des antihistaminiques h1) restent marquées `⛔ [absent du dossier — à vérifier dans la source primaire]`.\n- **critère de réfutabilité (popper) :** si une durée de prescription, une posologie adaptée à l'âge/ih/ir, une contre-indication (`saos`, allergie au blé pour `imovane`, `circadin` et maladies auto-immunes) ou une recommandation has/insv divergeait lors de votre relecture des sources primaires, la séquence correspondante devrait être corrigée avant passage en `ateliers/valides/`.\n- **validation humaine requise avant boucle 4 :** compléter et valider les fiches-sources sommeil avec les références exactes has / insv / protocole hdj avant de déplacer cet atelier vers `ateliers/valides/`.\n"
    }
  ],
  "fiches": [
    {
      "id": "exemple_sommeil_has",
      "fichier": "docs/fiches_sources/exemple_sommeil_has.md",
      "titre": "Hygiène du sommeil & rythme circadien (Exemple)",
      "categorie": "Sommeil",
      "famille": "Sommeil & Hypnotiques",
      "sources": "`[À compléter avec référence exacte HAS / INSV / protocole HDJ]`",
      "dateVerif": "`[À compléter : AAAA-MM-JJ]`",
      "statutRaw": "À compléter (exemple de structure — données à valider par soignant)",
      "estValide": false,
      "contientAlerte": true,
      "molecules": [
        "[À compléter : AAAA-MM-JJ]",
        "[À vérifier dans la source HAS]",
        "[À vérifier selon protocole HDJ]"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés uniquement)",
          "contenu": "- **Mécanisme / Régulation :** Alternance veille-sommeil régulée par deux processus principaux : la pression homéostatique de sommeil (accumulation d'adénosine au fil de l'éveil) et l'horloge circadienne (noyaux suprachiasmatiques, sécrétion de mélatonine inhibée par la lumière). `[À vérifier dans la source HAS]`\n- **Paramètres quantitatifs / Seuils :** Durée optimale variable selon les individus ; latence et architecture des cycles `[À vérifier dans la source primaire selon le profil patient]`.\n- **Facteurs nutritionnels & substances :** Caféine (antagoniste des récepteurs à l'adénosine), alcool (effet sédatif initial puis fragmentation de la deuxième moitié de nuit), repas copieux tardif (élévation thermique post-prandiale et inconfort digestif). `[À vérifier dans la source HAS]`\n- **Intrication corps-esprit / somatisation :** L'hyperéveil cognitif ou émotionnel (anxiété de performance du sommeil, ruminations) active l'axe corticotrope et le système sympathique, maintenant un état d'alerte incompatible avec l'endormissement."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Terrains particuliers :** Troubles anxiodépressifs, douleurs chroniques, apnées du sommeil non dépistées (SAOS), travail posté, iatrogénie (corticoïdes, certains antidépresseurs, bêtabloquants, diurétiques le soir). `[À vérifier selon protocole HDJ]`\n- **Interactions mode de vie :** Exposition aux écrans / lumière bleue en soirée (freinage mélatoninergique) ; siestes longues ou tardives (diminution de la pression homéostatique le soir).\n- **Erreurs fréquentes patients :** Rester au lit éveillé pendant des heures (association lit = frustration/éveil), compenser par une grasse matinée prolongée le week-end (décalage de phase), automédication par sédatifs ou alcool."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées (distinctes du fait biologique) :**\n  - *Pression de sommeil :* comme une « jauge de fatigue » qui se remplit tout au long de la journée ; une sieste trop longue ou tardive vide une partie de la jauge avant l'heure du coucher.\n  - *Horloge biologique :* comme un chef d'orchestre qui se règle surtout sur deux signaux : la lumière du matin et la régularité de l'heure de lever.\n- **Questions de relance participative :**\n  - *« À quel moment de la soirée sentez-vous les premiers signaux de fatigue, et que faites-vous habituellement à ce moment-là ? »*\n  - *« Qu'est-ce qui, dans votre quotidien actuel, vous semble le plus réaliste à ajuster en premier sans bouleverser toute votre routine ? »*"
        }
      ],
      "searchBlob": "# fiche-source : hygiène du sommeil & rythme circadien (exemple)\n- **catégorie :** sommeil\n- **sources primaires :** `[à compléter avec référence exacte has / insv / protocole hdj]`\n- **date de vérification humaine :** `[à compléter : aaaa-mm-jj]`\n- **statut :** à compléter (exemple de structure — données à valider par soignant)\n\n## 1. données cliniques clés (faits vérifiés uniquement)\n- **mécanisme / régulation :** alternance veille-sommeil régulée par deux processus principaux : la pression homéostatique de sommeil (accumulation d'adénosine au fil de l'éveil) et l'horloge circadienne (noyaux suprachiasmatiques, sécrétion de mélatonine inhibée par la lumière). `[à vérifier dans la source has]`\n- **paramètres quantitatifs / seuils :** durée optimale variable selon les individus ; latence et architecture des cycles `[à vérifier dans la source primaire selon le profil patient]`.\n- **facteurs nutritionnels & substances :** caféine (antagoniste des récepteurs à l'adénosine), alcool (effet sédatif initial puis fragmentation de la deuxième moitié de nuit), repas copieux tardif (élévation thermique post-prandiale et inconfort digestif). `[à vérifier dans la source has]`\n- **intrication corps-esprit / somatisation :** l'hyperéveil cognitif ou émotionnel (anxiété de performance du sommeil, ruminations) active l'axe corticotrope et le système sympathique, maintenant un état d'alerte incompatible avec l'endormissement.\n\n## 2. points de vigilance & angles morts\n- **terrains particuliers :** troubles anxiodépressifs, douleurs chroniques, apnées du sommeil non dépistées (saos), travail posté, iatrogénie (corticoïdes, certains antidépresseurs, bêtabloquants, diurétiques le soir). `[à vérifier selon protocole hdj]`\n- **interactions mode de vie :** exposition aux écrans / lumière bleue en soirée (freinage mélatoninergique) ; siestes longues ou tardives (diminution de la pression homéostatique le soir).\n- **erreurs fréquentes patients :** rester au lit éveillé pendant des heures (association lit = frustration/éveil), compenser par une grasse matinée prolongée le week-end (décalage de phase), automédication par sédatifs ou alcool.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées (distinctes du fait biologique) :**\n  - *pression de sommeil :* comme une « jauge de fatigue » qui se remplit tout au long de la journée ; une sieste trop longue ou tardive vide une partie de la jauge avant l'heure du coucher.\n  - *horloge biologique :* comme un chef d'orchestre qui se règle surtout sur deux signaux : la lumière du matin et la régularité de l'heure de lever.\n- **questions de relance participative :**\n  - *« à quel moment de la soirée sentez-vous les premiers signaux de fatigue, et que faites-vous habituellement à ce moment-là ? »*\n  - *« qu'est-ce qui, dans votre quotidien actuel, vous semble le plus réaliste à ajuster en premier sans bouleverser toute votre routine ? »*\n"
    },
    {
      "id": "interactions_alcool_cannabis_psychotropes",
      "fichier": "docs/fiches_sources/interactions_alcool_cannabis_psychotropes.md",
      "titre": "Interactions Alcool, Cannabis / CBD & Psychotropes",
      "categorie": "Pharmacologie / Interactions toxiques en psychiatrie",
      "famille": "Interactions & Addictologie",
      "sources": "RCP BDPM/EMA (28 spécialités extraites) ; ANSM Bon usage BZD (04/2025) ; ANSM Thésaurus interactions (2026) ; VIDAL / Réseau PIC / OMéDIT Pays de la Loire (CBD, 03/2025)",
      "dateVerif": "2026-12-31",
      "statutRaw": "Validé par soignant (sources primaires BDPM/ANSM/VIDAL)",
      "estValide": true,
      "contientAlerte": false,
      "molecules": [
        "Xanax",
        "Seresta",
        "Lexomil",
        "Temesta",
        "Stilnox",
        "Imovane",
        "Atarax",
        "Xeroquel"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (mécanismes vérifiés)",
          "contenu": "- **Alcool (synergie pharmacodynamique SNC) :** Potentialise la dépression du SNC avec **BZD/Z** (`Xanax`, `Seresta`, `Lexomil`, `Temesta`, `Stilnox`, `Imovane`), **antihistaminiques H1** (`Atarax`), **antipsychotiques** (`Xeroquel`, `Zyprexa`, `Risperdal`, `Haldol`, `Leponex`, `Xeplion`, `Abilify`), **TSO** (`Subutex`, `Méthadone`), **antidépresseurs sédatifs** (`Norset`).\n- **Alcool & cas critiques RCP :** `Effexor LP` (surdosages mortels impliquent majoritairement l'alcool `RCP 4.4/4.5`) ; `Ritaline LP` (forte dose alcool = passage en libération immédiate `RCP 4.5`) ; `BZD` (masque/aggrave la dépression, chutes, apnées `ANSM 2025`).\n- **Cannabis fumé / Tabac (induction CYP1A2) :** Les hydrocarbures de la combustion (tabac/joints) **induisent le CYP1A2** ➔ accélèrent l'élimination de `Leponex` (clozapine) et `Zyprexa` (olanzapine : T1/2 30,4 h vs 38,6 h). **Arrêt brutal du tabac/joints = baisse CYP1A2 ➔ surdosage toxique.**\n- **CBD (cannabidiol — inhibition CYP) :** Inhibiteur puissant **CYP2B6, CYP2C19, CYP3A4** (`VIDAL 2025`, `ANSM`) ➔ risque d'accumulation/toxicité avec **clozapine**, **méthadone** (mention explicite `RCP 4.5 Méthadone`), **lithium**, **valproate/lamotrigine**, **BZD**, **antidépresseurs**, **antipsychotiques**."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Poly-intoxication BZD + Alcool + Opioïdes/TSO :** Synergie dépressive respiratoire ➔ coma, décès (`RCP Subutex/Méthadone/BZD`).\n- **Le piège du \"CBD sans ordonnance\" :** Perçu comme naturel et inoffensif par les patients, il bloque les enzymes du foie (CYP3A4/2C19/2B6) et peut faire monter les taux sanguins de méthadone, clozapine ou antidépresseurs.\n- **Sevrage alcoolique brutal sous thymorégulateurs/antipsychotiques :** Déshydratation/vomissements ➔ risque de **surdosage au lithium** (`Téralithe` : rétention rénale si perte d'eau/sodium)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Alcool + BZD :** « L'alcool et les anxiolytiques appuient sur la même pédale de frein du cerveau : ensemble, le freinage peut bloquer la respiration et le réveil. »\n- **Tabac/Cannabis + Foie :** « La fumée accélère le \"ménage\" du foie (CYP1A2) ; le CBD, lui, le ralentit (CYP3A4/2C19). Changer brutalement sa consommation change la dose réelle du médicament dans le sang. »\n- **Questions participatives :** *« Si vous prenez du CBD ou réduisez le tabac/cannabis, savez-vous pourquoi il faut prévenir l'équipe avant de modifier vos habitudes ? »*"
        }
      ],
      "searchBlob": "# fiche-source : interactions alcool, cannabis / cbd & psychotropes\n- **catégorie :** pharmacologie / interactions toxiques en psychiatrie\n- **sources primaires :** rcp bdpm/ema (28 spécialités extraites) ; ansm bon usage bzd (04/2025) ; ansm thésaurus interactions (2026) ; vidal / réseau pic / omédit pays de la loire (cbd, 03/2025)\n- **date de vérification humaine :** 2026-12-31\n- **statut :** validé par soignant (sources primaires bdpm/ansm/vidal)\n\n## 1. données cliniques clés (mécanismes vérifiés)\n- **alcool (synergie pharmacodynamique snc) :** potentialise la dépression du snc avec **bzd/z** (`xanax`, `seresta`, `lexomil`, `temesta`, `stilnox`, `imovane`), **antihistaminiques h1** (`atarax`), **antipsychotiques** (`xeroquel`, `zyprexa`, `risperdal`, `haldol`, `leponex`, `xeplion`, `abilify`), **tso** (`subutex`, `méthadone`), **antidépresseurs sédatifs** (`norset`).\n- **alcool & cas critiques rcp :** `effexor lp` (surdosages mortels impliquent majoritairement l'alcool `rcp 4.4/4.5`) ; `ritaline lp` (forte dose alcool = passage en libération immédiate `rcp 4.5`) ; `bzd` (masque/aggrave la dépression, chutes, apnées `ansm 2025`).\n- **cannabis fumé / tabac (induction cyp1a2) :** les hydrocarbures de la combustion (tabac/joints) **induisent le cyp1a2** ➔ accélèrent l'élimination de `leponex` (clozapine) et `zyprexa` (olanzapine : t1/2 30,4 h vs 38,6 h). **arrêt brutal du tabac/joints = baisse cyp1a2 ➔ surdosage toxique.**\n- **cbd (cannabidiol — inhibition cyp) :** inhibiteur puissant **cyp2b6, cyp2c19, cyp3a4** (`vidal 2025`, `ansm`) ➔ risque d'accumulation/toxicité avec **clozapine**, **méthadone** (mention explicite `rcp 4.5 méthadone`), **lithium**, **valproate/lamotrigine**, **bzd**, **antidépresseurs**, **antipsychotiques**.\n\n## 2. points de vigilance & angles morts\n- **poly-intoxication bzd + alcool + opioïdes/tso :** synergie dépressive respiratoire ➔ coma, décès (`rcp subutex/méthadone/bzd`).\n- **le piège du \"cbd sans ordonnance\" :** perçu comme naturel et inoffensif par les patients, il bloque les enzymes du foie (cyp3a4/2c19/2b6) et peut faire monter les taux sanguins de méthadone, clozapine ou antidépresseurs.\n- **sevrage alcoolique brutal sous thymorégulateurs/antipsychotiques :** déshydratation/vomissements ➔ risque de **surdosage au lithium** (`téralithe` : rétention rénale si perte d'eau/sodium).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **alcool + bzd :** « l'alcool et les anxiolytiques appuient sur la même pédale de frein du cerveau : ensemble, le freinage peut bloquer la respiration et le réveil. »\n- **tabac/cannabis + foie :** « la fumée accélère le \"ménage\" du foie (cyp1a2) ; le cbd, lui, le ralentit (cyp3a4/2c19). changer brutalement sa consommation change la dose réelle du médicament dans le sang. »\n- **questions participatives :** *« si vous prenez du cbd ou réduisez le tabac/cannabis, savez-vous pourquoi il faut prévenir l'équipe avant de modifier vos habitudes ? »*\n"
    },
    {
      "id": "medicaments_observance_iatrogenie",
      "fichier": "docs/fiches_sources/medicaments_observance_iatrogenie.md",
      "titre": "Pharmacocinétique, ADME & observance (ETP)",
      "categorie": "Pharmacologie",
      "famille": "Pharmacologie & Bases ETP",
      "sources": "`pharmacocinetique_3.pdf` (Dr Z. Djerada, 2021) ; `Pharmacodynamie.pdf` (E. Rochais, IFSI CHU Nantes)",
      "dateVerif": "`[AAAA-MM-JJ — à valider après relecture]`",
      "statutRaw": "À compléter (bases PK/PD sourcées ; données par molécule à vérifier dans le RCP)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "(",
        "PMID 11907485",
        "PMC3856649",
        "Dépakote",
        "PMID 33835518",
        "40133756",
        "Risperdal",
        "Xeroquel LP"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés dans les sources)",
          "contenu": "- **Absorption & Premier Passage (EPP) :** Perte de médicament avant la circulation générale dès le 1er contact avec l'organe de biotransformation (`pharmacocinetique_3.pdf > p.23`). Maximal par voie orale ; **réduit par voie sublinguale** (accès direct veine cave supérieure, pas d'EPP : `p.24`).\n- **Distribution sanguine & Albumine :** Équilibre dynamique `[médicament libre] + [Protéine] ⇄ [Médicament-Protéine]` (`p.28`). La **forme libre** est diffusible, biotransformable, éliminable et **supporte l'effet pharmacologique** ; la **forme liée** (albumine, α1-glycoprotéine acide, etc. `p.29`) est non diffusible et libérée progressivement (`p.30`).\n- **Métabolisme & Élimination :** Rôle clé des CYP450 et interactions médicamenteuses (`p.42-44`) ; élimination rénale et/ou hépatique (`p.47-57`). **Demi-vie ($T_{1/2}$)** : délai pour diminuer les concentrations de moitié ; **97 % éliminés au bout de 5 demi-vies**, 99 % au bout de 7 (`p.66-67`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Terrains particuliers :** Âges extrêmes et maladies rénales si élimination rénale prépondérante (`pharmacocinetique_3.pdf > p.57`).\n- **Piège classique sur l'albumine / liaison protéique (vérifié HAS 2021, Pharmacomédicale CNPM, Benet & Hoener 2002 `PMID 11907485`, `PMC3856649`) :**\n  - Sauter des repas ou manger peu quelques jours **ne fait pas baisser l'albumine** (HAS Dénutrition 2007/2021 : carence d'apport isolée ➔ albuminémie souvent normale ; hypoalbuminémie ≤ 30 g/L = dénutrition sévère durable, syndrome inflammatoire ou insuffisance hépatique).\n  - Pour la majorité des médicaments **oraux**, une hypoalbuminémie augmente transitoirement la fraction libre mais accélère en parallèle son élimination ➔ **la concentration libre active à l'équilibre reste généralement inchangée** (seul le taux total mesuré baisse).\n  - **Exceptions cliniques réelles en psychiatrie :** **valproate (`Dépakote`)** (liaison saturable ~90 % ➔ risque démontré de neurotoxicité en hypoalbuminémie ≤ 30 g/L malgré un taux total faussement rassurant, `PMID 33835518`, `40133756` ; défixation par aspirine `BDPM`) et **insuffisance hépatique associée** (baisse concomitante de la clairance, ex. `Risperdal` +37 % fraction libre si IH `RCP 5.2`).\n- **Interactions & Observance :** Inhibiteurs/inducteurs CYP450 (`p.42-44`), écrasement de formes LP matricielles (`Xeroquel LP`, `Effexor LP`, `Circadin LP`), confusion voie sublinguale vraie vs comprimé orodispersible avalé avec la salive.\n- **Intrication corps-esprit :** Vécu des effets indésirables (`Pharmacodynamie.pdf > p.5, 51-55`) et croyances sur le traitement influençant l'observance."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées (distinctes du fait biologique) :**\n  - *Voie orale vs sublinguale :* avaler passe d'abord par le « filtre » du foie (EPP) ; sous la langue (voie sublinguale vraie, distincte d'un comprimé orodispersible avalé) prend un raccourci direct vers le sang (`p.24`).\n  - *Forme libre vs liée (albumine) :* les protéines sont des « transporteurs / réserve » ; seule la part libre agit et s'élimine (`p.30`). **Ne jamais dire qu'un repas sauté fait baisser l'albumine.**\n- **Questions de relance :** *« Avez-vous déjà remarqué un délai différent selon la façon de prendre un médicament, ou des difficultés liées à vos horaires/repas ? »*"
        }
      ],
      "searchBlob": "# fiche-source : pharmacocinétique, adme & observance (etp)\n- **catégorie :** pharmacologie\n- **sources primaires :** `pharmacocinetique_3.pdf` (dr z. djerada, 2021) ; `pharmacodynamie.pdf` (e. rochais, ifsi chu nantes)\n- **date de vérification humaine :** `[aaaa-mm-jj — à valider après relecture]`\n- **statut :** à compléter (bases pk/pd sourcées ; données par molécule à vérifier dans le rcp)\n\n## 1. données cliniques clés (faits vérifiés dans les sources)\n- **absorption & premier passage (epp) :** perte de médicament avant la circulation générale dès le 1er contact avec l'organe de biotransformation (`pharmacocinetique_3.pdf > p.23`). maximal par voie orale ; **réduit par voie sublinguale** (accès direct veine cave supérieure, pas d'epp : `p.24`).\n- **distribution sanguine & albumine :** équilibre dynamique `[médicament libre] + [protéine] ⇄ [médicament-protéine]` (`p.28`). la **forme libre** est diffusible, biotransformable, éliminable et **supporte l'effet pharmacologique** ; la **forme liée** (albumine, α1-glycoprotéine acide, etc. `p.29`) est non diffusible et libérée progressivement (`p.30`).\n- **métabolisme & élimination :** rôle clé des cyp450 et interactions médicamenteuses (`p.42-44`) ; élimination rénale et/ou hépatique (`p.47-57`). **demi-vie ($t_{1/2}$)** : délai pour diminuer les concentrations de moitié ; **97 % éliminés au bout de 5 demi-vies**, 99 % au bout de 7 (`p.66-67`).\n\n## 2. points de vigilance & angles morts\n- **terrains particuliers :** âges extrêmes et maladies rénales si élimination rénale prépondérante (`pharmacocinetique_3.pdf > p.57`).\n- **piège classique sur l'albumine / liaison protéique (vérifié has 2021, pharmacomédicale cnpm, benet & hoener 2002 `pmid 11907485`, `pmc3856649`) :**\n  - sauter des repas ou manger peu quelques jours **ne fait pas baisser l'albumine** (has dénutrition 2007/2021 : carence d'apport isolée ➔ albuminémie souvent normale ; hypoalbuminémie ≤ 30 g/l = dénutrition sévère durable, syndrome inflammatoire ou insuffisance hépatique).\n  - pour la majorité des médicaments **oraux**, une hypoalbuminémie augmente transitoirement la fraction libre mais accélère en parallèle son élimination ➔ **la concentration libre active à l'équilibre reste généralement inchangée** (seul le taux total mesuré baisse).\n  - **exceptions cliniques réelles en psychiatrie :** **valproate (`dépakote`)** (liaison saturable ~90 % ➔ risque démontré de neurotoxicité en hypoalbuminémie ≤ 30 g/l malgré un taux total faussement rassurant, `pmid 33835518`, `40133756` ; défixation par aspirine `bdpm`) et **insuffisance hépatique associée** (baisse concomitante de la clairance, ex. `risperdal` +37 % fraction libre si ih `rcp 5.2`).\n- **interactions & observance :** inhibiteurs/inducteurs cyp450 (`p.42-44`), écrasement de formes lp matricielles (`xeroquel lp`, `effexor lp`, `circadin lp`), confusion voie sublinguale vraie vs comprimé orodispersible avalé avec la salive.\n- **intrication corps-esprit :** vécu des effets indésirables (`pharmacodynamie.pdf > p.5, 51-55`) et croyances sur le traitement influençant l'observance.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées (distinctes du fait biologique) :**\n  - *voie orale vs sublinguale :* avaler passe d'abord par le « filtre » du foie (epp) ; sous la langue (voie sublinguale vraie, distincte d'un comprimé orodispersible avalé) prend un raccourci direct vers le sang (`p.24`).\n  - *forme libre vs liée (albumine) :* les protéines sont des « transporteurs / réserve » ; seule la part libre agit et s'élimine (`p.30`). **ne jamais dire qu'un repas sauté fait baisser l'albumine.**\n- **questions de relance :** *« avez-vous déjà remarqué un délai différent selon la façon de prendre un médicament, ou des difficultés liées à vos horaires/repas ? »*\n"
    },
    {
      "id": "medicaments_sommeil_bzd_melatonine",
      "fichier": "docs/fiches_sources/medicaments_sommeil_bzd_melatonine.md",
      "titre": "Psychotropes du sommeil & Anxiolytiques (BZD, Z, H1, Mélatonine)",
      "categorie": "Psychiatrie / Sommeil",
      "famille": "Anxiolytiques",
      "sources": "`les_psychotropes_2022_0.pdf` (A. Batista) ; `20260626-psychotropes-version-consolidee-corrigee-16-02-2026.pdf` (ANSM 2026)",
      "dateVerif": "`[AAAA-MM-JJ — à valider avec RCP]`",
      "statutRaw": "À compléter (bases cours sourcées ; posologies exactes à vérifier dans les RCP)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés dans les sources)",
          "contenu": "- **BZD (Mécanisme & PK) :** Modulateurs allostériques positifs du récepteur GABA (ouverture canal Chlore ➔ baisse excitabilité neuronale) (`les_psychotropes_2022_0.pdf > p.53-54`). Absorption orale rapide (~1h sauf oxazépam/prazépam, 70–90 %), métabolisation hépatique +++, élimination urinaire (`p.58`).\n- **Hypnotiques & Réglementation :** BZD hypnotiques et apparentés Z (zolpidem, zopiclone) : **28 jours max** (`p.73`) ; **zolpidem** : ordonnance sécurisée, en toutes lettres, pas de chevauchement (`p.73`). Liste classée ANSM (`20260626-psychotropes...pdf > p.1-11`).\n- **Autres traitements insomnie :** Antihistaminiques H1 (alimémazine, doxylamine, hydroxyzine) ; **Mélatonine** (Circadin® : agoniste des récepteurs de la mélatonine, rythme circadien) (`p.74`). `⛔ [Posologies exactes : à vérifier dans le RCP]`"
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Contre-indications BZD :** Insuffisance hépatique sévère, insuffisance respiratoire sévère, **SAOS**, myasthénie (`p.63`). **H1 :** glaucome, troubles urétroprostatiques à risque de rétention, prudence cardiaque (`p.74`).\n- **Interactions & Conduite :** Toutes BZD = **niveau 3 (ne pas conduire)** (`p.59`). Alcool déconseillé et autres dépresseurs SNC (opioïdes, buprénorphine, neuroleptiques, H1 sédatifs) ➔ risque de dépression respiratoire (`p.64`).\n- **Dépendance / Sevrage & IDE :** Tolérance et dépendance même à dose thérapeutique ; arrêt brutal = rebond/sevrage (convulsions, hallucinations, hypersensibilité) ➔ **interruption progressive** (`p.60, 69, 76`)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** BZD = « frein » temporaire sur l'excitabilité (GABA) qui crée un « effet ressort » si arrêté d'un coup ; Mélatonine = « signal horaire » du rythme circadien.\n- **Questions de relance :** *« Qu'avez-vous observé le matin sur votre vigilance (conduite, travail) ? »* / *« Savez-vous pourquoi un arrêt progressif avec le médecin évite l'effet rebond ? »*"
        }
      ],
      "searchBlob": "# fiche-source : psychotropes du sommeil & anxiolytiques (bzd, z, h1, mélatonine)\n- **catégorie :** psychiatrie / sommeil\n- **sources primaires :** `les_psychotropes_2022_0.pdf` (a. batista) ; `20260626-psychotropes-version-consolidee-corrigee-16-02-2026.pdf` (ansm 2026)\n- **date de vérification humaine :** `[aaaa-mm-jj — à valider avec rcp]`\n- **statut :** à compléter (bases cours sourcées ; posologies exactes à vérifier dans les rcp)\n\n## 1. données cliniques clés (faits vérifiés dans les sources)\n- **bzd (mécanisme & pk) :** modulateurs allostériques positifs du récepteur gaba (ouverture canal chlore ➔ baisse excitabilité neuronale) (`les_psychotropes_2022_0.pdf > p.53-54`). absorption orale rapide (~1h sauf oxazépam/prazépam, 70–90 %), métabolisation hépatique +++, élimination urinaire (`p.58`).\n- **hypnotiques & réglementation :** bzd hypnotiques et apparentés z (zolpidem, zopiclone) : **28 jours max** (`p.73`) ; **zolpidem** : ordonnance sécurisée, en toutes lettres, pas de chevauchement (`p.73`). liste classée ansm (`20260626-psychotropes...pdf > p.1-11`).\n- **autres traitements insomnie :** antihistaminiques h1 (alimémazine, doxylamine, hydroxyzine) ; **mélatonine** (circadin® : agoniste des récepteurs de la mélatonine, rythme circadien) (`p.74`). `⛔ [posologies exactes : à vérifier dans le rcp]`\n\n## 2. points de vigilance & angles morts\n- **contre-indications bzd :** insuffisance hépatique sévère, insuffisance respiratoire sévère, **saos**, myasthénie (`p.63`). **h1 :** glaucome, troubles urétroprostatiques à risque de rétention, prudence cardiaque (`p.74`).\n- **interactions & conduite :** toutes bzd = **niveau 3 (ne pas conduire)** (`p.59`). alcool déconseillé et autres dépresseurs snc (opioïdes, buprénorphine, neuroleptiques, h1 sédatifs) ➔ risque de dépression respiratoire (`p.64`).\n- **dépendance / sevrage & ide :** tolérance et dépendance même à dose thérapeutique ; arrêt brutal = rebond/sevrage (convulsions, hallucinations, hypersensibilité) ➔ **interruption progressive** (`p.60, 69, 76`).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** bzd = « frein » temporaire sur l'excitabilité (gaba) qui crée un « effet ressort » si arrêté d'un coup ; mélatonine = « signal horaire » du rythme circadien.\n- **questions de relance :** *« qu'avez-vous observé le matin sur votre vigilance (conduite, travail) ? »* / *« savez-vous pourquoi un arrêt progressif avec le médecin évite l'effet rebond ? »*\n"
    },
    {
      "id": "pharmacodynamie_bases_etp",
      "fichier": "docs/fiches_sources/pharmacodynamie_bases_etp.md",
      "titre": "Pharmacodynamie, effets & dépendance (ETP)",
      "categorie": "Pharmacologie",
      "famille": "Pharmacologie & Bases ETP",
      "sources": "`Pharmacodynamie.pdf` (E. Rochais, IFSI 1ère année, CHU Nantes)",
      "dateVerif": "`[AAAA-MM-JJ — à valider après relecture]`",
      "statutRaw": "À compléter (bases PD sourcées ; données par molécule à vérifier dans le RCP)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés dans les sources)",
          "contenu": "- **Effet pharmacologique vs thérapeutique :** L'effet pharmacologique est la conséquence biologique du médicament ; l'effet thérapeutique est l'amélioration de l'état de santé, par opposition à l'effet indésirable (`Pharmacodynamie.pdf > p.5`).\n- **Récepteurs & Agonisme / Antagonisme :** Liaison Ligand-Récepteur de type « clé-serrure » (`p.25-26`). **Agoniste** : active le récepteur et reproduit un effet ; **Antagoniste** : bloque le récepteur et empêche l'effet (`p.27-32`).\n- **Tolérance & Pharmacodépendance :** Mécanismes de dépendance, tolérance et sevrage abordés (`p.58-59`), ainsi que la pharmacovigilance ANSM pour le signalement des effets indésirables (`p.51-57`).\n- **Interactions pharmacodynamiques :** Synergie (addition/potentialisation d'effets) ou antagonisme entre médicaments (`p.65-72`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Variabilité individuelle :** Réponse variable selon le patient et le polymorphisme génétique (`Pharmacodynamie.pdf > p.61-63`).\n- **Cumul d'effets (synergie) :** Association de molécules à effets similaires (ex. dépresseurs du SNC, sédatifs) majorant les effets indésirables (`p.70-71` ; `⛔ [Molécules sommeil : à vérifier dans les RCP]`).\n- **Intrication corps-esprit :** Peur des effets indésirables ou de la dépendance influençant l'adhésion et le ressenti corporel."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées (distinctes du fait biologique) :**\n  - *Clé-serrure (`p.26`) :* un agoniste est une clé qui ouvre la porte (déclenche l'effet) ; un antagoniste occupe la serrure sans l'ouvrir (bloque l'effet).\n  - *DCI vs Princeps (`p.6`) :* la DCI est le « vrai nom » de la molécule active, utile pour éviter les doublons entre boîtes de marques différentes.\n- **Questions de relance :** *« Savez-vous repérer la DCI sur vos boîtes pour éviter de prendre deux fois la même famille de médicament ? »*"
        }
      ],
      "searchBlob": "# fiche-source : pharmacodynamie, effets & dépendance (etp)\n- **catégorie :** pharmacologie\n- **sources primaires :** `pharmacodynamie.pdf` (e. rochais, ifsi 1ère année, chu nantes)\n- **date de vérification humaine :** `[aaaa-mm-jj — à valider après relecture]`\n- **statut :** à compléter (bases pd sourcées ; données par molécule à vérifier dans le rcp)\n\n## 1. données cliniques clés (faits vérifiés dans les sources)\n- **effet pharmacologique vs thérapeutique :** l'effet pharmacologique est la conséquence biologique du médicament ; l'effet thérapeutique est l'amélioration de l'état de santé, par opposition à l'effet indésirable (`pharmacodynamie.pdf > p.5`).\n- **récepteurs & agonisme / antagonisme :** liaison ligand-récepteur de type « clé-serrure » (`p.25-26`). **agoniste** : active le récepteur et reproduit un effet ; **antagoniste** : bloque le récepteur et empêche l'effet (`p.27-32`).\n- **tolérance & pharmacodépendance :** mécanismes de dépendance, tolérance et sevrage abordés (`p.58-59`), ainsi que la pharmacovigilance ansm pour le signalement des effets indésirables (`p.51-57`).\n- **interactions pharmacodynamiques :** synergie (addition/potentialisation d'effets) ou antagonisme entre médicaments (`p.65-72`).\n\n## 2. points de vigilance & angles morts\n- **variabilité individuelle :** réponse variable selon le patient et le polymorphisme génétique (`pharmacodynamie.pdf > p.61-63`).\n- **cumul d'effets (synergie) :** association de molécules à effets similaires (ex. dépresseurs du snc, sédatifs) majorant les effets indésirables (`p.70-71` ; `⛔ [molécules sommeil : à vérifier dans les rcp]`).\n- **intrication corps-esprit :** peur des effets indésirables ou de la dépendance influençant l'adhésion et le ressenti corporel.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées (distinctes du fait biologique) :**\n  - *clé-serrure (`p.26`) :* un agoniste est une clé qui ouvre la porte (déclenche l'effet) ; un antagoniste occupe la serrure sans l'ouvrir (bloque l'effet).\n  - *dci vs princeps (`p.6`) :* la dci est le « vrai nom » de la molécule active, utile pour éviter les doublons entre boîtes de marques différentes.\n- **questions de relance :** *« savez-vous repérer la dci sur vos boîtes pour éviter de prendre deux fois la même famille de médicament ? »*\n"
    },
    {
      "id": "psychotropes_antidepresseurs_etp",
      "fichier": "docs/fiches_sources/psychotropes_antidepresseurs_etp.md",
      "titre": "Psychotropes — Antidépresseurs (ISRS & prise en charge IDE)",
      "categorie": "Psychiatrie / Pharmacologie",
      "famille": "Antidépresseurs",
      "sources": "`les_psychotropes_2022_0.pdf` (A. Batista, p.9–47)",
      "dateVerif": "`[AAAA-MM-JJ — à valider avec RCP]`",
      "statutRaw": "À compléter (bases cours sourcées ; posologies exactes à vérifier dans les RCP)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "), IRSNa (",
        "), ASNS ("
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés dans les sources)",
          "contenu": "- **Classes & 1re intention :** ISRS (1re intention pour épisode dépressif modéré à sévère `les_psychotropes_2022_0.pdf > p.35, 42`), IRSNa (`p.37`), ASNS (`p.38`), tricycliques/imipraminiques (pas en 1re intention `p.23`) et IMAO (`p.25-28`).\n- **Pharmacocinétique ISRS :** Élimination par métabolisme hépatique et excrétion rénale ; demi-vie d'environ 24 h (fluoxétine : 2 à 7 jours) (`p.35`). `⛔ [Posologies et délais exacts : à vérifier dans le RCP]`\n- **Rôle IDE & Conseils :** Surveiller la **levée d'inhibition** et le risque suicidaire, l'observance, la TA couché/assis + pouls, et le **rythme nycthéméral** + activité physique/sociale (`p.43-44`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Interactions majeures :** CI ISRS + IMAO non sélectif et médicaments torsadogènes (`p.33, 35`) ; prudence **automédication** (tramadol, millepertuis ➔ risque de **syndrome sérotoninergique**, à surveiller jusqu'à 2–3 semaines après arrêt `p.22, 44`).\n- **Conduites à risque :** Alcool déconseillé (`p.35, 43`), abaissement du seuil épileptogène (`p.35`), effets indésirables digestifs fréquents (`p.35`).\n- **Arrêt brutal :** **Ne pas arrêter brutalement** un traitement antidépresseur (`p.44`)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** L'antidépresseur agit progressivement en rééquilibrant les messagers chimiques (neurotransmetteurs `p.7-8`), d'où la nécessité de la régularité et d'un arrêt progressif encadré.\n- **Questions de relance :** *« Avez-vous l'habitude de vérifier avec votre pharmacien ou médecin avant de prendre un antalgique (ex. tramadol) ou une plante (millepertuis) en plus de votre traitement ? »*"
        }
      ],
      "searchBlob": "# fiche-source : psychotropes — antidépresseurs (isrs & prise en charge ide)\n- **catégorie :** psychiatrie / pharmacologie\n- **sources primaires :** `les_psychotropes_2022_0.pdf` (a. batista, p.9–47)\n- **date de vérification humaine :** `[aaaa-mm-jj — à valider avec rcp]`\n- **statut :** à compléter (bases cours sourcées ; posologies exactes à vérifier dans les rcp)\n\n## 1. données cliniques clés (faits vérifiés dans les sources)\n- **classes & 1re intention :** isrs (1re intention pour épisode dépressif modéré à sévère `les_psychotropes_2022_0.pdf > p.35, 42`), irsna (`p.37`), asns (`p.38`), tricycliques/imipraminiques (pas en 1re intention `p.23`) et imao (`p.25-28`).\n- **pharmacocinétique isrs :** élimination par métabolisme hépatique et excrétion rénale ; demi-vie d'environ 24 h (fluoxétine : 2 à 7 jours) (`p.35`). `⛔ [posologies et délais exacts : à vérifier dans le rcp]`\n- **rôle ide & conseils :** surveiller la **levée d'inhibition** et le risque suicidaire, l'observance, la ta couché/assis + pouls, et le **rythme nycthéméral** + activité physique/sociale (`p.43-44`).\n\n## 2. points de vigilance & angles morts\n- **interactions majeures :** ci isrs + imao non sélectif et médicaments torsadogènes (`p.33, 35`) ; prudence **automédication** (tramadol, millepertuis ➔ risque de **syndrome sérotoninergique**, à surveiller jusqu'à 2–3 semaines après arrêt `p.22, 44`).\n- **conduites à risque :** alcool déconseillé (`p.35, 43`), abaissement du seuil épileptogène (`p.35`), effets indésirables digestifs fréquents (`p.35`).\n- **arrêt brutal :** **ne pas arrêter brutalement** un traitement antidépresseur (`p.44`).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** l'antidépresseur agit progressivement en rééquilibrant les messagers chimiques (neurotransmetteurs `p.7-8`), d'où la nécessité de la régularité et d'un arrêt progressif encadré.\n- **questions de relance :** *« avez-vous l'habitude de vérifier avec votre pharmacien ou médecin avant de prendre un antalgique (ex. tramadol) ou une plante (millepertuis) en plus de votre traitement ? »*\n"
    },
    {
      "id": "rcp_addictologie_tso_alcool",
      "fichier": "docs/fiches_sources/rcp_addictologie_tso_alcool.md",
      "titre": "Addictologie — TSO & Alcool (RCP)",
      "categorie": "Pharmacologie / Addictologie (TSO & Sevrage alcoolique)",
      "famille": "Interactions & Addictologie",
      "sources": "BDPM/ANSM — `Subutex 8 mg` (CIS 68945058), `Méthadone AP-HP` (gélule CIS 63009443 / sirop CIS 61687452), `Aotal 333 mg` (CIS 63759295), `Naltrexone Viatris 50 mg` (CIS 60370919) & `Accord 50 mg` (CIS 67115586) *(NB : Revia 50 mg non commercialisé)*",
      "dateVerif": "2026-12-31",
      "statutRaw": "Validé par soignant (extraction BDPM)",
      "estValide": true,
      "contientAlerte": false,
      "molecules": [
        "Subutex 8 mg",
        "Méthadone AP-HP",
        "Aotal 333 mg",
        "Naltrexone Viatris 50 mg",
        "Accord 50 mg"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés uniquement)",
          "contenu": "- **Subutex (buprénorphine sublinguale, 8–24 mg/j, max 32 mg) :** Dissoudre sous la langue (5–10 min, sans avaler/boire). Induction **≥ 6 h** après héroïne ou **≥ 24 h** après méthadone (≤ 30 mg/j) et dès signes de sevrage. Biodisp. 15–30 %, T1/2 terminale 20–25 h, CYP3A4, élimination biliaire 70 %.\n- **Méthadone (sirop puis gélule, 60–100 mg/j) :** Prescription sécurisée (28 j, fractionnée 7 j), co-prescription systématique de **naloxone**. Équilibre tardif (J4–J6 : risque accumulation) ; T1/2 13–47 h (~25 h). Liaison 60–90 %. CYP2B6/2C19. ECG si facteurs de risque QT ou > 120 mg/j.\n- **Aotal (acamprosate, 6 cp/j si > 60 kg, 4 cp/j si < 60 kg) :** À distance des repas (aliments ↓ biodisp.). Pas de liaison protéique, excrétion rénale 100 % inchangée (CI si créat > 120 µmol/L). T1/2 absorption 15–30 h.\n- **Naltrexone (ex-Revia, 50 mg/j) :** Sevré opiacés **7–10 j** (+ test naloxone négatif). Liaison 21 %, T1/2 4 h (6-β-naltrexol 13 h), pas de CYP, excrétion rénale ; ↑ x5–10 si cirrhose."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Subutex & Méthadone :** **BZD / alcool / gabapentinoïdes** = risque majeur de sédation, dépression respiratoire, coma et décès. **CI** : association buprénorphine + méthadone (sevrage brutal) ou + naltrexone/nalméfène. Méthadone **CI** avec citalopram, escitalopram, hydroxyzine (Atarax), millepertuis (QTc / torsades) ; **à prendre en compte** : **cannabidiol (CBD)** et quétiapine.\n- **Aotal :** Ne traite pas le sevrage aigu ; réalcoolisation épisodique ne contre-indique pas le maintien ; surveiller humeur/risque suicidaire.\n- **Naltrexone :** **CI** hépatite aiguë/IH, opiacés/TSO (sevrage brutal en 5 min). Antalgie non-opiacée uniquement ; risque d'overdose fatale si tentative de forcer le blocage ou après arrêt."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Subutex vs Méthadone :** « La buprénorphine \"colle\" très fort aux récepteurs : prise trop tôt après la méthadone ou l'héroïne, elle déclenche un manque brutal. »\n- **Questions participatives :** *« Avez-vous votre kit de naloxone à portée de main et savez-vous expliquer son usage à un proche ? »* / *« Savez-vous quels médicaments (ex. Atarax, certains antidépresseurs) sont incompatibles avec la méthadone ? »*"
        }
      ],
      "searchBlob": "# fiche-source : addictologie — tso & alcool (rcp)\n- **catégorie :** pharmacologie / addictologie (tso & sevrage alcoolique)\n- **sources primaires :** bdpm/ansm — `subutex 8 mg` (cis 68945058), `méthadone ap-hp` (gélule cis 63009443 / sirop cis 61687452), `aotal 333 mg` (cis 63759295), `naltrexone viatris 50 mg` (cis 60370919) & `accord 50 mg` (cis 67115586) *(nb : revia 50 mg non commercialisé)*\n- **date de vérification humaine :** 2026-12-31\n- **statut :** validé par soignant (extraction bdpm)\n\n## 1. données cliniques clés (faits vérifiés uniquement)\n- **subutex (buprénorphine sublinguale, 8–24 mg/j, max 32 mg) :** dissoudre sous la langue (5–10 min, sans avaler/boire). induction **≥ 6 h** après héroïne ou **≥ 24 h** après méthadone (≤ 30 mg/j) et dès signes de sevrage. biodisp. 15–30 %, t1/2 terminale 20–25 h, cyp3a4, élimination biliaire 70 %.\n- **méthadone (sirop puis gélule, 60–100 mg/j) :** prescription sécurisée (28 j, fractionnée 7 j), co-prescription systématique de **naloxone**. équilibre tardif (j4–j6 : risque accumulation) ; t1/2 13–47 h (~25 h). liaison 60–90 %. cyp2b6/2c19. ecg si facteurs de risque qt ou > 120 mg/j.\n- **aotal (acamprosate, 6 cp/j si > 60 kg, 4 cp/j si < 60 kg) :** à distance des repas (aliments ↓ biodisp.). pas de liaison protéique, excrétion rénale 100 % inchangée (ci si créat > 120 µmol/l). t1/2 absorption 15–30 h.\n- **naltrexone (ex-revia, 50 mg/j) :** sevré opiacés **7–10 j** (+ test naloxone négatif). liaison 21 %, t1/2 4 h (6-β-naltrexol 13 h), pas de cyp, excrétion rénale ; ↑ x5–10 si cirrhose.\n\n## 2. points de vigilance & angles morts\n- **subutex & méthadone :** **bzd / alcool / gabapentinoïdes** = risque majeur de sédation, dépression respiratoire, coma et décès. **ci** : association buprénorphine + méthadone (sevrage brutal) ou + naltrexone/nalméfène. méthadone **ci** avec citalopram, escitalopram, hydroxyzine (atarax), millepertuis (qtc / torsades) ; **à prendre en compte** : **cannabidiol (cbd)** et quétiapine.\n- **aotal :** ne traite pas le sevrage aigu ; réalcoolisation épisodique ne contre-indique pas le maintien ; surveiller humeur/risque suicidaire.\n- **naltrexone :** **ci** hépatite aiguë/ih, opiacés/tso (sevrage brutal en 5 min). antalgie non-opiacée uniquement ; risque d'overdose fatale si tentative de forcer le blocage ou après arrêt.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **subutex vs méthadone :** « la buprénorphine \"colle\" très fort aux récepteurs : prise trop tôt après la méthadone ou l'héroïne, elle déclenche un manque brutal. »\n- **questions participatives :** *« avez-vous votre kit de naloxone à portée de main et savez-vous expliquer son usage à un proche ? »* / *« savez-vous quels médicaments (ex. atarax, certains antidépresseurs) sont incompatibles avec la méthadone ? »*\n"
    },
    {
      "id": "rcp_antidepresseurs_deroxat_prozac_effexor_norset",
      "fichier": "docs/fiches_sources/rcp_antidepresseurs_deroxat_prozac_effexor_norset.md",
      "titre": "RCP Antidépresseurs (Deroxat, Prozac, Effexor LP, Norset)",
      "categorie": "Psychiatrie / Antidépresseurs (RCP officiels)",
      "famille": "Antidépresseurs",
      "sources": "BDPM/ANSM — CIS `60160707` (Deroxat, 25/11/2025) ; `61885224` (Prozac, 22/01/2021) ; `61403425` (Effexor LP, 12/03/2026) ; `65124914` (Norset, 17/04/2025)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "60160707",
        "61885224",
        "61403425",
        "65124914",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Deroxat 20 mg (paroxétine) :** Le matin **au petit déjeuner**, avaler sans croquer ; 20 mg/j (TOC/panique 40 mg, max 50–60 mg ; **âgé max 40 mg** ; IR sévère < 30 / IH : dose minimale) (`RCP 4.2`). **Liaison ~95 %**, $t_{1/2}$ **~24 h** (`RCP 5.2`).\n- **Prozac 20 mg (fluoxétine) :** 20 mg/j (boulimie 60 mg, âgé ≤ 40 mg ; IH : espacer/réduire) (`RCP 4.2`). **Liaison ~95 %**, $t_{1/2}$ **4–6 j** (norfluoxétine **4–16 j** ➔ persiste **5–6 sem.** après arrêt ; 7/12 j si cirrhose) (`RCP 5.2`).\n- **Effexor LP 75 mg (venlafaxine, IRSN) :** **Au cours d'un repas**, **avaler entier (ne pas écraser/couper)** ; 75 mg/j (max 225–375 mg) ; **IH ou IR < 30/dialyse : ÷2 (-50 %)** (`RCP 4.2`). **Liaison faible 27–30 %**, $t_{1/2}$ **5 h** (ODV **11 h**), élimination rénale 87 % (`RCP 5.2`).\n- **Norset 15 mg (mirtazapine, ASNS) :** **Le soir au coucher**, 15–45 mg/j ; prudence IR (< 40 ml/min) et IH (`RCP 4.2`). **Liaison ~85 %**, $t_{1/2}$ **20–40 h** (jusqu'à 65 h) (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Interactions & Cœurs (`RCP 4.3, 4.4`) :** CI IMAO (délai **5 sem.** après Prozac!). Deroxat/Prozac = puissants inhibiteurs **CYP2D6** (éviter **tamoxifène** ; Prozac CI **métoprolol** en IC). Effexor LP : **surveiller TA** (HTA dose-dépendante), cholestérol, alcool fatal en surdosage.\n- **Alertes cliniques (`RCP 4.4`) :** **Norset : agranulocytose** (fièvre/angine ➔ NFS + arrêt), **SCAR** (SSJ/DRESS), ictère. Tous : sevrage progressif (≥ 1–2 sem.), suicide < 25 ans, hyponatrémie/SIADH, QT, syndrome sérotoninergique."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Prozac = « réservoir long » (reste 5–6 sem. après arrêt) ; Effexor LP = gélule programmée à prendre au repas sans jamais l'ouvrir/écraser.\n- **Questions de relance :** *« Prenez-vous bien Deroxat le matin au repas / Norset au coucher ? »* / *« Savez-vous consulter vite en cas de fièvre ou angine inexpliquée sous Norset ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp antidépresseurs (deroxat, prozac, effexor lp, norset)\n- **catégorie :** psychiatrie / antidépresseurs (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `60160707` (deroxat, 25/11/2025) ; `61885224` (prozac, 22/01/2021) ; `61403425` (effexor lp, 12/03/2026) ; `65124914` (norset, 17/04/2025)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **deroxat 20 mg (paroxétine) :** le matin **au petit déjeuner**, avaler sans croquer ; 20 mg/j (toc/panique 40 mg, max 50–60 mg ; **âgé max 40 mg** ; ir sévère < 30 / ih : dose minimale) (`rcp 4.2`). **liaison ~95 %**, $t_{1/2}$ **~24 h** (`rcp 5.2`).\n- **prozac 20 mg (fluoxétine) :** 20 mg/j (boulimie 60 mg, âgé ≤ 40 mg ; ih : espacer/réduire) (`rcp 4.2`). **liaison ~95 %**, $t_{1/2}$ **4–6 j** (norfluoxétine **4–16 j** ➔ persiste **5–6 sem.** après arrêt ; 7/12 j si cirrhose) (`rcp 5.2`).\n- **effexor lp 75 mg (venlafaxine, irsn) :** **au cours d'un repas**, **avaler entier (ne pas écraser/couper)** ; 75 mg/j (max 225–375 mg) ; **ih ou ir < 30/dialyse : ÷2 (-50 %)** (`rcp 4.2`). **liaison faible 27–30 %**, $t_{1/2}$ **5 h** (odv **11 h**), élimination rénale 87 % (`rcp 5.2`).\n- **norset 15 mg (mirtazapine, asns) :** **le soir au coucher**, 15–45 mg/j ; prudence ir (< 40 ml/min) et ih (`rcp 4.2`). **liaison ~85 %**, $t_{1/2}$ **20–40 h** (jusqu'à 65 h) (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **interactions & cœurs (`rcp 4.3, 4.4`) :** ci imao (délai **5 sem.** après prozac!). deroxat/prozac = puissants inhibiteurs **cyp2d6** (éviter **tamoxifène** ; prozac ci **métoprolol** en ic). effexor lp : **surveiller ta** (hta dose-dépendante), cholestérol, alcool fatal en surdosage.\n- **alertes cliniques (`rcp 4.4`) :** **norset : agranulocytose** (fièvre/angine ➔ nfs + arrêt), **scar** (ssj/dress), ictère. tous : sevrage progressif (≥ 1–2 sem.), suicide < 25 ans, hyponatrémie/siadh, qt, syndrome sérotoninergique.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** prozac = « réservoir long » (reste 5–6 sem. après arrêt) ; effexor lp = gélule programmée à prendre au repas sans jamais l'ouvrir/écraser.\n- **questions de relance :** *« prenez-vous bien deroxat le matin au repas / norset au coucher ? »* / *« savez-vous consulter vite en cas de fièvre ou angine inexpliquée sous norset ? »*\n"
    },
    {
      "id": "rcp_antidepresseurs_zoloft_seroplex",
      "fichier": "docs/fiches_sources/rcp_antidepresseurs_zoloft_seroplex.md",
      "titre": "RCP Antidépresseurs ISRS (Zoloft, Seroplex)",
      "categorie": "Psychiatrie / Antidépresseurs (RCP officiels)",
      "famille": "Antidépresseurs",
      "sources": "BDPM/ANSM — CIS `60683198` (Zoloft 50 mg, 18/12/2025) ; CIS `67219535` (Seroplex 10 mg, 15/01/2026)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "60683198",
        "67219535",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Zoloft 50 mg (sertraline) :** 1×/j (matin ou soir) **pendant le repas** (aliments ↑ biodisponibilité `RCP 4.2, 5.2`). Dépression/TOC : 50 mg/j (panique/ESPT/anxiété sociale : 25 mg 1 sem. puis 50 mg), paliers ≥ 1 sem., max 200 mg/j ; maintien ≥ 6 mois. Pas d'adaptation IR ; prudence IH (CI si IH sévère) (`RCP 4.2`). **Liaison protéique ~98 %**, EPP important, $t_{1/2}$ **~26 h** (22–36 h) (`RCP 5.2`).\n- **Seroplex 10 mg (escitalopram) :** 1×/j (pendant ou hors repas). Dépression/TAG/TOC : 10 mg/j (panique : 5 mg 1 sem.), max 20 mg/j. **> 65 ans, IH légère/modérée, métaboliseur lent CYP2C19 : début 5 mg/j** (cible 10 mg) ; prudence si IR sévère (< 30 ml/min) (`RCP 4.2`). Biodisp. ~80 %, **liaison protéique < 80 %**, $t_{1/2}$ **~30 h** (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Contre-indications (`RCP 4.3`) :** IMAO (risque syndrome sérotoninergique), pimozide (Zoloft), allongement QT ou médicaments allongeant le QT (Seroplex).\n- **Mises en garde (`RCP 4.4`) :** **Syndrome sérotoninergique** (tramadol, triptans, millepertuis) ; **hyponatrémie / SIADH** (sujet âgé) ; saignements/ecchymoses ; risque suicidaire (< 25 ans / levée d'inhibition) ; **QTc / torsades de pointes** (corriger hypokaliémie) ; arrêt progressif sur **≥ 1–2 sem.** (syndrome de sevrage) ; pamplemousse déconseillé sous sertraline."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** L'antidépresseur met plusieurs semaines à stabiliser son effet (état d'équilibre ~1 sem., consolidation ≥ 6 mois), et s'arrête par paliers pour éviter l'effet de manque.\n- **Questions de relance :** *« Prenez-vous votre sertraline au cours d'un repas ? »* / *« Vérifiez-vous toujours vos antalgiques ou plantes avec votre pharmacien ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp antidépresseurs isrs (zoloft, seroplex)\n- **catégorie :** psychiatrie / antidépresseurs (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `60683198` (zoloft 50 mg, 18/12/2025) ; cis `67219535` (seroplex 10 mg, 15/01/2026)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **zoloft 50 mg (sertraline) :** 1×/j (matin ou soir) **pendant le repas** (aliments ↑ biodisponibilité `rcp 4.2, 5.2`). dépression/toc : 50 mg/j (panique/espt/anxiété sociale : 25 mg 1 sem. puis 50 mg), paliers ≥ 1 sem., max 200 mg/j ; maintien ≥ 6 mois. pas d'adaptation ir ; prudence ih (ci si ih sévère) (`rcp 4.2`). **liaison protéique ~98 %**, epp important, $t_{1/2}$ **~26 h** (22–36 h) (`rcp 5.2`).\n- **seroplex 10 mg (escitalopram) :** 1×/j (pendant ou hors repas). dépression/tag/toc : 10 mg/j (panique : 5 mg 1 sem.), max 20 mg/j. **> 65 ans, ih légère/modérée, métaboliseur lent cyp2c19 : début 5 mg/j** (cible 10 mg) ; prudence si ir sévère (< 30 ml/min) (`rcp 4.2`). biodisp. ~80 %, **liaison protéique < 80 %**, $t_{1/2}$ **~30 h** (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **contre-indications (`rcp 4.3`) :** imao (risque syndrome sérotoninergique), pimozide (zoloft), allongement qt ou médicaments allongeant le qt (seroplex).\n- **mises en garde (`rcp 4.4`) :** **syndrome sérotoninergique** (tramadol, triptans, millepertuis) ; **hyponatrémie / siadh** (sujet âgé) ; saignements/ecchymoses ; risque suicidaire (< 25 ans / levée d'inhibition) ; **qtc / torsades de pointes** (corriger hypokaliémie) ; arrêt progressif sur **≥ 1–2 sem.** (syndrome de sevrage) ; pamplemousse déconseillé sous sertraline.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** l'antidépresseur met plusieurs semaines à stabiliser son effet (état d'équilibre ~1 sem., consolidation ≥ 6 mois), et s'arrête par paliers pour éviter l'effet de manque.\n- **questions de relance :** *« prenez-vous votre sertraline au cours d'un repas ? »* / *« vérifiez-vous toujours vos antalgiques ou plantes avec votre pharmacien ? »*\n"
    },
    {
      "id": "rcp_antipsychotiques_xeroquel_abilify",
      "fichier": "docs/fiches_sources/rcp_antipsychotiques_xeroquel_abilify.md",
      "titre": "RCP Antipsychotiques 2G (Xeroquel LP, Abilify)",
      "categorie": "Psychiatrie / Antipsychotiques (RCP officiels)",
      "famille": "Antipsychotiques & Leponex",
      "sources": "BDPM/ANSM — CIS `67101782` (Xeroquel LP 50 mg, 22/04/2025) ; CIS `65198099` / EMA (Abilify 10 mg)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM/EMA — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "67101782",
        "65198099",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Xeroquel LP (quétiapine LP) :** 1×/j **en dehors des repas** (≥ 1 h avant repas en schizophrénie/manie ; au coucher en dépression bipolaire/TDM), **avaler entier (ne pas diviser/mâcher/écraser)** (`RCP 4.2`). Âgé ou IH : début 50 mg/j ; pas d'adaptation IR. **Liaison protéique ~83 %**, CYP3A4, $t_{1/2}$ **~7 h** (norquétiapine ~12 h) (`RCP 5.2`).\n- **Abilify 10 mg (aripiprazole) :** 1×/j (pendant ou hors repas) : 10–15 mg/j (max 30 mg/j). Pas d'adaptation IR ni IH légère/modérée (réduire de moitié si inhibiteur puissant CYP3A4/2D6 ; doubler si inducteur CYP3A4) (`RCP 4.2`). Biodisp. 87 %, **liaison protéique > 99 % (albumine)**, $t_{1/2}$ **~75 h** (~146 h si métaboliseur lent CYP2D6) (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Contre-indications & Interactions (`RCP 4.3`) :** Xeroquel LP CI avec **inhibiteurs puissants du CYP3A4** (antifongiques azolés, clarithromycine, érythromycine, IP VIH).\n- **Risque métabolique (`RCP 4.4`) :** Suivi **poids, glycémie (diabète/acidocétose), lipides** à l'initiation et régulièrement.\n- **Autres alertes (`RCP 4.4`) :** **Neutropénie/agranulocytose** (arrêt Xeroquel si PNN < 1,0×10⁹/L ; consulter si fièvre/angine) ; hypotension orthostatique, QTc, SMN, dyskinésies tardives ; **troubles du contrôle des impulsions** sous Abilify (jeu, achats, hyperphagie) ; sevrage progressif Xeroquel ≥ 1–2 sem."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Xeroquel LP à jeun et entier = le comprimé LP libère sur 24 h ; Abilify à > 99 % lié à l'albumine et demi-vie 75 h = agit très longtemps même après un oubli ponctuel.\n- **Questions de relance :** *« Avez-vous remarqué des envies nouvelles ou inhabituelles (achats, jeu, grignotage) ou des vertiges en vous levant ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp antipsychotiques 2g (xeroquel lp, abilify)\n- **catégorie :** psychiatrie / antipsychotiques (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `67101782` (xeroquel lp 50 mg, 22/04/2025) ; cis `65198099` / ema (abilify 10 mg)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm/ema — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **xeroquel lp (quétiapine lp) :** 1×/j **en dehors des repas** (≥ 1 h avant repas en schizophrénie/manie ; au coucher en dépression bipolaire/tdm), **avaler entier (ne pas diviser/mâcher/écraser)** (`rcp 4.2`). âgé ou ih : début 50 mg/j ; pas d'adaptation ir. **liaison protéique ~83 %**, cyp3a4, $t_{1/2}$ **~7 h** (norquétiapine ~12 h) (`rcp 5.2`).\n- **abilify 10 mg (aripiprazole) :** 1×/j (pendant ou hors repas) : 10–15 mg/j (max 30 mg/j). pas d'adaptation ir ni ih légère/modérée (réduire de moitié si inhibiteur puissant cyp3a4/2d6 ; doubler si inducteur cyp3a4) (`rcp 4.2`). biodisp. 87 %, **liaison protéique > 99 % (albumine)**, $t_{1/2}$ **~75 h** (~146 h si métaboliseur lent cyp2d6) (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **contre-indications & interactions (`rcp 4.3`) :** xeroquel lp ci avec **inhibiteurs puissants du cyp3a4** (antifongiques azolés, clarithromycine, érythromycine, ip vih).\n- **risque métabolique (`rcp 4.4`) :** suivi **poids, glycémie (diabète/acidocétose), lipides** à l'initiation et régulièrement.\n- **autres alertes (`rcp 4.4`) :** **neutropénie/agranulocytose** (arrêt xeroquel si pnn < 1,0×10⁹/l ; consulter si fièvre/angine) ; hypotension orthostatique, qtc, smn, dyskinésies tardives ; **troubles du contrôle des impulsions** sous abilify (jeu, achats, hyperphagie) ; sevrage progressif xeroquel ≥ 1–2 sem.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** xeroquel lp à jeun et entier = le comprimé lp libère sur 24 h ; abilify à > 99 % lié à l'albumine et demi-vie 75 h = agit très longtemps même après un oubli ponctuel.\n- **questions de relance :** *« avez-vous remarqué des envies nouvelles ou inhabituelles (achats, jeu, grignotage) ou des vertiges en vous levant ? »*\n"
    },
    {
      "id": "rcp_antipsychotiques_zyprexa_risperdal_haldol",
      "fichier": "docs/fiches_sources/rcp_antipsychotiques_zyprexa_risperdal_haldol.md",
      "titre": "RCP Antipsychotiques (Zyprexa, Risperdal, Haldol)",
      "categorie": "Psychiatrie / Antipsychotiques (RCP officiels)",
      "famille": "Antipsychotiques & Leponex",
      "sources": "BDPM/ANSM & EMA — CIS `60841335` (Zyprexa 10 mg) ; `60260497` (Risperdal 2 mg) ; `61697400` (Haldol 5 mg)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM/EMA — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "60841335",
        "60260497",
        "61697400",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Zyprexa 10 mg (olanzapine, 2G) :** 5–20 mg/j (début 10–15 mg, hors/pendant repas) ; âgé/IR/IH : envisager début 5 mg/j (`RCP 4.2`). **Liaison ~93 % (albumine)**, CYP1A2/2D6, $t_{1/2}$ **~33,8 h** (**51,8 h âgé** ; plus court chez fumeurs 30,4 vs 38,6 h) (`RCP 5.2`).\n- **Risperdal 2 mg (rispéridone, 2G) :** 4–6 mg/j (début 2 mg, manie 1–6 mg) ; **âgé : 0,5 mg×2/j** ; **IR/IH : ÷2** (`RCP 4.2`). **Liaison 90 %** (9-OH-rispéridone 77 %), CYP2D6, $t_{1/2}$ fraction active **24 h** (28,8 h IR sévère ; +37 % fraction libre si IH) (`RCP 5.2`).\n- **Haldol 5 mg (halopéridol, 1G) :** 2–10 mg/j (max 15–20 mg) ; **âgé : moitié dose, max 5 mg/j** ; IH : ÷2 (`RCP 4.2`). **Liaison 88–92 %**, CYP3A4/2D6, $t_{1/2}$ **~24 h** (15–37 h) (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Contre-indications (`RCP 4.3`) :** Zyprexa : glaucome angle fermé. Haldol : **QTc long / hypokaliémie / médicaments QT**, Parkinson, corps de Lewy, coma.\n- **Risques métaboliques & cardio (`RCP 4.4`) :** Zyprexa/Risperdal : **poids, glycémie (diabète/acidocétose), lipides**. Haldol : **ECG initial + arrêt si QTc > 500 ms**, électrolytes.\n- **Alertes communes (`RCP 4.4`) :** **SMN** (hyperthermie + rigidité ➔ arrêt), dyskinésies tardives, SEP, hypotension orthostatique, TEV, mortalité accrue si démence âgée, neutropénie (Risperdal PNN < 1)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Fumer accélère l'élimination du Zyprexa (CYP1A2) ; un changement de tabac peut modifier la dose utile. Suivi poids/glycémie/ECG = prévention active, pas punition.\n- **Questions de relance :** *« Avez-vous des vertiges au lever, une soif inhabituelle ou des tremblements ? »* / *« Votre tabagisme a-t-il changé récemment ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp antipsychotiques (zyprexa, risperdal, haldol)\n- **catégorie :** psychiatrie / antipsychotiques (rcp officiels)\n- **sources primaires :** bdpm/ansm & ema — cis `60841335` (zyprexa 10 mg) ; `60260497` (risperdal 2 mg) ; `61697400` (haldol 5 mg)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm/ema — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **zyprexa 10 mg (olanzapine, 2g) :** 5–20 mg/j (début 10–15 mg, hors/pendant repas) ; âgé/ir/ih : envisager début 5 mg/j (`rcp 4.2`). **liaison ~93 % (albumine)**, cyp1a2/2d6, $t_{1/2}$ **~33,8 h** (**51,8 h âgé** ; plus court chez fumeurs 30,4 vs 38,6 h) (`rcp 5.2`).\n- **risperdal 2 mg (rispéridone, 2g) :** 4–6 mg/j (début 2 mg, manie 1–6 mg) ; **âgé : 0,5 mg×2/j** ; **ir/ih : ÷2** (`rcp 4.2`). **liaison 90 %** (9-oh-rispéridone 77 %), cyp2d6, $t_{1/2}$ fraction active **24 h** (28,8 h ir sévère ; +37 % fraction libre si ih) (`rcp 5.2`).\n- **haldol 5 mg (halopéridol, 1g) :** 2–10 mg/j (max 15–20 mg) ; **âgé : moitié dose, max 5 mg/j** ; ih : ÷2 (`rcp 4.2`). **liaison 88–92 %**, cyp3a4/2d6, $t_{1/2}$ **~24 h** (15–37 h) (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **contre-indications (`rcp 4.3`) :** zyprexa : glaucome angle fermé. haldol : **qtc long / hypokaliémie / médicaments qt**, parkinson, corps de lewy, coma.\n- **risques métaboliques & cardio (`rcp 4.4`) :** zyprexa/risperdal : **poids, glycémie (diabète/acidocétose), lipides**. haldol : **ecg initial + arrêt si qtc > 500 ms**, électrolytes.\n- **alertes communes (`rcp 4.4`) :** **smn** (hyperthermie + rigidité ➔ arrêt), dyskinésies tardives, sep, hypotension orthostatique, tev, mortalité accrue si démence âgée, neutropénie (risperdal pnn < 1).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** fumer accélère l'élimination du zyprexa (cyp1a2) ; un changement de tabac peut modifier la dose utile. suivi poids/glycémie/ecg = prévention active, pas punition.\n- **questions de relance :** *« avez-vous des vertiges au lever, une soif inhabituelle ou des tremblements ? »* / *« votre tabagisme a-t-il changé récemment ? »*\n"
    },
    {
      "id": "rcp_anxiolytiques_lexomil_temesta_atarax",
      "fichier": "docs/fiches_sources/rcp_anxiolytiques_lexomil_temesta_atarax.md",
      "titre": "RCP Anxiolytiques (Lexomil, Temesta, Atarax)",
      "categorie": "Psychiatrie / Anxiolytiques (RCP officiels)",
      "famille": "Anxiolytiques",
      "sources": "BDPM/ANSM — CIS `66796142` (Lexomil 6 mg, 28/11/2025) ; CIS `67917629` (Temesta 1 mg) ; CIS `61519586` (Atarax 25 mg, 16/02/2026)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "66796142",
        "67917629",
        "61519586",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Lexomil 6 mg (bromazépam) :** Courant 6 mg/j (1/4-1/4-1/2), psy 6–18 mg (hosp. 24–36 mg) ; max **8–12 sem.** ; âgé/IR/IH : ÷2 (`RCP 4.2`). **Liaison protéique ~75 %**, $t_{1/2}$ **20 h** (équilibre 4 j), métabolisme hépatique (`RCP 5.2`).\n- **Temesta 1 mg (lorazépam) :** 2–4 mg/j (début 0,5-0,5-1 mg) ; max **8–12 sem.** ; âgé/IR/IH : ÷2 (`RCP 4.2`). **Liaison protéique ~93 %**, $t_{1/2}$ **10–20 h** (doublée si cirrhose), glucuroconjugaison (`RCP 5.2`).\n- **Atarax 25 mg (hydroxyzine, non-BZD) :** Anxiété 50 mg/j (max 100 mg/j) ; **> 65 ans : ÷2 (max 50 mg/j)** ; IH : ÷2 ; **IR DFG < 30 : 50 % ; CI si DFG < 15** (`RCP 4.2, 4.3`). EPP important, $t_{1/2}$ **13–20 h** (**29 h âgé ; 37 h IH**) (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **BZD (`RCP 4.3, 4.4`) :** CI IRS, SAOS, IH sévère, myasthénie. **Opioïdes** (coma/décès), dépendance/rebond, chutes sujet âgé.\n- **Atarax (`RCP 4.3, 4.4`) :** CI **allongement QT / facteurs de risque QT / torsades**, glaucome angle fermé, rétention urinaire, porphyrie, IRST (< 15 ml/min). Déconseillé si troubles cognitifs/confusion (anticholinergique). Arrêter **5 j (7 j âgé)** avant test allergique."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Atarax = pas de dépendance type BZD, mais agit 29–37 h chez le sujet âgé/IH et demande prudence cardiaque (QT) et urinaire/visuelle.\n- **Questions de relance :** *« Ressentez-vous une bouche sèche, une gêne pour uriner ou des étourdissements ? »* / *« Associez-vous parfois ces comprimés avec des antalgiques ou de l'alcool ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp anxiolytiques (lexomil, temesta, atarax)\n- **catégorie :** psychiatrie / anxiolytiques (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `66796142` (lexomil 6 mg, 28/11/2025) ; cis `67917629` (temesta 1 mg) ; cis `61519586` (atarax 25 mg, 16/02/2026)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **lexomil 6 mg (bromazépam) :** courant 6 mg/j (1/4-1/4-1/2), psy 6–18 mg (hosp. 24–36 mg) ; max **8–12 sem.** ; âgé/ir/ih : ÷2 (`rcp 4.2`). **liaison protéique ~75 %**, $t_{1/2}$ **20 h** (équilibre 4 j), métabolisme hépatique (`rcp 5.2`).\n- **temesta 1 mg (lorazépam) :** 2–4 mg/j (début 0,5-0,5-1 mg) ; max **8–12 sem.** ; âgé/ir/ih : ÷2 (`rcp 4.2`). **liaison protéique ~93 %**, $t_{1/2}$ **10–20 h** (doublée si cirrhose), glucuroconjugaison (`rcp 5.2`).\n- **atarax 25 mg (hydroxyzine, non-bzd) :** anxiété 50 mg/j (max 100 mg/j) ; **> 65 ans : ÷2 (max 50 mg/j)** ; ih : ÷2 ; **ir dfg < 30 : 50 % ; ci si dfg < 15** (`rcp 4.2, 4.3`). epp important, $t_{1/2}$ **13–20 h** (**29 h âgé ; 37 h ih**) (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **bzd (`rcp 4.3, 4.4`) :** ci irs, saos, ih sévère, myasthénie. **opioïdes** (coma/décès), dépendance/rebond, chutes sujet âgé.\n- **atarax (`rcp 4.3, 4.4`) :** ci **allongement qt / facteurs de risque qt / torsades**, glaucome angle fermé, rétention urinaire, porphyrie, irst (< 15 ml/min). déconseillé si troubles cognitifs/confusion (anticholinergique). arrêter **5 j (7 j âgé)** avant test allergique.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** atarax = pas de dépendance type bzd, mais agit 29–37 h chez le sujet âgé/ih et demande prudence cardiaque (qt) et urinaire/visuelle.\n- **questions de relance :** *« ressentez-vous une bouche sèche, une gêne pour uriner ou des étourdissements ? »* / *« associez-vous parfois ces comprimés avec des antalgiques ou de l'alcool ? »*\n"
    },
    {
      "id": "rcp_anxiolytiques_xanax_seresta",
      "fichier": "docs/fiches_sources/rcp_anxiolytiques_xanax_seresta.md",
      "titre": "RCP Anxiolytiques BZD (Xanax, Seresta)",
      "categorie": "Psychiatrie / Anxiolytiques (RCP officiels)",
      "famille": "Anxiolytiques",
      "sources": "BDPM/ANSM — CIS `69847791` (Xanax 0,25 mg, 25/11/2026) ; CIS `68269975` (Seresta 10 mg, 11/08/2026) ; ANSM Bon usage BZD (04/2025)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "69847791",
        "68269975",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Xanax 0,25 mg (alprazolam) :** Adulte début 0,75–1 mg/j en 3 prises (moyenne 1–2 mg/j, max 4 mg/j) ; durée **max 2–4 sem.** ; âgé/IR/IH : réduire (ex. de moitié) (`RCP 4.2`). $T_{max}$ 0,5–2 h, biodisp. ~90 %, **liaison protéique ~70 %**, $t_{1/2}$ **10–20 h** (métabolisme hépatique, urines) (`RCP 5.2`).\n- **Seresta 10 mg (oxazépam) :** Adulte anxiété 20–60 mg/j (prise principale le soir) ; durée **max 8–12 sem.** ; âgé/IR/IH : réduire (ex. de moitié) (`RCP 4.2, 4.4`). $T_{max}$ ~2 h (indépendant repas), biodisp. 90–95 %, **liaison protéique ~85 %**, $t_{1/2}$ **~8 h**, glucuroconjugaison hépatique ➔ urines 90 % (inactif ; pas d'allongement $t_{1/2}$ si cirrhose `RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Contre-indications communes (`RCP 4.3`) :** IRS, SAOS, IH sévère, myasthénie.\n- **Risques majeurs (`RCP 4.4`) :** **Opioïdes** (sédation, dépression respiratoire, coma, décès) ; dépendance même à dose thérapeutique ; arrêt brutal = sevrage + rebond ; chutes chez le sujet âgé ; ne jamais prescrire seul si dépression (risque suicidaire).\n- **Accumulation :** Persistance ~5 demi-vies ; en IR sous alprazolam, augmentation de la **fraction libre** (`RCP 5.2`)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Oxazépam (8 h, sans métabolite actif) vs Alprazolam (10–20 h) = différence de durée de présence dans le sang (5 demi-vies).\n- **Questions de relance :** *« Prenez-vous d'autres traitements contre la douleur (ex. tramadol, codéine) ou de l'alcool ? »* / *« Avez-vous un plan de décroissance progressive avec votre médecin ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp anxiolytiques bzd (xanax, seresta)\n- **catégorie :** psychiatrie / anxiolytiques (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `69847791` (xanax 0,25 mg, 25/11/2026) ; cis `68269975` (seresta 10 mg, 11/08/2026) ; ansm bon usage bzd (04/2025)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **xanax 0,25 mg (alprazolam) :** adulte début 0,75–1 mg/j en 3 prises (moyenne 1–2 mg/j, max 4 mg/j) ; durée **max 2–4 sem.** ; âgé/ir/ih : réduire (ex. de moitié) (`rcp 4.2`). $t_{max}$ 0,5–2 h, biodisp. ~90 %, **liaison protéique ~70 %**, $t_{1/2}$ **10–20 h** (métabolisme hépatique, urines) (`rcp 5.2`).\n- **seresta 10 mg (oxazépam) :** adulte anxiété 20–60 mg/j (prise principale le soir) ; durée **max 8–12 sem.** ; âgé/ir/ih : réduire (ex. de moitié) (`rcp 4.2, 4.4`). $t_{max}$ ~2 h (indépendant repas), biodisp. 90–95 %, **liaison protéique ~85 %**, $t_{1/2}$ **~8 h**, glucuroconjugaison hépatique ➔ urines 90 % (inactif ; pas d'allongement $t_{1/2}$ si cirrhose `rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **contre-indications communes (`rcp 4.3`) :** irs, saos, ih sévère, myasthénie.\n- **risques majeurs (`rcp 4.4`) :** **opioïdes** (sédation, dépression respiratoire, coma, décès) ; dépendance même à dose thérapeutique ; arrêt brutal = sevrage + rebond ; chutes chez le sujet âgé ; ne jamais prescrire seul si dépression (risque suicidaire).\n- **accumulation :** persistance ~5 demi-vies ; en ir sous alprazolam, augmentation de la **fraction libre** (`rcp 5.2`).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** oxazépam (8 h, sans métabolite actif) vs alprazolam (10–20 h) = différence de durée de présence dans le sang (5 demi-vies).\n- **questions de relance :** *« prenez-vous d'autres traitements contre la douleur (ex. tramadol, codéine) ou de l'alcool ? »* / *« avez-vous un plan de décroissance progressive avec votre médecin ? »*\n"
    },
    {
      "id": "rcp_correctifs_lepticur_sulfarlem",
      "fichier": "docs/fiches_sources/rcp_correctifs_lepticur_sulfarlem.md",
      "titre": "RCP Xeroquel LP 400 (repas gras) & Correctifs (Lepticur, Sulfarlem)",
      "categorie": "Psychiatrie / Effets indésirables & Correctifs (RCP officiels)",
      "famille": "Antipsychotiques & Leponex",
      "sources": "BDPM/ANSM — CIS `64296341` (Xeroquel LP 400 mg, 22/04/2025) ; CIS `69980699` (Sulfarlem S 25 mg, 03/06/2026) ; CIS `66631817` (Lepticur 10 mg, 08/10/2026)",
      "dateVerif": "`2026-12-31` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "64296341",
        "69980699",
        "66631817",
        "2026-12-31"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Xeroquel LP 400 mg (quétiapine) & repas gras (`RCP 4.2, 4.5, 5.2`) :** Prendre **en dehors des repas** (≥ 1 h avant repas en manie/schizophrénie), avaler entier. Un **repas riche en graisses** augmente la **$C_{max}$ d'environ +50 %** et l'**ASC d'environ +20 %** (un repas léger n'a pas d'effet significatif). Jus de pamplemousse déconseillé (CYP3A4).\n- **Dyslipidémie & poids (`RCP 4.4` Xeroquel LP / Zyprexa / Risperdal) :** Augmentation **triglycérides, cholestérol LDL et total**, baisse **HDL**, prise de poids, hyperglycémie/diabète ➔ surveillance métabolique régulière.\n- **Lepticur 10 mg (tropatépine, correctif SEP) :** Syndromes parkinsoniens induits par les neuroleptiques ; en moyenne **2–3 cp/j** (`RCP 4.1, 4.2`).\n- **Sulfarlem S 25 mg (anétholtrithione, hyposialie) :** Traitement d'appoint des **hyposialies médicamenteuses** ; **1 cp 3×/j au moment des repas** (effet après quelques jours) (`RCP 4.1, 4.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Lepticur (`RCP 4.3, 4.4`) :** CI glaucome angle fermé, rétention urinaire, cardiopathies décompensées. Alerte **iléus paralytique** (douleurs + distension abdominale = urgence) ; ne pas arrêter brutalement ; risque de pharmacodépendance.\n- **Sulfarlem S 25 (`RCP 4.3, 4.4`) :** **Coloration plus foncée des urines = phénomène normal** (à expliquer pour éviter l'inquiétude). CI obstruction voies biliaires, allergie au blé, < 6 ans."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Sous Xeroquel LP, un repas gras « ouvre les vannes » trop vite (+50 % du pic sanguin) ➔ somnolence et baisse de tension brutale. Sulfarlem met quelques jours à relancer la salive et fonce normalement les urines.\n- **Questions de relance :** *« À quelle heure prenez-vous votre Xeroquel LP par rapport au dîner ? »* / *« Avez-vous une gêne de bouche sèche, constipation ou troubles urinaires ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp xeroquel lp 400 (repas gras) & correctifs (lepticur, sulfarlem)\n- **catégorie :** psychiatrie / effets indésirables & correctifs (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `64296341` (xeroquel lp 400 mg, 22/04/2025) ; cis `69980699` (sulfarlem s 25 mg, 03/06/2026) ; cis `66631817` (lepticur 10 mg, 08/10/2026)\n- **date de vérification humaine :** `2026-12-31` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **xeroquel lp 400 mg (quétiapine) & repas gras (`rcp 4.2, 4.5, 5.2`) :** prendre **en dehors des repas** (≥ 1 h avant repas en manie/schizophrénie), avaler entier. un **repas riche en graisses** augmente la **$c_{max}$ d'environ +50 %** et l'**asc d'environ +20 %** (un repas léger n'a pas d'effet significatif). jus de pamplemousse déconseillé (cyp3a4).\n- **dyslipidémie & poids (`rcp 4.4` xeroquel lp / zyprexa / risperdal) :** augmentation **triglycérides, cholestérol ldl et total**, baisse **hdl**, prise de poids, hyperglycémie/diabète ➔ surveillance métabolique régulière.\n- **lepticur 10 mg (tropatépine, correctif sep) :** syndromes parkinsoniens induits par les neuroleptiques ; en moyenne **2–3 cp/j** (`rcp 4.1, 4.2`).\n- **sulfarlem s 25 mg (anétholtrithione, hyposialie) :** traitement d'appoint des **hyposialies médicamenteuses** ; **1 cp 3×/j au moment des repas** (effet après quelques jours) (`rcp 4.1, 4.2`).\n\n## 2. points de vigilance & angles morts\n- **lepticur (`rcp 4.3, 4.4`) :** ci glaucome angle fermé, rétention urinaire, cardiopathies décompensées. alerte **iléus paralytique** (douleurs + distension abdominale = urgence) ; ne pas arrêter brutalement ; risque de pharmacodépendance.\n- **sulfarlem s 25 (`rcp 4.3, 4.4`) :** **coloration plus foncée des urines = phénomène normal** (à expliquer pour éviter l'inquiétude). ci obstruction voies biliaires, allergie au blé, < 6 ans.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** sous xeroquel lp, un repas gras « ouvre les vannes » trop vite (+50 % du pic sanguin) ➔ somnolence et baisse de tension brutale. sulfarlem met quelques jours à relancer la salive et fonce normalement les urines.\n- **questions de relance :** *« à quelle heure prenez-vous votre xeroquel lp par rapport au dîner ? »* / *« avez-vous une gêne de bouche sèche, constipation ou troubles urinaires ? »*\n"
    },
    {
      "id": "rcp_leponex_apap_ritaline",
      "fichier": "docs/fiches_sources/rcp_leponex_apap_ritaline.md",
      "titre": "Clozapine, APAP Retard & Méthylphénidate (RCP)",
      "categorie": "Pharmacologie / Psychiatrie spécialisée & TDAH",
      "famille": "Antipsychotiques & Leponex",
      "sources": "RCP BDPM (`Leponex 25 mg` CIS 67513540, `Ritaline LP 20 mg` CIS 64348400) ; RCP EMA via BDPM (`Xeplion 100 mg` CIS 66614262, `Abilify Maintena 400 mg` CIS 66706942)",
      "dateVerif": "2026-12-31",
      "statutRaw": "Validé par soignant (extraction BDPM/EMA)",
      "estValide": true,
      "contientAlerte": false,
      "molecules": [
        "Leponex 25 mg",
        "Ritaline LP 20 mg",
        "Xeplion 100 mg",
        "Abilify Maintena 400 mg"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés uniquement)",
          "contenu": "- **Leponex (clozapine, 200–450 mg/j, max 900 mg/j) :** Liaison protéique ~95 % ; T1/2 ~12 h (6–26 h). Métabolisme CYP1A2, CYP3A4 (+ 2C19, 2D6). Titration stricte (12,5 mg J1) ; reprise à 12,5 mg si arrêt > 2 jours.\n- **Xeplion (palipéridone IM, 25–150 mg/mois) :** Initiation J1 150 mg + J8 100 mg (deltoïde). T1/2 apparente 25–49 j (libération ≥ 4 mois). Liaison 74 %. Excrétion rénale 59 % inchangée (pas de métabolisme CYP majeur) ; déconseillé si ClCr < 50 mL/min.\n- **Abilify Maintena (aripiprazole IM, 400 mg/mois) :** Tolérance orale préalable + 14 j oral si 1 injection initiale (ou 2 injections + 20 mg). Liaison > 99 % (albumine). T1/2 terminale 29,9–46,5 j. Métabolisme CYP2D6 & CYP3A4 (doses réduites à 300/200 mg si inhibiteurs ; éviter inducteurs).\n- **Ritaline LP (méthylphénidate, max 60 mg enfant / 80 mg adulte) :** 50 % LI + 50 % différée (4 h). Liaison faible (10–33 %) ; T1/2 ~3,3 h. Métabolisme CES1A1 (pas de CYP majeur). Prescription initiale annuelle spécialiste."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Leponex (risques vitaux) :** Agranulocytose (NFS hebdo 18 sem, puis mensuelle jusqu'à S52, /12 sem an 2, /an après ; arrêt < 1000 PNN/mm³), myocardite (2 premiers mois), iléus/constipation sévère, convulsions (> 450 mg/j). **Tabac** (inducteur CYP1A2) : arrêt brutal du tabac = hausse brutale clozapinémie (surdosage). **Caféine** : arrêt 5 j = baisse ~50 %. **Alcool/BZD** : sédation + risque collapsus.\n- **APAP Retard :** Ne pas utiliser en phase aiguë. **Xeplion** : prudence si QTc long, SMN, SEP avec psychostimulants. **Abilify Maintena** : troubles du contrôle des impulsions (jeu pathologique, achats, hypersexualité). **Alcool** : potentialisation sédation SNC.\n- **Ritaline LP :** CI cardiovasculaires, glaucome, IMAO (14 j), psychose/manie non contrôlée. **Alcool** : exacerbe effets centraux et à forte dose transforme le profil LP en libération immédiate (pic toxique)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Leponex & tabac/café :** « Le tabac et le café modifient la vitesse à laquelle votre foie détruit la clozapine : tout changement brusque de cigarette ou de café nécessite d'en parler au médecin pour ajuster la dose. »\n- **Ritaline LP & alcool :** « À forte dose, l'alcool dissout l'enrobage retard : toute la dose de la journée passe d'un coup. »\n- **Questions participatives :** *« Si vous décidez de réduire ou d'arrêter le tabac (ou la vape/cannabis), qui prévenez-vous en premier ? »* / *« Comment surveillez-vous votre transit sous clozapine ? »*"
        }
      ],
      "searchBlob": "# fiche-source : clozapine, apap retard & méthylphénidate (rcp)\n- **catégorie :** pharmacologie / psychiatrie spécialisée & tdah\n- **sources primaires :** rcp bdpm (`leponex 25 mg` cis 67513540, `ritaline lp 20 mg` cis 64348400) ; rcp ema via bdpm (`xeplion 100 mg` cis 66614262, `abilify maintena 400 mg` cis 66706942)\n- **date de vérification humaine :** 2026-12-31\n- **statut :** validé par soignant (extraction bdpm/ema)\n\n## 1. données cliniques clés (faits vérifiés uniquement)\n- **leponex (clozapine, 200–450 mg/j, max 900 mg/j) :** liaison protéique ~95 % ; t1/2 ~12 h (6–26 h). métabolisme cyp1a2, cyp3a4 (+ 2c19, 2d6). titration stricte (12,5 mg j1) ; reprise à 12,5 mg si arrêt > 2 jours.\n- **xeplion (palipéridone im, 25–150 mg/mois) :** initiation j1 150 mg + j8 100 mg (deltoïde). t1/2 apparente 25–49 j (libération ≥ 4 mois). liaison 74 %. excrétion rénale 59 % inchangée (pas de métabolisme cyp majeur) ; déconseillé si clcr < 50 ml/min.\n- **abilify maintena (aripiprazole im, 400 mg/mois) :** tolérance orale préalable + 14 j oral si 1 injection initiale (ou 2 injections + 20 mg). liaison > 99 % (albumine). t1/2 terminale 29,9–46,5 j. métabolisme cyp2d6 & cyp3a4 (doses réduites à 300/200 mg si inhibiteurs ; éviter inducteurs).\n- **ritaline lp (méthylphénidate, max 60 mg enfant / 80 mg adulte) :** 50 % li + 50 % différée (4 h). liaison faible (10–33 %) ; t1/2 ~3,3 h. métabolisme ces1a1 (pas de cyp majeur). prescription initiale annuelle spécialiste.\n\n## 2. points de vigilance & angles morts\n- **leponex (risques vitaux) :** agranulocytose (nfs hebdo 18 sem, puis mensuelle jusqu'à s52, /12 sem an 2, /an après ; arrêt < 1000 pnn/mm³), myocardite (2 premiers mois), iléus/constipation sévère, convulsions (> 450 mg/j). **tabac** (inducteur cyp1a2) : arrêt brutal du tabac = hausse brutale clozapinémie (surdosage). **caféine** : arrêt 5 j = baisse ~50 %. **alcool/bzd** : sédation + risque collapsus.\n- **apap retard :** ne pas utiliser en phase aiguë. **xeplion** : prudence si qtc long, smn, sep avec psychostimulants. **abilify maintena** : troubles du contrôle des impulsions (jeu pathologique, achats, hypersexualité). **alcool** : potentialisation sédation snc.\n- **ritaline lp :** ci cardiovasculaires, glaucome, imao (14 j), psychose/manie non contrôlée. **alcool** : exacerbe effets centraux et à forte dose transforme le profil lp en libération immédiate (pic toxique).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **leponex & tabac/café :** « le tabac et le café modifient la vitesse à laquelle votre foie détruit la clozapine : tout changement brusque de cigarette ou de café nécessite d'en parler au médecin pour ajuster la dose. »\n- **ritaline lp & alcool :** « à forte dose, l'alcool dissout l'enrobage retard : toute la dose de la journée passe d'un coup. »\n- **questions participatives :** *« si vous décidez de réduire ou d'arrêter le tabac (ou la vape/cannabis), qui prévenez-vous en premier ? »* / *« comment surveillez-vous votre transit sous clozapine ? »*\n"
    },
    {
      "id": "rcp_sommeil_circadin_stilnox_imovane",
      "fichier": "docs/fiches_sources/rcp_sommeil_circadin_stilnox_imovane.md",
      "titre": "RCP Sommeil (Circadin, Stilnox, Imovane)",
      "categorie": "Psychiatrie / Sommeil (RCP officiels)",
      "famille": "Sommeil & Hypnotiques",
      "sources": "BDPM/ANSM & EMA — CIS `68578854` (Circadin 2 mg LP), CIS `63179285` (Stilnox 10 mg, 08/02/2024), CIS `68508795` (Imovane 7,5 mg, 30/10/2025)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM/EMA — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "68578854",
        "63179285",
        "68508795",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Circadin 2 mg LP (mélatonine, ≥ 55 ans) :** 2 mg 1×/j, **1–2 h avant coucher et après repas**, jusqu'à 13 sem. ; **avaler entier (ne pas écraser/mâcher)** (`RCP 4.2`). $t_{1/2}$ = 3,5–4 h ; liaison protéique ~60 % (albumine) ; EPP ~85 % (biodisponibilité ~15 %) ; élimination rénale métabolites 89 % (`RCP 5.2`).\n- **Stilnox 10 mg (zolpidem) :** Adulte 10 mg au coucher (max 4 sem.) ; **sujet âgé/fragilisé ou IH : 5 mg** (`RCP 4.2`). $t_{1/2}$ = 2,4 h (3 h âgé ; **~10 h si IH**) ; **liaison protéique ~92 %** ; métabolisme hépatique, urines 60 % / fèces 40 %, non dialysable (`RCP 5.2`).\n- **Imovane 7,5 mg (zopiclone) :** < 65 ans : 7,5 mg au coucher au lit (max 4 sem.) ; **> 65 ans, IH, IR ou IR modérée : 3,75 mg/j** (`RCP 4.2`). $t_{1/2}$ = ~5 h (~7 h âgé) ; **liaison protéique ~45 %** (non saturable, faible risque défixation) ; urines 80 % métabolites (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Terrains :** Circadin déconseillé si IH ou maladie auto-immune, prudence si IR (`RCP 4.2, 4.4`). Stilnox/Imovane CI si IRS, SAOS, IH sévère, myasthénie, comportements complexes du sommeil (`RCP 4.3`) ; Imovane CI si allergie au blé (`RCP 4.3`).\n- **Vigilance & Dépendance :** Stilnox : risque psychomoteur si < 8 h avant activité nécessitant vigilance ; dépendance/rebond si > 4 sem. (`RCP 4.4`).\n- **Intrication alimentation/protéines :** Circadin : prise **après repas** (aliments retardent $T_{max}$ 0,75 h ➔ 3 h `RCP 5.2`). Stilnox forte liaison (92 %) vs Imovane faible (45 %)."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Circadin LP = comprimé « à libération lente » à ne jamais écraser ; Stilnox (92 % lié) vs Imovane (45 % lié) illustre concrètement le rôle de l'albumine.\n- **Questions de relance :** *« Prenez-vous votre traitement juste avant de vous allonger ou trop tôt/tard ? »* / *« Avez-vous remarqué un délai d'au moins 8 h avant de conduire le matin ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp sommeil (circadin, stilnox, imovane)\n- **catégorie :** psychiatrie / sommeil (rcp officiels)\n- **sources primaires :** bdpm/ansm & ema — cis `68578854` (circadin 2 mg lp), cis `63179285` (stilnox 10 mg, 08/02/2024), cis `68508795` (imovane 7,5 mg, 30/10/2025)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm/ema — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **circadin 2 mg lp (mélatonine, ≥ 55 ans) :** 2 mg 1×/j, **1–2 h avant coucher et après repas**, jusqu'à 13 sem. ; **avaler entier (ne pas écraser/mâcher)** (`rcp 4.2`). $t_{1/2}$ = 3,5–4 h ; liaison protéique ~60 % (albumine) ; epp ~85 % (biodisponibilité ~15 %) ; élimination rénale métabolites 89 % (`rcp 5.2`).\n- **stilnox 10 mg (zolpidem) :** adulte 10 mg au coucher (max 4 sem.) ; **sujet âgé/fragilisé ou ih : 5 mg** (`rcp 4.2`). $t_{1/2}$ = 2,4 h (3 h âgé ; **~10 h si ih**) ; **liaison protéique ~92 %** ; métabolisme hépatique, urines 60 % / fèces 40 %, non dialysable (`rcp 5.2`).\n- **imovane 7,5 mg (zopiclone) :** < 65 ans : 7,5 mg au coucher au lit (max 4 sem.) ; **> 65 ans, ih, ir ou ir modérée : 3,75 mg/j** (`rcp 4.2`). $t_{1/2}$ = ~5 h (~7 h âgé) ; **liaison protéique ~45 %** (non saturable, faible risque défixation) ; urines 80 % métabolites (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **terrains :** circadin déconseillé si ih ou maladie auto-immune, prudence si ir (`rcp 4.2, 4.4`). stilnox/imovane ci si irs, saos, ih sévère, myasthénie, comportements complexes du sommeil (`rcp 4.3`) ; imovane ci si allergie au blé (`rcp 4.3`).\n- **vigilance & dépendance :** stilnox : risque psychomoteur si < 8 h avant activité nécessitant vigilance ; dépendance/rebond si > 4 sem. (`rcp 4.4`).\n- **intrication alimentation/protéines :** circadin : prise **après repas** (aliments retardent $t_{max}$ 0,75 h ➔ 3 h `rcp 5.2`). stilnox forte liaison (92 %) vs imovane faible (45 %).\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** circadin lp = comprimé « à libération lente » à ne jamais écraser ; stilnox (92 % lié) vs imovane (45 % lié) illustre concrètement le rôle de l'albumine.\n- **questions de relance :** *« prenez-vous votre traitement juste avant de vous allonger ou trop tôt/tard ? »* / *« avez-vous remarqué un délai d'au moins 8 h avant de conduire le matin ? »*\n"
    },
    {
      "id": "rcp_thymoregulateurs_lamictal",
      "fichier": "docs/fiches_sources/rcp_thymoregulateurs_lamictal.md",
      "titre": "RCP Thymorégulateurs — Lamictal (lamotrigine)",
      "categorie": "Psychiatrie / Thymorégulateurs (RCP officiel)",
      "famille": "Thymorégulateurs",
      "sources": "BDPM/ANSM — CIS `69658075` (Lamictal 100 mg)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "69658075",
        "2026-12-30",
        "12,5 mg/j",
        "25 mg/j",
        "50 mg/j",
        "50",
        "100",
        "200"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Titration stricte bipolaire (≥ 18 ans, `RCP 4.2`) :**\n  - Monothérapie : S1-2 **25 mg/j** ➔ S3-4 **50 mg/j** ➔ S5 **100 mg/j** ➔ S6 cible **200 mg/j** (100–400 mg).\n  - **Avec valproate (Dépakote) :** doses **divisées par 2** (`12,5 mg/j` ➔ `25 mg/j` ➔ `50 mg/j` ➔ cible **100 mg/j**, max 200 mg) car le valproate bloque la glucuroconjugaison !\n  - **Avec inducteurs (carbamazépine...) :** doses **doublées** (`50` ➔ `100` ➔ `200` ➔ `300–400 mg/j`).\n- **Terrains (`RCP 4.2`) :** Âgé : aucune adaptation. **IH modérée (Child B) : -50 % ; IH sévère (Child C) : -75 %.** IR : prudence.\n- **PK (`RCP 5.2`) :** **Liaison protéique ~55 %** (faible risque défixation), métabolisme UGT, $t_{1/2}$ **~33 h** (**~70 h avec valproate** ; ~14 h avec inducteurs ; 43–57 h en IR)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Éruptions cutanées graves (`RCP 4.4`) :** Risque de **Stevens-Johnson (SSJ), Lyell (NET), DRESS** (risque accru si titration trop rapide ou association au valproate). **Toute éruption cutanée = avis médical urgent + arrêt (ne jamais réintroduire si SSJ/NET/DRESS).**\n- **Contraception œstroprogestative (`RCP 4.4`) :** Éthinylestradiol/lévonorgestrel **double la clairance** de la lamotrigine (baisse d'efficacité pendant prise, hausse toxique pendant la semaine d'arrêt !).\n- **Autres (`RCP 4.4`) :** Brugada / classe IB, arrêt progressif (2 sem.), photosensibilité."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** La montée très lente par paliers (6 semaines) habitue le système immunitaire et protège la peau ; sauter un palier ou reprendre sans re-titrer après un arrêt expose à une réaction cutanée grave.\n- **Questions de relance :** *« Savez-vous quoi faire si une plaque ou un bouton apparaît sur la peau, ou si vous arrêtez plusieurs jours ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp thymorégulateurs — lamictal (lamotrigine)\n- **catégorie :** psychiatrie / thymorégulateurs (rcp officiel)\n- **sources primaires :** bdpm/ansm — cis `69658075` (lamictal 100 mg)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **titration stricte bipolaire (≥ 18 ans, `rcp 4.2`) :**\n  - monothérapie : s1-2 **25 mg/j** ➔ s3-4 **50 mg/j** ➔ s5 **100 mg/j** ➔ s6 cible **200 mg/j** (100–400 mg).\n  - **avec valproate (dépakote) :** doses **divisées par 2** (`12,5 mg/j` ➔ `25 mg/j` ➔ `50 mg/j` ➔ cible **100 mg/j**, max 200 mg) car le valproate bloque la glucuroconjugaison !\n  - **avec inducteurs (carbamazépine...) :** doses **doublées** (`50` ➔ `100` ➔ `200` ➔ `300–400 mg/j`).\n- **terrains (`rcp 4.2`) :** âgé : aucune adaptation. **ih modérée (child b) : -50 % ; ih sévère (child c) : -75 %.** ir : prudence.\n- **pk (`rcp 5.2`) :** **liaison protéique ~55 %** (faible risque défixation), métabolisme ugt, $t_{1/2}$ **~33 h** (**~70 h avec valproate** ; ~14 h avec inducteurs ; 43–57 h en ir).\n\n## 2. points de vigilance & angles morts\n- **éruptions cutanées graves (`rcp 4.4`) :** risque de **stevens-johnson (ssj), lyell (net), dress** (risque accru si titration trop rapide ou association au valproate). **toute éruption cutanée = avis médical urgent + arrêt (ne jamais réintroduire si ssj/net/dress).**\n- **contraception œstroprogestative (`rcp 4.4`) :** éthinylestradiol/lévonorgestrel **double la clairance** de la lamotrigine (baisse d'efficacité pendant prise, hausse toxique pendant la semaine d'arrêt !).\n- **autres (`rcp 4.4`) :** brugada / classe ib, arrêt progressif (2 sem.), photosensibilité.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** la montée très lente par paliers (6 semaines) habitue le système immunitaire et protège la peau ; sauter un palier ou reprendre sans re-titrer après un arrêt expose à une réaction cutanée grave.\n- **questions de relance :** *« savez-vous quoi faire si une plaque ou un bouton apparaît sur la peau, ou si vous arrêtez plusieurs jours ? »*\n"
    },
    {
      "id": "rcp_thymoregulateurs_teralithe_depakote",
      "fichier": "docs/fiches_sources/rcp_thymoregulateurs_teralithe_depakote.md",
      "titre": "RCP Thymorégulateurs (Téralithe, Dépakote)",
      "categorie": "Psychiatrie / Thymorégulateurs (RCP officiels)",
      "famille": "Thymorégulateurs",
      "sources": "BDPM/ANSM — CIS `62124478` (Téralithe 250 mg, 28/07/2026) ; CIS `66508736` (Dépakote 250 mg, 03/11/2026)",
      "dateVerif": "`2026-12-30` (extrait verbatim BDPM — à relire par soignant)",
      "statutRaw": "À compléter (relecture soignant pour passage en Validé)",
      "estValide": false,
      "contientAlerte": false,
      "molecules": [
        "62124478",
        "66508736",
        "2026-12-30"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (RCP vérifiés)",
          "contenu": "- **Téralithe 250 mg (lithium LI) :** **Au cours des repas** (dose max le soir), lithiémie cible **0,5–0,8 mEq/l** prélevée le matin **12 h après la prise du soir** (`RCP 4.2`). Âgé : doses plus basses. $t_{1/2}$ **~24 h** (équilibre 5–8 j), **excrétion rénale 90 %** (compétition lithium/sodium au tubule proximal ; dialysable) (`RCP 5.2`).\n- **Dépakote 250 mg (divalproate) :** Manie bipolaire : début 750 mg/j (moyenne 1 000–2 000 mg/j) ; âgé : réduire dose initiale (`RCP 4.2`). Biodisp. ~100 %, **liaison protéique très importante, dose-dépendante et saturable** (fraction libre ~10 %), $t_{1/2}$ **15–17 h**, glucuroconjugaison (`RCP 5.2`)."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Téralithe (`RCP 4.3, 4.4`) :** CI si IR sans suivi strict, IC, Brugada, Addison, allaitement, allergie blé. **Hydratation & apports sodés stables** (régime sans sel, diarrhée, fièvre, forte chaleur/travail = **surdosage**). Déconseillé : AINS, IEC, ARA2, diurétiques, carbamazépine. Suivi : lithiémie, créat, TSH, calcémie, ECG ; consulter si polyurie/polydipsie.\n- **Dépakote (`RCP 4.3, 4.4`) :** **Programme prévention grossesse** (tératogène majeur : CI grossesse/femme en âge de procréer sauf échec/intolérance + contraception + attestation annuelle). Hommes : contraception pendant et **≥ 3 mois après arrêt** (TND). CI hépatite, millepertuis, POLG. Suivi bilan hépatique (6 mois), NFS/plaquettes, TP ; alerte confusion/hyperammoniémie."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées :** Lithium et sel (sodium) partagent la même « porte » au rein : si on manque d'eau ou de sel (chaleur, gastro), le rein retient le lithium ➔ risque toxique.\n- **Questions de relance :** *« Que faites-vous si vous avez de la fièvre, une gastro ou travaillez à la chaleur ? »* / *« Savez-vous quels antalgiques éviter (AINS) ? »*"
        }
      ],
      "searchBlob": "# fiche-source : rcp thymorégulateurs (téralithe, dépakote)\n- **catégorie :** psychiatrie / thymorégulateurs (rcp officiels)\n- **sources primaires :** bdpm/ansm — cis `62124478` (téralithe 250 mg, 28/07/2026) ; cis `66508736` (dépakote 250 mg, 03/11/2026)\n- **date de vérification humaine :** `2026-12-30` (extrait verbatim bdpm — à relire par soignant)\n- **statut :** à compléter (relecture soignant pour passage en validé)\n\n## 1. données cliniques clés (rcp vérifiés)\n- **téralithe 250 mg (lithium li) :** **au cours des repas** (dose max le soir), lithiémie cible **0,5–0,8 meq/l** prélevée le matin **12 h après la prise du soir** (`rcp 4.2`). âgé : doses plus basses. $t_{1/2}$ **~24 h** (équilibre 5–8 j), **excrétion rénale 90 %** (compétition lithium/sodium au tubule proximal ; dialysable) (`rcp 5.2`).\n- **dépakote 250 mg (divalproate) :** manie bipolaire : début 750 mg/j (moyenne 1 000–2 000 mg/j) ; âgé : réduire dose initiale (`rcp 4.2`). biodisp. ~100 %, **liaison protéique très importante, dose-dépendante et saturable** (fraction libre ~10 %), $t_{1/2}$ **15–17 h**, glucuroconjugaison (`rcp 5.2`).\n\n## 2. points de vigilance & angles morts\n- **téralithe (`rcp 4.3, 4.4`) :** ci si ir sans suivi strict, ic, brugada, addison, allaitement, allergie blé. **hydratation & apports sodés stables** (régime sans sel, diarrhée, fièvre, forte chaleur/travail = **surdosage**). déconseillé : ains, iec, ara2, diurétiques, carbamazépine. suivi : lithiémie, créat, tsh, calcémie, ecg ; consulter si polyurie/polydipsie.\n- **dépakote (`rcp 4.3, 4.4`) :** **programme prévention grossesse** (tératogène majeur : ci grossesse/femme en âge de procréer sauf échec/intolérance + contraception + attestation annuelle). hommes : contraception pendant et **≥ 3 mois après arrêt** (tnd). ci hépatite, millepertuis, polg. suivi bilan hépatique (6 mois), nfs/plaquettes, tp ; alerte confusion/hyperammoniémie.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées :** lithium et sel (sodium) partagent la même « porte » au rein : si on manque d'eau ou de sel (chaleur, gastro), le rein retient le lithium ➔ risque toxique.\n- **questions de relance :** *« que faites-vous si vous avez de la fièvre, une gastro ou travaillez à la chaleur ? »* / *« savez-vous quels antalgiques éviter (ains) ? »*\n"
    },
    {
      "id": "sommeil_hygiene_circadien",
      "fichier": "docs/fiches_sources/sommeil_hygiene_circadien.md",
      "titre": "Sommeil & hygiène du rythme circadien",
      "categorie": "Sommeil",
      "famille": "Sommeil & Hypnotiques",
      "sources": "`⛔ [ABSENT DU DOSSIER — À vérifier dans HAS / INSV / protocole HDJ]`",
      "dateVerif": "`[AAAA-MM-JJ]`",
      "statutRaw": "À compléter (validation soignant requise)",
      "estValide": false,
      "contientAlerte": true,
      "molecules": [
        "[AAAA-MM-JJ]"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés uniquement)",
          "contenu": "- **Mécanisme / Régulation :** Alternance veille-sommeil régulée par deux processus : pression homéostatique (accumulation d'adénosine à l'éveil) et horloge circadienne (noyaux suprachiasmatiques, mélatonine freinée par la lumière). `⛔ [À vérifier dans la source HAS]`\n- **Paramètres quantitatifs / Seuils :** Durée optimale variable selon les individus ; latence et architecture des cycles `⛔ [ABSENT DU DOSSIER — À vérifier dans la source primaire]`.\n- **Facteurs nutritionnels & substances :** Caféine (antagoniste adénosine), alcool (sédation initiale puis fragmentation nocturne), repas tardif (élévation thermique et inconfort). `⛔ [À vérifier dans la source HAS]`\n- **Intrication corps-esprit / somatisation :** L'hyperéveil cognitif ou émotionnel (ruminations, anxiété de performance) active l'axe corticotrope et le système sympathique, bloquant l'endormissement."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Terrains particuliers :** SAOS non dépisté, douleurs chroniques, troubles anxiodépressifs, travail posté/horaires décalés, iatrogénie (corticoïdes, certains antidépresseurs, diurétiques le soir). `⛔ [À vérifier selon protocole HDJ]`\n- **Interactions mode de vie :** Écrans / lumière bleue tardive (freinage mélatonine) ; siestes longues/tardives (chute de pression homéostatique le soir).\n- **Erreurs fréquentes patients :** Rester éveillé au lit (conditionnement lit = éveil), compenser par grasse matinée le week-end (décalage de phase), automédication par alcool ou sédatifs."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes)",
          "contenu": "- **Analogies validées (distinctes du fait biologique) :**\n  - *Pression de sommeil :* comme une « jauge de fatigue » qui se remplit le jour ; une sieste tardive vide la jauge avant le coucher.\n  - *Horloge biologique :* comme un chef d'orchestre réglé par la lumière du matin et la régularité de l'heure de lever.\n- **Questions de relance participative :**\n  - *« À quel moment du soir sentez-vous vos premiers signaux de sommeil, et que faites-vous à ce moment-là ? »*\n  - *« Quel petit ajustement vous semble réaliste dès cette semaine sans bouleverser votre rythme ? »*"
        }
      ],
      "searchBlob": "# fiche-source : sommeil & hygiène du rythme circadien\n- **catégorie :** sommeil\n- **sources primaires :** `⛔ [absent du dossier — à vérifier dans has / insv / protocole hdj]`\n- **date de vérification humaine :** `[aaaa-mm-jj]`\n- **statut :** à compléter (validation soignant requise)\n\n## 1. données cliniques clés (faits vérifiés uniquement)\n- **mécanisme / régulation :** alternance veille-sommeil régulée par deux processus : pression homéostatique (accumulation d'adénosine à l'éveil) et horloge circadienne (noyaux suprachiasmatiques, mélatonine freinée par la lumière). `⛔ [à vérifier dans la source has]`\n- **paramètres quantitatifs / seuils :** durée optimale variable selon les individus ; latence et architecture des cycles `⛔ [absent du dossier — à vérifier dans la source primaire]`.\n- **facteurs nutritionnels & substances :** caféine (antagoniste adénosine), alcool (sédation initiale puis fragmentation nocturne), repas tardif (élévation thermique et inconfort). `⛔ [à vérifier dans la source has]`\n- **intrication corps-esprit / somatisation :** l'hyperéveil cognitif ou émotionnel (ruminations, anxiété de performance) active l'axe corticotrope et le système sympathique, bloquant l'endormissement.\n\n## 2. points de vigilance & angles morts\n- **terrains particuliers :** saos non dépisté, douleurs chroniques, troubles anxiodépressifs, travail posté/horaires décalés, iatrogénie (corticoïdes, certains antidépresseurs, diurétiques le soir). `⛔ [à vérifier selon protocole hdj]`\n- **interactions mode de vie :** écrans / lumière bleue tardive (freinage mélatonine) ; siestes longues/tardives (chute de pression homéostatique le soir).\n- **erreurs fréquentes patients :** rester éveillé au lit (conditionnement lit = éveil), compenser par grasse matinée le week-end (décalage de phase), automédication par alcool ou sédatifs.\n\n## 3. pistes pédagogiques etp (non infantilisantes)\n- **analogies validées (distinctes du fait biologique) :**\n  - *pression de sommeil :* comme une « jauge de fatigue » qui se remplit le jour ; une sieste tardive vide la jauge avant le coucher.\n  - *horloge biologique :* comme un chef d'orchestre réglé par la lumière du matin et la régularité de l'heure de lever.\n- **questions de relance participative :**\n  - *« à quel moment du soir sentez-vous vos premiers signaux de sommeil, et que faites-vous à ce moment-là ? »*\n  - *« quel petit ajustement vous semble réaliste dès cette semaine sans bouleverser votre rythme ? »*\n"
    },
    {
      "id": "toxicologie_imv_psychotropes",
      "fichier": "docs/fiches_sources/toxicologie_imv_psychotropes.md",
      "titre": "Toxicologie clinique des IMV & Psychotropes",
      "categorie": "Pharmacologie / Toxicologie d'urgence & Prévention post-IMV",
      "famille": "Toxicologie / Urgences",
      "sources": "RFE communes SRLF–SFMU (Mégarbane et al., 2020) ; CE-MIR Collège Médecine Intensive-Réanimation (Item 337 — Intoxications aiguës) ; RCP ANSM `Flumazénil` (CIS 69473824) ; RCP BDPM psychotropes (28 fiches) ; `ameli.fr` / `3114`",
      "dateVerif": "2026-12-31",
      "statutRaw": "Validé par soignant (extraction SRLF/SFMU/CE-MIR/ANSM)",
      "estValide": true,
      "contientAlerte": false,
      "molecules": [
        "Flumazénil",
        "ameli.fr",
        "3114",
        "CE-MIR Item 337",
        "CE-MIR",
        "SRLF–SFMU 2020",
        "Xeroquel LP",
        "Effexor LP"
      ],
      "sections": [
        {
          "titre": "1. Données cliniques clés (faits vérifiés uniquement)",
          "contenu": "- **Épidémiologie & Co-ingestions (`CE-MIR Item 337`) :** ~85 % des IMV impliquent des psychotropes (surtout **BZD/hypnotiques**), puis antalgiques (**paracétamol**, morphiniques). Co-ingestion fréquente d'**éthanol** (synergie dépressive SNC/respiratoire).\n- **Toxiques fonctionnels vs lésionnels (`CE-MIR`, `SRLF–SFMU 2020`) :**\n  - *Fonctionnels* (BZD, neuroleptiques, morphiniques, ISRS) : atteinte réversible (coma, dépression respiratoire) si fonctions vitales maintenues ; attention aux **formes LP** (`Xeroquel LP`, `Effexor LP`, `Ritaline LP`, `Téralithe LP`) à pic retardé/prolongé.\n  - *Lésionnels / Cardiotropes* : **Paracétamol** (asymptomatique 24 h puis cytolyse hépatique ; **paracétamolémie systématique** entre H4–H8 + **N-acétylcystéine**), **Lithium** (atteinte neuro/rénale ; **hémodialyse** si grave ; charbon activé inefficace), **Tricycliques / Venlafaxine / Antipsychotiques** (ECG : élargissement QRS, QTc, convulsions).\n- **Antidotes & Pièges (`RCP Flumazénil`, `CE-MIR`) :**\n  - **Flumazénil (Anexate)** (antagoniste BZD) : **CI si co-ingestion d'antidépresseurs** (tricycliques, etc.) ou hypothermie/collapsus ➔ risque de **convulsions et troubles du rythme** ; $t_{1/2}$ courte (40–80 min) ➔ risque de ré-endormissement.\n  - **Naloxone** (antagoniste opioïdes/`Subutex`/`Méthadone`) : $t_{1/2}$ très courte ➔ relais IVSE nécessaire en urgence.\n  - **Charbon activé** : uniquement si < 2 h (sauf LP), patient conscient sans trouble de déglutition, et inefficace sur **lithium**/métaux."
        },
        {
          "titre": "2. Points de vigilance & angles morts",
          "contenu": "- **Récupérer les boîtes/blisters (`CE-MIR`) :** indispensable pour les secours (`15`/`112`) afin d'identifier les formes LP et les co-ingestions silencieuses (paracétamol).\n- **Délai d'évaluation psychiatrique (`SFMU 2021`, `SRLF 2020`) :** attendre la stabilisation somatique **et** une récupération cognitive suffisante (sinon amnésie ou sémiologie faussée, notamment sous BZD).\n- **Prélèvement conservatoire + ECG + β-HCG (`SRLF–SFMU`) :** systématiques selon contexte en urgence."
        },
        {
          "titre": "3. Pistes pédagogiques ETP (non infantilisantes, post-IMV / entourage)",
          "contenu": "- **Le piège du \"je ne sens rien\" :** « Certains médicaments (paracétamol, formes LP, lithium) agissent à retardement sur le foie, le rein ou le cœur : ne pas dormir ne veut pas dire qu'il n'y a pas de danger. »\n- **Réflexes vitaux & Entourage :** « En cas de prise massive : appeler le `15` ou `112` sans attendre, ne pas faire vomir, ne rien faire boire, et garder toutes les boîtes vides pour les secours. En cas de crise suicidaire avant le geste : `3114` (24/7). »\n- **Questions participatives :** *« Savez-vous pourquoi il ne faut jamais attendre les symptômes après une prise de paracétamol ou de comprimés LP ? »* / *« Qui et quels numéros figurent dans votre plan de sécurité ? »*"
        }
      ],
      "searchBlob": "# fiche-source : toxicologie clinique des imv & psychotropes\n- **catégorie :** pharmacologie / toxicologie d'urgence & prévention post-imv\n- **sources primaires :** rfe communes srlf–sfmu (mégarbane et al., 2020) ; ce-mir collège médecine intensive-réanimation (item 337 — intoxications aiguës) ; rcp ansm `flumazénil` (cis 69473824) ; rcp bdpm psychotropes (28 fiches) ; `ameli.fr` / `3114`\n- **date de vérification humaine :** 2026-12-31\n- **statut :** validé par soignant (extraction srlf/sfmu/ce-mir/ansm)\n\n## 1. données cliniques clés (faits vérifiés uniquement)\n- **épidémiologie & co-ingestions (`ce-mir item 337`) :** ~85 % des imv impliquent des psychotropes (surtout **bzd/hypnotiques**), puis antalgiques (**paracétamol**, morphiniques). co-ingestion fréquente d'**éthanol** (synergie dépressive snc/respiratoire).\n- **toxiques fonctionnels vs lésionnels (`ce-mir`, `srlf–sfmu 2020`) :**\n  - *fonctionnels* (bzd, neuroleptiques, morphiniques, isrs) : atteinte réversible (coma, dépression respiratoire) si fonctions vitales maintenues ; attention aux **formes lp** (`xeroquel lp`, `effexor lp`, `ritaline lp`, `téralithe lp`) à pic retardé/prolongé.\n  - *lésionnels / cardiotropes* : **paracétamol** (asymptomatique 24 h puis cytolyse hépatique ; **paracétamolémie systématique** entre h4–h8 + **n-acétylcystéine**), **lithium** (atteinte neuro/rénale ; **hémodialyse** si grave ; charbon activé inefficace), **tricycliques / venlafaxine / antipsychotiques** (ecg : élargissement qrs, qtc, convulsions).\n- **antidotes & pièges (`rcp flumazénil`, `ce-mir`) :**\n  - **flumazénil (anexate)** (antagoniste bzd) : **ci si co-ingestion d'antidépresseurs** (tricycliques, etc.) ou hypothermie/collapsus ➔ risque de **convulsions et troubles du rythme** ; $t_{1/2}$ courte (40–80 min) ➔ risque de ré-endormissement.\n  - **naloxone** (antagoniste opioïdes/`subutex`/`méthadone`) : $t_{1/2}$ très courte ➔ relais ivse nécessaire en urgence.\n  - **charbon activé** : uniquement si < 2 h (sauf lp), patient conscient sans trouble de déglutition, et inefficace sur **lithium**/métaux.\n\n## 2. points de vigilance & angles morts\n- **récupérer les boîtes/blisters (`ce-mir`) :** indispensable pour les secours (`15`/`112`) afin d'identifier les formes lp et les co-ingestions silencieuses (paracétamol).\n- **délai d'évaluation psychiatrique (`sfmu 2021`, `srlf 2020`) :** attendre la stabilisation somatique **et** une récupération cognitive suffisante (sinon amnésie ou sémiologie faussée, notamment sous bzd).\n- **prélèvement conservatoire + ecg + β-hcg (`srlf–sfmu`) :** systématiques selon contexte en urgence.\n\n## 3. pistes pédagogiques etp (non infantilisantes, post-imv / entourage)\n- **le piège du \"je ne sens rien\" :** « certains médicaments (paracétamol, formes lp, lithium) agissent à retardement sur le foie, le rein ou le cœur : ne pas dormir ne veut pas dire qu'il n'y a pas de danger. »\n- **réflexes vitaux & entourage :** « en cas de prise massive : appeler le `15` ou `112` sans attendre, ne pas faire vomir, ne rien faire boire, et garder toutes les boîtes vides pour les secours. en cas de crise suicidaire avant le geste : `3114` (24/7). »\n- **questions participatives :** *« savez-vous pourquoi il ne faut jamais attendre les symptômes après une prise de paracétamol ou de comprimés lp ? »* / *« qui et quels numéros figurent dans votre plan de sécurité ? »*\n"
    }
  ]
};
