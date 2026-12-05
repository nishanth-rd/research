import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/research/',
  title: 'Tech & AI Research Hub',
  description: 'Curated research milestones, hardware architectures, AI-driven development paradigms, and open-source ML tooling.',
  appearance: 'dark',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'AI', link: '/ai/' },
      { text: 'Edge', link: '/edge/' },
      { text: 'Repos', link: '/repos/' },
      { text: 'Use Cases', link: '/usecases/' },
      { text: 'Skills', link: '/skills/' }
    ],
    sidebar: [
      {
            "text": "AI & Foundations",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/ai/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/ai/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/ai/concepts"
                  },
                  {
                        "text": "2026",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1 (a)",
                                    "link": "/ai/2026/q1-a"
                              },
                              {
                                    "text": "Q1 (b)",
                                    "link": "/ai/2026/q1-b"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/ai/2026/q3"
                              },
                              {
                                    "text": "Q4 (a)",
                                    "link": "/ai/2026/q4-a"
                              },
                              {
                                    "text": "Q4 (b)",
                                    "link": "/ai/2026/q4-b"
                              }
                        ]
                  },
                  {
                        "text": "2025",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/ai/2025/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/ai/2025/q2"
                              },
                              {
                                    "text": "Q3 (a)",
                                    "link": "/ai/2025/q3-a"
                              },
                              {
                                    "text": "Q3 (b)",
                                    "link": "/ai/2025/q3-b"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/ai/2025/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/ai/2025/general"
                              }
                        ]
                  },
                  {
                        "text": "2024",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1 (a)",
                                    "link": "/ai/2024/q1-a"
                              },
                              {
                                    "text": "Q1 (b)",
                                    "link": "/ai/2024/q1-b"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/ai/2024/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/ai/2024/q3"
                              },
                              {
                                    "text": "General",
                                    "link": "/ai/2024/general"
                              }
                        ]
                  },
                  {
                        "text": "2023",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/ai/2023/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/ai/2023/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/ai/2023/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/ai/2023/q4"
                              }
                        ]
                  },
                  {
                        "text": "2022",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/ai/2022/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/ai/2022/q2"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/ai/2022/q4"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "Edge & Micro-Inference",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/edge/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/edge/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/edge/concepts"
                  },
                  {
                        "text": "2026",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/edge/2026/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/edge/2026/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/edge/2026/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/edge/2026/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/edge/2026/general"
                              }
                        ]
                  },
                  {
                        "text": "2025",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/edge/2025/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/edge/2025/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/edge/2025/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/edge/2025/q4"
                              }
                        ]
                  },
                  {
                        "text": "2024",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1 (a)",
                                    "link": "/edge/2024/q1-a"
                              },
                              {
                                    "text": "Q1 (b)",
                                    "link": "/edge/2024/q1-b"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/edge/2024/q2"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/edge/2024/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/edge/2024/general"
                              }
                        ]
                  },
                  {
                        "text": "2023",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/edge/2023/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/edge/2023/q2"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/edge/2023/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/edge/2023/general"
                              }
                        ]
                  },
                  {
                        "text": "2022",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/edge/2022/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/edge/2022/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/edge/2022/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/edge/2022/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/edge/2022/general"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "Autonomous Mobility & Robotics",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/transport/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/transport/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/transport/concepts"
                  },
                  {
                        "text": "2026",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1 (a)",
                                    "link": "/transport/2026/q1-a"
                              },
                              {
                                    "text": "Q1 (b)",
                                    "link": "/transport/2026/q1-b"
                              },
                              {
                                    "text": "Q2 (a)",
                                    "link": "/transport/2026/q2-a"
                              },
                              {
                                    "text": "Q2 (b)",
                                    "link": "/transport/2026/q2-b"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/transport/2026/q4"
                              }
                        ]
                  },
                  {
                        "text": "2025",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/transport/2025/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/transport/2025/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/transport/2025/q3"
                              },
                              {
                                    "text": "General",
                                    "link": "/transport/2025/general"
                              }
                        ]
                  },
                  {
                        "text": "2024",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/transport/2024/q1"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/transport/2024/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/transport/2024/q4"
                              }
                        ]
                  },
                  {
                        "text": "2023",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/transport/2023/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/transport/2023/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/transport/2023/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/transport/2023/q4"
                              }
                        ]
                  },
                  {
                        "text": "2022",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/transport/2022/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/transport/2022/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/transport/2022/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/transport/2022/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/transport/2022/general"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "AI-Driven Engineering",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/enterprise/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/enterprise/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/enterprise/concepts"
                  },
                  {
                        "text": "Pipeline, Roles & Standards",
                        "link": "/enterprise/ecosystem"
                  },
                  {
                        "text": "2026",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/enterprise/2026/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/enterprise/2026/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/enterprise/2026/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/enterprise/2026/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/enterprise/2026/general"
                              }
                        ]
                  },
                  {
                        "text": "2025",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/enterprise/2025/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/enterprise/2025/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/enterprise/2025/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/enterprise/2025/q4"
                              }
                        ]
                  },
                  {
                        "text": "2024",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/enterprise/2024/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/enterprise/2024/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/enterprise/2024/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/enterprise/2024/q4"
                              }
                        ]
                  },
                  {
                        "text": "2023",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/enterprise/2023/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/enterprise/2023/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/enterprise/2023/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/enterprise/2023/q4"
                              }
                        ]
                  },
                  {
                        "text": "2022",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/enterprise/2022/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/enterprise/2022/q2"
                              },
                              {
                                    "text": "Q3 (a)",
                                    "link": "/enterprise/2022/q3-a"
                              },
                              {
                                    "text": "Q3 (b)",
                                    "link": "/enterprise/2022/q3-b"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "AI Security & Safety",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/security/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/security/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/security/concepts"
                  },
                  {
                        "text": "2026",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/security/2026/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/security/2026/q2"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/security/2026/q4"
                              }
                        ]
                  },
                  {
                        "text": "2025",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q3",
                                    "link": "/security/2025/q3"
                              }
                        ]
                  },
                  {
                        "text": "2024",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/security/2024/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/security/2024/q2"
                              },
                              {
                                    "text": "Q3",
                                    "link": "/security/2024/q3"
                              },
                              {
                                    "text": "Q4",
                                    "link": "/security/2024/q4"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "AI for Science & Formal Math",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/science/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/science/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/science/concepts"
                  },
                  {
                        "text": "2026",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q2",
                                    "link": "/science/2026/q2"
                              }
                        ]
                  },
                  {
                        "text": "2025",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q1",
                                    "link": "/science/2025/q1"
                              },
                              {
                                    "text": "Q2",
                                    "link": "/science/2025/q2"
                              },
                              {
                                    "text": "General",
                                    "link": "/science/2025/general"
                              }
                        ]
                  },
                  {
                        "text": "2024",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q4",
                                    "link": "/science/2024/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/science/2024/general"
                              }
                        ]
                  },
                  {
                        "text": "2023",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Q4",
                                    "link": "/science/2023/q4"
                              },
                              {
                                    "text": "General",
                                    "link": "/science/2023/general"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "Open-Source Repos & ML Tools",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/repos/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/repos/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/repos/concepts"
                  },
                  {
                        "text": "By Year",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "2024 (a)",
                                    "link": "/repos/2024-a"
                              },
                              {
                                    "text": "2024 (b)",
                                    "link": "/repos/2024-b"
                              },
                              {
                                    "text": "2023 (a)",
                                    "link": "/repos/2023-a"
                              },
                              {
                                    "text": "2023 (b)",
                                    "link": "/repos/2023-b"
                              },
                              {
                                    "text": "2023 (c)",
                                    "link": "/repos/2023-c"
                              },
                              {
                                    "text": "2022",
                                    "link": "/repos/2022"
                              },
                              {
                                    "text": "2021 (a)",
                                    "link": "/repos/2021-a"
                              },
                              {
                                    "text": "2021 (b)",
                                    "link": "/repos/2021-b"
                              },
                              {
                                    "text": "2020",
                                    "link": "/repos/2020"
                              },
                              {
                                    "text": "2019",
                                    "link": "/repos/2019"
                              },
                              {
                                    "text": "2018 (a)",
                                    "link": "/repos/2018-a"
                              },
                              {
                                    "text": "2018 (b)",
                                    "link": "/repos/2018-b"
                              },
                              {
                                    "text": "2017",
                                    "link": "/repos/2017"
                              },
                              {
                                    "text": "2016",
                                    "link": "/repos/2016"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "AI, ML & EdgeAI Use Cases",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/usecases/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/usecases/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/usecases/concepts"
                  },
                  {
                        "text": "By Sector",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "Recommended (a)",
                                    "link": "/usecases/recommended-a"
                              },
                              {
                                    "text": "Recommended (b)",
                                    "link": "/usecases/recommended-b"
                              },
                              {
                                    "text": "Recommended (c)",
                                    "link": "/usecases/recommended-c"
                              },
                              {
                                    "text": "Recommended (d)",
                                    "link": "/usecases/recommended-d"
                              },
                              {
                                    "text": "software-devtools",
                                    "link": "/usecases/software-devtools"
                              },
                              {
                                    "text": "consumer-mobile",
                                    "link": "/usecases/consumer-mobile"
                              },
                              {
                                    "text": "automotive-mobility",
                                    "link": "/usecases/automotive-mobility"
                              },
                              {
                                    "text": "manufacturing-robotics",
                                    "link": "/usecases/manufacturing-robotics"
                              },
                              {
                                    "text": "healthcare-medtech",
                                    "link": "/usecases/healthcare-medtech"
                              },
                              {
                                    "text": "retail-finance-security",
                                    "link": "/usecases/retail-finance-security"
                              },
                              {
                                    "text": "telecom-energy-infra",
                                    "link": "/usecases/telecom-energy-infra"
                              },
                              {
                                    "text": "biotech-science",
                                    "link": "/usecases/biotech-science"
                              }
                        ]
                  }
            ]
      },
      {
            "text": "High-Demand Skills & Careers",
            "collapsed": true,
            "items": [
                  {
                        "text": "Overview",
                        "link": "/skills/"
                  },
                  {
                        "text": "Macro Trends",
                        "link": "/skills/trends"
                  },
                  {
                        "text": "Spotlight Concepts",
                        "link": "/skills/concepts"
                  },
                  {
                        "text": "By Career Arena",
                        "collapsed": true,
                        "items": [
                              {
                                    "text": "corporate-industry (a)",
                                    "link": "/skills/corporate-industry-a"
                              },
                              {
                                    "text": "corporate-industry (b)",
                                    "link": "/skills/corporate-industry-b"
                              },
                              {
                                    "text": "tech-ai-infra (a)",
                                    "link": "/skills/tech-ai-infra-a"
                              },
                              {
                                    "text": "tech-ai-infra (b)",
                                    "link": "/skills/tech-ai-infra-b"
                              },
                              {
                                    "text": "startups-high-investment (a)",
                                    "link": "/skills/startups-high-investment-a"
                              },
                              {
                                    "text": "startups-high-investment (b)",
                                    "link": "/skills/startups-high-investment-b"
                              },
                              {
                                    "text": "interdisciplinary (a)",
                                    "link": "/skills/interdisciplinary-a"
                              },
                              {
                                    "text": "interdisciplinary (b)",
                                    "link": "/skills/interdisciplinary-b"
                              },
                              {
                                    "text": "university-research (a)",
                                    "link": "/skills/university-research-a"
                              },
                              {
                                    "text": "university-research (b)",
                                    "link": "/skills/university-research-b"
                              },
                              {
                                    "text": "institution-research (a)",
                                    "link": "/skills/institution-research-a"
                              },
                              {
                                    "text": "institution-research (b)",
                                    "link": "/skills/institution-research-b"
                              }
                        ]
                  }
            ]
      }
],
    search: {
      provider: 'local'
    }
  },
  markdown: {
    config(md) {
      const defaultCodeInline = md.renderer.rules.code_inline
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        token.attrSet('v-pre', '')
        return defaultCodeInline
          ? defaultCodeInline(tokens, idx, options, env, self)
          : `<code${self.renderAttrs(token)}>${md.utils.escapeHtml(token.content)}</code>`
      }
    }
  }
})
