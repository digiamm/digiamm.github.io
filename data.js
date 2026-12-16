// =============================================================================
//  SITE CONTENT: edit everything here. This is the only file you need to touch
//  to update the website: add a publication, a news item, a course, etc.
//
//  Adding a publication: put a 16:10 image (ideally 400x250 WebP) in
//  images/pub/thumb/ and add an entry at the top of `publications`.
//  Optional fields: project, code, doi, video (a short muted .mp4 loop),
//  fit: "contain" (show the whole image instead of filling the frame).
// =============================================================================

window.SITE = {

  // ---- Identity ------------------------------------------------------------
  profile: {
    name: "Luca Di Giammarino",
    role: "Assistant Professor",
    affiliation: "Sapienza University of Rome",
    photo: "images/profile-240.webp",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=cZeizisAAAAJ" },
      { label: "GitHub", url: "https://github.com/digiamm" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/digiamm" },
      { label: "ORCID", url: "https://orcid.org/0000-0002-1332-3496" },
    ],
  },

  // ---- About (HTML allowed: links, <strong>) -------------------------------
  headline: "Spatial understanding for physical AI.",
  bio: [
    `I am an Assistant Professor at <strong>Sapienza University of Rome</strong>, where I supervise the <a href="https://www.rvp-group.net" target="_blank" rel="noopener">Robots Vision and Perception (RVP) group</a> together with <a href="https://sites.google.com/dis.uniroma1.it/grisetti/home" target="_blank" rel="noopener">Prof. Giorgio Grisetti</a>. I study how a robot can build a model of the world that it can trust and act on. This spatial understanding is a core capability of physical AI, in which intelligent systems must perceive, reason, and act in the real world.`,
    `Foundation models trained on internet-scale data now capture language and images, and geometric foundation models predict 3D structure and camera motion directly from pixels. I aim to make geometric foundation models work on real robots. To act on their predictions, a robot needs them to fuse several sensor modalities, to be metric and temporally consistent, and to be calibrated in their uncertainty. To obtain these properties, I aim to combine geometric foundation models with probabilistic state estimation. Inference must also run in real time, distributed across processors and across robots. For instance, I formulated it as message passing between local computations, with Gaussian belief propagation.`,
    `I am equally interested in perception that acts. A robot that decides where to look, how to move, and what to infer can gather the information it needs to understand its surroundings, rather than passively process the data its sensors deliver. I aim to approach this with reinforcement learning, using spatial memory and world models to connect what a robot perceives to what it does.`,
  ],

  researchAreas: [
    "Spatial AI", "geometric foundation models", "probabilistic state estimation",
    "distributed inference", "Gaussian scene representations", "world models", "embodied perception",
  ],

  // ---- Venture spotlight ---------------------------------------------------
  venture: {
    name: "Z-up",
    url: "https://www.zedup.it/",
    role: "Co-founder",
    logo: "images/zedup-logo.svg",
    desc: "Z-up, a start-up of Sapienza University of Rome, turns the research of the RVP group into software for localization, mapping, and navigation. The software works with LiDARs, radars, cameras, inertial sensors, and other sensors, alone or combined.",
  },

  // ---- Off the clock (festival I help organize) ----------------------------
  festival: {
    name: "Borgo Universo",
    url: "https://borgouniverso.com/",
    role: "Organizer since 2022",
    location: "Aielli, Abruzzo",
    image: "images/festival/borgouniverso-la-stella-440.webp",
    logo: "images/festival/borgouniverso-logo.png",
    credit: "Mural: Predrag Radovanovic @pedja_te8",
    desc: "In my spare time, I organize Borgo Universo, a street-art and astronomy festival. The festival has turned a small medieval village into an open-air museum of more than 50 murals. It also offers stargazing from the Torre delle Stelle, live music, and hands-on science for all ages.",
  },

  // ---- News (newest first). url and label (link text) optional; HTML ok. ---
  news: [
    { date: "4–9 Dec 2026", text: `We released four preprints: <a href="https://rvp-group.github.io/duo-detailing-unknown-objects/" target="_blank" rel="noopener">DUO</a> on object-centric active mapping, <a href="https://rvp-group.github.io/fawn" target="_blank" rel="noopener">FAWN</a> on navigation with world models, <a href="https://rvp-group.github.io/one-vio/" target="_blank" rel="noopener">One-VIO</a> on self-calibrating visual-inertial odometry, and a fourth on <a href="https://rvp-group.github.io/tgam-gs/" target="_blank" rel="noopener">surface reconstruction with Gaussian splatting</a>.` },
    { date: "24 Jun 2026", text: "“Breaking Time: A Fully Gaussian Framework for Distributed and Continuous-Time SLAM” accepted for RA-L.", url: "https://arxiv.org/abs/2606.06250" },
    { date: "10 Nov 2025", text: "“Resolution Where It Counts: Hash-based GPU-Accelerated 3D Reconstruction via Variance-Adaptive Voxel Grids” accepted for ACM TOG.", url: "https://rvp-group.github.io/mrhash/", label: "Project page" },
    { date: "20 Oct 2025", text: "We organized the IROS 2025 Workshop on Active Perception.", url: "https://activep-ws.github.io/index.html", label: "Workshop website" },
    { date: "31 Jul 2025", text: "“ActLoc: Learning to Localize on the Move via Active Viewpoint Selection” accepted for CoRL 2025.", url: "https://arxiv.org/abs/2508.20981" },
  ],

  // ---- Career path ---------------------------------------------------------
  timeline: [
    { year: "2025", title: "Assistant Professor", place: "Sapienza University of Rome", current: true },
    { year: "2025", title: "Co-founder", place: "Z-up", current: true },
    { year: "2024–2025", title: "Postdoctoral Researcher", place: "Sapienza University of Rome" },
    { year: "2023", title: "Visiting Researcher", place: "ETH Zürich, Marc Pollefeys group" },
    { year: "2020–2023", title: "PhD in Computer Science", place: "Sapienza University of Rome, advisor Prof. Giorgio Grisetti" },
    { year: "2017–2020", title: "MSc in Engineering in Computer Science", place: "Sapienza University of Rome" },
    { year: "2014–2017", title: "BSc in Computer Science", place: "University of Manchester" },
  ],

  // ---- Publications (newest first). me = your name, auto-bolded. -----------
  //  short: the tag shown in bold before the venue ("RA-L", "ICCV", "Preprint").
  pubImageBase: "images/pub/",
  me: "Luca Di Giammarino",
  publications: [
    { year: 2026, title: "DUO: Detailing Unknown Objects via Active Mapping on Online Semantic Gaussian Splatting",
      authors: "Valerio Spagnoli, Lorenzo De Rebotti, Emanuele Giacomini, Giorgio Grisetti, Luca Di Giammarino",
      short: "Preprint", venue: "arXiv:2612.14840", img: "thumb/spagnoli2026duo.webp", video: "thumb/spagnoli2026duo.mp4",
      arxiv: "https://arxiv.org/abs/2612.14840",
      project: "https://rvp-group.github.io/duo-detailing-unknown-objects/",
      code: "https://github.com/rvp-group/duo-detailing-unknown-objects" },
    { year: 2026, title: "FAWN: Future-Aligned World-Model Navigation",
      authors: "Shunmei Dong, Kristjan Jurij Tarantelli, Simone Ferrari, Giorgio Grisetti, Luca Di Giammarino",
      short: "Preprint", venue: "arXiv:2612.14854", img: "thumb/dong2026fawn.webp",
      arxiv: "https://arxiv.org/abs/2612.14854",
      project: "https://rvp-group.github.io/fawn",
      code: "https://github.com/rvp-group/fawn" },
    { year: 2026, title: "One-VIO: Intrinsics and Extrinsics Calibration-Free Learned Visual-Inertial Odometry for Any Lens",
      authors: "Luca Di Giammarino, Emanuele Giacomini",
      short: "Preprint", venue: "arXiv:2612.12068", img: "thumb/di2026onevio.webp",
      arxiv: "https://arxiv.org/abs/2612.12068",
      project: "https://rvp-group.github.io/one-vio/",
      code: "https://github.com/rvp-group/one-vio" },
    { year: 2026, title: "Triangulation-Guided and Adaptive Matching for 3DGS Surface Reconstruction",
      authors: "Lorenzo De Rebotti, Emanuele Giacomini, Luca Di Giammarino, Martin R. Oswald, Giorgio Grisetti",
      short: "Preprint", venue: "arXiv:2612.08286", img: "thumb/derebotti2026tgam.webp",
      arxiv: "https://arxiv.org/abs/2612.08286",
      project: "https://rvp-group.github.io/tgam-gs/",
      code: "https://github.com/rvp-group/tgam-gs" },
    { year: 2026, title: "Breaking Time: A Fully Gaussian Framework for Distributed and Continuous-Time SLAM",
      authors: "Davide Ceriola*, Simone Ferrari*, Luca Di Giammarino, Leonardo Brizi, Giorgio Grisetti",
      short: "RA-L", venue: "IEEE Robotics and Automation Letters", img: "thumb/ceriola2026breakingtime.webp",
      arxiv: "https://arxiv.org/abs/2606.06250",
      code: "https://github.com/rvp-group/gsolver" },
    { year: 2025, title: "Resolution Where It Counts: Hash-based GPU-Accelerated 3D Reconstruction via Variance-Adaptive Voxel Grids",
      authors: "Lorenzo De Rebotti, Emanuele Giacomini, Giorgio Grisetti, Luca Di Giammarino",
      short: "TOG", venue: "ACM Transactions on Graphics", img: "thumb/derebotti2025mrhash.webp", video: "thumb/derebotti2025mrhash.mp4",
      arxiv: "https://arxiv.org/abs/2511.21459",
      project: "https://rvp-group.github.io/mrhash/",
      code: "https://github.com/rvp-group/mrhash" },
    { year: 2025, title: "ActLoc: Learning to Localize on the Move via Active Viewpoint Selection",
      authors: "Jiajie Li*, Boyang Sun*, Luca Di Giammarino, Hermann Blum, Marc Pollefeys",
      short: "CoRL", venue: "Conference on Robot Learning", img: "thumb/li2025actloc.webp",
      arxiv: "https://arxiv.org/abs/2508.20981" },
    { year: 2025, title: "Splat-LOAM: Gaussian Splatting LiDAR Odometry and Mapping",
      authors: "Emanuele Giacomini, Luca Di Giammarino, Lorenzo De Rebotti, Giorgio Grisetti, Martin R. Oswald",
      short: "ICCV", venue: "IEEE/CVF International Conference on Computer Vision", img: "thumb/giacomini2025splatloam.webp",
      arxiv: "https://arxiv.org/abs/2503.17491",
      code: "https://github.com/rvp-group/Splat-LOAM" },
    { year: 2025, title: "MAD-BA: 3D LiDAR Bundle Adjustment — from Uncertainty Modelling to Structure Optimization",
      authors: "Krzysztof Ćwian, Luca Di Giammarino, Simone Ferrari, Thomas Ciarfuglia, Giorgio Grisetti, Piotr Skrzypczyński",
      short: "RA-L", venue: "IEEE Robotics and Automation Letters", img: "thumb/cwian2025madba.webp",
      arxiv: "https://arxiv.org/abs/2501.03972" },
    { year: 2024, title: "Learning Where to Look: Self-supervised Viewpoint Selection for Active Localization using Geometrical Information",
      authors: "Luca Di Giammarino, Boyang Sun, Giorgio Grisetti, Marc Pollefeys, Hermann Blum, Daniel Barath",
      short: "ECCV", venue: "European Conference on Computer Vision", img: "thumb/di2024lwl.webp",
      arxiv: "https://arxiv.org/abs/2407.15593",
      code: "https://github.com/rvp-group/learning-where-to-look" },
    { year: 2024, title: "MAD-ICP: It Is All About Matching Data — Robust and Informed LiDAR Odometry",
      authors: "Simone Ferrari, Luca Di Giammarino, Leonardo Brizi, Giorgio Grisetti",
      short: "RA-L", venue: "IEEE Robotics and Automation Letters", img: "thumb/ferrari2024mad.webp", video: "thumb/ferrari2024mad.mp4",
      arxiv: "https://arxiv.org/abs/2405.05828",
      code: "https://github.com/rvp-group/mad-icp" },
    { year: 2024, title: "VBR: A Vision Benchmark in Rome",
      authors: "Leonardo Brizi*, Emanuele Giacomini*, Luca Di Giammarino, Simone Ferrari, Omar Salem, Lorenzo De Rebotti, Giorgio Grisetti",
      short: "ICRA", venue: "IEEE International Conference on Robotics and Automation", img: "thumb/brizi2024vbr.webp",
      arxiv: "https://arxiv.org/abs/2404.11322",
      code: "https://github.com/rvp-group/vbr-devkit" },
    { year: 2024, title: "Ca2Lib: Simple and Accurate LiDAR-RGB Calibration using Small Common Markers",
      authors: "Emanuele Giacomini*, Leonardo Brizi*, Luca Di Giammarino, Omar Salem, Patrizio Perugini, Giorgio Grisetti",
      short: "Sensors", venue: "Sensors 24(3)", img: "thumb/giacomini2023calib.webp",
      arxiv: "https://arxiv.org/abs/2309.07874",
      doi: "https://doi.org/10.3390/s24030956",
      code: "https://github.com/rvp-group/ca2lib" },
    { year: 2023, title: "Photometric LiDAR and RGB-D Bundle Adjustment",
      authors: "Luca Di Giammarino, Emanuele Giacomini, Leonardo Brizi, Omar Salem, Giorgio Grisetti",
      short: "RA-L", venue: "IEEE Robotics and Automation Letters", img: "thumb/di2023ba.webp",
      arxiv: "https://arxiv.org/abs/2303.16878",
      code: "https://github.com/rvp-group/ba-mdslam" },
    { year: 2023, title: "Enhancing LiDAR Performance: Robust De-Skewing Exclusively Relying on Range Measurements",
      authors: "Omar Salem, Emanuele Giacomini, Leonardo Brizi, Luca Di Giammarino, Giorgio Grisetti",
      short: "AIxIA", venue: "International Conference of the Italian Association for Artificial Intelligence", img: "thumb/salem2023deskewing.webp",
      arxiv: "https://arxiv.org/abs/2303.07312" },
    { year: 2022, title: "MD-SLAM: Multi-cue Direct SLAM",
      authors: "Luca Di Giammarino, Leonardo Brizi, Tiziano Guadagnino, Cyrill Stachniss, Giorgio Grisetti",
      short: "IROS", venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems", img: "thumb/di2022md.webp?v=2", video: "thumb/di2022md.mp4?v=2",
      arxiv: "https://arxiv.org/abs/2203.13237",
      code: "https://github.com/rvp-group/mdslam" },
    { year: 2021, title: "HiPE: Hierarchical Initialization for Pose Graphs",
      authors: "Tiziano Guadagnino, Luca Di Giammarino, Giorgio Grisetti",
      short: "RA-L", venue: "IEEE Robotics and Automation Letters", img: "thumb/guadagnino2021hipe.webp",
      arxiv: "https://arxiv.org/abs/2207.01582",
      code: "https://github.com/rvp-group/srrg2-hipe" },
    { year: 2021, title: "Visual Place Recognition using LiDAR Intensity Information",
      authors: "Luca Di Giammarino, Irvin Aloise, Cyrill Stachniss, Giorgio Grisetti",
      short: "IROS", venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems", img: "thumb/di2021visual.webp",
      arxiv: "https://arxiv.org/abs/2103.09605" },
  ],

  // ---- Workshop papers and thesis (no image; year and url optional) --------
  otherWork: [
    { title: "G-solver: Gaussian Belief Propagation and Gaussian Processes for Continuous-Time SLAM",
      authors: "Davide Ceriola, Simone Ferrari, Luca Di Giammarino, Leonardo Brizi, Giorgio Grisetti",
      venue: "ICCV 2025 Workshop on Large Scale Cross Device Localization", year: 2025,
      url: "https://github.com/rvp-group/gsolver" },
    { title: "Detecting Motion Early: Low-Latency Dynamic Detection from TSDF Variations on Sparse 3D LiDAR Point Clouds",
      authors: "Z. Ying, Lorenzo De Rebotti, Luca Di Giammarino, Giorgio Grisetti",
      venue: "3rd Workshop on Scalable 3D Scene Generation and Geometric Scene Understanding" },
    { title: "Unified Multimodal 3D Reconstructions: Leveraging Parallels between Camera and LiDAR",
      authors: "Luca Di Giammarino",
      venue: "PhD thesis, Sapienza University of Rome", year: 2024 },
  ],

  // ---- Teaching (newest first) ---------------------------------------------
  teaching: [
    { title: "Foundations of Spatial AI", year: "2026", level: "MSc in Artificial Intelligence and Robotics, Sapienza",
      role: "Lectures", site: "https://rvp-group.github.io/sai-teaching/", isNew: true, term: "1st semester, AA 26/27" },
    { title: "Networking (Reti di Calcolatori)", year: "2026", level: "BSc in Engineering in Computer Science, Sapienza",
      role: "Lectures, ~100 students", site: "https://sites.google.com/diag.uniroma1.it/soreca/home", isNew: true, term: "1st semester, AA 26/27" },
    { title: "Networking (Reti di Calcolatori)", year: "2025", level: "BSc in Engineering in Computer Science, Sapienza",
      role: "Lectures, ~100 students", site: "https://sites.google.com/diag.uniroma1.it/soreca" },
    { title: "Software Design (Progettazione del Software)", year: "2025", level: "BSc in Engineering in Computer Science, Sapienza",
      role: "Lectures, ~100 students", site: "https://sites.google.com/diag.uniroma1.it/progettazionedelsoftware" },
  ],
};
