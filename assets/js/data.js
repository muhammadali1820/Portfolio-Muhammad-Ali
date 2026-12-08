/*
 * Portfolio content.
 * Every number here comes from the CV, a GitHub README or the BOT-2 report.
 * To add a project: copy one object in PROJECTS, give it a new unique `slug`,
 * and fill in the fields. It appears on the home page and gets its own page at
 * project.html?p=<slug>.
 */

const PROFILE = {
  name: "Muhammad Ali",
  role: "AI Engineer",
  focus: "Medical AI · Brain–Computer Interfaces · Computer Vision",
  location: "Islamabad, Pakistan",
  email: "mohamadali18205@gmail.com",
  github: "https://github.com/muhammadali1820",
  linkedin: "https://linkedin.com/in/muhammad-ali-software",
  cv: "assets/docs/Muhammad_Ali_CV.pdf",
  photo: "assets/img/profile.jpg",
  seeking: "Seeking a funded MS Research Assistantship in Medical AI, BCI or Computer Vision",
};

const CATEGORIES = {
  research: "Research",
  cv: "Computer Vision",
  nlp: "NLP & LLMs",
  ml: "Machine Learning",
  web: "Web",
};

const PROJECTS = [
  /* ------------------------------------------------------------------ */
  {
    slug: "eeg-motor-imagery",
    title: "Cross-Subject EEG Motor Imagery Benchmark",
    subtitle: "Leakage, protocol and confound analysis on PhysioNet EEGMMIDB",
    year: "2026",
    categories: ["research"],
    featured: true,
    headline: "<b>Key result:</b> on 21 sensorimotor channels EEGNet drops to 64.4% and is no longer significantly better than CSP+LDA, while 8 periocular channels alone reach 65.0%, so most of the deep-learning gain is consistent with eye activity.",
    summary:
      "A leakage-free benchmark of CSP+LDA, Riemannian tangent space and EEGNet for left vs. right hand motor imagery on 103 unseen subjects, with channel controls that test which signal the decoders actually use.",
    metric: { value: "75.1%", label: "EEGNet balanced accuracy on unseen subjects" },
    cover: { type: "image", src: "assets/img/eeg/fig4_topomap_right_minus_left.png", alt: "Topographic map of right minus left hand imagery band power" },
    tags: ["EEG", "BCI", "EEGNet", "Riemannian geometry", "Statistics"],
    links: { code: "https://github.com/muhammadali1820/eeg-mi-cross-subject-benchmark" },
    detail: {
      question:
        "Published accuracies on EEGMMIDB vary widely, partly because evaluation protocols differ. This project asks three questions. How much does subject leakage inflate accuracy? How do classical and deep decoders compare under strict subject-independent evaluation? And does EEGNet's advantage come from sensorimotor activity or from non-motor channels?",
      highlights: [
        { value: "103", label: "subjects, 4,616 trials" },
        { value: "75.1%", label: "EEGNet, 64 channels (95% CI 72.9–77.2)" },
        { value: "62.4%", label: "CSP+LDA baseline (95% CI 59.9–65.0)" },
        { value: "65.0%", label: "EEGNet on 8 periocular channels alone" },
      ],
      approach: [
        "Data: PhysioNet EEG Motor Movement/Imagery Dataset, 64 channels at 160 Hz; imagined left vs. right fist (runs 4, 8, 12); 8–30 Hz band-pass, 0–4 s epochs.",
        "Excluded subjects were audited, not assumed: 88, 92 and 100 fail sampling-rate or trial-count checks; 38, 89 and 104 pass and are excluded only for comparability with prior work.",
        "Strict protocol: 5-fold GroupKFold with subject as the group. Test subjects are never used for fitting, normalisation, early stopping or model selection, and subject overlap is checked with an assert in every fold.",
        "A deliberately leaky trial-level split and a within-subject reference measure how much protocol choice moves accuracy.",
        "EEGNet: early stopping on held-out validation subjects, three seeds, hyperparameters fixed in advance (no tuning on test data).",
        "Statistics: paired Wilcoxon signed-rank tests on per-subject accuracy with Holm correction; bootstrap 95% CIs over subjects (10,000 resamples).",
      ],
      results: {
        caption: "Strict subject-independent evaluation (mean per-subject balanced accuracy)",
        headers: ["Model", "Channels", "Balanced acc.", "95% CI", "Subjects above chance"],
        rows: [
          ["CSP+LDA", "64", "62.4%", "59.9–65.0", "37.9%"],
          ["Riemannian TS + LR", "64", "61.7%", "59.7–63.7", "35.9%"],
          ["EEGNet (3 seeds)", "64", "75.1%", "72.9–77.2", "82.5%"],
          ["EEGNet", "21 sensorimotor", "64.4%", "62.1–66.7", "42.7%"],
          ["EEGNet", "8 prefrontal / periocular", "65.0%", "62.7–67.2", "45.6%"],
          ["EEGNet", "9 parieto-occipital", "58.8%", "57.0–60.6", "24.3%"],
        ],
        highlightRow: 2,
      },
      findings: [
        "EEGNet beats both classical models by 12.6 and 13.4 points (p<sub>Holm</sub> &lt; 0.0001).",
        "Restricted to 21 sensorimotor channels, EEGNet falls to 64.4% and is no longer significantly better than CSP+LDA on the same channels (+2.5 points, p<sub>Holm</sub> = 0.06).",
        "Eight prefrontal/periocular channels alone reach 65.0%, so most of the deep-learning gain is consistent with ocular activity, not better motor-imagery decoding.",
        "Subject leakage shifted accuracy by only about 4 points and depended on the model; on this dataset a task confound matters more than subject overlap.",
        "Neurophysiology checks out: the expected contralateral mu/beta desynchronisation appears over C3/C4.",
      ],
      figures: [
        { src: "assets/img/eeg/fig9_channel_controls_all.png", caption: "EEGNet channel-subset controls. Most of the gain over sensorimotor channels is matched by eight periocular channels." },
        { src: "assets/img/eeg/fig10_final_per_subject_comparison.png", caption: "Per-subject balanced accuracy across models under strict subject-level cross-validation." },
        { src: "assets/img/eeg/fig4_topomap_right_minus_left.png", caption: "Subject-averaged 8–30 Hz band-power difference (right − left imagery): the expected C3/C4 pattern, plus frontal-edge effects that hint at ocular activity." },
        { src: "assets/img/eeg/fig6_leakage_protocols.png", caption: "Strict vs. leaky vs. within-subject protocols." },
        { src: "assets/img/eeg/fig11_csp_patterns.png", caption: "CSP spatial patterns: two sensorimotor components and two at the frontal edge." },
        { src: "assets/img/eeg/fig3_psd_right_minus_left.png", caption: "Power spectral difference at C3 and C4." },
      ],
      limitations: [
        "Single dataset, offline analysis, about 45 trials per subject.",
        "No EOG channels: the ocular interpretation rests on channel-subset controls, so it is strong evidence, not proof.",
        "Control and leakage runs for EEGNet use a single seed; hyperparameters were fixed rather than tuned with nested CV.",
      ],
      future: [
        "ICA-based artifact correction with frontal channels as EOG proxies, then re-evaluation of all models.",
        "Riemannian re-centering across subjects and few-trial calibration for new users.",
        "Replication on datasets that record EOG.",
      ],
      pipeline: ["Raw EEG (EDF, 64 ch, 160 Hz)","8–30 Hz band-pass + 0–4 s epochs","Subject-level GroupKFold","CSP+LDA · Riemannian · EEGNet","Channel-subset controls","Wilcoxon + Holm, bootstrap CIs"],
      tech: ["Python", "MNE-Python", "pyRiemann", "braindecode", "PyTorch", "scikit-learn", "SciPy", "statsmodels", "Google Colab"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bot2-shape-scoring",
    title: "Automated Scoring of Children's Hand-Drawn Shapes",
    subtitle: "CNN vs. rule-based computer vision for BOT-2 fine-motor scoring",
    year: "2026",
    categories: ["research", "cv"],
    featured: true,
    headline: "<b>Key result:</b> CNNs reach 92–93% accuracy on some shapes but QWK = 0.000: they predict only the majority score. Class imbalance, not shape recognition, is the real obstacle.",
    summary:
      "Research-assistantship assessment task: can a system reproduce expert BOT-2 scores for eight shape-copying items? Compares per-shape CNNs with an interpretable OpenCV scorer built on the official facet definitions, using Quadratic Weighted Kappa as the primary metric.",
    metric: { value: "4,299", label: "drawings across 8 BOT-2 shape items" },
    cover: { type: "chart", chart: "qwk" },
    tags: ["Medical imaging", "Class imbalance", "EfficientNet", "OpenCV", "QWK"],
    links: { report: "assets/docs/BOT2_Shape_Scoring_Report.pdf" },
    detail: {
      question:
        "The Bruininks–Oseretsky Test of Motor Proficiency (BOT-2) scores children's shape copies against a rubric of facets: basic shape, closure, edges, orientation, overlap and size. Manual scoring depends on examiner judgement. This project tests whether an automated system can reach substantial agreement with expert scores, and finds out what actually stands in the way.",
      highlights: [
        { value: "4,299", label: "scanned drawings, 8 shape items" },
        { value: "70–95%", label: "of drawings in 1–2 modal score classes" },
        { value: "0.181", label: "best QWK (OpenCV, Triangle)" },
        { value: "≤ 0.081", label: "best QWK of any CNN variant" },
      ],
      approach: [
        "Built a (image, shape, score) index from 4,299 drawings by parsing the expert score from each filename.",
        "Chose Quadratic Weighted Kappa as the primary metric because BOT-2 scores are ordinal: unlike accuracy, it penalises errors by distance and corrects for chance agreement. Macro precision, recall and F1 are reported alongside it.",
        "Paradigm 1: per-shape CNN classifiers, comparing EfficientNetB0 (frozen ImageNet backbone), ResNet50 and a focal-loss variant (γ = 2, per-class α), with capped balanced class weights.",
        "Paradigm 2: a rule-based OpenCV scorer (grayscale → adaptive threshold → contour → geometric features → facet scores) grounded in the official BOT-2 facet definitions.",
        "Replaced weak heuristics after inspecting failure cases: skeleton endpoint counting for closure, minAreaRect / PCA / vertex checks for orientation, watershed segmentation for overlapping shapes, and grid-searched thresholds per shape.",
        "Used a single stratified 80/20 split instead of k-fold, because several score classes have fewer than five examples and k folds would leave some classes empty.",
      ],
      chart: "qwk",
      results: {
        caption: "Best variant of each paradigm per shape",
        headers: ["Shape", "CNN acc.", "CNN QWK", "OpenCV acc.", "OpenCV QWK", "Higher QWK"],
        rows: [
          ["Square", "92.3%", "0.000", "87.7%", "0.075", "OpenCV"],
          ["Triangle", "93.1%", "0.000", "90.2%", "0.181", "OpenCV"],
          ["Circle", "80.0%", "0.000", "77.7%", "0.011", "OpenCV"],
          ["Wave", "79.1%", "0.042", "0.4%", "0.000", "CNN"],
          ["Diamond", "86.5%", "0.000", "11.2%", "0.053", "OpenCV"],
          ["Overlapping circles", "25.2%", "0.000", "4.9%", "−0.002", "CNN"],
          ["Overlapping pencils", "27.0%", "0.081", "3.4%", "0.003", "CNN"],
          ["Star", "20.8%", "0.000", "2.7%", "0.000", "Tie"],
        ],
      },
      findings: [
        "Accuracy is misleading here. Square and Triangle reach 92–93% CNN accuracy, yet macro recall is about 0.50 and QWK is 0.000: the models predict the majority score for every drawing.",
        "Confusion matrices for all three CNN variants collapse onto one or two columns for almost every shape.",
        "The OpenCV scorer gives higher, interpretable agreement on convex single-object shapes (best QWK 0.181 on Triangle), but both paradigms stay in the 'slight' agreement band.",
        "Grid-searched thresholds lifted facet-level validation accuracy to 80.0% (Circle), 89.7% (Square) and 87.1% (Triangle); for Wave and Star calibration did not help, which located the bottleneck in the facet combination instead.",
        "The Diamond orientation fix works in isolation, but overall accuracy stays at 11.2% because the basic-shape gate rejects most drawings first: a diagnosed, specific target for future work.",
        "Severe class imbalance, not shape recognition, is the main obstacle, and it limits a data-hungry CNN and a hand-engineered scorer in the same way.",
      ],
      figures: [
        { src: "assets/img/bot2/fig4_preprocessing_steps.png", caption: "OpenCV preprocessing for one Circle drawing: original, grayscale, adaptive threshold and the detected contour used for every geometric feature." },
        { src: "assets/img/bot2/fig1_score_distribution.png", wide: true, caption: "Score distribution per shape (n = 4,299). One or two modal scores hold 70–95% of drawings; several classes have fewer than ten examples." },
        { src: "assets/img/bot2/fig6_confusion_efficientnetb0.png", wide: true, caption: "EfficientNetB0 confusion matrices: predictions collapse onto the majority score for almost every shape, which is why high accuracy comes with QWK = 0." },
        { src: "assets/img/bot2/fig5_star_orientation.png", wide: true, caption: "Star orientation: minAreaRect angles (left) collapse into −90°/0° wraparound spikes; PCA angles (right) avoid that artefact, a mixed rather than clear-cut result." },
        { src: "assets/img/bot2/fig2_sample_drawings.png", caption: "Sample drawings for Circle, Square, Star and Wave, showing background, lighting and scale-reference artifacts." },
        { src: "assets/img/bot2/fig9_diamond_angles.png", caption: "Diamond: the same minAreaRect wraparound across 554 images, which led to a vertex-based apex check." },
      ],
      limitations: [
        "Several score classes have fewer than five examples; no reweighting or augmentation replaces missing data.",
        "CNN backbones were frozen; fine-tuning was outside the scope of the task.",
        "Single stratified split, so estimates are less robust than cross-validation would give.",
        "Only a total score per image is available, so individual facet thresholds could not be validated against facet-level labels.",
      ],
      future: [
        "Collect more labelled drawings for rare score classes.",
        "Fine-tune CNN backbones and treat scoring as ordinal regression.",
        "Fix the diagnosed OpenCV bottlenecks for Diamond, Wave and Star, and filter scan artifacts.",
      ],
      pipeline: ["4,299 scanned drawings","Score parsed from filename","Per-shape stratified split","CNN classifier  |  OpenCV facet scorer","QWK + macro F1 vs. expert"],
      tech: ["Python", "TensorFlow / Keras", "EfficientNet", "ResNet50", "OpenCV", "scikit-learn"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pothole-detection",
    title: "Real-Time Pothole Detection with YOLOv8",
    subtitle: "Controlled comparison of input size, training length and model size",
    year: "2026",
    categories: ["cv"],
    featured: false,
    summary:
      "Single-class pothole detector trained on 2,771 road images, comparing a YOLOv8n baseline against a larger input with longer training and against YOLOv8s.",
    metric: { value: "78.3%", label: "validation mAP@50 · 7.2 ms / image on T4" },
    cover: { type: "metric" },
    tags: ["Object detection", "YOLOv8", "Roboflow"],
    links: { code: "https://github.com/muhammadali1820/Pothole-Detection-YOLOv8" },
    detail: {
      question:
        "How much do input resolution, training length and model capacity each contribute to pothole detection quality, and does the best model still run in real time?",
      highlights: [
        { value: "2,771", label: "images (1,939 / 555 / 277)" },
        { value: "78.3%", label: "mAP@50, YOLOv8s at 832 px" },
        { value: "+4.4", label: "points over the YOLOv8n baseline" },
        { value: "7.2 ms", label: "per image on a Tesla T4" },
      ],
      approach: [
        "Dataset from Roboflow Universe (CC BY 4.0), one class, YOLO-format labels, split as provided.",
        "Baseline YOLOv8n at 640 px for 20 epochs, then two controlled changes: 832 px with 50 epochs, and YOLOv8s at 832 px.",
        "Ultralytics defaults otherwise (AdamW, default augmentations); early stopping with patience 20.",
      ],
      results: {
        caption: "Validation split (555 images, 1,449 potholes)",
        headers: ["Run", "Model", "Input", "Epochs", "mAP@50", "Precision", "Recall", "mAP@50-95"],
        rows: [
          ["Baseline", "YOLOv8n (3.0 M)", "640", "20", "73.9%", "76.4%", "64.8%", "42.3%"],
          ["Experiment 1", "YOLOv8n (3.0 M)", "832", "50", "76.9%", "77.1%", "69.4%", "45.5%"],
          ["Experiment 2", "YOLOv8s (11.1 M)", "832", "50", "78.3%", "76.3%", "71.5%", "45.8%"],
        ],
        highlightRow: 2,
      },
      findings: [
        "Larger inputs with longer training added 3.0 points mAP@50; moving to YOLOv8s added another 1.4.",
        "Both models run in real time: about 1.7 ms per image for YOLOv8n at 640 px and 7.2 ms for YOLOv8s at 832 px.",
      ],
      limitations: [
        "Numbers are on the validation split, which was also used for model selection, so they are likely slightly optimistic; held-out test evaluation is pending.",
        "Many images are frames from the same road videos; a scene-level split would give a fairer estimate.",
        "Experiment 1 changed two settings at once, so their effects cannot be separated.",
      ],
      pipeline: ["Roboflow dataset (2,771 images)","YOLO-format labels","YOLOv8n / YOLOv8s training","Validation mAP@50, P, R","Real-time inference (T4)"],
      tech: ["Python", "Ultralytics YOLOv8", "PyTorch", "Roboflow", "OpenCV", "Google Colab"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "brain-tumor-mri",
    title: "Brain Tumor Detection from MRI",
    subtitle: "Four-class CNN classifier with a web interface",
    year: "2025",
    categories: ["cv"],
    featured: false,
    summary:
      "CNN classifier for brain MRI scans across four classes (glioma, meningioma, pituitary tumor, no tumor), deployed behind a Flask interface.",
    metric: { value: "95%", label: "accuracy across four MRI classes" },
    cover: { type: "metric" },
    tags: ["Medical imaging", "CNN", "Flask"],
    links: {},
    detail: {
      question: "Can a compact CNN separate the three most common brain tumor types and healthy scans from MRI slices?",
      highlights: [
        { value: "4", label: "classes: glioma, meningioma, pituitary, none" },
        { value: "95%", label: "classification accuracy" },
      ],
      approach: [
        "Preprocessed MRI slices with OpenCV and trained a CNN classifier in TensorFlow / Keras.",
        "Wrapped the model in a Flask web app for image upload and prediction.",
      ],
      findings: [],
      limitations: [],
      note: "Code is not public yet; available on request.",
      pipeline: ["MRI slice","OpenCV preprocessing","CNN classifier","4-class prediction","Flask web interface"],
      tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "multimodal-fashion",
    title: "Multimodal Fashion Image & Review Classifiers",
    subtitle: "Vision + NLP models served through one API",
    year: "2025",
    categories: ["cv", "nlp"],
    featured: false,
    summary:
      "A CNN that classifies product images and a fine-tuned DistilBERT that classifies review sentiment, combined by a fusion model and served through FastAPI with a Streamlit interface.",
    metric: { value: "77.6%", label: "DistilBERT 3-class sentiment accuracy" },
    cover: { type: "metric" },
    tags: ["DistilBERT", "CNN", "FastAPI", "Streamlit"],
    links: { code: "https://github.com/muhammadali1820/Multimodal-Product-recommendations-System", demo: "https://www.linkedin.com/posts/muhammad-ali-software_ai-deeplearning-computervision-ugcPost-7389724039830814720-wX10/" },
    detail: {
      question: "Can product images and customer reviews be analysed together to produce one recommendation score for e-commerce products?",
      highlights: [
        { value: "99.7%", label: "CNN, shirts vs. casual shoes (~1,500 images)" },
        { value: "77.6%", label: "DistilBERT, 3-class sentiment (~2,000 reviews)" },
      ],
      approach: [
        "Data: product images from open Kaggle datasets and customer reviews from the Amazon Product Review dataset.",
        "Preprocessing: text cleaning (lowercasing, stopword removal, lemmatization) and image augmentation (resizing, rotation, colour jitter).",
        "Vision: a 3-layer CNN trained on about 1,500 product images with an 80/20 split.",
        "NLP: DistilBERT fine-tuned for 3-class sentiment, with labels derived from star ratings and a stratified 80/20 split.",
        "A fusion model combines both outputs; scripts cover data checks, preprocessing, training and evaluation (accuracy, F1, precision, recall, confusion matrix).",
        "Served through a FastAPI backend with a Streamlit front end.",
      ],
      findings: [
        "The image task is simple and binary, so the 99.7% validation accuracy reflects an easy task rather than a hard benchmark.",
        "Built in four weeks; the main lessons were fine-tuning transformers, combining two modalities and serving models behind an API.",
      ],
      limitations: ["Trained weights and datasets are not in the repository because of their size."],
      pipeline: ["Product image  +  review text","CNN  |  DistilBERT","Fusion model","Recommendation score","FastAPI → Streamlit dashboard"],
      tech: ["Python", "PyTorch", "Hugging Face Transformers", "DistilBERT", "scikit-learn", "FastAPI", "Streamlit"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rag-tourism-chatbot",
    title: "RAG Tourism Information Chatbot",
    subtitle: "Retrieval-augmented generation with FAISS and Gemini",
    year: "2025",
    categories: ["nlp"],
    featured: false,
    summary:
      "Retrieval-Augmented Generation chatbot that answers tourism questions from a curated document set, using FAISS search over sentence-transformer embeddings and Google Gemini, served through FastAPI with a React front end.",
    metric: { value: "RAG", label: "FAISS · Sentence Transformers · Gemini" },
    cover: { type: "metric" },
    tags: ["LLM", "RAG", "FAISS", "FastAPI", "React"],
    links: { code: "https://github.com/muhammadali1820/Travel-rag-chatbot", demo: "https://www.linkedin.com/posts/muhammad-ali-software_ai-machinelearning-fastapi-ugcPost-7390322478335660032-YnqM/" },
    detail: {
      question: "How can an LLM answer domain questions from a specific document set instead of from its general training data, and show where each answer came from?",
      highlights: [
        { value: "FAISS", label: "vector search over local embeddings" },
        { value: "Gemini", label: "grounded answer generation" },
        { value: "Citations", label: "sources shown with every answer" },
      ],
      approach: [
        "Ingestion: extract tourism text, split it into chunks and embed the chunks locally with Sentence Transformers.",
        "Indexing: store embeddings in a FAISS index with a document store mapping.",
        "Query: embed the question, retrieve the top matching chunks and pass them to Gemini as context.",
        "Serving: FastAPI backend with a /chat endpoint, React + Tailwind CSS front end that shows the retrieved sources, MongoDB for storing queries and responses.",
      ],
      limitations: [],
      pipeline: ["Tourism documents","Chunking + local embeddings","FAISS vector index","Top-k retrieval","Gemini answer with citations","FastAPI → React UI"],
      findings: [
        "Answers are grounded in retrieved chunks and returned with citations, so a user can check each claim against its source.",
        "Example query: \"What are the travel guidelines for Pakistan?\" retrieves the relevant guideline passages before Gemini writes the answer.",
      ],
      tech: ["Python", "FAISS", "Sentence Transformers", "LangChain text splitters", "Google Gemini API", "FastAPI", "MongoDB", "React", "Tailwind CSS"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "logo-replacement",
    title: "Automated Object Replacement with SAM + Stable Diffusion",
    subtitle: "Segmentation-driven logo and advertisement replacement",
    year: "2025",
    categories: ["cv"],
    featured: false,
    summary:
      "Generative pipeline that locates advertisement regions with YOLOv8 and the Segment Anything Model, then replaces them with scene-consistent content using inpainting, offered as a set of Streamlit tools.",
    metric: { value: "SAM", label: "+ YOLOv8 + diffusion inpainting" },
    cover: { type: "metric" },
    tags: ["Generative AI", "SAM", "Stable Diffusion XL", "Inpainting"],
    links: { code: "https://github.com/muhammadali1820/AI-powered-logo-replacement-system" },
    detail: {
      question: "Can brand placements in product photos be swapped automatically while keeping the scene consistent?",
      highlights: [],
      approach: [
        "Detection: YOLOv8 locates the target object automatically; a manual mode allows precise region selection.",
        "Segmentation: Segment Anything Model (ViT-H) produces numbered segments to choose the replacement region.",
        "Restoration: content-aware background fill (OpenCV inpainting and Stable Diffusion XL inpainting through diffusers) before blending the new logo with alpha compositing.",
        "Location-aware suggestions map the user's country to a relevant brand.",
        "Five Streamlit apps cover manual, automatic, SAM-based, guided and restoration workflows.",
      ],
      findings: [],
      limitations: [],
      pipeline: ["Product photo","YOLOv8 detection","SAM segmentation","Inpainting (OpenCV / SDXL)","Logo blending","Streamlit app"],
      tech: ["Python", "PyTorch", "Segment Anything", "Stable Diffusion XL", "diffusers", "YOLOv8", "OpenCV", "Streamlit"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "used-car-price",
    title: "Used Car Price Prediction (Bachelor's Thesis)",
    subtitle: "Random Forest pricing model and Flask web app for the Pakistani market",
    year: "2024",
    categories: ["ml"],
    featured: false,
    summary:
      "Random Forest model that estimates the market price of a used car from 8,799 cleaned OLX Pakistan listings, with a Flask app serving price estimates and 1–5 year depreciation projections.",
    metric: { value: "R² 0.9446", label: "held-out test set · 11.4% MAPE" },
    cover: { type: "metric" },
    tags: ["Regression", "Random Forest", "Feature engineering", "Flask"],
    links: { code: "https://github.com/muhammadali1820/Used-Car-Price-Prediction", demo: "https://www.linkedin.com/posts/muhammad-ali-software_machinelearning-python-ai-ugcPost-7414943197170241537-G0du/" },
    detail: {
      question: "How accurately can listing attributes predict a used car's market price in Pakistan?",
      highlights: [
        { value: "8,799", label: "cleaned listings (from 9,179)" },
        { value: "0.9446", label: "R² on a 20% held-out test set" },
        { value: "189,172", label: "PKR mean absolute error" },
        { value: "11.4%", label: "MAPE" },
      ],
      approach: [
        "Cleaning: removed duplicates, free-text and ID columns, rare or inconsistent model names and 2024 listings.",
        "Features: make, model, year, mileage, fuel, documents, assembly and transmission, plus engineered age, year bins and mileage bins.",
        "scikit-learn pipeline with one-hot encoding and min-max scaling feeding a RandomForestRegressor.",
        "Flask web app with REST endpoints for current price, 1–5 year projections and dropdown options.",
      ],
      results: {
        caption: "Current-price model, 20% held-out test split (1,760 listings)",
        headers: ["Metric", "Value"],
        rows: [
          ["R²", "0.9446"],
          ["MAE", "189,172 PKR"],
          ["RMSE", "274,191 PKR"],
          ["MAPE", "11.4%"],
          ["R² on test listings never seen in training", "0.9398"],
        ],
      },
      findings: [
        "Robustness check: 13.7% of test listings repeat a training listing's exact attributes. Scoring only the 1,519 unseen combinations gives R² = 0.9398, so repeated listings do not explain the result.",
        "Age, year and make are the most important features.",
        "The web app validates inputs and returns current and projected prices in real time.",
      ],
      limitations: [
        "Future prices use a fixed 10% yearly depreciation rule; the model reproduces that rule and is not a validated forecast.",
        "Hyperparameters were set by hand, not tuned with cross-validation.",
      ],
      pipeline: ["OLX listings (9,179)","Cleaning → 8,799 rows","Feature engineering","Random Forest regressor","Flask REST API + web UI"],
      tech: ["Python", "scikit-learn", "Pandas", "NumPy", "Flask"],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "weather-app",
    title: "Weather App",
    subtitle: "Live weather by city",
    year: "2025",
    categories: ["web"],
    featured: false,
    summary:
      "Browser app that fetches current weather for any city from a public weather API and shows temperature, humidity and wind with condition icons.",
    metric: { value: "Live", label: "deployed web app" },
    cover: { type: "metric" },
    tags: ["JavaScript", "REST API", "HTML/CSS"],
    links: {
      code: "https://github.com/muhammadali1820/Ali-s-weather-app",
      live: "https://muhammadali1820.github.io/Ali-s-weather-app/",
    },
    detail: {
      question: "",
      highlights: [],
      approach: [
        "Search by city name, call a weather REST API and render temperature, humidity, wind speed and a condition icon (clear, clouds, rain, drizzle, mist, snow).",
      ],
      findings: [],
      limitations: [],
      pipeline: ["City search","Weather REST API","JSON parsing","Condition icons + stats"],
      tech: ["HTML", "CSS", "JavaScript", "REST API"],
    },
  },
];

const EXPERIENCE = [
  {
    role: "Junior AI Engineer",
    org: "Octaloop Technologies",
    place: "Islamabad, Pakistan",
    period: "Sep 2025 – Apr 2026",
    photo: { src: "assets/img/life/octaloop-at-work.jpg", alt: "Muhammad Ali working at his desk at Octaloop Technologies", caption: "At work, Octaloop Technologies, Islamabad" },
    points: [
      "Worked across computer vision, NLP and LLM applications with PyTorch, TensorFlow, Ultralytics YOLO, Hugging Face, LangChain, FAISS and the Google Gemini API, from data preparation to FastAPI and Streamlit deployment.",
      "Trained a YOLOv8 pothole detector on 2,771 road images; moving to YOLOv8s at 832 px raised validation mAP@50 from 73.9% to 78.3%.",
      "Built a RAG tourism-information chatbot using FAISS retrieval over sentence-transformer embeddings and Gemini, served through FastAPI.",
    ],
  },
  {
    role: "AI Trainer",
    org: "Octaloop Technologies",
    place: "Islamabad, Pakistan",
    period: "Oct 2025 – Dec 2025",
    points: [
      "Ran internal sessions on Python ML workflows (preprocessing, feature engineering, model evaluation) and guided junior engineers through hands-on implementation of project tasks.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.S. Software Engineering",
    org: "University of Azad Jammu & Kashmir (UAJK), Muzaffarabad",
    period: "Dec 2020 – Dec 2024",
    points: [
      "Major subjects: Artificial Intelligence, Machine Learning, Digital Image Processing, Computer Vision, NLP.",
      "Thesis: Used Car Price Prediction & Depreciation-Aware Multi-Year Projection System (R² = 0.9446).",
    ],
  },
  {
    degree: "Higher Secondary School Certificate (HSSC)",
    org: "Noble College of Sciences, Abbottabad",
    period: "2018 – 2020",
    points: [],
  },
];

const SKILLS = [
  { group: "Deep Learning", items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn"] },
  { group: "Computer Vision", items: ["YOLOv8", "OpenCV", "SAM", "Stable Diffusion XL", "EfficientNet", "Roboflow"] },
  { group: "EEG / BCI", items: ["MNE-Python", "pyRiemann", "braindecode", "EEGNet", "CSP", "Riemannian geometry", "PhysioNet"] },
  { group: "NLP & LLMs", items: ["Hugging Face Transformers", "DistilBERT", "LangChain", "FAISS", "Gemini API", "Whisper"] },
  { group: "Data Science", items: ["Pandas", "NumPy", "SciPy", "statsmodels", "Matplotlib", "Seaborn", "Plotly"] },
  { group: "Deployment", items: ["FastAPI", "Flask", "Streamlit", "Docker (basic)"] },
  { group: "Languages", items: ["Python (advanced)", "C/C++", "JavaScript (basic)"] },
  { group: "Tools", items: ["Google Colab", "Jupyter", "Git & GitHub", "VS Code", "PyCharm"] },
];

const INTERESTS = [
  "Computer Vision",
  "Deep Learning",
  "Medical Image Analysis",
  "Brain–Computer Interfaces",
  "Natural Language Processing",
  "Multimodal AI",
];

const ACTIVITIES = {
  events: [
    {
      name: "Code for Cause",
      org: "NEXT",
      place: "Nine Tree Hotel, Lahore",
      date: "10–12 January 2025",
      text: "A three-day technology workshop where participants learned from industry experts on innovation, digital transformation and technology for meaningful impact, and networked with like-minded professionals. I took part in all sessions and received a certificate of participation.",
      photos: [
        { src: "assets/img/events/code-for-cause-certificate.jpg", alt: "Muhammad Ali receiving the Code for Cause participation certificate" },
        { src: "assets/img/events/code-for-cause-session.jpg", alt: "Muhammad Ali at his laptop during a Code for Cause session" },
        { src: "assets/img/events/code-for-cause-hall.jpg", alt: "Workshop hall during a Code for Cause talk" },
        { src: "assets/img/events/code-for-cause-group.jpg", alt: "Code for Cause participants with their certificates" },
      ],
    },
  ],
  conferences: [
    { name: "Code for Cause technology workshop (NEXT)", place: "Lahore", year: "2025" },
    { name: "Localization of Technology in Pakistan", place: "Islamabad", year: "2024" },
    { name: "International Youth Conference", place: "Karachi", year: "2023" },
  ],
  service: [
    { name: "Community Relief Coordinator", text: "Led logistics and volunteers for food, medical aid and education support drives." },
    { name: "Student Support Coordinator, Helping Hands Organization (UAJK)", text: "Organized cross-department fundraising for underprivileged students." },
  ],
  certificates: [
    { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", date: "Issued March 2025", img: "assets/img/certs/ceh-ec-council.jpg", note: "Credential no. ECC3257408691" },
    { name: "Cyber Security Training (CEH, CHFI): Certificate of Merit", issuer: "Corvit", date: "Dec 2024 – Mar 2025", img: "assets/img/certs/corvit-cyber-security.jpg" },
    { name: "Artificial General Intelligence: An Introductory Course", issuer: "Udemy", date: "November 2025", img: "assets/img/certs/udemy-agi.jpg" },
  ],
  certifications: [
    "AI From Basic to Advanced (Udemy)",
    "Machine Learning: Basics to Advanced (Udemy)",
    "Complete ML & Data Science with Python (Udemy)",
    "Registered Engineer, Pakistan Engineering Council (PEC)",
  ],
  references: [
    { name: "Engr. Dr. Ghulam Sarwar", title: "Assistant Professor & Coordinator, Dept. of Software Engineering, UAJK" },
    { name: "Engr. Dr. Daniyal Munir", title: "Assistant Professor, Dept. of Software Engineering, UAJK" },
  ],
};

const TECH_LOGOS = [
  ["python", "Python"], ["pytorch", "PyTorch"], ["tensorflow", "TensorFlow"], ["scikitlearn", "scikit-learn"],
  ["opencv", "OpenCV"], ["huggingface", "Hugging Face"], ["langchain", "LangChain"], ["numpy", "NumPy"],
  ["pandas", "Pandas"], ["jupyter", "Jupyter"], ["googlecolab", "Google Colab"], ["fastapi", "FastAPI"],
  ["flask", "Flask"], ["streamlit", "Streamlit"], ["docker", "Docker"], ["mongodb", "MongoDB"],
  ["react", "React"], ["git", "Git"],
];

/* Chart data: best QWK per shape (Table 4 of the BOT-2 report). */
const QWK_DATA = [
  { shape: "Triangle", cnn: 0.0, cv: 0.181 },
  { shape: "Overlapping pencils", cnn: 0.081, cv: 0.003 },
  { shape: "Square", cnn: 0.0, cv: 0.075 },
  { shape: "Diamond", cnn: 0.0, cv: 0.053 },
  { shape: "Wave", cnn: 0.042, cv: 0.0 },
  { shape: "Circle", cnn: 0.0, cv: 0.011 },
  { shape: "Overlapping circles", cnn: 0.0, cv: -0.002 },
  { shape: "Star", cnn: 0.0, cv: 0.0 },
];
