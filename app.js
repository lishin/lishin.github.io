/* ==========================================================================
   Dr. Frank Hung (洪立昕 博士) — Interactive Portfolio Logic
   - Semiclassical Glass-Lattice Canvas Simulation
   - Bilingual (繁體中文 / English) Switcher
   - Dark / Light Theme Toggle
   - Filterable & Searchable Patents + Citations
   ========================================================================== */

(() => {
  'use strict';

  const I18N = {
    zh: {
      'brand.name': '洪立昕 Dr. Hung',
      'nav.expertise': '核心專長',
      'nav.experience': '工作經歷',
      'nav.education': '學術背景',
      'nav.research': '論文與專利',
      'nav.projects': '開源專案',
      'nav.contact': '聯絡合作',
      'hero.badge': '開放大學教職、產學研究與先進材料合作',
      'hero.name': '洪立昕',
      'hero.titleSuffix': '博士',
      'hero.subtitle': 'Dr. Frank Hung · 國立臺灣大學應用力學博士 · 先進玻璃材料研發領袖 · 計算材料與 AI 系統建構者',
      'hero.summary': '深耕先進玻璃材料與計算物理領域逾十年，橫跨學術理論與大規模量產實務。主導晶圓玻璃、超薄玻璃（UTG）、玻璃陶瓷與深強蓋板玻璃研發，建立 CNAS 認證實驗室與玻璃材料資料庫，並將 AI 貝葉斯最佳化與計算流體/固體力學融入新材料設計。',
      'hero.ctaResearch': '瀏覽論文與專利',
      'hero.ctaContact': '聯絡合作',
      'hero.ctaPrint': '列印履歷',
      'card.name': '洪立昕 · Frank Hung, Ph.D.',
      'card.role': '資深研發經理 @ Avanstrate（臺南）',
      'card.degreeLabel': '學歷',
      'card.degreeVal': '臺灣大學 應用力學博士',
      'card.domainLabel': '領域',
      'card.domainVal': 'UTG / 晶圓玻璃 / 玻璃陶瓷',
      'card.ipLabel': '智慧財產',
      'card.ipVal': '65+ 項專利 · 6 篇 SCI 論文',
      'card.goalLabel': '發展方向',
      'card.goalVal': '大學教職 · 玻璃與電子材料',
      'metrics.years': '年高階玻璃研發與管理經驗',
      'metrics.patents': '項 PCT 與發明 / 實用新型專利',
      'metrics.papers': '篇國際同行評審 SCI 期刊論文',
      'metrics.lab': '國家級認證現代化實驗室建置',
      'expertise.kicker': 'Core Competencies',
      'expertise.title': '四大核心專長領域',
      'expertise.desc': '結合基礎計算物理理論、先進無機非金屬材料配方與大規模工業化量產管理。',
      'experience.kicker': 'Career Trajectory',
      'experience.title': '產業研發與管理經歷',
      'experience.desc': '從產線材料工程師一路晉升至研發總監與資深研發經理，主導多項旗艦級玻璃材料商業化落地。',
      'education.kicker': 'Academic Foundation',
      'education.title': '學術背景',
      'education.desc': '紮實的力學、計算物理與高階數值方法訓練，為材料模擬與配方創新奠定深厚根基。',
      'research.kicker': 'Scholarly & IP Impact',
      'research.title': '期刊論文與專利成果',
      'research.desc': '涵蓋半古典格子 Boltzmann 理論研究與 65+ 項玻璃成分、化學強化、抗菌陶瓷及溢流法製程專利。',
      'research.tabPapers': 'SCI 期刊論文 (6)',
      'research.tabPatents': '代表性專利 (19 / 65+)',
      'projects.kicker': 'Open-Source & Computational Tools',
      'projects.title': '計算材料與開源工程專案',
      'projects.desc': '將材料科學與現代軟體工程（Python / Rust / OpenFOAM / AI）結合，打造從逆向配方設計到 3D 自動網格生成的工具鏈。',
      'contact.kicker': 'Get in Touch',
      'contact.title': '開啟學術、研發或技術合作',
      'contact.desc': '歡迎大學教職邀約、產學合作計畫、先進玻璃與消費電子材料技術顧問，以及 AI + 材料資訊學領域的深度交流。',
      'contact.tag1': '大學教職',
      'contact.tag2': '先進玻璃工業',
      'contact.tag3': '消費電子材料',
      'contact.tag4': 'AI 材料研發',
      'contact.copy': '複製',
      'footer.owner': '洪立昕博士（Dr. Frank Hung）',
      'footer.note': '先進玻璃材料 · 計算物理 · AI 材料資訊學',
      'toast.copied': '已複製到剪貼簿',
      'patent.searchPlaceholder': '搜尋專利名稱、編號...',
      'patent.note': (shown, total) => `顯示 ${shown} 項精選代表性專利（履歷總計 65+ 項專利，此處收錄 ${total} 項代表作）`,
      'patent.empty': '找不到符合條件的專利，請嘗試其他關鍵字或分類。',
      'paper.copy': '複製引用',
      'thesis.label': '論文：',
    },
    en: {
      'brand.name': 'Dr. Frank Hung',
      'nav.expertise': 'Expertise',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.research': 'Publications & IP',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'hero.badge': 'Open to Faculty Positions, R&D Leadership & Industry Collaboration',
      'hero.name': 'Dr. Frank',
      'hero.titleSuffix': 'Hung',
      'hero.subtitle': '洪立昕 博士 · Ph.D. in Applied Mechanics (NTU) · Advanced Glass R&D Leader · Computational Materials & AI Builder',
      'hero.summary': 'Over a decade bridging computational physics and high-volume glass manufacturing. Leading R&D in Wafer Glass, Ultra-Thin Glass (UTG), Glass-Ceramics, and chemically strengthened cover glass—building CNAS-accredited laboratories, glass material databases, and AI-driven inverse formulation tools.',
      'hero.ctaResearch': 'Publications & Patents',
      'hero.ctaContact': 'Get in Touch',
      'hero.ctaPrint': 'Print CV',
      'card.name': 'Frank Hung, Ph.D. (洪立昕)',
      'card.role': 'Senior R&D Manager @ Avanstrate (Tainan)',
      'card.degreeLabel': 'Degree',
      'card.degreeVal': 'Ph.D., Applied Mechanics (NTU)',
      'card.domainLabel': 'Domain',
      'card.domainVal': 'UTG / Wafer Glass / Glass-Ceramics',
      'card.ipLabel': 'IP & Papers',
      'card.ipVal': '65+ Patents · 6 SCI Papers',
      'card.goalLabel': 'Focus',
      'card.goalVal': 'Faculty · Glass & Electronics Materials',
      'metrics.years': 'Years in Advanced Glass R&D & Leadership',
      'metrics.patents': 'PCT & National Invention / Utility Patents',
      'metrics.papers': 'Peer-Reviewed SCI Journal Publications',
      'metrics.lab': 'Accredited Modern Research Lab Built',
      'expertise.kicker': 'Core Competencies',
      'expertise.title': 'Four Pillars of Expertise',
      'expertise.desc': 'Uniting theoretical computational mechanics, inorganic glass chemistry, and Lab-to-Fab industrial execution.',
      'experience.kicker': 'Career Trajectory',
      'experience.title': 'R&D & Executive Experience',
      'experience.desc': 'From production-line materials engineer to R&D Director and Senior R&D Manager delivering flagship glass technologies.',
      'education.kicker': 'Academic Foundation',
      'education.title': 'Education',
      'education.desc': 'Rigorous training in applied mechanics, computational physics, and high-order numerical methods.',
      'research.kicker': 'Scholarly & IP Impact',
      'research.title': 'Publications & Patents',
      'research.desc': 'Semiclassical Lattice Boltzmann theory alongside 65+ patents spanning glass compositions, ion exchange, antimicrobial ceramics, and overflow forming.',
      'research.tabPapers': 'SCI Journal Papers (6)',
      'research.tabPatents': 'Selected Patents (19 / 65+)',
      'projects.kicker': 'Open-Source & Computational Tools',
      'projects.title': 'Computational Materials & Engineering Projects',
      'projects.desc': 'Combining materials science with modern software engineering (Python, Rust, OpenFOAM, AI) for inverse formulation design and 3D meshing.',
      'contact.kicker': 'Get in Touch',
      'contact.title': 'Academic, R&D & Advisory Collaborations',
      'contact.desc': 'Open to university faculty appointments, industry-academia research grants, advanced glass & consumer electronics materials consulting, and AI + Materials collaborations.',
      'contact.tag1': 'University Faculty',
      'contact.tag2': 'Glass Industry',
      'contact.tag3': 'Consumer Electronics',
      'contact.tag4': 'AI + Materials',
      'contact.copy': 'Copy',
      'footer.owner': 'Dr. Frank Hung (洪立昕)',
      'footer.note': 'Advanced Glass Materials · Computational Physics · Materials Informatics',
      'toast.copied': 'Copied to clipboard',
      'patent.searchPlaceholder': 'Search patent title or ID...',
      'patent.note': (shown, total) => `Showing ${shown} selected patents (${total} highlights from 65+ total patents)`,
      'patent.empty': 'No patents match your filter. Try another keyword or category.',
      'paper.copy': 'Copy Citation',
      'thesis.label': 'Thesis: ',
    }
  };

  const EXPERTISE = [
    {
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      zh: {
        title: '先進玻璃與微晶玻璃材料',
        desc: '專精晶圓玻璃、超薄玻璃（UTG）、高鋁深強蓋板玻璃、微晶玻璃（玻璃陶瓷）、製藥玻璃與抗菌玻璃成分設計與商業化。',
        tags: ['UTG 超薄玻璃', '晶圓玻璃', '玻璃陶瓷', '深強高鋁玻璃', '抗菌材料']
      },
      en: {
        title: 'Advanced Glass & Glass-Ceramics',
        desc: 'Composition design and commercialization of Wafer Glass, Ultra-Thin Glass (UTG), high-alumina chemically strengthened cover glass, glass-ceramics, pharmaceutical glass, and antimicrobial materials.',
        tags: ['UTG', 'Wafer Glass', 'Glass-Ceramics', 'Ion Exchange', 'Antimicrobial']
      }
    },
    {
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      zh: {
        title: '計算物理與 AI 材料資訊學',
        desc: '深厚半古典格子 Boltzmann 方法（LBM）、譜元法（SEM）與 OpenFOAM / FEM / CFD 基礎，結合玻璃資料庫與貝葉斯逆向配方最佳化。',
        tags: ['Lattice Boltzmann', 'Spectral Element', 'OpenFOAM / CFD', 'Bayesian Opt', 'Python / Rust']
      },
      en: {
        title: 'Computational Physics & Materials Informatics',
        desc: 'Deep foundation in Semiclassical Lattice Boltzmann Method (LBM), Spectral Element Method (SEM), and OpenFOAM/FEM/CFD—paired with glass databases and Bayesian inverse formulation design.',
        tags: ['Lattice Boltzmann', 'Spectral Element', 'OpenFOAM / CFD', 'Bayesian Opt', 'Python / Rust']
      }
    },
    {
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 9V3"/><path d="M14 9V3"/><path d="M6.864 18.364 10 9h4l3.136 9.364A2 2 0 0 1 15.239 21H8.761a2 2 0 0 1-1.897-2.636Z"/></svg>',
      zh: {
        title: '研發管理與 CNAS 實驗室建置',
        desc: '具備從零建置並取得中國國家認可（CNAS）現代化研究實驗室經驗，擅長跨部門協作與從實驗室配方到產線大規模量產（Lab-to-Fab）轉化。',
        tags: ['CNAS 實驗室認證', 'Lab-to-Fab 量產', '跨部門團隊領導', '高精度量測']
      },
      en: {
        title: 'R&D Leadership & CNAS Lab Accreditation',
        desc: 'Proven track record building modern research laboratories to CNAS national accreditation, leading cross-functional R&D teams, and scaling formulations from lab bench to mass production.',
        tags: ['CNAS Accreditation', 'Lab-to-Fab Scale-up', 'R&D Management', 'Precision Metrology']
      }
    },
    {
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      zh: {
        title: '專利策略佈局與技術戰略',
        desc: '累計 65+ 項國內外專利（含多項 PCT 國際專利），主導公司專利挖掘、競爭情報與市場調研，與國際主要科技品牌聯合開發下世代產品。',
        tags: ['65+ 項專利', 'PCT 國際佈局', '品牌聯合開發', '技術路線圖']
      },
      en: {
        title: 'IP Strategy & Technology Roadmapping',
        desc: 'Inventor on 65+ patents including PCT international filings. Experienced in IP portfolio strategy, competitive patent analysis, market research, and co-developing next-gen products with tier-1 tech brands.',
        tags: ['65+ Patents', 'PCT Filings', 'Tier-1 Co-Dev', 'Tech Strategy']
      }
    }
  ];

  const EXPERIENCE = [
    {
      period: { zh: '2022 – 至今', en: '2022 – Present' },
      location: { zh: '臺南', en: 'Tainan, Taiwan' },
      company: { zh: 'Avanstrate', en: 'Avanstrate' },
      role: { zh: '資深研發經理', en: 'Senior R&D Manager' },
      bullets: {
        zh: [
          '領導跨部門團隊開發與推出前沿材料及新產品，專注於技術創新與下世代玻璃應用。',
          '建立與管理系統化玻璃材料資料庫，推動晶圓玻璃（Wafer Glass）、超薄玻璃（UTG）及高性能玻璃材料進步。',
          '主導玻璃陶瓷（Glass-Ceramics）與深強玻璃核心技術開發。'
        ],
        en: [
          'Lead cross-functional teams to develop and launch frontier glass materials and next-generation products.',
          'Architected and manage a comprehensive glass materials database accelerating Wafer Glass, Ultra-Thin Glass (UTG), and high-performance glass R&D.',
          'Spearhead core R&D programs in glass-ceramics and deep chemically strengthened glass technologies.'
        ]
      }
    },
    {
      period: { zh: '2021 – 2022', en: '2021 – 2022' },
      location: { zh: '深圳', en: 'Shenzhen, China' },
      company: { zh: '新旗濱科技有限公司', en: 'Kibing New Technology Co., Ltd.' },
      role: { zh: '研發總監', en: 'R&D Director' },
      bullets: {
        zh: [
          '管理高效研發團隊，成功監督製藥玻璃成分從實驗室規模順利轉化至大規模量產。',
          '指導前瞻市場調研，精準識別半導體與高性能玻璃產業的戰略成長機會。'
        ],
        en: [
          'Directed a high-performing R&D organization, overseeing the successful scale-up of pharmaceutical glass formulations from lab scale to mass production.',
          'Guided strategic market intelligence to identify high-value opportunities in semiconductor and specialty glass sectors.'
        ]
      }
    },
    {
      period: { zh: '2019 – 2021', en: '2019 – 2021' },
      location: { zh: '福州', en: 'Fuzhou, China' },
      company: { zh: '科立視材料科技有限公司', en: 'KMTC (Kelishi Materials Technology)' },
      role: { zh: '研發總監', en: 'R&D Director' },
      bullets: {
        zh: [
          '在建立與認證現代化研究實驗室方面發揮關鍵作用，成功獲得中國國家認可服務（CNAS）認證。',
          '領導先進蓋板玻璃產品全流程開發，涵蓋材料成分設計、原材料採購與生產製程優化。',
          '與主要科技品牌深度合作，開發下一代高強度玻璃陶瓷產品。',
          '進行全面市場與專利分析，制定玻璃產業新產品創新的中長期戰略方向。'
        ],
        en: [
          'Played a pivotal role in establishing and accrediting a modern research laboratory with China National Accreditation Service (CNAS) certification.',
          'Led end-to-end advanced cover glass development covering composition design, raw material sourcing, and manufacturing process optimization.',
          'Partnered with major consumer technology brands to co-develop next-generation high-strength glass-ceramic products.',
          'Conducted comprehensive market and patent landscape analysis to guide strategic product innovation.'
        ]
      }
    },
    {
      period: { zh: '2014 – 2019', en: '2014 – 2019' },
      location: { zh: '福州', en: 'Fuzhou, China' },
      company: { zh: '科立視材料科技有限公司', en: 'KMTC (Kelishi Materials Technology)' },
      role: { zh: '研發工程師', en: 'R&D Engineer' },
      bullets: {
        zh: [
          '負責產線研發工作，持續優化生產流程以提升產能效率與產品良率品質。',
          '深入研究抗菌玻璃與微晶玻璃材料成分特性，主導開發專案並成功推動商業化應用。',
          '執行高精度材料量測、實驗方案設計與實施，確保材料性能滿足行業標準與客戶嚴苛規格。',
          '制定公司專利策略佈局，主導專利挖掘、撰寫與提交申請，大幅強化企業核心智慧財產權。'
        ],
        en: [
          'Led production-line R&D initiatives to optimize forming and strengthening workflows, improving yield and product quality.',
          'Conducted deep formulation research on antimicrobial glass and microcrystalline glass-ceramics, driving projects through commercialization.',
          'Designed rigorous experimental protocols and high-precision metrology to validate performance against industry and customer standards.',
          'Shaped corporate IP strategy, mining inventions and authoring patent filings to strengthen core technological moats.'
        ]
      }
    }
  ];

  const EDUCATION = [
    {
      year: '2010',
      zh: {
        degree: '應用力學博士 (Ph.D.)',
        school: '國立臺灣大學 · 臺北',
        thesis: '半古典格子 Boltzmann 方法',
        tags: ['稀薄氣體動力學', '凝聚態物理', '計算材料']
      },
      en: {
        degree: 'Ph.D. in Applied Mechanics',
        school: 'National Taiwan University · Taipei',
        thesis: 'Semiclassical Lattice Boltzmann Method',
        tags: ['Rarefied Gas Dynamics', 'Condensed Matter', 'Computational Materials']
      }
    },
    {
      year: '2005',
      zh: {
        degree: '機械工程碩士 (M.S.)',
        school: '國立臺灣大學 · 臺北',
        thesis: '使用譜元法求解非結構網格中的亥姆霍茲方程',
        tags: ['高階有限元法', '計算物理', '譜元法']
      },
      en: {
        degree: 'M.S. in Mechanical Engineering',
        school: 'National Taiwan University · Taipei',
        thesis: 'Solving the Helmholtz Equation on Unstructured Grids via Spectral Element Method',
        tags: ['High-Order FEM', 'Computational Physics', 'Spectral Element']
      }
    },
    {
      year: 'B.S.',
      zh: {
        degree: '機械工程學士 (B.S.)',
        school: '國立交通大學 · 新竹',
        thesis: null,
        tags: ['機械工程', '熱流與力學基礎']
      },
      en: {
        degree: 'B.S. in Mechanical Engineering',
        school: 'National Chiao Tung University · Hsinchu',
        thesis: null,
        tags: ['Mechanical Engineering', 'Thermal-Fluid & Mechanics']
      }
    }
  ];

  const PAPERS = [
    {
      authors: 'J. Y. Yang, L. H. Hung',
      title: 'A Three-Dimensional Semiclassical Lattice Boltzmann Method for Lid-Driven Cubic Cavity Flows',
      venue: 'Journal of Fluid Science and Technology, 6(5)',
      year: '2011'
    },
    {
      authors: 'J. Y. Yang, L. H. Hung, and Y. T. Kuo',
      title: 'Semiclassical Lattice Boltzmann Simulations of Rarefied Circular Pipe Flows',
      venue: 'Communications in Computational Physics (Commun. Comput. Phys.), 10, 405–421',
      year: '2011'
    },
    {
      authors: 'L. H. Hung and J. Y. Yang',
      title: 'A Coupled Lattice Boltzmann Model for Thermal Flows',
      venue: 'IMA Journal of Applied Mathematics, 1–16',
      year: '2011'
    },
    {
      authors: 'J. Y. Yang, L. H. Hung, and S. H. Hu',
      title: 'Semiclassical Lattice Hydrodynamics of Rarefied Channel Flows',
      venue: 'Applied Mathematics and Computation (Appl. Math. Comput.), 217(11), 5151–5159',
      year: '2011'
    },
    {
      authors: 'J. Y. Yang, L. H. Hung, and Y. T. Kuo',
      title: 'Semiclassical Axisymmetric Lattice Boltzmann Method',
      venue: 'Advances in Applied Mathematics and Mechanics (Adv. Appl. Math. Mech.), 2, 626–639',
      year: '2010'
    },
    {
      authors: 'J. Y. Yang and L. H. Hung',
      title: 'Lattice Uehling-Uhlenbeck Boltzmann-Bhatnagar-Gross-Krook hydrodynamics of quantum gases',
      venue: 'Physical Review E (Phys. Rev. E), 79, 056708',
      year: '2009'
    }
  ];

  const PATENT_CATEGORIES = [
    { id: 'all', zh: '全部 (19)', en: 'All (19)' },
    { id: 'pct', zh: 'PCT 國際專利', en: 'PCT International' },
    { id: 'glass', zh: '高鋁 / 微晶玻璃', en: 'High-Al & Glass-Ceramics' },
    { id: 'antimicrobial', zh: '抗菌玻璃與陶瓷', en: 'Antimicrobial' },
    { id: 'process', zh: '製程與設備', en: 'Process & Equipment' }
  ];

  const PATENTS = [
    { id: 'PCT/CN2016/074409', date: '2016', cat: 'pct', title: 'Vacuum Assisted Glass Molding and Methods for the Use Thereof', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'PCT/CN2015/096169', date: '2015', cat: 'pct', title: 'An Overflow Inline Coating Glass Sheet and Apparatus made Thereof', inventors: 'Frank Hung, Jack Ding, Eric Chan' },
    { id: 'PCT/CN2015/096169', date: '2015', cat: 'pct', title: 'Apparatus and Methods for a Strengthened Overflow Inline Coated Glass Sheet', inventors: 'Frank Hung, Jack Ding, Eric Chan' },
    { id: 'CN113149428A', date: '2021-04-30', cat: 'glass', title: 'High-Aluminum Glass, Tempered High-Aluminum Glass and Their Preparation Methods', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN112624618A', date: '2021-01-12', cat: 'glass', title: 'Color Microcrystalline Glass and Its Preparation Method', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN109678362A', date: '2019-03-07', cat: 'glass', title: 'Ion Diffusion Coloring Agent and Its Application', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN109279787A', date: '2018-11-22', cat: 'glass', title: 'Fast Ion Exchange High Aluminum Glass', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN108585480B', date: '2018-07-10', cat: 'glass', title: 'Two-step Method for Strengthening Alkali Aluminosilicate Glass Composition and Its Preparation Method', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN112913839A', date: '2021-01-21', cat: 'antimicrobial', title: 'Rare Earth Compound Inorganic Antibacterial Agent for Glass Carriers and Its Preparation Method', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN112830813A', date: '2021-01-19', cat: 'antimicrobial', title: 'White Antibacterial Ceramics and Its Preparation Method', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN112266185A', date: '2020-10-30', cat: 'antimicrobial', title: 'Curved Antibacterial Glass and Its Preparation Method', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN112266184A', date: '2020-09-14', cat: 'antimicrobial', title: 'Antibacterial Molten Salt, Glass and Their Preparation Methods', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN112047630A', date: '2020-07-27', cat: 'antimicrobial', title: 'Antibacterial Black Ceramics and Its Glaze', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN212995846U', date: '2020-05-14', cat: 'antimicrobial', title: 'Antibacterial Ceramics', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN108779024B', date: '2016-04-29', cat: 'antimicrobial', title: 'Antimicrobial Chemically Strengthened Glass and Optimization Method for the Manufacture Thereof', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN214167756U', date: '2020-10-29', cat: 'process', title: 'A Material Dumping Device', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN213113093U', date: '2020-06-30', cat: 'process', title: 'Steel Support Structure for Microcrystalline Glass', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN213111171U', date: '2020-05-06', cat: 'process', title: 'Automatic Feeding Device for Experimental Kilns', inventors: 'Jack Ding, Eric Chan, Frank Hung' },
    { id: 'CN108761047B', date: '2018-05-24', cat: 'process', title: 'Detection Method for Long Bubbles in Overflow Down-Drawn Formed Glass', inventors: 'Frank Hung, Jack Ding, Eric Chan' }
  ];

  const PROJECTS = [
    {
      name: 'FormuLab',
      url: 'https://github.com/lishin/formulab',
      lang: 'Python',
      zh: 'AI + 材料科學平台：結合貝葉斯最佳化（Bayesian Optimization）進行逆向材料配方設計與性質預測。',
      en: 'AI + Materials platform for inverse formulation design and material property prediction powered by Bayesian optimization.',
      tags: ['AI + Materials', 'Bayesian Opt', 'Python']
    },
    {
      name: 'Glass Engineering Workbench',
      url: 'https://github.com/lishin/glass-engineering-workbench',
      lang: 'Rust / GPUI',
      zh: '以 Rust 與 GPUI 打造的桌面級玻璃成分設計工作台，支援高效能配方探索與材料物性評估。',
      en: 'High-performance desktop glass composition design workbench built with Rust and GPUI.',
      tags: ['Rust', 'GPUI', 'Glass Science']
    },
    {
      name: 'OpenMPS',
      url: 'https://github.com/lishin/openmps',
      lang: 'C++',
      zh: '移動粒子半隱式法（Moving Particle Semi-implicit, MPS）開源 C++ 實作，用於無網格計算流體與自由液面模擬。',
      en: 'Open-source C++ implementation of the Moving Particle Semi-implicit (MPS) method for meshless fluid and free-surface simulations.',
      tags: ['C++', 'MPS Method', 'Computational Fluid']
    },
    {
      name: 'SciGlass & Furnace Models',
      url: 'https://github.com/lishin/SciGlass',
      lang: 'Data / Jupyter',
      zh: '玻璃材料物性資料庫整理與玻璃熔窯熱平衡方程式數值模型，輔助配方研發與熱工分析。',
      en: 'Curated glass materials property database paired with glass melting furnace heat-balance modeling.',
      tags: ['Glass Database', 'Heat Balance', 'Thermodynamics']
    },
    {
      name: 'Reheat Furnace & OpenFOAM',
      url: 'https://github.com/lishin/reheat_furnace',
      lang: 'C++ / OpenFOAM',
      zh: '基於 OpenFOAM 的工業加熱爐計算流體力學（CFD）模擬程式碼與多物理場算例集。',
      en: 'OpenFOAM CFD simulation codes and multiphysics case studies for industrial steel reheating furnaces.',
      tags: ['OpenFOAM', 'CFD', 'C++']
    },
    {
      name: 'AgentGate & AgentTrace',
      url: 'https://github.com/lishin/agentgate',
      lang: 'Python / AI Infra',
      zh: 'AI Agent 基礎設施：工具呼叫權限閘道、資料外洩防護（DLP）以及多 Agent 狀態追蹤與除錯框架。',
      en: 'AI-native agent infrastructure: tool-call permission gateway, data-leak prevention, and multi-agent state tracing.',
      tags: ['AI Agents', 'Security', 'Observability']
    }
  ];

  let currentLang = localStorage.getItem('fh-lang') || 'zh';
  let currentTheme = localStorage.getItem('fh-theme') || 'dark';
  let currentPatentCat = 'all';
  let currentPatentQuery = '';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(I18N[currentLang]['toast.copied']));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(I18N[currentLang]['toast.copied']);
    }
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fh-theme', theme);
    $('#icon-sun').style.display = theme === 'dark' ? 'block' : 'none';
    $('#icon-moon').style.display = theme === 'light' ? 'block' : 'none';
  }

  function renderExpertise() {
    const grid = $('#expertise-grid');
    grid.innerHTML = EXPERTISE.map((item) => {
      const d = item[currentLang];
      return `
        <article class="glass-card expertise-card reveal visible">
          <div class="expertise-icon">${item.icon}</div>
          <h3>${d.title}</h3>
          <p>${d.desc}</p>
          <div class="tag-row">${d.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </article>
      `;
    }).join('');
  }

  function renderExperience() {
    const container = $('#timeline');
    container.innerHTML = EXPERIENCE.map((exp) => `
      <article class="timeline-item reveal visible">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="glass-card">
          <div class="timeline-top">
            <div>
              <h3 class="timeline-role">${exp.role[currentLang]}</h3>
              <div class="timeline-company">${exp.company[currentLang]}</div>
            </div>
            <div class="timeline-meta">
              <span class="date-badge">${exp.period[currentLang]}</span>
              <span class="loc-badge">${exp.location[currentLang]}</span>
            </div>
          </div>
          <ul class="timeline-bullets">
            ${exp.bullets[currentLang].map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      </article>
    `).join('');
  }

  function renderEducation() {
    const grid = $('#edu-grid');
    const thesisLabel = I18N[currentLang]['thesis.label'];
    grid.innerHTML = EDUCATION.map((edu) => {
      const d = edu[currentLang];
      return `
        <article class="glass-card reveal visible">
          <span class="date-badge">${edu.year}</span>
          <h3 class="edu-degree">${d.degree}</h3>
          <div class="edu-school">${d.school}</div>
          ${d.thesis ? `<div class="edu-thesis"><strong>${thesisLabel}</strong>${d.thesis}</div>` : ''}
          <div class="tag-row">${d.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </article>
      `;
    }).join('');
  }

  function renderPapers() {
    const list = $('#papers-list');
    const copyLabel = I18N[currentLang]['paper.copy'];
    list.innerHTML = PAPERS.map((p, idx) => {
      const highlightedAuthors = p.authors.replace(/L\. H\. Hung/g, '<strong>L. H. Hung</strong>');
      const fullCitation = `${p.authors}, "${p.title}," ${p.venue} (${p.year}).`;
      return `
        <article class="glass-card paper-card">
          <div>
            <div class="paper-index">SCI · #0${idx + 1} · ${p.year}</div>
            <h3 class="paper-title">${p.title}</h3>
            <p class="paper-authors">${highlightedAuthors}</p>
            <div class="paper-venue">${p.venue} (${p.year})</div>
          </div>
          <button type="button" class="copy-cite-btn" data-cite="${fullCitation.replace(/"/g, '&quot;')}">${copyLabel}</button>
        </article>
      `;
    }).join('');

    list.querySelectorAll('.copy-cite-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.getAttribute('data-cite')));
    });
  }

  function renderPatentFilters() {
    const container = $('#patent-filters');
    container.innerHTML = PATENT_CATEGORIES.map((c) => `
      <button type="button" class="filter-pill ${c.id === currentPatentCat ? 'active' : ''}" data-cat="${c.id}">
        ${c[currentLang]}
      </button>
    `).join('');

    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPatentCat = btn.getAttribute('data-cat');
        renderPatentFilters();
        renderPatents();
      });
    });
  }

  function renderPatents() {
    const q = currentPatentQuery.trim().toLowerCase();
    const filtered = PATENTS.filter((p) => {
      const matchCat = currentPatentCat === 'all' || p.cat === currentPatentCat;
      const matchQuery = !q || p.title.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.inventors.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    $('#patents-note').textContent = I18N[currentLang]['patent.note'](filtered.length, PATENTS.length);
    const grid = $('#patents-grid');
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="patents-empty">${I18N[currentLang]['patent.empty']}</div>`;
      return;
    }

    grid.innerHTML = filtered.map((p) => `
      <article class="glass-card patent-card">
        <div>
          <div class="patent-top">
            <span class="patent-id">${p.id}</span>
            <span class="patent-date">${p.date}</span>
          </div>
          <h3 class="patent-title" style="margin-top:8px;">${p.title}</h3>
        </div>
        <div class="patent-inventors">${p.inventors}</div>
      </article>
    `).join('');
  }

  function renderProjects() {
    const grid = $('#projects-grid');
    grid.innerHTML = PROJECTS.map((proj) => `
      <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="glass-card project-card reveal visible">
        <div>
          <div class="project-head">
            <h3 class="project-title">${proj.name}</h3>
            <span class="project-link-icon" aria-hidden="true">↗</span>
          </div>
          <p class="project-desc">${proj[currentLang]}</p>
        </div>
        <div class="tag-row">
          ${proj.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
      </a>
    `).join('');
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('fh-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    document.title = lang === 'zh'
      ? '洪立昕 博士 | Dr. Frank Hung — 先進玻璃材料與計算物理研發領袖'
      : 'Dr. Frank Hung (洪立昕 博士) — Advanced Glass Materials & Computational Physics R&D Leader';
    $('#lang-toggle').textContent = lang === 'zh' ? 'EN' : '繁中';

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[lang][key];
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    $('#patent-search').placeholder = I18N[lang]['patent.searchPlaceholder'];

    renderExpertise();
    renderExperience();
    renderEducation();
    renderPapers();
    renderPatentFilters();
    renderPatents();
    renderProjects();
  }

  /* ========================================================================
     Semiclassical Glass-Lattice Interactive Canvas
     ======================================================================== */
  function initLatticeCanvas() {
    const canvas = $('#lattice-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.max(Math.floor((width * height) / 24000), 28), 54);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2,
        hue: Math.random() > 0.72 ? 'amber' : Math.random() > 0.45 ? 'indigo' : 'cyan'
      }));
    }

    let heroVisible = true;
    const heroVisObserver = new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
    }, { threshold: 0 });
    heroVisObserver.observe($('.hero'));

    function draw() {
      if (!heroVisible && !reducedMotion) {
        requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isLight = currentTheme === 'light';
      const maxDist = 140;
      const maxDistSq = maxDist * maxDist;
      const mouseDistSq = 130 * 130;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseDistSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (130 - dist) / 130;
              p.x += (dx / dist) * force * 1.6;
              p.y += (dy / dist) * force * 1.6;
            }
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * (isLight ? 0.16 : 0.24);
            ctx.strokeStyle = isLight
              ? `rgba(2, 132, 199, ${alpha})`
              : `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        let color;
        if (p.hue === 'amber') color = isLight ? 'rgba(217, 119, 6, 0.7)' : 'rgba(251, 191, 36, 0.78)';
        else if (p.hue === 'indigo') color = isLight ? 'rgba(79, 70, 229, 0.65)' : 'rgba(129, 140, 248, 0.78)';
        else color = isLight ? 'rgba(2, 132, 199, 0.65)' : 'rgba(56, 189, 248, 0.85)';

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    const hero = $('.hero');
    hero.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });
    hero.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    window.addEventListener('resize', resize);
    resize();
    draw();
  }

  /* ========================================================================
     Scroll Effects, Tabs, Counters & Controls
     ======================================================================== */
  function initInteractions() {
    $('#year').textContent = new Date().getFullYear();

    // Theme & Language toggles
    applyTheme(currentTheme);
    applyLanguage(currentLang);

    $('#theme-toggle').addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    $('#lang-toggle').addEventListener('click', () => {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });

    $('#print-cv-btn').addEventListener('click', () => window.print());

    // Mobile drawer
    const drawer = $('#mobile-drawer');
    const menuBtn = $('#mobile-menu-btn');
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Tabs (Publications / Patents)
    $$('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        $$('.tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        $$('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `panel-${target}`);
        });
      });
    });

    // Patent search
    $('#patent-search').addEventListener('input', (e) => {
      currentPatentQuery = e.target.value;
      renderPatents();
    });

    // Copy buttons in contact section
    $$('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
    });

    // Navbar scroll state + progress bar + active section spy
    const navbar = $('#navbar');
    const progress = $('#scroll-progress');
    const sections = $$('main section[id]');
    const navAnchors = $$('#nav-links a');

    function onScroll() {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 24);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = docH > 0 ? `${Math.min((y / docH) * 100, 100)}%` : '0%';

      let activeId = '';
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 24 && sections.length) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (const sec of sections) {
          if (y >= sec.offsetTop - 160) activeId = sec.id;
        }
      }
      navAnchors.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // IntersectionObserver for reveal elements & stat counters
    function animateCounters(container) {
      container.querySelectorAll('[data-count]').forEach((el) => {
        if (el.dataset.animated) return;
        el.dataset.animated = '1';
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const duration = 700;
        function tick(now) {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }

    function checkVisibleReveals() {
      $$('.reveal:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.05 && rect.bottom > -50) {
          el.classList.add('visible');
          animateCounters(el);
        }
      });
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          animateCounters(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02 });

    if (window.location.hash) {
      $$('.reveal').forEach((el) => {
        el.classList.add('visible');
        animateCounters(el);
      });
    } else {
      $$('.reveal').forEach((el) => observer.observe(el));
      checkVisibleReveals();
    }

    window.addEventListener('scroll', checkVisibleReveals, { passive: true });
    window.addEventListener('hashchange', () => {
      $$('.reveal').forEach((el) => el.classList.add('visible'));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initInteractions();
    initLatticeCanvas();
  });
})();
