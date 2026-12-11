/* Interactive in-memory browser sandbox for 医商作战台 (MedSales Workbench).
 * Fully fictional, newly authored sandbox records; no backend and no stored personal contact details. */
(() => {
  'use strict';

  const TODAY = '2026-12-09';
  const NOW_ISO = '2026-12-09T09:30:00+08:00';
  const clone = (v) => JSON.parse(JSON.stringify(v));

  function createInitialState() {
    const state = {
      "pack": {
        "schemaVersion": 1,
        "id": "med-academic-v7-demo",
        "name": "标准医学学术方案 V7",
        "version": "7.0-demo",
        "description": "面向医药合规学术推广与临床研究 B 端落地的标准化方案包（脱敏演示版，覆盖 5 大医学产品线与多渠道情报信源）。",
        "products": [
          {
            "id": "p-whitepaper",
            "name": "临床证据白皮书与医生/药师调研",
            "shortName": "定制白皮书",
            "level": "L1",
            "description": "针对原研药院外拓展与新适应症教育，植入临床循证数据设计医生/药师定向调研与学术白皮书。",
            "priceAnchor": "分级报价包（标准调研 + 专家共识）",
            "capabilities": [
              "终端医生调研问卷",
              "竞品证据对标",
              "学术合规审校"
            ]
          },
          {
            "id": "p-rws",
            "name": "IIT / RWS 真实世界研究与数据统计",
            "shortName": "IIT / RWS",
            "level": "L2",
            "description": "支撑上市后临床证据补齐、多中心病例收集与统计分析，助力学术发表与指南纳入。",
            "priceAnchor": "按中心数与病例量分级报价",
            "capabilities": [
              "方案设计",
              "多中心质控",
              "统计报告与论文支持"
            ]
          },
          {
            "id": "p-ccet",
            "name": "C-CET 临床研究与医学统计双师培训",
            "shortName": "C-CET 培训",
            "level": "L2",
            "description": "围绕肿瘤、呼吸、消化等科室中青年医生开展临床设计与统计实操培训，合规深化客情。",
            "priceAnchor": "按期数与区域班型报价",
            "capabilities": [
              "双师课程体系",
              "协会/基金会合规立项",
              "全流程执行交付"
            ]
          },
          {
            "id": "p-dot",
            "name": "DOT 患者随访与慢病数字化管理",
            "shortName": "DOT 随访",
            "level": "L3",
            "description": "面向需长期规范用药的免疫/慢病/肿瘤患者，提升用药依从性与治疗持续时间（DOT）。",
            "priceAnchor": "按入组人数与随访周期报价",
            "capabilities": [
              "科普患教管线",
              "随访节点预警",
              "月度量化复盘"
            ]
          },
          {
            "id": "p-geo",
            "name": "医药合规内容生产与 AI 声量监测（GEO）",
            "shortName": "合规内容 & GEO",
            "level": "L1",
            "description": "基于结构化产品知识库 + 双模型合规质检，同源生产科普图文/双百科/短视频并按周监测 7 大 AI 平台提及率。",
            "priceAnchor": "月度监测 + 标准内容交付包",
            "capabilities": [
              "知识库合规约束",
              "7 平台自动化评测",
              "长尾场景定向补齐"
            ]
          }
        ],
        "sources": [
          {
            "name": "虚构演示信源 1",
            "kind": "regulatory_web",
            "tier": "T1",
            "category": "审评获批",
            "enabled": true
          },
          {
            "name": "虚构演示信源 2",
            "kind": "clinical_registry",
            "tier": "T1",
            "category": "临床试验",
            "enabled": true
          },
          {
            "name": "虚构演示信源 3",
            "kind": "exchange_filing",
            "tier": "T1",
            "category": "管线公告",
            "enabled": true
          },
          {
            "name": "虚构演示信源 4",
            "kind": "exchange_filing",
            "tier": "T1",
            "category": "管线公告",
            "enabled": true
          },
          {
            "name": "虚构演示信源 5",
            "kind": "wechat",
            "tier": "T2",
            "category": "行业动态",
            "enabled": true
          },
          {
            "name": "虚构演示信源 6",
            "kind": "wechat",
            "tier": "T2",
            "category": "临床文献",
            "enabled": true
          }
        ],
        "camps": [
          {
            "name": "演示机构 A",
            "camp": "演示阵营 A",
            "aliases": [
              "演示机构 A"
            ]
          },
          {
            "name": "演示机构 B",
            "camp": "演示阵营 B",
            "aliases": [
              "演示机构 B"
            ]
          },
          {
            "name": "演示机构 C",
            "camp": "演示阵营 C",
            "aliases": [
              "演示机构 C"
            ]
          },
          {
            "name": "演示机构 D",
            "camp": "演示阵营 D",
            "aliases": [
              "演示机构 D"
            ]
          }
        ],
        "scenarios": [
          {
            "id": 1,
            "name": "演示场景 A",
            "trigger": "这是新编的虚构场景，仅用于演示。"
          },
          {
            "id": 2,
            "name": "演示场景 B",
            "trigger": "这是新编的虚构场景，仅用于演示。"
          },
          {
            "id": 3,
            "name": "演示场景 C",
            "trigger": "这是新编的虚构场景，仅用于演示。"
          }
        ]
      },
      "settings": {
        "onboarded": true,
        "provider": "offline",
        "baseUrl": "https://api.deepseek.com",
        "model": "deepseek-chat",
        "apiKeyMasked": "",
        "codexModel": ""
      },
      "paths": {
        "dataDir": "/demo/data",
        "dshHome": "/demo/home",
        "database": "/demo/data/demo.sqlite",
        "settingsFile": "/demo/settings",
        "packsDir": "/demo/packs",
        "logsDir": "/demo/logs",
        "userData": "/demo/user",
        "sessionData": "/demo/session"
      },
      "companies": [
        {
          "id": 90001,
          "standard_name": "演示机构 A",
          "aliases_json": "[\"演示机构 A\"]",
          "domain_tags_json": "[\"演示业务\"]",
          "is_placeholder": 0,
          "notes": "虚构机构，仅用于功能演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z",
          "poolTier": "focus",
          "campLabel": "演示阵营 A",
          "parentGroup": "演示集团 A"
        },
        {
          "id": 90002,
          "standard_name": "演示机构 B",
          "aliases_json": "[\"演示机构 B\"]",
          "domain_tags_json": "[\"演示业务\"]",
          "is_placeholder": 0,
          "notes": "虚构机构，仅用于功能演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z",
          "poolTier": "lite",
          "campLabel": "演示阵营 B",
          "parentGroup": "演示集团 B"
        },
        {
          "id": 90003,
          "standard_name": "演示机构 C",
          "aliases_json": "[\"演示机构 C\"]",
          "domain_tags_json": "[\"演示业务\"]",
          "is_placeholder": 0,
          "notes": "虚构机构，仅用于功能演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z",
          "poolTier": "focus",
          "campLabel": "演示阵营 C",
          "parentGroup": "演示集团 C"
        },
        {
          "id": 90004,
          "standard_name": "演示机构 D",
          "aliases_json": "[\"演示机构 D\"]",
          "domain_tags_json": "[\"演示业务\"]",
          "is_placeholder": 0,
          "notes": "虚构机构，仅用于功能演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z",
          "poolTier": "lite",
          "campLabel": "演示阵营 D",
          "parentGroup": "演示集团 D"
        }
      ],
      "contacts": [
        {
          "id": 91001,
          "company_id": 90001,
          "name": "演示联系人 A",
          "department": "演示部门",
          "role_title": "演示职务",
          "importance": "A",
          "keep_warm_days": 14,
          "last_contact_at": "2026-12-09",
          "notes": "虚构联系人，仅用于功能演示。",
          "aliases_json": "[\"演示联系人 A\"]",
          "employment_status": "在职",
          "needs_enrichment": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 91002,
          "company_id": 90001,
          "name": "演示联系人 B",
          "department": "演示部门",
          "role_title": "演示职务",
          "importance": "S",
          "keep_warm_days": 14,
          "last_contact_at": "2026-12-09",
          "notes": "虚构联系人，仅用于功能演示。",
          "aliases_json": "[\"演示联系人 B\"]",
          "employment_status": "在职",
          "needs_enrichment": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 91003,
          "company_id": 90001,
          "name": "演示联系人 C",
          "department": "演示部门",
          "role_title": "演示职务",
          "importance": "A",
          "keep_warm_days": 14,
          "last_contact_at": "2026-12-09",
          "notes": "虚构联系人，仅用于功能演示。",
          "aliases_json": "[\"演示联系人 C\"]",
          "employment_status": "在职",
          "needs_enrichment": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 91004,
          "company_id": 90002,
          "name": "演示联系人 A",
          "department": "演示部门",
          "role_title": "演示职务",
          "importance": "S",
          "keep_warm_days": 14,
          "last_contact_at": "2026-12-09",
          "notes": "虚构联系人，仅用于功能演示。",
          "aliases_json": "[\"演示联系人 A\"]",
          "employment_status": "在职",
          "needs_enrichment": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 91005,
          "company_id": 90002,
          "name": "演示联系人 D",
          "department": "演示部门",
          "role_title": "演示职务",
          "importance": "A",
          "keep_warm_days": 14,
          "last_contact_at": "2026-12-09",
          "notes": "虚构联系人，仅用于功能演示。",
          "aliases_json": "[\"演示联系人 D\"]",
          "employment_status": "在职",
          "needs_enrichment": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 91006,
          "company_id": 90003,
          "name": "演示联系人 E",
          "department": "演示部门",
          "role_title": "演示职务",
          "importance": "S",
          "keep_warm_days": 14,
          "last_contact_at": "2026-12-09",
          "notes": "虚构联系人，仅用于功能演示。",
          "aliases_json": "[\"演示联系人 E\"]",
          "employment_status": "在职",
          "needs_enrichment": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        }
      ],
      "projects": [
        {
          "id": 92001,
          "company_id": 90001,
          "primary_contact_id": 91001,
          "project_name": "演示项目 A",
          "stage": "商务推进/立项",
          "pool": "售前推进",
          "next_step": "确认演示流程的下一步。",
          "last_progress_at": "2026-12-09",
          "domain_tags_json": "[\"演示业务\"]",
          "demand_date": "2026-12-09",
          "bd_owner": "演示负责人",
          "domain": "演示业务",
          "product_name": "演示产品 A",
          "project_code": "DEMO-PROJECT-A",
          "est_amount": null,
          "est_margin": null,
          "win_prob": 0.5,
          "est_close_month": "2026-12",
          "blocker_owner": "演示负责人",
          "latest_substantive_summary": "这是一条新编的虚构演示进展。",
          "repeat_status_label": "演示状态",
          "repeat_weeks": 0,
          "notes": "数据为虚构演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 92002,
          "company_id": 90001,
          "primary_contact_id": 91003,
          "project_name": "演示项目 B",
          "stage": "已发方案/待反馈",
          "pool": "售前推进",
          "next_step": "确认演示流程的下一步。",
          "last_progress_at": "2026-12-09",
          "domain_tags_json": "[\"演示业务\"]",
          "demand_date": "2026-12-09",
          "bd_owner": "演示负责人",
          "domain": "演示业务",
          "product_name": "演示产品 A",
          "project_code": "DEMO-PROJECT-B",
          "est_amount": null,
          "est_margin": null,
          "win_prob": 0.5,
          "est_close_month": "2026-12",
          "blocker_owner": "演示负责人",
          "latest_substantive_summary": "这是一条新编的虚构演示进展。",
          "repeat_status_label": "演示状态",
          "repeat_weeks": 0,
          "notes": "数据为虚构演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 92003,
          "company_id": 90002,
          "primary_contact_id": 91004,
          "project_name": "演示项目 C",
          "stage": "需求明确/准备方案",
          "pool": "售前推进",
          "next_step": "确认演示流程的下一步。",
          "last_progress_at": "2026-12-09",
          "domain_tags_json": "[\"演示业务\"]",
          "demand_date": "2026-12-09",
          "bd_owner": "演示负责人",
          "domain": "演示业务",
          "product_name": "演示产品 C",
          "project_code": "DEMO-PROJECT-C",
          "est_amount": null,
          "est_margin": null,
          "win_prob": 0.5,
          "est_close_month": "2026-12",
          "blocker_owner": "演示负责人",
          "latest_substantive_summary": "这是一条新编的虚构演示进展。",
          "repeat_status_label": "演示状态",
          "repeat_weeks": 0,
          "notes": "数据为虚构演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 92004,
          "company_id": 90003,
          "primary_contact_id": 91006,
          "project_name": "演示项目 D",
          "stage": "商务推进/立项",
          "pool": "售前推进",
          "next_step": "确认演示流程的下一步。",
          "last_progress_at": "2026-12-09",
          "domain_tags_json": "[\"演示业务\"]",
          "demand_date": "2026-12-09",
          "bd_owner": "演示负责人",
          "domain": "演示业务",
          "product_name": "演示产品 D",
          "project_code": "DEMO-PROJECT-D",
          "est_amount": null,
          "est_margin": null,
          "win_prob": 0.5,
          "est_close_month": "2026-12",
          "blocker_owner": "演示负责人",
          "latest_substantive_summary": "这是一条新编的虚构演示进展。",
          "repeat_status_label": "演示状态",
          "repeat_weeks": 0,
          "notes": "数据为虚构演示。",
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        }
      ],
      "activities": [
        {
          "id": 93001,
          "company_id": 90001,
          "contact_id": 91001,
          "project_id": 92001,
          "raw_input": "虚构演示：沟通示例流程 A。",
          "clean_summary": "演示跟进记录 A，内容为虚构。",
          "extracted_insights_json": "{}",
          "source": "演示输入",
          "activity_date": "2026-12-09",
          "week_label": "演示周",
          "is_folded_noise": 0,
          "folded_weeks": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 93002,
          "company_id": 90002,
          "contact_id": 91004,
          "project_id": 92003,
          "raw_input": "虚构演示：沟通示例流程 B。",
          "clean_summary": "演示跟进记录 B，内容为虚构。",
          "extracted_insights_json": "{}",
          "source": "演示输入",
          "activity_date": "2026-12-09",
          "week_label": "演示周",
          "is_folded_noise": 0,
          "folded_weeks": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 93003,
          "company_id": 90001,
          "contact_id": 91003,
          "project_id": 92002,
          "raw_input": "虚构演示：沟通示例流程 C。",
          "clean_summary": "演示跟进记录 C，内容为虚构。",
          "extracted_insights_json": "{}",
          "source": "演示输入",
          "activity_date": "2026-12-09",
          "week_label": "演示周",
          "is_folded_noise": 0,
          "folded_weeks": 0,
          "extra_json": "{}",
          "created_at": "2026-12-09T09:00:00.000Z"
        }
      ],
      "orgProducts": [
        {
          "id": 94001,
          "companyId": 90001,
          "productName": "演示产品 A",
          "genericName": "演示概念 A",
          "therapeuticArea": "演示领域",
          "stage": "演示阶段",
          "sourceBadge": "虚构演示",
          "isBlank": false,
          "intelSummary": "以下为虚构的演示内容。",
          "linkedProjectSummary": "可在演示项目中查看关联。",
          "notes": "数据为虚构演示。"
        },
        {
          "id": 94002,
          "companyId": 90001,
          "productName": "演示产品 B",
          "genericName": "演示概念 B",
          "therapeuticArea": "演示领域",
          "stage": "演示阶段",
          "sourceBadge": "虚构演示",
          "isBlank": false,
          "intelSummary": "以下为虚构的演示内容。",
          "linkedProjectSummary": "可在演示项目中查看关联。",
          "notes": "数据为虚构演示。"
        },
        {
          "id": 94003,
          "companyId": 90002,
          "productName": "演示产品 C",
          "genericName": "演示概念 C",
          "therapeuticArea": "演示领域",
          "stage": "演示阶段",
          "sourceBadge": "虚构演示",
          "isBlank": false,
          "intelSummary": "以下为虚构的演示内容。",
          "linkedProjectSummary": "可在演示项目中查看关联。",
          "notes": "数据为虚构演示。"
        },
        {
          "id": 94004,
          "companyId": 90003,
          "productName": "演示产品 D",
          "genericName": "演示概念 D",
          "therapeuticArea": "演示领域",
          "stage": "演示阶段",
          "sourceBadge": "虚构演示",
          "isBlank": false,
          "intelSummary": "以下为虚构的演示内容。",
          "linkedProjectSummary": "可在演示项目中查看关联。",
          "notes": "数据为虚构演示。"
        }
      ],
      "orgLinks": [
        {
          "linkId": 95001,
          "contactId": 91001,
          "companyId": 90001,
          "productId": 94001,
          "funcBucket": "演示角色",
          "decisionRole": "演示角色",
          "reportsTo": "演示负责人",
          "referralNote": "虚构的示例关系。",
          "careerHistory": "虚构的示例经历。",
          "sourceBadge": "虚构演示"
        },
        {
          "linkId": 95002,
          "contactId": 91002,
          "companyId": 90001,
          "productId": 94001,
          "funcBucket": "演示角色",
          "decisionRole": "演示角色",
          "reportsTo": "演示负责人",
          "referralNote": "虚构的示例关系。",
          "careerHistory": "虚构的示例经历。",
          "sourceBadge": "虚构演示"
        },
        {
          "linkId": 95003,
          "contactId": 91003,
          "companyId": 90001,
          "productId": 94002,
          "funcBucket": "演示角色",
          "decisionRole": "演示角色",
          "reportsTo": "演示负责人",
          "referralNote": "虚构的示例关系。",
          "careerHistory": "虚构的示例经历。",
          "sourceBadge": "虚构演示"
        },
        {
          "linkId": 95004,
          "contactId": 91004,
          "companyId": 90002,
          "productId": 94003,
          "funcBucket": "演示角色",
          "decisionRole": "演示角色",
          "reportsTo": "演示负责人",
          "referralNote": "虚构的示例关系。",
          "careerHistory": "虚构的示例经历。",
          "sourceBadge": "虚构演示"
        },
        {
          "linkId": 95005,
          "contactId": 91005,
          "companyId": 90002,
          "productId": 94003,
          "funcBucket": "演示角色",
          "decisionRole": "演示角色",
          "reportsTo": "演示负责人",
          "referralNote": "虚构的示例关系。",
          "careerHistory": "虚构的示例经历。",
          "sourceBadge": "虚构演示"
        },
        {
          "linkId": 95006,
          "contactId": 91006,
          "companyId": 90003,
          "productId": 94004,
          "funcBucket": "演示角色",
          "decisionRole": "演示角色",
          "reportsTo": "演示负责人",
          "referralNote": "虚构的示例关系。",
          "careerHistory": "虚构的示例经历。",
          "sourceBadge": "虚构演示"
        }
      ],
      "orgAlerts": [
        {
          "id": 96001,
          "companyId": 90001,
          "companyName": "演示机构 A",
          "productName": "演示产品 A",
          "summary": "这是一条新编的虚构演示提醒。",
          "externalDetail": "虚构的外部信息示例。",
          "internalDetail": "虚构的内部信息示例。",
          "sourceName": "虚构演示资料",
          "sourceUrl": "",
          "status": "pending",
          "intelEventId": 97002,
          "createdAt": "2026-12-09T09:00:00.000Z",
          "resolvedAt": null
        }
      ],
      "intelEvents": [
        {
          "id": 97001,
          "eventKey": "demo-event-A",
          "reportDate": "2026-12-09",
          "companyName": "演示机构 A",
          "companyKey": "演示机构 A",
          "campLabel": "演示阵营 A",
          "productName": "演示产品 A",
          "indication": "演示主题",
          "department": "演示部门",
          "target": "演示目标",
          "board": "演示项目",
          "milestoneStage": "演示阶段",
          "tier": "A",
          "title": "虚构演示情报 A",
          "summary": "这是一条新编的虚构示例，仅用于演示功能。",
          "coreFacts": [
            "虚构示例事实 A。",
            "虚构示例事实 B。"
          ],
          "sources": [
            {
              "sourceName": "虚构演示资料",
              "sourceType": "演示资料",
              "url": "",
              "title": "虚构示例来源",
              "publishedAt": "2026-12-09T09:00:00.000Z"
            }
          ],
          "v7Products": [
            "临床证据白皮书与医生/药师调研",
            "IIT / RWS 真实世界研究与数据统计"
          ],
          "v7ComboLabel": "虚构演示组合",
          "priceAnchorTip": "金额与报价均为演示占位。",
          "offenseDefenseMode": "演示",
          "pitchScript": "这是新编的虚构演示话术，用来展示功能流程。",
          "watchHint": "跟进虚构演示项目。",
          "matchedCompanyId": 90001,
          "matchedCrmSummary": "虚构示例关联信息。",
          "status": "new",
          "publishedAt": "2026-12-09T09:00:00.000Z",
          "createdAt": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 97002,
          "eventKey": "demo-event-B",
          "reportDate": "2026-12-09",
          "companyName": "演示机构 B",
          "companyKey": "演示机构 B",
          "campLabel": "演示阵营 B",
          "productName": "演示产品 C",
          "indication": "演示主题",
          "department": "演示部门",
          "target": "演示目标",
          "board": "演示项目",
          "milestoneStage": "演示阶段",
          "tier": "B",
          "title": "虚构演示情报 B",
          "summary": "这是一条新编的虚构示例，仅用于演示功能。",
          "coreFacts": [
            "虚构示例事实 A。",
            "虚构示例事实 B。"
          ],
          "sources": [
            {
              "sourceName": "虚构演示资料",
              "sourceType": "演示资料",
              "url": "",
              "title": "虚构示例来源",
              "publishedAt": "2026-12-09T09:00:00.000Z"
            }
          ],
          "v7Products": [
            "临床证据白皮书与医生/药师调研",
            "IIT / RWS 真实世界研究与数据统计"
          ],
          "v7ComboLabel": "虚构演示组合",
          "priceAnchorTip": "金额与报价均为演示占位。",
          "offenseDefenseMode": "演示",
          "pitchScript": "这是新编的虚构演示话术，用来展示功能流程。",
          "watchHint": "跟进虚构演示项目。",
          "matchedCompanyId": 90002,
          "matchedCrmSummary": "虚构示例关联信息。",
          "status": "new",
          "publishedAt": "2026-12-09T09:00:00.000Z",
          "createdAt": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 97003,
          "eventKey": "demo-event-C",
          "reportDate": "2026-12-09",
          "companyName": "演示机构 A",
          "companyKey": "演示机构 A",
          "campLabel": "演示阵营 A",
          "productName": "演示产品 A",
          "indication": "演示主题",
          "department": "演示部门",
          "target": "演示目标",
          "board": "演示项目",
          "milestoneStage": "演示阶段",
          "tier": "S",
          "title": "虚构演示情报 C",
          "summary": "这是一条新编的虚构示例，仅用于演示功能。",
          "coreFacts": [
            "虚构示例事实 A。",
            "虚构示例事实 B。"
          ],
          "sources": [
            {
              "sourceName": "虚构演示资料",
              "sourceType": "演示资料",
              "url": "",
              "title": "虚构示例来源",
              "publishedAt": "2026-12-09T09:00:00.000Z"
            }
          ],
          "v7Products": [
            "临床证据白皮书与医生/药师调研",
            "IIT / RWS 真实世界研究与数据统计"
          ],
          "v7ComboLabel": "虚构演示组合",
          "priceAnchorTip": "金额与报价均为演示占位。",
          "offenseDefenseMode": "演示",
          "pitchScript": "这是新编的虚构演示话术，用来展示功能流程。",
          "watchHint": "跟进虚构演示项目。",
          "matchedCompanyId": 90001,
          "matchedCrmSummary": "虚构示例关联信息。",
          "status": "new",
          "publishedAt": "2026-12-09T09:00:00.000Z",
          "createdAt": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 97004,
          "eventKey": "demo-event-D",
          "reportDate": "2026-12-09",
          "companyName": "演示机构 C",
          "companyKey": "演示机构 C",
          "campLabel": "演示阵营 C",
          "productName": "演示产品 D",
          "indication": "演示主题",
          "department": "演示部门",
          "target": "演示目标",
          "board": "演示项目",
          "milestoneStage": "演示阶段",
          "tier": "A",
          "title": "虚构演示情报 D",
          "summary": "这是一条新编的虚构示例，仅用于演示功能。",
          "coreFacts": [
            "虚构示例事实 A。",
            "虚构示例事实 B。"
          ],
          "sources": [
            {
              "sourceName": "虚构演示资料",
              "sourceType": "演示资料",
              "url": "",
              "title": "虚构示例来源",
              "publishedAt": "2026-12-09T09:00:00.000Z"
            }
          ],
          "v7Products": [
            "临床证据白皮书与医生/药师调研",
            "IIT / RWS 真实世界研究与数据统计"
          ],
          "v7ComboLabel": "虚构演示组合",
          "priceAnchorTip": "金额与报价均为演示占位。",
          "offenseDefenseMode": "演示",
          "pitchScript": "这是新编的虚构演示话术，用来展示功能流程。",
          "watchHint": "跟进虚构演示项目。",
          "matchedCompanyId": 90003,
          "matchedCrmSummary": "虚构示例关联信息。",
          "status": "new",
          "publishedAt": "2026-12-09T09:00:00.000Z",
          "createdAt": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 97005,
          "eventKey": "demo-event-E",
          "reportDate": "2026-12-09",
          "companyName": "演示机构 D",
          "companyKey": "演示机构 D",
          "campLabel": "演示阵营 D",
          "productName": "演示产品 A",
          "indication": "演示主题",
          "department": "演示部门",
          "target": "演示目标",
          "board": "演示项目",
          "milestoneStage": "演示阶段",
          "tier": "B",
          "title": "虚构演示情报 E",
          "summary": "这是一条新编的虚构示例，仅用于演示功能。",
          "coreFacts": [
            "虚构示例事实 A。",
            "虚构示例事实 B。"
          ],
          "sources": [
            {
              "sourceName": "虚构演示资料",
              "sourceType": "演示资料",
              "url": "",
              "title": "虚构示例来源",
              "publishedAt": "2026-12-09T09:00:00.000Z"
            }
          ],
          "v7Products": [
            "临床证据白皮书与医生/药师调研",
            "IIT / RWS 真实世界研究与数据统计"
          ],
          "v7ComboLabel": "虚构演示组合",
          "priceAnchorTip": "金额与报价均为演示占位。",
          "offenseDefenseMode": "演示",
          "pitchScript": "这是新编的虚构演示话术，用来展示功能流程。",
          "watchHint": "跟进虚构演示项目。",
          "matchedCompanyId": 90004,
          "matchedCrmSummary": "虚构示例关联信息。",
          "status": "new",
          "publishedAt": "2026-12-09T09:00:00.000Z",
          "createdAt": "2026-12-09T09:00:00.000Z"
        }
      ],
      "reminders": [
        {
          "id": "demo-reminder-A",
          "reminderType": "project_milestone",
          "companyId": 90001,
          "companyName": "演示机构 A",
          "contactId": 91001,
          "contactName": "演示联系人 A",
          "department": "演示部门",
          "roleTitle": "演示职务",
          "importance": "A",
          "projectId": 92001,
          "projectName": "演示项目 A",
          "title": "虚构演示跟进 A",
          "dueDate": "2026-12-09",
          "dueTime": "09:00",
          "status": "pending",
          "bucket": "overdue",
          "suggestedAction": "查看演示项目。",
          "suggestedScript": "这是虚构的演示跟进话术。",
          "sourceActivityId": 93001,
          "snoozedUntil": null,
          "cycleAnchor": "2026-12-09",
          "daysSince": 0
        },
        {
          "id": "demo-reminder-B",
          "reminderType": "contact_keep_warm",
          "companyId": 90001,
          "companyName": "演示机构 A",
          "contactId": 91001,
          "contactName": "演示联系人 A",
          "department": "演示部门",
          "roleTitle": "演示职务",
          "importance": "S",
          "projectId": null,
          "projectName": "演示项目",
          "title": "虚构演示跟进 B",
          "dueDate": "2026-12-09",
          "dueTime": "09:00",
          "status": "pending",
          "bucket": "today",
          "suggestedAction": "查看演示项目。",
          "suggestedScript": "这是虚构的演示跟进话术。",
          "sourceActivityId": null,
          "snoozedUntil": null,
          "cycleAnchor": "2026-12-09",
          "daysSince": 0
        },
        {
          "id": "demo-reminder-C",
          "reminderType": "project_stalled",
          "companyId": 90001,
          "companyName": "演示机构 A",
          "contactId": 91003,
          "contactName": "演示联系人 C",
          "department": "演示部门",
          "roleTitle": "演示职务",
          "importance": "A",
          "projectId": 92002,
          "projectName": "演示项目 B",
          "title": "虚构演示跟进 C",
          "dueDate": "2026-12-09",
          "dueTime": "09:00",
          "status": "pending",
          "bucket": "upcoming",
          "suggestedAction": "查看演示项目。",
          "suggestedScript": "这是虚构的演示跟进话术。",
          "sourceActivityId": 93003,
          "snoozedUntil": null,
          "cycleAnchor": "2026-12-09",
          "daysSince": 0
        },
        {
          "id": "demo-reminder-D",
          "reminderType": "project_milestone",
          "companyId": 90002,
          "companyName": "演示机构 B",
          "contactId": 91004,
          "contactName": "演示联系人 A",
          "department": "演示部门",
          "roleTitle": "演示职务",
          "importance": "S",
          "projectId": 92003,
          "projectName": "演示项目 C",
          "title": "虚构演示跟进 D",
          "dueDate": "2026-12-09",
          "dueTime": "09:00",
          "status": "pending",
          "bucket": "overdue",
          "suggestedAction": "查看演示项目。",
          "suggestedScript": "这是虚构的演示跟进话术。",
          "sourceActivityId": 93002,
          "snoozedUntil": null,
          "cycleAnchor": "2026-12-09",
          "daysSince": 0
        }
      ],
      "tasks": [
        {
          "id": 98001,
          "title": "完成演示任务 A",
          "completed": 0,
          "completed_at": null,
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 98002,
          "title": "完成演示任务 B",
          "completed": 1,
          "completed_at": "2026-12-09T09:00:00.000Z",
          "created_at": "2026-12-09T09:00:00.000Z"
        },
        {
          "id": 98003,
          "title": "完成演示任务 C",
          "completed": 0,
          "completed_at": null,
          "created_at": "2026-12-09T09:00:00.000Z"
        }
      ],
      "schedule": {
        "enabled": true,
        "dailyTime": "08:30",
        "enableExchange": true,
        "enableTrials": true,
        "enableRegulatory": true,
        "enableMediaWeb": true,
        "enableWechat": false,
        "wechatJitterMinMs": 1800,
        "wechatJitterMaxMs": 4500,
        "lastScheduledDate": "2026-12-09"
      },
      "wechat": {
        "status": "unlinked",
        "accountName": "",
        "expiresAt": "",
        "lastCheckedAt": "2026-12-09T09:00:00.000Z",
        "lastError": "",
        "hasSession": false
      },
      "feishuConfig": {
        "enabled": false,
        "profile": "demo-profile",
        "appId": "",
        "receiveId": "",
        "allowedSender": "",
        "eventsEnabled": false,
        "autoSync": false,
        "userName": "演示用户",
        "botName": "演示助手"
      },
      "feishuState": {
        "schemaVersion": 1,
        "boundProfile": "",
        "baseToken": "",
        "baseUrl": "",
        "tables": {},
        "tasklistGuid": "",
        "tasklistUrl": "",
        "provisioned": false,
        "lastSyncedAt": "",
        "lastSyncError": ""
      },
      "recentRuns": [
        {
          "id": 99001,
          "triggerKind": "scheduled",
          "startedAt": "2026-12-09T09:00:00.000Z",
          "finishedAt": "2026-12-09T09:00:00.000Z",
          "status": "ok",
          "fetchedCount": 4,
          "newEventsCount": 2,
          "dedupedCount": 2,
          "channelReports": [
            {
              "channel": "demo",
              "label": "虚构演示资料",
              "status": "ok",
              "fetchedCount": 4,
              "message": "虚构演示完成。"
            }
          ],
          "errorMessage": ""
        }
      ],
      "pendingDrafts": [],
      "ops": [],
      "undoStack": [],
      "nextId": 100000
    };
    state.universalTokens = new Map();
    return state;
  }

  function buildDemoApi() {
    let state = createInitialState();
    const deltaListeners = new Set();
    const intelListeners = new Set();
    const universalProgressListeners = new Set();
    const cancelledRequests = new Set();

    const genId = () => ++state.nextId;

    function pushUndo(summary, restoreFn) {
      const opId = `op-${genId()}`;
      state.ops.unshift({
        opId,
        summary,
        actor: 'sandbox-user',
        createdAt: new Date().toISOString(),
        undone: false,
      });
      state.undoStack.unshift({ opId, summary, restoreFn });
      if (state.undoStack.length > 20) state.undoStack.pop();
      return opId;
    }

    function snapshotCore() {
      return clone({
        companies: state.companies,
        contacts: state.contacts,
        projects: state.projects,
        activities: state.activities,
        orgProducts: state.orgProducts,
        orgLinks: state.orgLinks,
        orgAlerts: state.orgAlerts,
        intelEvents: state.intelEvents,
        reminders: state.reminders,
        tasks: state.tasks,
        pendingDrafts: state.pendingDrafts,
      });
    }

    function restoreCore(snap) {
      Object.assign(state, clone(snap));
    }

    function computeHealth() {
      const pendingReminders = state.reminders.filter((r) => r.status === 'pending' && (r.bucket === 'today' || r.bucket === 'overdue')).length;
      const openTasks = state.tasks.filter((t) => !t.completed).length;
      return {
        status: 'ready',
        wechat: state.wechat.status,
        feishu: state.feishuConfig.enabled ? 'ready' : 'off',
        pendingOrgAlerts: state.orgAlerts.filter((a) => a.status === 'pending').length,
        summary: {
          intelCount: state.intelEvents.filter((e) => e.status !== 'dismissed').length,
          crmCount: state.companies.length,
          todayCount: pendingReminders + openTasks,
        },
      };
    }

    function buildContactNode(contact, link) {
      let extra = {};
      try { extra = JSON.parse(contact.extra_json || '{}'); } catch {}
      return {
        linkId: link ? link.linkId : undefined,
        contactId: contact.id,
        name: contact.name,
        department: contact.department,
        roleTitle: contact.role_title,
        importance: contact.importance,
        employmentStatus: contact.employment_status,
        funcBucket: link ? link.funcBucket : '市场部',
        decisionRole: link ? link.decisionRole : '执行人',
        reportsTo: link ? (link.reportsTo || '') : '',
        referralNote: link ? (link.referralNote || '') : '',
        careerHistory: link ? (link.careerHistory || '') : '',
        sourceBadge: link ? link.sourceBadge : 'internal',
        notes: contact.notes || '',
        phone: extra.phone || '',
        wechat: extra.wechat || '',
        lastContactAt: contact.last_contact_at,
      };
    }

    function buildOrgOverview() {
      const toPoolItem = (c) => ({
        companyId: c.id,
        companyName: c.standard_name,
        poolTier: c.poolTier || 'focus',
        campLabel: c.campLabel || '医药行业',
        parentGroup: c.parentGroup || '',
        productCount: state.orgProducts.filter((p) => p.companyId === c.id).length,
        contactCount: state.contacts.filter((ct) => ct.company_id === c.id).length,
        pendingAlertCount: state.orgAlerts.filter((a) => a.companyId === c.id && a.status === 'pending').length,
        recentIntelCount: state.intelEvents.filter((e) => e.matchedCompanyId === c.id).length,
      });
      const items = state.companies.map(toPoolItem);
      return {
        focus: items.filter((i) => i.poolTier === 'focus'),
        lite: items.filter((i) => i.poolTier === 'lite'),
        totalPendingAlerts: state.orgAlerts.filter((a) => a.status === 'pending').length,
      };
    }

    function buildCompanyBoard(companyId) {
      const comp = state.companies.find((c) => c.id === companyId);
      if (!comp) return null;
      const ALL_BUCKETS = ['市场部', '医学部', '准入/数字化', '采购/管理'];
      const prodNodes = state.orgProducts
        .filter((p) => p.companyId === companyId)
        .map((p) => {
          const links = state.orgLinks.filter((l) => l.companyId === companyId && l.productId === p.id);
          const nodes = links
            .map((l) => {
              const ct = state.contacts.find((x) => x.id === l.contactId);
              return ct ? buildContactNode(ct, l) : null;
            })
            .filter(Boolean);
          const covered = new Set(nodes.map((n) => n.funcBucket));
          return {
            ...p,
            contacts: nodes,
            blankFunctions: ALL_BUCKETS.filter((b) => !covered.has(b)),
          };
        });
      const wideLinks = state.orgLinks.filter((l) => l.companyId === companyId && l.productId === null);
      const companyWideContacts = wideLinks
        .map((l) => {
          const ct = state.contacts.find((x) => x.id === l.contactId);
          return ct ? buildContactNode(ct, l) : null;
        })
        .filter(Boolean);
      return {
        companyId: comp.id,
        companyName: comp.standard_name,
        poolTier: comp.poolTier || 'focus',
        parentGroup: comp.parentGroup || '',
        campLabel: comp.campLabel || '医药行业',
        lastWebSyncAt: NOW_ISO,
        companyWideContacts,
        products: prodNodes,
        alerts: state.orgAlerts.filter((a) => a.companyId === companyId),
        recentIntel: state.intelEvents.filter((e) => e.matchedCompanyId === companyId),
        activeProjectCount: state.projects.filter((pr) => pr.company_id === companyId && pr.pool !== '暂缓/归档').length,
      };
    }

    function filterIntel(filter = {}) {
      let list = [...state.intelEvents];
      if (filter.status && filter.status !== 'all') {
        list = list.filter((e) => e.status === filter.status);
      } else if (!filter.status) {
        list = list.filter((e) => e.status !== 'dismissed');
      }
      if (filter.board) list = list.filter((e) => e.board === filter.board);
      if (filter.tier) list = list.filter((e) => e.tier === filter.tier);
      if (filter.camp) list = list.filter((e) => e.campLabel === filter.camp);
      if (filter.department) list = list.filter((e) => (e.department || '') === filter.department);
      if (filter.reportDate) list = list.filter((e) => e.reportDate === filter.reportDate);
      if (filter.onlyCrmMatched) list = list.filter((e) => e.matchedCompanyId !== null);
      if (filter.query && filter.query.trim()) {
        const q = filter.query.trim().toLowerCase();
        list = list.filter((e) =>
          [e.companyName, e.productName, e.indication, e.title, e.summary, ...(e.v7Products || [])]
            .join(' ')
            .toLowerCase()
            .includes(q)
        );
      }
      return list;
    }

    function filterToday() {
      const grouped = { today: [], overdue: [], upcoming: [], snoozed: [], done: [] };
      for (const r of state.reminders) {
        const b = grouped[r.bucket] ? r.bucket : 'today';
        grouped[b].push(clone(r));
      }
      return {
        date: TODAY,
        reminders: grouped,
        tasks: clone(state.tasks),
        neverContacted: [],
        counts: {
          today: grouped.today.length,
          overdue: grouped.overdue.length,
          upcoming: grouped.upcoming.length,
          done: grouped.done.length + state.tasks.filter((t) => t.completed).length,
        },
      };
    }

    async function copyToClipboard(text) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        }
      } catch {}
    }

    function generateCopilotText(req) {
      const msg = (req.message || '').trim();
      const lower = msg.toLowerCase();
      if (msg.includes('连接测试') || lower.includes('ping')) {
        return {
          text: "这是新编的虚构演示内容，可查看示例客户、项目及跟进流程。",
        };
      }
      if (msg.includes('今日清单') || msg.includes('待办')) {
        const t = filterToday();
        const lines = [
          `【${TODAY} 今日推进清单（沙盒数据）】`,
          `• 今日待办 ${t.counts.today} 项 ｜ 已逾期告警 ${t.counts.overdue} 项 ｜ 即将到期 ${t.counts.upcoming} 项`,
          ...t.reminders.today.map((r, i) => `${i + 1}. [${r.companyName} · ${r.contactName}] ${r.title}`),
          ...t.reminders.overdue.map((r) => `⚠️ [停滞告警] ${r.companyName} · ${r.projectName}（${r.title}）`),
        ];
        return { text: lines.join('\n') };
      }
      if (msg.includes('空白区') || msg.includes('组织') || msg.includes('架构')) {
        const compId = req.activeCompanyId || state.companies[0].id;
        const board = buildCompanyBoard(compId);
        if (board) {
          const lines = [
            `【${board.companyName} · 产品矩阵空白职能诊断】`,
            ...board.products.map((p) => `• ${p.productName}：空白职能 [${p.blankFunctions.join('、') || '已全覆盖'}]`),
            board.alerts.some((a) => a.status === 'pending')
              ? '⚠️ 提示：当前存在待核实的外部组织异动预警，请在左侧「⚠️ 交叉比对核实」卡片人工确认。'
              : '✅ 当前无待处理的外部组织异动冲突。',
          ];
          return { text: lines.join('\n') };
        }
      }
      if (msg.includes('破冰') || msg.includes('话术')) {
        const evt = state.intelEvents.find((e) => e.id === req.activeIntelId) || state.intelEvents[0];
        return {
          text: `【针对「${evt.companyName} · ${evt.productName}」的合规破冰话术】\n\n${evt.pitchScript}\n\n推荐方案组合：${evt.v7ComboLabel}`,
        };
      }
      if (msg.includes('草稿') || msg.includes('帮助')) {
        return {
          text: "这是新编的虚构演示内容，可查看示例客户、项目及跟进流程。",
        };
      }
      // Check if user sent a follow-up sentence in chat
      if (msg.includes('演示联系人 A')) {
        const draftId = genId();
        const candidates = [
          { choice: 1, kind: "contact", label: "演示机构 A · 演示联系人 A · 演示项目 A", companyId: 90001, contactId: 91001, projectId: 92001 },
          { choice: 2, kind: "contact", label: "演示机构 B · 演示联系人 A · 演示项目 C", companyId: 90002, contactId: 91004, projectId: 92003 },
        ];
        state.pendingDrafts.unshift({ draftId, rawText: msg, candidates });
        return {
          text: "这是新编的虚构演示内容，可查看示例客户、项目及跟进流程。",
          action: {
            kind: 'disambiguation',
            draftId,
            message: '请选择归属药企与项目',
            candidates,
          },
        };
      }
      if (/刚和|今天|联系了|沟通了|记录[:：]|拜访/.test(msg)) {
        const snap = snapshotCore();
        const comp = state.companies.find((c) => msg.includes(c.standard_name)) || state.companies[0];
        const ct = state.contacts.find((x) => msg.includes(x.name)) || state.contacts.find((x) => x.company_id === comp.id) || state.contacts[0];
        const pr = state.projects.find((p) => p.company_id === comp.id) || null;
        const act = {
          id: genId(),
          company_id: comp.id,
          contact_id: ct.id,
          project_id: pr ? pr.id : null,
          raw_input: msg,
          clean_summary: msg,
          extracted_insights_json: '{}',
          source: 'copilot',
          activity_date: TODAY,
          week_label: '2026-W50',
          is_folded_noise: 0,
          folded_weeks: 0,
          extra_json: '{}',
          created_at: new Date().toISOString(),
        };
        state.activities.unshift(act);
        ct.last_contact_at = TODAY;
        if (pr) pr.last_progress_at = TODAY;
        const opId = pushUndo(`副驾入库：${comp.standard_name} · ${ct.name}`, () => restoreCore(snap));
        return {
          text: `已自动解析并入库至「${comp.standard_name} → ${ct.name}${pr ? ` → ${pr.project_name}` : ''}」，并同步刷新最近联系日期。如需撤回可点击下方一键撤销。`,
          mutated: true,
          action: { kind: 'undoable', opId, label: '撤销本次入库' },
        };
      }
      return {
        text: `已收到你的提问（当前位于沙盒演示环境，未联网调用付费模型）：\n「${msg}」\n\n建议试试快捷指令「今日清单」「查空白区」「生成破冰话术」，或直接输入一句带「演示联系人 A」的跟进记录体验同名语义消歧！`,
      };
    }

    const api = {
      settings: {
        async get() { return clone(state.settings); },
        async save(update) {
          state.settings = {
            ...state.settings,
            onboarded: true,
            provider: update.provider,
            baseUrl: update.baseUrl || state.settings.baseUrl,
            model: update.model || state.settings.model,
            codexModel: update.codexModel ?? state.settings.codexModel,
            apiKeyMasked: update.provider === 'deepseek' ? '••••••••（沙盒模拟）' : '',
          };
          return clone(state.settings);
        },
        async probeLocalCodex() {
          return {
            available: false,
            loggedIn: false,
            cliPath: '',
            detail: '当前为纯浏览器在线沙盒，本机 Codex CLI 仅在 macOS 桌面客户端可用。',
          };
        },
      },

      onboarding: {
        async skip() {
          state.settings.onboarded = true;
          return clone(state.settings);
        },
      },

      copilot: {
        async send(request) {
          const res = generateCopilotText(request);
          return {
            ok: true,
            reply: { mode: state.settings.provider, text: res.text, action: res.action, mutated: res.mutated },
          };
        },
        async start(request) {
          cancelledRequests.delete(request.requestId);
          const res = generateCopilotText(request);
          const chunks = res.text.match(/.{1,12}/gs) || [res.text];
          for (const chunk of chunks) {
            if (cancelledRequests.has(request.requestId)) {
              return { ok: false, error: { code: 'COPILOT_CANCELLED', message: '已停止生成' } };
            }
            for (const listener of deltaListeners) {
              listener({ requestId: request.requestId, mode: state.settings.provider, text: chunk });
            }
            await new Promise((r) => setTimeout(r, 18));
          }
          return {
            ok: true,
            reply: { mode: state.settings.provider, text: res.text, action: res.action, mutated: res.mutated },
          };
        },
        async stop(requestId) {
          cancelledRequests.add(requestId);
        },
        onDelta(listener) {
          deltaListeners.add(listener);
          return () => deltaListeners.delete(listener);
        },
      },

      pack: {
        async get() { return clone(state.pack); },
        async save(nextPack) {
          state.pack = clone(nextPack);
          return clone(state.pack);
        },
        async reset() {
          state.pack = createInitialState().pack;
          return clone(state.pack);
        },
      },

      health: {
        async get() { return computeHealth(); },
      },

      paths: {
        async get() { return clone(state.paths); },
      },

      intel: {
        async overview(filter = {}) {
          const events = filterIntel(filter);
          const allActive = state.intelEvents.filter((e) => e.status !== 'dismissed');
          return {
            events: clone(events),
            totalMatching: events.length,
            facets: {
              camps: [...new Set(allActive.map((e) => e.campLabel))],
              departments: [...new Set(allActive.map((e) => e.department).filter(Boolean))],
              dates: [...new Set(allActive.map((e) => e.reportDate))],
            },
            stats: {
              total: allActive.length,
              todayNew: allActive.filter((e) => e.reportDate === TODAY).length,
              highPriority: allActive.filter((e) => e.tier === 'S' || e.tier === 'A').length,
              crmMatched: allActive.filter((e) => e.matchedCompanyId !== null).length,
              converted: state.intelEvents.filter((e) => e.status === 'converted').length,
            },
            wechat: clone(state.wechat),
            schedule: clone(state.schedule),
            recentRuns: clone(state.recentRuns),
          };
        },
        async collectNow(options) {
          const id = genId();
          const hasCustomUrl = options && options.publicWechatUrls && options.publicWechatUrls.length > 0;
          const newEvt = {
            ...clone(state.intelEvents[0]),
            id,
            eventKey: 'demo-collection-' + id,
            reportDate: TODAY,
            title: hasCustomUrl ? '虚构演示：示例来源已处理' : '虚构演示：新示例情报',
            summary: '这是一条新编的虚构示例，仅用于演示采集流程。',
            sources: [{ sourceName: '虚构演示资料', sourceType: '演示资料', url: '', title: '虚构示例来源', publishedAt: NOW_ISO }],
            status: 'new',
            publishedAt: NOW_ISO,
            createdAt: new Date().toISOString(),
          };
          state.intelEvents.unshift(newEvt);
          const run = {
            id: genId(),
            triggerKind: 'manual',
            startedAt: new Date().toISOString(),
            finishedAt: new Date().toISOString(),
            status: 'ok',
            fetchedCount: 6,
            newEventsCount: 1,
            dedupedCount: 5,
            channelReports: [
              { channel: 'regulatory_web', label: '虚构监管通道（沙盒模拟）', status: 'ok', fetchedCount: 2, message: '新增 1 条高优信号' },
              { channel: 'clinical_registry', label: '虚构研究登记库（沙盒模拟）', status: 'ok', fetchedCount: 4, message: '去重 4 条重复记录' },
            ],
            errorMessage: '',
          };
          state.recentRuns.unshift(run);
          for (const listener of intelListeners) listener(clone(run));
          return clone(run);
        },
        async pickAndImportLegacySnapshot() {
          return null;
        },
        async convertToTodo(eventId) {
          const snap = snapshotCore();
          const evt = state.intelEvents.find((e) => e.id === eventId);
          if (!evt) throw new Error('情报不存在');
          evt.status = 'converted';
          const remId = `rem-evt-${genId()}`;
          state.reminders.unshift({
            id: remId,
            reminderType: 'project_milestone',
            companyId: evt.matchedCompanyId || state.companies[0].id,
            companyName: evt.companyName,
            contactId: (state.contacts.find((c) => c.company_id === (evt.matchedCompanyId || state.companies[0].id)) || state.contacts[0]).id,
            contactName: (state.contacts.find((c) => c.company_id === (evt.matchedCompanyId || state.companies[0].id)) || state.contacts[0]).name,
            department: evt.department || '市场部',
            roleTitle: '核心对接人',
            importance: 'S',
            projectId: (state.projects.find((p) => p.company_id === (evt.matchedCompanyId || state.companies[0].id)) || state.projects[0]).id,
            projectName: evt.productName,
            title: `【情报转待办】跟进「${evt.title}」`,
            dueDate: TODAY,
            dueTime: '17:00',
            status: 'pending',
            bucket: 'today',
            suggestedAction: evt.watchHint,
            suggestedScript: evt.pitchScript,
            sourceActivityId: null,
            snoozedUntil: null,
            cycleAnchor: TODAY,
            daysSince: 0,
          });
          const opId = pushUndo(`情报转待办：${evt.productName}`, () => restoreCore(snap));
          return {
            event: clone(evt),
            createdKind: 'reminder',
            createdId: genId(),
            opId,
            summary: `已将「${evt.companyName} · ${evt.productName}」转入今日推进台`,
          };
        },
        async updateEventStatus(eventId, status) {
          const evt = state.intelEvents.find((e) => e.id === eventId);
          if (!evt) throw new Error('情报不存在');
          evt.status = status;
          return clone(evt);
        },
        async copyPitchScript(eventId) {
          const evt = state.intelEvents.find((e) => e.id === eventId);
          if (evt) await copyToClipboard(evt.pitchScript);
        },
        async generateBriefing(scope, filter) {
          const list = filterIntel(filter);
          const picked = scope === 'top_sa' ? list.filter((e) => e.tier === 'S' || e.tier === 'A') : list;
          const titleMap = {
            top_sa: '今日 S/A 级高优医药情报早报（沙盒）',
            mnc_focus: '重点药企动态与商机碰撞简报（沙盒）',
            compliance_rws: 'RWS / 合规学术立项专项早报（沙盒）',
          };
          const lines = picked.map(
            (e, i) => `${i + 1}. [${e.tier}级｜${e.companyName} · ${e.productName}] ${e.title}\n   推荐方案：${e.v7ComboLabel}\n   推进建议：${e.watchHint}`
          );
          const text = `${titleMap[scope] || '每日情报早报'}\n日期：${TODAY}\n\n${lines.join('\n\n')}`;
          return { scope, title: titleMap[scope] || '每日早报', count: picked.length, text, markdown: text };
        },
        async reverseMatchV7(productQuery, filter) {
          const list = filterIntel(filter).filter((e) =>
            !productQuery || e.v7Products.some((p) => p.includes(productQuery)) || e.v7ComboLabel.includes(productQuery)
          );
          const byComp = new Map();
          for (const e of list) {
            if (!byComp.has(e.companyName)) {
              byComp.set(e.companyName, {
                companyName: e.companyName,
                matchedCompanyId: e.matchedCompanyId,
                campLabel: e.campLabel,
                crmSummary: e.matchedCrmSummary,
                triggers: [],
              });
            }
            byComp.get(e.companyName).triggers.push({
              eventId: e.id,
              tier: e.tier,
              reportDate: e.reportDate,
              milestoneStage: e.milestoneStage,
              productName: e.productName,
              title: e.title,
              mode: e.offenseDefenseMode,
              v7ComboLabel: e.v7ComboLabel,
            });
          }
          return [...byComp.values()];
        },
        async exportV7Workbook() {
          return { fileName: '医药情报V7配单表_演示样例.xlsx（沙盒模式未写入本地磁盘）' };
        },
        async inspectWechatUrl(url) {
          return {
            accountName: "虚构演示账号",
            fakeid: "demo-account",
            title: "虚构演示来源",
            publishedAt: TODAY,
          };
        },
        async openExternalUrl(url) {
          if (url && url.startsWith('http')) window.open(url, '_blank', 'noopener');
        },
        async getSchedule() { return clone(state.schedule); },
        async saveSchedule(update) {
          state.schedule = { ...state.schedule, ...update };
          return clone(state.schedule);
        },
        async openWechatLogin(mode) {
          state.wechat = {
            status: 'ready',
            loginMode: mode || 'mp',
            accountName: "虚构演示账号",
            expiresAt: '2026-12-16 09:30',
            lastCheckedAt: new Date().toISOString(),
            lastError: '',
            hasSession: true,
          };
          return clone(state.wechat);
        },
        async clearWechatSession() {
          state.wechat = { status: 'unlinked', accountName: '', expiresAt: '', lastCheckedAt: new Date().toISOString(), lastError: '', hasSession: false };
          return clone(state.wechat);
        },
        onUpdated(listener) {
          intelListeners.add(listener);
          return () => intelListeners.delete(listener);
        },
      },

      org: {
        async overview() { return buildOrgOverview(); },
        async getCompanyBoard(companyId) { return buildCompanyBoard(companyId); },
        async setCompanyPoolTier(companyId, poolTier) {
          const snap = snapshotCore();
          const comp = state.companies.find((c) => c.id === companyId);
          if (!comp) throw new Error('药企不存在');
          comp.poolTier = poolTier;
          const opId = pushUndo(`调整客户池：${comp.standard_name} → ${poolTier === 'focus' ? '重点客户' : '非重点骨架'}`, () => restoreCore(snap));
          const ov = buildOrgOverview();
          const item = [...ov.focus, ...ov.lite].find((i) => i.companyId === companyId);
          return { opId, record: item };
        },
        async upsertProduct(input) {
          const snap = snapshotCore();
          let prod;
          if (input.id) {
            prod = state.orgProducts.find((p) => p.id === input.id);
            if (prod) Object.assign(prod, input);
          }
          if (!prod) {
            prod = {
              id: genId(),
              companyId: input.companyId,
              productName: input.productName,
              genericName: input.genericName || '',
              therapeuticArea: input.therapeuticArea || '综合领域',
              stage: input.stage || '商业化阶段',
              sourceBadge: input.sourceBadge || 'verified',
              isBlank: false,
              intelSummary: '',
              linkedProjectSummary: '',
              notes: input.notes || '',
            };
            state.orgProducts.push(prod);
          }
          const opId = pushUndo(`更新产品线：${prod.productName}`, () => restoreCore(snap));
          const board = buildCompanyBoard(prod.companyId);
          return { opId, record: board.products.find((p) => p.id === prod.id) };
        },
        async deleteProduct(companyId, productId) {
          const snap = snapshotCore();
          state.orgProducts = state.orgProducts.filter((p) => p.id !== productId);
          state.orgLinks = state.orgLinks.filter((l) => l.productId !== productId);
          const opId = pushUndo('删除产品线节点', () => restoreCore(snap));
          return { opId, record: productId };
        },
        async upsertContactLink(input) {
          const snap = snapshotCore();
          const ct = state.contacts.find((c) => c.id === input.contactId);
          if (!ct) throw new Error('联系人不存在');
          let link = input.linkId ? state.orgLinks.find((l) => l.linkId === input.linkId) : null;
          if (link) {
            Object.assign(link, input);
          } else {
            link = { linkId: genId(), companyId: ct.company_id, sourceBadge: 'verified', ...input };
            state.orgLinks.push(link);
          }
          const opId = pushUndo(`挂载组织节点：${ct.name}`, () => restoreCore(snap));
          return { opId, record: buildContactNode(ct, link) };
        },
        async removeContactLink(linkId) {
          const snap = snapshotCore();
          state.orgLinks = state.orgLinks.filter((l) => l.linkId !== linkId);
          const opId = pushUndo('移除组织挂载', () => restoreCore(snap));
          return { opId, record: linkId };
        },
        async createAndLinkContact(input) {
          const snap = snapshotCore();
          const ct = {
            id: genId(),
            company_id: input.companyId,
            name: input.name,
            department: input.funcBucket,
            role_title: input.roleTitle || '负责人',
            importance: input.importance || 'A',
            keep_warm_days: 14,
            last_contact_at: TODAY,
            notes: input.notes || '',
            aliases_json: '[]',
            employment_status: '在职',
            needs_enrichment: 0,
            extra_json: JSON.stringify({ phone: input.phone || '', wechat: input.wechat || '' }),
            created_at: new Date().toISOString(),
          };
          state.contacts.push(ct);
          const link = {
            linkId: genId(),
            companyId: input.companyId,
            contactId: ct.id,
            productId: input.productId,
            funcBucket: input.funcBucket,
            decisionRole: input.decisionRole,
            reportsTo: input.reportsTo || '',
            referralNote: input.referralNote || '',
            careerHistory: '',
            sourceBadge: 'verified',
          };
          state.orgLinks.push(link);
          const opId = pushUndo(`新建并挂载联系人：${ct.name}`, () => restoreCore(snap));
          return { opId, record: buildContactNode(ct, link) };
        },
        async materializeProjectProducts() {
          return { opId: `op-${genId()}`, record: 0 };
        },
        async listPendingAlerts(companyId) {
          return clone(state.orgAlerts.filter((a) => a.status === 'pending' && (!companyId || a.companyId === companyId)));
        },
        async resolveAlert(alertId, decision, noteOrOptions) {
          const snap = snapshotCore();
          const alert = state.orgAlerts.find((a) => a.id === alertId);
          if (!alert) throw new Error('预警不存在');
          alert.status = decision === 'accept' ? 'accepted' : 'dismissed';
          alert.resolvedAt = new Date().toISOString();
          if (decision === 'accept') {
            const opts = typeof noteOrOptions === 'object' && noteOrOptions ? noteOrOptions : {};
            const name = opts.contactName || '陆维新（核实新增）';
            const ct = {
              id: genId(),
              company_id: alert.companyId,
              name,
              department: '消化医学事务部',
              role_title: '医学副总监',
              importance: 'S',
              keep_warm_days: 7,
              last_contact_at: null,
              notes: '经人工交叉核实外部异动预警后采纳入库。',
              aliases_json: '[]',
              employment_status: '在职',
              needs_enrichment: 0,
              extra_json: '{}',
              created_at: new Date().toISOString(),
            };
            state.contacts.push(ct);
            state.orgLinks.push({
              linkId: genId(),
              companyId: alert.companyId,
              contactId: ct.id,
              productId: state.orgProducts.find((p) => p.companyId === alert.companyId)?.id || null,
              funcBucket: opts.funcBucket || '医学部',
              decisionRole: opts.decisionRole || '把关人',
              reportsTo: '医学事务总监',
              referralNote: '外部预警交叉核实采纳',
              careerHistory: '',
              sourceBadge: 'verified',
            });
          }
          const opId = pushUndo(`处理组织异动预警：${decision === 'accept' ? '采纳更新' : '忽略'}`, () => restoreCore(snap));
          return { opId, record: clone(alert) };
        },
        async applyPrivateReport(message, activeCompanyId) {
          const snap = snapshotCore();
          const comp = state.companies.find((c) => c.id === activeCompanyId) || state.companies[0];
          const opId = pushUndo(`私人汇报入库：${comp.standard_name}`, () => restoreCore(snap));
          return {
            applied: true,
            opId,
            summary: `已标为「🔒我方核实」并更新至 ${comp.standard_name} 组织矩阵（沙盒演示）`,
            companyId: comp.id,
            companyName: comp.standard_name,
            changes: [`记录汇报：${message}`],
          };
        },
        async seedLiteFromPack() {
          const existing = new Set(state.companies.map((c) => c.standard_name));
          const extraSamples = [
            { name: "演示机构 E", camp: "演示阵营 E", group: "演示集团 E" },
            { name: "演示机构 F", camp: "演示阵营 F", group: "演示集团 F" },
          ];
          let seeded = 0;
          for (const s of extraSamples) {
            if (!existing.has(s.name)) {
              state.companies.push({
                id: genId(),
                standard_name: s.name,
                aliases_json: '[]',
                domain_tags_json: '["医药"]',
                is_placeholder: 0,
                notes: '从标准方案包 V7 词典沉淀的非重点骨架客户。',
                extra_json: '{}',
                created_at: new Date().toISOString(),
                poolTier: 'lite',
                campLabel: s.camp,
                parentGroup: s.group,
              });
              seeded++;
            }
          }
          return { seeded };
        },
      },

      feishu: {
        async getConfig() { return clone(state.feishuConfig); },
        async saveConfig(update) {
          state.feishuConfig = { ...state.feishuConfig, ...update };
          return clone(state.feishuConfig);
        },
        async getState() { return clone(state.feishuState); },
        async resetWorkspace() {
          state.feishuState = createInitialState().feishuState;
          return clone(state.feishuState);
        },
        async listenerStatus() {
          return { state: state.feishuConfig.eventsEnabled ? 'listening' : 'stopped', error: '' };
        },
        async testConnection() {
          return {
            enabled: state.feishuConfig.enabled,
            cliInstalled: false,
            connected: false,
            profile: state.feishuConfig.profile,
            appId: '',
            botName: state.feishuConfig.botName,
            userName: state.feishuConfig.userName,
            userOpenId: '',
            listenerState: 'stopped',
            listenerError: '',
            workspace: clone(state.feishuState),
            error: '当前为纯浏览器在线沙盒，飞书长连接与多维表格双向同步仅在 macOS 本地客户端中启用。',
          };
        },
        async sendTestMessage() {
          return { ok: true, message: '沙盒演示：本地客户端支持通过飞书机器人私聊口语建档、查清单与一键撤销。' };
        },
        async syncNow() {
          return {
            ok: true,
            summary: '沙盒模拟同步完成（本地客户端支持多维表格与飞书原生待办双向同步）。',
            baseUrl: '',
            tasklistUrl: '',
            counts: { companiesPushed: state.companies.length, contactsPushed: state.contacts.length, projectsPushed: state.projects.length, activitiesPushed: state.activities.length, tasksSynced: state.tasks.length, remoteProjectsPulled: 0, conflictsKeptLocal: 0 },
            syncedAt: new Date().toISOString(),
          };
        },
        async toggleListener(enabled) {
          state.feishuConfig.eventsEnabled = !!enabled;
          return { state: enabled ? 'listening' : 'stopped', error: '' };
        },
      },

      crm: {
        async overview() {
          return {
            companyCount: state.companies.length,
            contactCount: state.contacts.length,
            projectCount: state.projects.length,
            activeProjectCount: state.projects.filter((p) => p.pool !== '暂缓/归档').length,
            activityCount: state.activities.length,
            pendingReminderCount: state.reminders.filter((r) => r.status === 'pending').length,
          };
        },
        async search(filter = {}) {
          const kw = (filter.keyword || '').trim().toLowerCase();
          let comps = state.companies;
          let cts = state.contacts;
          let prjs = state.projects;
          let acts = state.activities;
          if (filter.companyId) {
            comps = comps.filter((c) => c.id === filter.companyId);
            cts = cts.filter((c) => c.company_id === filter.companyId);
            prjs = prjs.filter((p) => p.company_id === filter.companyId);
            acts = acts.filter((a) => a.company_id === filter.companyId);
          }
          if (filter.pool) prjs = prjs.filter((p) => p.pool === filter.pool);
          if (filter.stage) prjs = prjs.filter((p) => p.stage === filter.stage);
          if (filter.importance) cts = cts.filter((c) => c.importance === filter.importance);
          if (kw) {
            comps = comps.filter((c) => c.standard_name.toLowerCase().includes(kw) || c.notes.toLowerCase().includes(kw));
            cts = cts.filter((c) => c.name.toLowerCase().includes(kw) || c.department.toLowerCase().includes(kw) || c.role_title.toLowerCase().includes(kw));
            prjs = prjs.filter((p) => p.project_name.toLowerCase().includes(kw) || p.product_name.toLowerCase().includes(kw) || p.next_step.toLowerCase().includes(kw));
            acts = acts.filter((a) => a.clean_summary.toLowerCase().includes(kw));
          }
          return clone({ companies: comps, contacts: cts, projects: prjs, activities: acts });
        },
        async getCompanyDetail(companyId) {
          const company = state.companies.find((c) => c.id === companyId);
          if (!company) return null;
          return clone({
            company,
            contacts: state.contacts.filter((c) => c.company_id === companyId),
            projects: state.projects.filter((p) => p.company_id === companyId),
            activities: state.activities.filter((a) => a.company_id === companyId),
            reminders: [],
          });
        },
        async createOrUpdateCompany(input) {
          const snap = snapshotCore();
          let row = input.id ? state.companies.find((c) => c.id === input.id) : null;
          if (row) {
            if (input.standardName) row.standard_name = input.standardName;
            if (input.notes !== undefined) row.notes = input.notes;
          } else {
            row = {
              id: genId(),
              standard_name: input.standardName || '新医药企业',
              aliases_json: JSON.stringify(input.aliases || []),
              domain_tags_json: JSON.stringify(input.domainTags || ['医药']),
              is_placeholder: 0,
              notes: input.notes || '',
              extra_json: '{}',
              created_at: new Date().toISOString(),
              poolTier: 'focus',
              campLabel: '自定义新增',
              parentGroup: '',
            };
            state.companies.unshift(row);
          }
          const opId = pushUndo(`保存药企：${row.standard_name}`, () => restoreCore(snap));
          return { opId, record: clone(row) };
        },
        async createOrUpdateContact(input) {
          const snap = snapshotCore();
          let row = input.id ? state.contacts.find((c) => c.id === input.id) : null;
          if (row) {
            if (input.name) row.name = input.name;
            if (input.department !== undefined) row.department = input.department;
            if (input.roleTitle !== undefined) row.role_title = input.roleTitle;
            if (input.importance) row.importance = input.importance;
            if (input.notes !== undefined) row.notes = input.notes;
          } else {
            row = {
              id: genId(),
              company_id: input.companyId || state.companies[0].id,
              name: input.name || '新联系人',
              department: input.department || '市场部',
              role_title: input.roleTitle || '经理',
              importance: input.importance || 'A',
              keep_warm_days: input.keepWarmDays || 14,
              last_contact_at: input.lastContactAt ?? TODAY,
              notes: input.notes || '',
              aliases_json: '[]',
              employment_status: '在职',
              needs_enrichment: 0,
              extra_json: '{}',
              created_at: new Date().toISOString(),
            };
            state.contacts.push(row);
          }
          const opId = pushUndo(`保存联系人：${row.name}`, () => restoreCore(snap));
          return { opId, record: clone(row) };
        },
        async createOrUpdateProject(input) {
          const snap = snapshotCore();
          let row = input.id ? state.projects.find((p) => p.id === input.id) : null;
          if (row) {
            if (input.projectName) row.project_name = input.projectName;
            if (input.stage) row.stage = input.stage;
            if (input.pool) row.pool = input.pool;
            if (input.nextStep !== undefined) row.next_step = input.nextStep;
            if (input.notes !== undefined) row.notes = input.notes;
          } else {
            const compId = input.companyId || state.companies[0].id;
            const ct = state.contacts.find((c) => c.company_id === compId) || state.contacts[0];
            row = {
              id: genId(),
              company_id: compId,
              primary_contact_id: input.primaryContactId || ct.id,
              project_name: input.projectName || '新医学合作项目',
              stage: input.stage || '初次接触',
              pool: input.pool || '售前推进',
              next_step: input.nextStep || '安排需求访谈',
              last_progress_at: TODAY,
              domain_tags_json: '["医药"]',
              demand_date: TODAY,
              bd_owner: '孙宇轩',
              domain: input.domain || '医学项目',
              product_name: input.productName || '',
              project_code: `PRJ-${genId()}`,
              est_amount: null,
              est_margin: null,
              win_prob: input.winProb ?? 50,
              est_close_month: '2027-02',
              blocker_owner: '',
              latest_substantive_summary: input.latestSubstantiveSummary || '',
              repeat_status_label: '新建',
              repeat_weeks: 0,
              notes: input.notes || '',
              extra_json: '{}',
              created_at: new Date().toISOString(),
            };
            state.projects.unshift(row);
          }
          const opId = pushUndo(`保存项目：${row.project_name}`, () => restoreCore(snap));
          return { opId, record: clone(row) };
        },
        async createOrUpdateActivity(input) {
          const snap = snapshotCore();
          const row = {
            id: genId(),
            company_id: input.companyId || state.companies[0].id,
            contact_id: input.contactId || state.contacts[0].id,
            project_id: input.projectId ?? null,
            raw_input: input.rawInput || input.cleanSummary || '',
            clean_summary: input.cleanSummary || input.rawInput || '',
            extracted_insights_json: '{}',
            source: 'desktop',
            activity_date: input.activityDate || TODAY,
            week_label: '2026-W50',
            is_folded_noise: 0,
            folded_weeks: 0,
            extra_json: '{}',
            created_at: new Date().toISOString(),
          };
          state.activities.unshift(row);
          const opId = pushUndo('新增跟进记录', () => restoreCore(snap));
          return { opId, record: clone(row) };
        },
        async quickCapture(input) {
          const raw = (input.rawText || '').trim();
          const hasExplicitComp = input.companyId || /演示机构 A|演示机构 B|启明|演示机构 D/.test(raw);
          if (raw.includes('演示联系人 A') && !hasExplicitComp) {
            const draftId = genId();
            const candidates = [
              { choice: 1, kind: "contact", label: "演示机构 A · 演示联系人 A · 演示项目 A", companyId: 90001, contactId: 91001, projectId: 92001 },
              { choice: 2, kind: "contact", label: "演示机构 B · 演示联系人 A · 演示项目 C", companyId: 90002, contactId: 91004, projectId: 92003 },
            ];
            state.pendingDrafts.unshift({ draftId, rawText: raw, candidates });
            return {
              status: 'needs_confirmation',
              opId: `op-${genId()}`,
              draftId,
              reason: 'ambiguous_contact',
              message: '检测到同名联系人「演示联系人 A」（演示机构 A vs 演示机构 B），请确认归属：',
              candidates,
            };
          }
          const snap = snapshotCore();
          const comp =
            (input.companyId && state.companies.find((c) => c.id === input.companyId)) ||
            state.companies.find((c) => raw.includes(c.standard_name)) ||
            state.companies[0];
          const ct =
            (input.contactId && state.contacts.find((c) => c.id === input.contactId)) ||
            state.contacts.find((c) => c.company_id === comp.id && raw.includes(c.name)) ||
            state.contacts.find((c) => c.company_id === comp.id) ||
            state.contacts[0];
          const pr = state.projects.find((p) => p.company_id === comp.id) || null;
          const act = {
            id: genId(),
            company_id: comp.id,
            contact_id: ct.id,
            project_id: pr ? pr.id : null,
            raw_input: raw,
            clean_summary: raw,
            extracted_insights_json: '{}',
            source: 'desktop',
            activity_date: TODAY,
            week_label: '2026-W50',
            is_folded_noise: 0,
            folded_weeks: 0,
            extra_json: '{}',
            created_at: new Date().toISOString(),
          };
          state.activities.unshift(act);
          ct.last_contact_at = TODAY;
          if (pr) pr.last_progress_at = TODAY;
          const opId = pushUndo(`快记入库：${comp.standard_name} · ${ct.name}`, () => restoreCore(snap));
          return { status: 'saved', opId, activity: clone(act), reminders: [] };
        },
        async pendingDrafts() { return clone(state.pendingDrafts); },
        async confirmDraft(draftId, choice) {
          const snap = snapshotCore();
          const idx = state.pendingDrafts.findIndex((d) => d.draftId === draftId);
          if (idx < 0) throw new Error('草稿不存在');
          const draft = state.pendingDrafts[idx];
          const picked = draft.candidates.find((c) => c.choice === choice) || draft.candidates[0];
          state.pendingDrafts.splice(idx, 1);
          const act = {
            id: genId(),
            company_id: picked.companyId || state.companies[0].id,
            contact_id: picked.contactId || state.contacts[0].id,
            project_id: picked.projectId || null,
            raw_input: draft.rawText,
            clean_summary: draft.rawText,
            extracted_insights_json: '{}',
            source: 'desktop',
            activity_date: TODAY,
            week_label: '2026-W50',
            is_folded_noise: 0,
            folded_weeks: 0,
            extra_json: '{}',
            created_at: new Date().toISOString(),
          };
          state.activities.unshift(act);
          const ct = state.contacts.find((c) => c.id === act.contact_id);
          if (ct) ct.last_contact_at = TODAY;
          const opId = pushUndo(`消歧确认入库：${picked.label}`, () => restoreCore(snap));
          return { status: 'saved', opId, activity: clone(act), reminders: [] };
        },
        async cancelDraft(draftId) {
          state.pendingDrafts = state.pendingDrafts.filter((d) => d.draftId !== draftId);
          return { opId: `op-${genId()}`, record: draftId };
        },
        async undo(opId) {
          const idx = opId ? state.undoStack.findIndex((u) => u.opId === opId) : 0;
          if (idx < 0 || !state.undoStack[idx]) {
            return { undone: false, opId: opId || '', summary: '暂无可撤销的变更' };
          }
          const entry = state.undoStack.splice(idx, 1)[0];
          entry.restoreFn();
          const opRow = state.ops.find((o) => o.opId === entry.opId);
          if (opRow) opRow.undone = true;
          return { undone: true, opId: entry.opId, summary: `已撤销：${entry.summary}` };
        },
        async recentOps() { return clone(state.ops.slice(0, 12)); },
        async pickAndPreviewSpreadsheet() { return null; },
        async commitSpreadsheetImport() { throw new Error('沙盒请使用「AI 万能导入 → 粘贴文本」体验导入审校'); },
        async exportTemplate() { return { fileName: '医商作战台_台账模板（沙盒模式未写入本地磁盘）.xlsx' }; },
        async exportLedger() { return { fileName: '医商作战台_脱敏台账导出（沙盒模式未写入本地磁盘）.xlsx' }; },
        async pickAndInspectLegacySqlite() { return null; },
        async importLegacySqlite() { throw new Error('沙盒模式暂不支持选择本地 SQLite 文件'); },
        async pickAndAnalyzeUniversalFile(options) {
          return api.crm.analyzeUniversalText({
            ...options,
            sourceLabel: '沙盒示例会议纪要.docx',
            text: "虚构演示：与演示机构 A 的演示联系人 A 交流演示项目。",
          });
        },
        async analyzeUniversalText(input) {
          const stages = [
            { stage: 'reading', message: '正在读取粘贴内容…', current: 1, total: 3 },
            { stage: 'extracting_text', message: '正在抽取药企、联系人与推进阶段…', current: 2, total: 3 },
            { stage: 'matching', message: '正在与当前 CRM 台账交叉核对防重复…', current: 3, total: 3 },
          ];
          for (const st of stages) {
            for (const l of universalProgressListeners) {
              l({ ...st, requestId: input.requestId, forceOffline: !!input.forceOffline });
            }
            await new Promise((r) => setTimeout(r, 140));
          }
          const token = `uni-${genId()}`;
          const text = (input.text || '').trim();
          const existingCompany = state.companies.find((c) => text.includes(c.standard_name));
          const items = [{
            id: 'demo-import-item', selected: true, kind: 'project_record',
            companyName: existingCompany?.standard_name || '演示机构 新', companyAliases: [],
            contactName: '演示联系人 新', department: '演示部门', roleTitle: '演示职务',
            importance: state.contacts[0].importance, projectName: '演示项目 新',
            stage: state.projects[0].stage, pool: state.projects[0].pool, productName: '演示产品 新',
            projectCode: 'DEMO-PROJECT-NEW', domain: '演示业务', bdOwner: '演示负责人',
            estAmount: null, estMargin: null, winProb: 50, estCloseMonth: TODAY.slice(0, 7),
            demandDate: TODAY, blockerOwner: '演示负责人', nextStep: '体验演示流程',
            activityDate: TODAY, activitySummary: text.slice(0, 120) || '虚构的演示记录',
            reminderTitle: '演示跟进提醒', reminderDueDate: TODAY, reminderDueTime: '09:00',
            notes: '新编虚构演示', sourceExcerpt: text.slice(0, 80), warnings: [],
            match: { status: existingCompany ? 'merge_existing' : 'new',
              companyMatch: existingCompany ? { id: existingCompany.id, standardName: existingCompany.standard_name } : undefined },
          }];
          state.universalTokens.set(token, items);
          return {
            importToken: token,
            fileName: input.sourceLabel || '粘贴文本（沙盒解析）',
            format: 'text',
            engine: 'offline_rules',
            warnings: ['当前运行在浏览器在线沙盒中，采用本地规则引擎演示抽取与人工审校流程。'],
            items: clone(items),
            counts: { total: 1, selected: 1, create: items[0].match.status === 'new' ? 1 : 0, merge: items[0].match.status === 'merge_existing' ? 1 : 0, review: 0 },
          };
        },
        async cancelUniversalAnalysis() {},
        onUniversalProgress(listener) {
          universalProgressListeners.add(listener);
          return () => universalProgressListeners.delete(listener);
        },
        async recheckUniversalItems(importToken, items) {
          const checked = items.map((it) => {
            const matchComp = state.companies.find((c) => c.standard_name === it.companyName);
            return {
              ...it,
              match: matchComp
                ? { status: 'merge_existing', companyMatch: { id: matchComp.id, standardName: matchComp.standard_name } }
                : { status: 'new' },
            };
          });
          return {
            items: clone(checked),
            counts: {
              total: checked.length,
              selected: checked.filter((i) => i.selected).length,
              create: checked.filter((i) => i.selected && i.match.status === 'new').length,
              merge: checked.filter((i) => i.selected && i.match.status === 'merge_existing').length,
              review: 0,
            },
          };
        },
        async commitUniversalImport(importToken, items) {
          const snap = snapshotCore();
          const chosen = items.filter((i) => i.selected);
          let createdCompanies = 0;
          let createdContacts = 0;
          let createdProjects = 0;
          for (const it of chosen) {
            let comp = state.companies.find((c) => c.standard_name === it.companyName);
            if (!comp) {
              comp = {
                id: genId(),
                standard_name: it.companyName,
                aliases_json: '[]',
                domain_tags_json: JSON.stringify([it.domain || '医药']),
                is_placeholder: 0,
                notes: it.notes || '',
                extra_json: '{}',
                created_at: new Date().toISOString(),
                poolTier: 'focus',
                campLabel: '万能导入新增',
                parentGroup: '',
              };
              state.companies.unshift(comp);
              createdCompanies++;
            }
            let ct = state.contacts.find((c) => c.company_id === comp.id && c.name === it.contactName);
            if (!ct && it.contactName) {
              ct = {
                id: genId(),
                company_id: comp.id,
                name: it.contactName,
                department: it.department || '医学部',
                role_title: it.roleTitle || '负责人',
                importance: it.importance || 'A',
                keep_warm_days: 14,
                last_contact_at: TODAY,
                notes: '',
                aliases_json: '[]',
                employment_status: '在职',
                needs_enrichment: 0,
                extra_json: '{}',
                created_at: new Date().toISOString(),
              };
              state.contacts.push(ct);
              createdContacts++;
            }
            if (it.projectName) {
              state.projects.unshift({
                id: genId(),
                company_id: comp.id,
                primary_contact_id: ct ? ct.id : state.contacts[0].id,
                project_name: it.projectName,
                stage: it.stage || '需求明确/准备方案',
                pool: it.pool || '售前推进',
                next_step: it.nextStep || '',
                last_progress_at: TODAY,
                domain_tags_json: JSON.stringify([it.domain || '医药']),
                demand_date: TODAY,
                bd_owner: it.bdOwner || '孙宇轩',
                domain: it.domain || '医药',
                product_name: it.productName || '',
                project_code: `UNI-${genId()}`,
                est_amount: null,
                est_margin: null,
                win_prob: it.winProb ?? 60,
                est_close_month: it.estCloseMonth || '2027-02',
                blocker_owner: '',
                latest_substantive_summary: it.activitySummary || '',
                repeat_status_label: '新导入',
                repeat_weeks: 0,
                notes: it.notes || '',
                extra_json: '{}',
                created_at: new Date().toISOString(),
              });
              createdProjects++;
            }
          }
          const opId = pushUndo(`AI 万能导入（${chosen.length} 条）`, () => restoreCore(snap));
          return {
            opId,
            summary: `已审校入库 ${chosen.length} 条记录（可随时点击撤销）`,
            imported: chosen.length,
            companiesCreated: createdCompanies,
            contactsCreated: createdContacts,
            projectsCreated: createdProjects,
            activitiesCreated: 0,
            remindersCreated: 0,
          };
        },
      },

      today: {
        async list() { return filterToday(); },
        async applyReminderAction(reminderId, action) {
          const snap = snapshotCore();
          const rem = state.reminders.find((r) => r.id === reminderId);
          if (!rem) throw new Error('提醒不存在');
          if (action === 'done' || action === 'contacted') {
            rem.status = 'done';
            rem.bucket = 'done';
          } else if (action === 'snooze') {
            rem.status = 'snoozed';
            rem.bucket = 'snoozed';
            rem.snoozedUntil = '2026-12-11';
          }
          const opId = pushUndo(`更新提醒状态：${rem.title}`, () => restoreCore(snap));
          return { opId, reminder: clone(rem) };
        },
        async copyReminderScript(reminderId) {
          const rem = state.reminders.find((r) => r.id === reminderId);
          if (rem) await copyToClipboard(rem.suggestedScript);
        },
        async previewMilestoneDate(text) {
          const raw = (text || '').trim();
          const matched = raw.match(/(\d{4}-\d{2}-\d{2})/);
          return {
            rawText: raw,
            dueDate: matched ? matched[1] : '2026-12-16',
            dueTime: raw.includes('下午') || raw.includes('3点') || raw.includes('三点') ? '15:00' : '10:00',
            confidence: 'high',
            label: matched ? matched[1] : '2026-12-16 15:00（沙盒语义解析）',
          };
        },
        async createMilestone(input) {
          const snap = snapshotCore();
          const comp = state.companies.find((c) => c.id === input.companyId) || state.companies[0];
          const ct = state.contacts.find((c) => c.id === input.contactId) || state.contacts[0];
          const pr = state.projects.find((p) => p.id === input.projectId) || null;
          const row = {
            id: `rem-ms-${genId()}`,
            reminderType: 'project_milestone',
            companyId: comp.id,
            companyName: comp.standard_name,
            contactId: ct.id,
            contactName: ct.name,
            department: ct.department,
            roleTitle: ct.role_title,
            importance: ct.importance,
            projectId: pr ? pr.id : null,
            projectName: pr ? pr.project_name : null,
            title: input.title || '新建约定里程碑',
            dueDate: input.dueDate || TODAY,
            dueTime: input.dueTime || '15:00',
            status: 'pending',
            bucket: (input.dueDate || TODAY) <= TODAY ? 'today' : 'upcoming',
            suggestedAction: input.suggestedAction || '按约定推进并记录结果。',
            suggestedScript: input.suggestedScript || `${ct.name}您好，按约定跟进「${input.title || '项目事项'}」，方便沟通下最新进展吗？`,
            sourceActivityId: null,
            snoozedUntil: null,
            cycleAnchor: TODAY,
            daysSince: 0,
          };
          state.reminders.unshift(row);
          const opId = pushUndo(`新增约定：${row.title}`, () => restoreCore(snap));
          return { opId, record: clone(row) };
        },
        async createTask(title) {
          const snap = snapshotCore();
          const row = { id: genId(), title, completed: 0, completed_at: null, created_at: new Date().toISOString() };
          state.tasks.unshift(row);
          const opId = pushUndo(`新增待办：${title}`, () => restoreCore(snap));
          return { opId, record: clone(row) };
        },
        async toggleTask(id) {
          const snap = snapshotCore();
          const t = state.tasks.find((x) => x.id === id);
          if (!t) throw new Error('任务不存在');
          t.completed = t.completed ? 0 : 1;
          t.completed_at = t.completed ? new Date().toISOString() : null;
          const opId = pushUndo(`切换待办：${t.title}`, () => restoreCore(snap));
          return { opId, record: clone(t) };
        },
        async deleteTask(id) {
          const snap = snapshotCore();
          state.tasks = state.tasks.filter((x) => x.id !== id);
          const opId = pushUndo('删除今日待办', () => restoreCore(snap));
          return { opId, record: id };
        },
      },
    };

    return api;
  }

  window.medSales = buildDemoApi();
  window.__resetMedSalesSandbox = () => {
    window.location.reload();
  };
})();
