/* Public-facing content only. Set a paper's pdf to a relative file path to add a download. */
window.siteData = {
  email: 'linc0018@e.ntu.edu.sg',
  github: 'https://github.com/ChaoyLin',
  linkedin: 'https://www.linkedin.com/in/chaoyang-lin-b88b89124/',
  scholar: 'https://scholar.google.com/citations?user=f6eQHnwAAAAJ&hl=en',
  updated: '2026-12-13',
  papers: [
    {
      id: 'realized-variance', type: 'working', topic: { en: 'Financial machine learning', zh: '金融机器学习' },
      title: 'Forecasting Next-Day Realized Variance', subtitle: 'Machine Learning and Minute-Frequency Information',
      status: { en: 'Submitted · Available on SSRN', zh: '已投稿 · SSRN 已公开' },
      description: {
        en: 'Research on forecasting next-day realized variance, using machine learning and minute-frequency market information.',
        zh: '研究如何结合机器学习与分钟级市场信息，预测下一交易日的已实现方差。'
      }, url: 'https://ssrn.com/abstract=7380521', linkType: 'ssrn', pdf: null
    },
    {
      id: 'time-aggregation', type: 'working', topic: { en: 'High-frequency data', zh: '高频金融数据' },
      title: 'Time Aggregation and Within-Block Price-Path Shape',
      subtitle: 'Measurement, Limits, and Orthogonal Predictive-Content Inference',
      description: {
        en: 'Research on the information retained or lost when high-frequency prices are aggregated into time intervals, with a focus on price-path shape and its additional predictive content.',
        zh: '研究高频价格被汇总到时间区间后所保留或损失的信息，关注区间内部价格路径形态的测量，以及它能否提供额外的预测信息。'
      }, url: null, pdf: null
    },
    {
      id: 'pbit', type: 'working', topic: { en: 'Portfolio optimization', zh: '投资组合优化' },
      title: 'Quantum inspired p-bit Portfolio Solver',
      subtitle: 'Constraint-preserving stochastic exchange for p-bit-compatible quadratic assignment optimization',
      description: {
        en: 'Research on probabilistic bits (p-bits), which fluctuate between binary states, and stochastic exchange methods for constrained portfolio optimization. The project explores portfolio selection while preserving the number of holdings.',
        zh: '研究概率比特（p-bit，即在两种状态间随机变化的计算单元）与随机交换方法在受约束投资组合优化中的应用，探索在保持持仓数量约束下的资产选择。'
      },
      url: 'https://pbit-portfoliosolver.pages.dev/', linkType: 'project', pdf: null
    },
    {
      id: 'np-hard', type: 'working', topic: { en: 'Computational finance', zh: '计算金融' },
      title: 'NP-Hard Problems in Finance', subtitle: 'A survey of NP-hard problems in finance',
      description: {
        en: 'A survey of financial optimization problems classified as NP-hard: problems for which no generally efficient exact solution is known. The accompanying repository contains examples of these computational challenges in finance.',
        zh: '梳理金融领域中的 NP 难问题，即尚无已知通用高效精确解法的一类计算难题。配套代码提供相关金融问题的实例。'
      },
      url: 'https://github.com/ChaoyLin/NP-hard-problems-in-finance', linkType: 'code', pdf: null
    },

    {
      id: 'right-model-wrong-risk', type: 'published', year: '2027', topic: { en: 'Financial risk management', zh: '金融风险管理' },
      title: 'Right model, wrong risk',
      authors: 'Lin, C.',
      journal: { en: 'Finance Research Letters, 115, 111193.', zh: 'Finance Research Letters, 115, 111193。' },
      citation: 'Lin, C. (2027). Right model, wrong risk. Finance Research Letters, 115, 111193. https://doi.org/10.1016/j.frl.2026.111193',
      url: 'https://doi.org/10.1016/j.frl.2026.111193', linkType: 'doi', pdf: null
    },
    {
      id: 'agriculture', type: 'published', year: '2024', topic: { en: 'Applied economics', zh: '应用经济学' },
      title: 'Evaluation of Agricultural High-Quality Development Level in New Era', titleZh: '新时代农业高质量发展水平评价',
      subtitle: 'From the Perspective of Supply and Demand Side', subtitleZh: '基于供需两侧的视角',
      authors: 'Xu, Z., Liu, K., & Lin, C.',
      journal: { en: 'Journal of Dalian University of Technology (Social Sciences), 45(1).', zh: '《大连理工大学学报（社会科学版）》45(1)。' },
      citation: 'Xu, Z., Liu, K., & Lin, C. (2024). Evaluation of Agricultural High-Quality Development Level in New Era: From the Perspective of Supply and Demand Side. Journal of Dalian University of Technology (Social Sciences), 45(1).',
      url: 'https://dlgd.cbpt.cnki.net/portal/journal/portal/client/paper/aabb4921b07125cd01a04204a559a42c', linkType: 'cnki', pdf: null
    },
    {
      id: 'triple-pressures', type: 'published', year: '2022', topic: { en: 'Applied economics', zh: '应用经济学' },
      title: 'Economic Development Under Triple Pressures', titleZh: '三重压力下经济发展',
      subtitle: 'Performance, Root, and Path', subtitleZh: '表现、根源与路径',
      authors: 'Xu, Z., Ji, C., Zhao, Z., & Lin, C.',
      journal: { en: 'East China Economic Management, 36(11), 9-16.', zh: '《华东经济管理》36(11)，9–16。' },
      citation: 'Xu, Z., Ji, C., Zhao, Z., & Lin, C. (2022). Economic Development Under Triple Pressures: Performance, Root, and Path. East China Economic Management, 36(11), 9-16.',
      url: 'https://hdjj.cbpt.cnki.net/portal/journal/portal/client/paper/ffd5aa90c94c8fc51e9fc2cf0874cf07', linkType: 'cnki', pdf: null
    }
  ],
  education: [
    { date: { en: '2017 – 2019', zh: '2017 – 2019' }, organization: { en: 'Nanyang Technological University', zh: '南洋理工大学' }, degree: { en: 'Master of Science in Managerial Economics', zh: '管理经济学硕士' }, detail: { en: 'Singapore', zh: '新加坡' } },
    { date: { en: '2013 – 2017', zh: '2013 – 2017' }, organization: { en: 'Ocean University of China', zh: '中国海洋大学' }, degree: { en: 'Bachelor of Engineering in Harbor Channel and Coastal Engineering', zh: '港口航道与海岸工程工学学士' }, detail: { en: 'China', zh: '中国' } }
  ]
};

window.siteCopy = {
  en: {
    pageTitle: 'Chaoyang Lin | Quantitative Trading & Research',
    home: 'Home', researchLabel: 'RESEARCH', about: 'About', research: 'Research', contact: 'Contact',
    name: 'Chaoyang Lin', otherName: '林朝阳', role: 'Quantitative trading & research',
    intro: 'I study financial markets and build systematic trading strategies.',
    bio: 'My work connects financial data, machine learning, portfolio optimization, and factor investment.',
    background: 'I hold a master’s degree in Managerial Economics from Nanyang Technological University.',
    viewResearch: 'Explore research', location: 'Based in Hong Kong',
    focusLabel: 'RESEARCH INTERESTS', focus1: 'Financial machine learning', focus2: 'Portfolio optimization', focus3: 'High-frequency data', focus4: 'Quantitative trading', focus5: 'Quantum inspired algorithms',
    papersHeading: 'Papers & research', papersSub: 'Working papers and publications.',
    all: 'All research', working: 'Working papers', published: 'Publications', workingLabel: 'Working paper', publishedLabel: 'Publication',
    overview: 'Research overview', projectLink: 'Project website', codeLink: 'View code', ssrnLink: 'Read on SSRN', doiLink: 'View article', cnkiLink: 'View on CNKI', request: 'Request manuscript', pdf: 'Read paper', citation: 'Copy citation',
    connectLabel: 'ELSEWHERE', educationLabel: 'EDUCATION',
    education: 'Education',
    contactEyebrow: 'GET IN TOUCH', contactHeading: 'Let’s discuss research.', contactText: 'For conversations about quantitative research, trading, or working papers.',
    copyEmail: 'Copy email address', copied: 'Copied to clipboard', copyFailed: 'Copy the text below:', close: 'Close',
    footer: 'Chaoyang Lin', updated: 'Updated December 2026', backTop: 'Back to top',
    menu: 'Open navigation', closeMenu: 'Close navigation', themeDark: 'Switch to dark theme', themeLight: 'Switch to light theme',
    selection: 'research items', skip: 'Skip to content'
  },
  zh: {
    pageTitle: '林朝阳 | 量化交易与研究',
    home: '首页', researchLabel: '研究论文', about: '关于我', research: '研究论文', contact: '联系',
    name: '林朝阳', otherName: 'Chaoyang Lin', role: '量化交易与研究',
    intro: '研究金融市场，构建系统化交易策略。',
    bio: '我的工作结合金融数据、机器学习、投资组合优化、因子投资等',
    background: '我拥有新加坡南洋理工大学管理经济学硕士学位。',
    viewResearch: '浏览研究', location: '现居香港',
    focusLabel: '研究方向', focus1: '金融机器学习', focus2: '投资组合优化', focus3: '高频数据', focus4: '量化交易', focus5: '量子启发式算法',
    papersHeading: '论文与研究', papersSub: '工作论文与已发表的研究成果。',
    all: '全部研究', working: '工作论文', published: '已发表论文', workingLabel: '工作论文', publishedLabel: '已发表',
    overview: '研究概述', projectLink: '项目网站', codeLink: '查看代码', ssrnLink: '在 SSRN 阅读', doiLink: '查看论文', cnkiLink: '在知网查看', request: '索取论文', pdf: '阅读论文', citation: '复制引用',
    connectLabel: '更多链接', educationLabel: '教育背景',
    education: '教育背景',
    contactEyebrow: '联系我', contactHeading: '一起聊聊研究。', contactText: '欢迎交流量化研究、交易，或工作论文。',
    copyEmail: '复制邮箱地址', copied: '已复制到剪贴板', copyFailed: '请复制下方内容：', close: '关闭',
    footer: '林朝阳', updated: '更新于 2026 年 12 月', backTop: '返回顶部',
    menu: '打开导航', closeMenu: '关闭导航', themeDark: '切换为深色主题', themeLight: '切换为浅色主题',
    selection: '项研究', skip: '跳转到正文'
  }
};
