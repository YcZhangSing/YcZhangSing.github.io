/*
 * Chinese / English display switcher.
 *
 * The site is authored in English; this script swaps visible text nodes (and a
 * few accessibility attributes) with Chinese versions. English originals are
 * kept in memory so switching back is lossless. Add new phrases to EXACT (whole
 * text node) or PARTIAL (substring of a text node) to extend the translation.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "site-lang-choice";
  var DEFAULT_LANG = "en";
  var root = document.documentElement;

  var EXACT = {
    /* Navigation and shared UI */
    "About Me": "关于我",
    "News": "近期动态",
    "Publications": "发表论文",
    "Preprints": "预印本",
    "Academic Service": "学术服务",
    "Awards": "获奖荣誉",
    "Guangzhou, China": "中国 · 广州",
    "Xi'an Jiaotong University": "西安交通大学",
    "Follow": "关注",
    "Follow:": "关注：",
    "Feed": "订阅",
    "Email": "邮箱",
    "Website": "主页",
    "Paper": "论文",
    "Code": "代码",
    "toggle theme": "切换主题",
    "Published:": "发表于：",
    "Share on": "分享到",
    "On This Page": "本页目录",
    "Previous": "上一页",
    "Next": "下一页",
    "Download Paper": "下载论文",
    "Download Slides": "下载幻灯片",
    "Download Bibtex": "下载 BibTeX",
    "Direct Link": "直达链接",
    "You May Also Enjoy": "你可能还喜欢",
    "Recent Posts": "最新文章",

    /* Homepage headings */
    "Education 🧑‍🎓": "教育经历 🧑‍🎓",
    "Internship Experience 💼": "实习经历 💼",
    "News 🎉": "近期动态 🎉",
    "Preprints 📄": "预印本 📄",
    "Research Interests 🧐": "研究兴趣 🧐",
    "Academic Service 📝": "学术服务 📝",
    "Awards 🏆": "获奖荣誉 🏆",
    "Sports Gallery 📸": "运动剪影 📸",

    /* Intro paragraphs (split by links) */
    "I am a Master's student in Software Engineering at Xi'an Jiaotong University and a Research Intern at Tencent. I will soon begin my Ph.D. studies at The Hong Kong Polytechnic University under the supervision of": "我是西安交通大学软件工程专业的硕士研究生，目前在腾讯担任研究实习生。即将赴香港理工大学攻读博士学位，师从",
    ". My research focuses on computer vision and AI safety.": "。我的主要研究方向为计算机视觉与人工智能安全。",
    "I received my bachelor's degree from Northwest A&F University, where I worked with": "本科毕业于西北农林科技大学，期间在",
    "on intelligent agriculture.": "的指导下从事智慧农业研究。",
    "My master's research is supervised by": "硕士阶段的导师为",
    ". I also collaborate with": "。此外，我还与",
    "on multimodal content understanding, particularly in misinformation detection and agent navigation.": "合作开展多模态内容理解研究，重点关注虚假信息检测与智能体导航。",
    "and": "与",

    /* Education */
    "Sep 2024 - Jul 2027 (expected)": "2024 年 9 月 – 2027 年 7 月（预计）",
    "M.Eng. in Software Engineering": "软件工程硕士",
    "Sep 2020 - Jul 2024": "2020 年 9 月 – 2024 年 7 月",
    "B.Eng. in Software Engineering": "软件工程学士",
    "Northwest A&F University": "西北农林科技大学",

    /* Internships */
    "Aug 2026 - Present": "2026 年 8 月 – 至今",
    "Tencent": "腾讯",
    "Research Intern at Weixin Group": "微信事业群 · 研究实习生",
    "Apr 2026 - Jul 2026": "2026 年 4 月 – 2026 年 7 月",
    "China Telecom Artificial Intelligence Research Institute (TeleAI)": "中国电信人工智能研究院（TeleAI）",
    "Research Intern at Visual Understanding Research and Development Center": "视觉理解研发中心 · 研究实习生",

    /* News */
    "[2026] One paper is accepted by ACL 2026 (first author).": "[2026] 一篇论文被 ACL 2026 接收（第一作者）。",
    "[2026] One paper is accepted by ICME 2026 (co-first author).": "[2026] 一篇论文被 ICME 2026 接收（共同第一作者）。",
    "[2026] One paper is accepted by CVPR 2026 (first author).": "[2026] 一篇论文被 CVPR 2026 接收（第一作者）。",
    "[2025] One paper is accepted by Computers and Electronics in Agriculture (first author).": "[2025] 一篇论文被 Computers and Electronics in Agriculture 接收（第一作者）。",
    "[2025] One paper is accepted by Computers and Electronics in Agriculture.": "[2025] 一篇论文被 Computers and Electronics in Agriculture 接收。",
    "[2024] One paper is accepted by Precision Agriculture (co-first author).": "[2024] 一篇论文被 Precision Agriculture 接收（共同第一作者）。",
    "(Spotlight)": "（Spotlight 亮点论文）",

    "Journal Articles": "期刊论文",
    "Conference Papers": "会议论文",
    "Books": "专著",

    /* Research interests */
    "Multimodal Content Understanding": "多模态内容理解",
    "Misinformation detection, multimodal reasoning, and trustworthy content analysis.": "虚假信息检测、多模态推理与可信内容分析。",
    "Intelligent Agriculture": "智慧农业",
    "AI-driven perception and analysis for agricultural monitoring and disease detection.": "面向农业监测与病害检测的智能感知与分析。",
    "Computer Vision": "计算机视觉",
    "Visual representation learning, forgery detection, and robust scene understanding.": "视觉表征学习、伪造检测与鲁棒场景理解。",
    "Reviewer": "审稿人",

    /* Awards */
    "Academic": "学业",
    "Sports": "体育",
    "Leadership": "学生工作",
    "🏅Champion": "🏅冠军",
    "🥈Runner-up": "🥈亚军",
    "🥉Third Place": "🥉季军",
    "National Scholarship, Ministry of Education of China": "国家奖学金",
    "Outstanding Graduate of Northwest A&F University": "西北农林科技大学优秀毕业生",
    "Class of 2024, Top 3%": "2024 届，前 3%",
    "Outstanding Undergraduate Thesis of Northwest A&F University": "西北农林科技大学优秀本科毕业论文",
    "2024, Top 1.9%": "2024 年，前 1.9%",
    "2000m Rowing Relay Team Event": "2000 米划船接力团体赛",
    "62nd XJTU Sports Meeting": "西安交通大学第 62 届运动会",
    "1000m Rowing Ergometer": "1000 米测功仪划船",
    "40th XJTU Fitness Month": "西安交通大学第 40 届健身月",
    "1-Minute Timed Rowing Ergometer": "1 分钟计时测功仪划船",
    "80kg Bench Press Repetition Event": "80 公斤卧推次数赛",
    "Innovation Harbor-Oxen Competition": "创新港力量挑战赛",
    "Multiple Honors": "多项荣誉",
    "Including Outstanding Graduate Student Cadre, Outstanding Student Cadre, and Outstanding University Student": "包括优秀研究生干部、优秀学生干部、优秀大学生等",

    /* Accessibility labels */
    "Education": "教育经历",
    "Internship experience": "实习经历",
    "Research interests": "研究兴趣",
    "Academic service": "学术服务",

    /* Other pages */
    "You can also find my articles on": "也可以在我的",
    "my Google Scholar profile": "Google Scholar 主页",
    "The publication list below is curated from my Google Scholar profile and my latest accepted papers.": "下列论文列表整理自我的 Google Scholar 主页及最新录用论文。",
    "I will keep working hard!": "持续努力中！",
    "Talks and presentations": "学术报告",
    "Teaching": "教学",
    "Portfolio": "作品集",
    "CV": "简历",
    "Posts by Category": "按分类归档",
    "Posts by Collection": "按合集归档",
    "Posts by Tags": "按标签归档",
    "Page Archive": "页面归档",
    "Talk map": "报告地图",
    "Blog posts": "博客文章",
    "Page Not Found": "页面未找到",
    "Sorry, but the page you were trying to view does not exist.": "抱歉，您访问的页面不存在。",
    "Terms and Privacy Policy": "条款与隐私政策",
    "Privacy Policy": "隐私政策"
  };

  /* Extra category badges shown only in Chinese; venue names stay in English */
  var CATEGORY_LABELS = {
    "Association for Computational Linguistics (ACL), 2026.": "CCF-A类会议",
    "Computer Vision and Pattern Recognition (CVPR), 2026.": "CCF-A类会议",
    "IEEE International Conference on Multimedia and Expo (ICME), 2026.": "CCF-B类会议",
    "Computers and Electronics in Agriculture, 2025, (JCR Q1, IF=10.3)": "中科院一区Top",
    "Precision Agriculture, 2024, (JCR Q1, IF=7.6)": "中科院二区"
  };

  /* Applied to text nodes that have no exact match (e.g. text mixed with dates) */
  var PARTIAL = [
    ["Powered by", "由"],
    ["a fork of", "，基于"],
    ["Site last updated", "网站最后更新于"],
    ["Published in", "发表于"],
    ["Recommended citation:", "推荐引用："],
    ["minute read", "分钟阅读"],
    ["less than", "少于"]
  ];

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  var ATTRS = ["title", "aria-label", "placeholder"];

  /* kramdown's smart_quotes turns ASCII quotes into curly ones in rendered text */
  function normalize(text) {
    return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  }

  function translate(raw) {
    if (raw == null) return null;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];
    var body = raw.slice(lead.length, raw.length - trail.length);
    if (!body) return null;

    var normalized = normalize(body);
    var key = normalized.replace(/\s+/g, " ");
    var translated = null;

    if (Object.prototype.hasOwnProperty.call(EXACT, key)) {
      translated = EXACT[key];
    } else {
      var changed = false;
      var out = normalized;
      for (var i = 0; i < PARTIAL.length; i++) {
        if (out.indexOf(PARTIAL[i][0]) !== -1) {
          out = out.split(PARTIAL[i][0]).join(PARTIAL[i][1]);
          changed = true;
        }
      }
      if (changed) translated = out;
    }

    return translated === null ? null : lead + translated + trail;
  }

  function skipped(el) {
    return !!(el && el.closest && el.closest("[data-i18n-skip]"));
  }

  var textItems = [];
  var attrItems = [];
  var categoryItems = [];

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || SKIP_TAGS[parent.tagName] || skipped(parent)) continue;
      var zh = translate(node.nodeValue);
      if (zh !== null) textItems.push({ node: node, en: node.nodeValue, zh: zh });
    }

    var elements = document.querySelectorAll("[title], [aria-label], [placeholder]");
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      if (skipped(el)) continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var attr = ATTRS[j];
        if (!el.hasAttribute(attr)) continue;
        var en = el.getAttribute(attr);
        var value = translate(en);
        if (value !== null) attrItems.push({ el: el, attr: attr, en: en, zh: value });
      }
    }

    /* Publication venue lines keep their English names; Chinese adds a category badge */
    var paragraphs = document.querySelectorAll(".page__content p");
    for (var k = 0; k < paragraphs.length; k++) {
      var para = paragraphs[k];
      if (skipped(para)) continue;
      var text = normalize(para.textContent).replace(/\s+/g, " ").trim();
      for (var venue in CATEGORY_LABELS) {
        if (Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, venue) && text.indexOf(venue) === 0) {
          categoryItems.push({ el: para, label: CATEGORY_LABELS[venue] });
          break;
        }
      }
    }
  }

  function readLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  var current = readLang();
  var toggle = document.getElementById("lang-toggle-button");

  function apply(lang, persist) {
    current = lang;
    root.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    root.setAttribute("data-lang", lang);

    for (var i = 0; i < textItems.length; i++) {
      var item = textItems[i];
      if (item.node.nodeValue !== (lang === "zh" ? item.zh : item.en)) {
        item.node.nodeValue = lang === "zh" ? item.zh : item.en;
      }
    }
    for (var j = 0; j < attrItems.length; j++) {
      attrItems[j].el.setAttribute(attrItems[j].attr, lang === "zh" ? attrItems[j].zh : attrItems[j].en);
    }
    for (var c = 0; c < categoryItems.length; c++) {
      var para = categoryItems[c].el;
      var badge = para.querySelector("[data-lang-badge]");
      if (lang !== "zh") {
        if (badge) badge.parentNode.removeChild(badge);
        continue;
      }
      if (!badge) {
        badge = document.createElement("span");
        badge.setAttribute("data-lang-badge", "");
        badge.setAttribute("data-i18n-skip", "");
        badge.style.cssText = "display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background:#dbeafe;color:#1d4ed8;font-size:0.8em;font-weight:600;white-space:nowrap;";
        badge.textContent = categoryItems[c].label;
        para.appendChild(badge);
      }
    }

    if (toggle) {
      var label = lang === "zh" ? "EN" : "中文";
      var hint = lang === "zh" ? "Switch to English" : "切换为中文";
      toggle.textContent = label;
      toggle.setAttribute("title", hint);
      toggle.setAttribute("aria-label", hint);
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    }

    /* Nav labels change width; let greedy-nav recalculate */
    window.dispatchEvent(new Event("resize"));
  }

  collect();
  apply(current, false);

  if (toggle) {
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      apply(current === "zh" ? "en" : "zh", true);
    });
  }
})();
