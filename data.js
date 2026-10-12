// =============================================================================
//  SITE CONTENT — edit everything here. This is the only file you need to touch
//  to update your website. Add a publication, a news item, a course, etc.
// =============================================================================

window.SITE = {

  // ---- Identity ------------------------------------------------------------
  profile: {
    name: "Luca Di Giammarino",
    role: "Assistant Professor",
    affiliation: "Sapienza University of Rome",
    photo: "images/profile.png",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/digiamm" },
      { label: "GitHub", url: "https://github.com/digiamm" },
      { label: "Scholar", url: "https://scholar.google.com/citations?user=cZeizisAAAAJ&hl=it&oi=sra" },
      { label: "ORCID", url: "http://orcid.org/0000-0002-1332-3496" },
    ],
  },

  // ---- About (HTML allowed: links, <strong>) -------------------------------
  bio: [
    `I am an Assistant Professor at <strong>Sapienza University of Rome</strong>, where I supervise the <a href="https://www.rvp-group.net" target="_blank" rel="noopener">RVP group</a> together with <a href="https://sites.google.com/dis.uniroma1.it/grisetti/home" target="_blank" rel="noopener">Prof. Giorgio Grisetti</a>. My research focuses on SLAM, 3D reconstruction, and active perception, combining model-based optimization with learning-driven techniques to advance robust multimodal perception.`,
    `I work on vision systems, developing methods for odometry, bundle adjustment, multimodal calibration, and active viewpoint selection. My recent efforts explore Gaussian scene representations, continuous-time SLAM, and efficient GPU-accelerated 3D mapping.`,
  ],

  researchAreas: [
    "SLAM", "3D Reconstruction", "Active Perception",
    "Multimodal Calibration", "Gaussian Splatting", "Continuous-time SLAM",
  ],

  // ---- Venture spotlight ---------------------------------------------------
  venture: {
    name: "Z-up",
    url: "https://www.zedup.it/",
    role: "Co-founder",
    logo: "images/zedup-logo.svg",
    desc: "A startup bringing advanced robotic perception and simulation technologies into real-world applications.",
  },

  // ---- Off the clock (festival I help organize) ----------------------------
  festival: {
    name: "Borgo Universo",
    url: "https://borgouniverso.com/",
    role: "Organizer since 2022",
    location: "Aielli, Abruzzo",
    image: "images/festival/borgouniverso-la-stella.jpg",
    logo: "images/festival/borgouniverso-logo.png",
    credit: "Mural: Predrag Radovanovic @pedja_te8",
    desc: "In my spare time I organize Borgo Universo — a street-art and astronomy festival that turns a tiny medieval village into an open-air museum: 50+ murals, stargazing from the Torre delle Stelle, live music, and hands-on science for every age.",
  },

  // ---- News (newest first). url is optional. -------------------------------
  news: [
    { date: "24 Jun 2026", text: "“Breaking Time: A Fully Gaussian Framework for Distributed and Continuous-Time SLAM” accepted for RA-L." },
    { date: "10 Nov 2025", text: "“Resolution Where It Counts: Hash-based GPU-Accelerated 3D Reconstruction via Variance-Adaptive Voxel Grids” accepted for ToG." },
    { date: "20 Oct 2025", text: "We are organizing the IROS 2025 Workshop on Active Perception — check it out.", url: "https://activep-ws.github.io/index.html" },
    { date: "31 Jul 2025", text: "“ActLoc: Learning to Localize on the Move via Active Viewpoint Selection” accepted for CoRL 2025." },
  ],

  // ---- Career path ---------------------------------------------------------
  timeline: [
    { year: "2025", title: "Assistant Professor", place: "Sapienza University of Rome", current: true },
    { year: "2025", title: "Co-founder", place: "Z-up", current: true },
    { year: "2024–2025", title: "Postdoctoral Researcher", place: "Sapienza University of Rome" },
    { year: "2023", title: "Visiting Researcher", place: "ETH Zürich — Marc Pollefeys group" },
    { year: "2020–2023", title: "PhD in Computer Science", place: "Sapienza — advisor Prof. Giorgio Grisetti" },
    { year: "2017–2020", title: "MSc in Engineering in Computer Science", place: "Sapienza University of Rome" },
    { year: "2014–2017", title: "BSc in Computer Science", place: "University of Manchester" },
  ],

  // ---- Publications (newest first). me = your name, auto-bolded. -----------
  pubImageBase: "images/pub/",
  me: "Luca Di Giammarino",
  publications: [
    { year: 2026, title: "Breaking Time: A Fully Gaussian Framework for Distributed and Continuous-Time SLAM",
      authors: "Davide Ceriola*, Simone Ferrari*, Luca Di Giammarino, Leonardo Brizi, Giorgio Grisetti",
      venue: "IEEE Robotics and Automation Letters (RA-L)", img: "ceriola2026breakingtime.png",
      arxiv: "https://arxiv.org/abs/2606.06250" },
    { year: 2025, title: "ActLoc: Learning to Localize on the Move via Active Viewpoint Selection",
      authors: "Jiajie Li*, Boyang Sun*, Luca Di Giammarino, Hermann Blum, Marc Pollefeys",
      venue: "Conference on Robot Learning (CoRL)", img: "li2025actloc.png",
      arxiv: "https://arxiv.org/abs/2508.20981" },
    { year: 2025, title: "Splat-LOAM: Gaussian Splatting LiDAR Odometry and Mapping",
      authors: "Emanuele Giacomini, Luca Di Giammarino, Lorenzo De Rebotti, Giorgio Grisetti, Martin R. Oswald",
      venue: "IEEE/CVF International Conference on Computer Vision (ICCV)", img: "giacomini2025splatloam.png",
      arxiv: "https://arxiv.org/abs/2503.17491" },
    { year: 2025, title: "MAD-BA: 3D LiDAR Bundle Adjustment — from Uncertainty Modelling to Structure Optimization",
      authors: "Krzysztof Ćwian, Luca Di Giammarino, Simone Ferrari, Thomas Ciarfuglia, Giorgio Grisetti, Piotr Skrzypczyński",
      venue: "IEEE Robotics and Automation Letters (RA-L)", img: "cwian2025madba.png",
      arxiv: "https://arxiv.org/abs/2501.03972" },
    { year: 2025, title: "Resolution Where It Counts: Hash-based GPU-Accelerated 3D Reconstruction via Variance-Adaptive Voxel Grids",
      authors: "Lorenzo De Rebotti, Emanuele Giacomini, Giorgio Grisetti, Luca Di Giammarino",
      venue: "ACM Transactions on Graphics (ToG)", img: "derebotti2025mrhash.mp4",
      arxiv: "https://arxiv.org/abs/2511.21459" },
    { year: 2024, title: "Learning Where to Look: Self-supervised Viewpoint Selection for Active Localization using Geometrical Information",
      authors: "Luca Di Giammarino, Boyang Sun, Giorgio Grisetti, Marc Pollefeys, Hermann Blum, Daniel Barath",
      venue: "European Conference on Computer Vision (ECCV)", img: "di2024lwl.png",
      arxiv: "http://arxiv.org/abs/2407.15593" },
    { year: 2024, title: "MAD-ICP: It Is All About Matching Data — Robust and Informed LiDAR Odometry",
      authors: "Simone Ferrari, Luca Di Giammarino, Leonardo Brizi, Giorgio Grisetti",
      venue: "IEEE Robotics and Automation Letters (RA-L)", img: "ferrari2024mad.mp4",
      arxiv: "https://arxiv.org/abs/2405.05828" },
    { year: 2024, title: "VBR: a Vision Benchmark in Rome",
      authors: "Leonardo Brizi*, Emanuele Giacomini*, Luca Di Giammarino, Simone Ferrari, Omar Salem, Lorenzo De Rebotti, Giorgio Grisetti",
      venue: "IEEE International Conference on Robotics and Automation (ICRA)", img: "brizi2024vbr.png",
      arxiv: "https://arxiv.org/html/2404.11322v1" },
    { year: 2023, title: "Ca2Lib: Simple and Accurate LiDAR-RGB Calibration using Small Common Markers",
      authors: "Emanuele Giacomini*, Leonardo Brizi*, Luca Di Giammarino, Omar Salem, Giorgio Grisetti",
      venue: "Sensors", img: "giacomini2023calib.png",
      arxiv: "https://arxiv.org/pdf/2309.07874v1.pdf" },
    { year: 2023, title: "Photometric LiDAR and RGB-D Bundle Adjustment",
      authors: "Luca Di Giammarino, Emanuele Giacomini, Leonardo Brizi, Omar Salem, Giorgio Grisetti",
      venue: "IEEE Robotics and Automation Letters (RA-L)", img: "di2023ba.png",
      arxiv: "https://arxiv.org/abs/2303.16878" },
    { year: 2023, title: "Enhancing LiDAR Performance: Robust De-Skewing Exclusively Relying on Range Measurements",
      authors: "Omar Salem, Emanuele Giacomini, Leonardo Brizi, Luca Di Giammarino, Giorgio Grisetti",
      venue: "International Conference of the Italian Association for Artificial Intelligence (AIxIA)", img: "salem2023deskewing.png",
      arxiv: "https://arxiv.org/abs/2303.07312" },
    { year: 2022, title: "MD-SLAM: Multi-cue Direct SLAM",
      authors: "Luca Di Giammarino, Leonardo Brizi, Tiziano Guadagnino, Cyrill Stachniss, Giorgio Grisetti",
      venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)", img: "di2022md.mp4",
      arxiv: "https://arxiv.org/abs/2203.13237" },
    { year: 2021, title: "HiPE: Hierarchical Initialization for Pose Graphs",
      authors: "Tiziano Guadagnino, Luca Di Giammarino, Giorgio Grisetti",
      venue: "IEEE Robotics and Automation Letters (RA-L)", img: "guadagnino2021hipe.png",
      arxiv: "https://arxiv.org/abs/2207.01582" },
    { year: 2021, title: "Visual Place Recognition using LiDAR Intensity Information",
      authors: "Luca Di Giammarino, Irvin Aloise, Cyrill Stachniss, Giorgio Grisetti",
      venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)", img: "di2021visual.png",
      arxiv: "https://arxiv.org/abs/2103.09605" },
  ],

  // ---- Teaching (newest first) ---------------------------------------------
  teaching: [
    { title: "Foundations of Spatial AI", year: "2026", level: "MSc in Artificial Intelligence and Robotics, Sapienza",
      role: "Lectures", site: "https://rvp-group.github.io/sai-teaching/", isNew: true, term: "1st semester · AA 26/27" },
    { title: "Networking (Reti di Calcolatori)", year: "2026", level: "BSc in Engineering in Computer Science, Sapienza",
      role: "Lectures, ~100 students", site: "https://sites.google.com/diag.uniroma1.it/soreca/home", isNew: true, term: "1st semester · AA 26/27" },
    { title: "Networking (Reti di Calcolatori)", year: "2025", level: "BSc in Engineering in Computer Science, Sapienza",
      role: "Lectures, ~100 students", site: "https://sites.google.com/diag.uniroma1.it/soreca" },
    { title: "Software Design (Progettazione del Software)", year: "2025", level: "BSc in Engineering in Computer Science, Sapienza",
      role: "Lectures, ~100 students", site: "https://sites.google.com/diag.uniroma1.it/progettazionedelsoftware" },
  ],
};
