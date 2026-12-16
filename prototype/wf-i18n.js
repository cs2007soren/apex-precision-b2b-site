(function () {
  "use strict";

  const WF_ZH = {
    "wf.banner": "任务一交付物：HTML 黑白低保真线框原型（可交互验收）",
    "wf.toFinal": "切换到正式英文官网 →",
    "wf.nav.home": "原型首页",
    "wf.nav.products": "产品筛选页",
    "wf.nav.detail": "参数与 PDF 详情",
    "wf.nav.rfq": "发起技术询盘 (RFQ)",

    "wf.idx.flow": "<strong>核心用户流程 第 1/4 步：</strong> 首页认知 → <a href=\"products.html\">第 2 步：筛选产品</a> → <a href=\"product-detail.html\">第 3 步：核对参数并下载 PDF</a> → <a href=\"rfq.html\">第 4 步：提交技术询盘</a>",
    "wf.idx.h1": "[H1 主标题] 面向全球 OEM 的定制精密 CNC 加工",
    "wf.idx.p": "[副标题] 公差低至 +/-0.005mm。7-12 个工作日实现快速打样与出口批量交付。",
    "wf.idx.cta1": "浏览与筛选产品 →",
    "wf.idx.cta2": "直接发起技术询盘",
    "wf.idx.heroPh": "[首屏视觉占位区：16:9]<br />5 轴联动 CNC 加工中心与精密金属零件",
    "wf.idx.kpiTitle": "[核心指标 / 信任背书栏]",
    "wf.idx.k1": "精密加工公差",
    "wf.idx.k2": "快速出口交期",
    "wf.idx.k3": "最小起订量",
    "wf.idx.k4": "CMM 首件检验报告",
    "wf.idx.catTitle": "[核心加工产品分类区块]",
    "wf.idx.c1.h": "5 轴航空零件",
    "wf.idx.c2.h": "医疗与精密车削",
    "wf.idx.c3.h": "新能源与液压零件",
    "wf.idx.filterCat": "筛选此分类 →",
    "wf.idx.ctaBoxTitle": "[底部询盘转化 CTA 区块]",
    "wf.idx.ctaBoxP": "需要 24 小时内获得 DFM 评估与工程报价？",
    "wf.idx.ctaBoxBtn": "上传规格并获取报价 →",

    "wf.prd.flow": "<strong>核心用户流程 第 2/4 步：</strong> <a href=\"index.html\">首页</a> → <strong>多维属性产品筛选</strong> → <a href=\"product-detail.html\">第 3 步：参数详情</a> → <a href=\"rfq.html\">第 4 步：技术询盘</a>",
    "wf.prd.panelTitle": "[筛选控制面板 - 可真实交互演示]",
    "wf.prd.l1": "加工工艺",
    "wf.prd.l2": "材料牌号",
    "wf.prd.l3": "公差精度",
    "wf.prd.l4": "SKU / 关键词",
    "wf.prd.resTitle": "[筛选结果列表]",

    "wf.det.flow": "<strong>核心用户流程 第 3/4 步：</strong> <a href=\"index.html\">首页</a> → <a href=\"products.html\">产品筛选</a> → <strong>核对工程规格与下载 PDF</strong> → <a href=\"rfq.html\">第 4 步：技术询盘</a>",
    "wf.det.imgPh": "[产品图 / CAD 蓝图展示占位区]<br/>主图 + 缩略图切换",
    "wf.det.desc": "[技术摘要] 采用航空级实心铝坯加工的多轴结构支架，执行 100% CMM 全检。",
    "wf.det.th1": "规格参数",
    "wf.det.th2": "工程数值",
    "wf.det.r1": "材料牌号",
    "wf.det.r2": "可达公差",
    "wf.det.r3": "表面处理",
    "wf.det.r4": "最小起订量 (MOQ)",
    "wf.det.r5": "标准交期",
    "wf.det.rfq": "针对此零件发起询盘 →",
    "wf.det.pdf": "[PDF] 下载技术规格书",
    "wf.det.tabsTitle": "[技术文档与质量验证模块]",
    "wf.det.t1": "1. CAD 与图纸格式",
    "wf.det.t2": "2. 质量检验体系",
    "wf.det.t3": "3. 出口防护包装",

    "wf.rfq.flow": "<strong>核心用户流程 第 4/4 步：</strong> <a href=\"index.html\">首页</a> → <a href=\"products.html\">产品筛选</a> → <a href=\"product-detail.html\">参数详情</a> → <strong>提交技术询盘与回执确认</strong>",
    "wf.rfq.title": "[技术询盘 (RFQ) 提交表单]",
    "wf.rfq.l1": "参考零件 / SKU",
    "wf.rfq.l2": "目标材料",
    "wf.rfq.l3": "采购数量 (5件起)",
    "wf.rfq.l4": "企业邮箱 *",
    "wf.rfq.l5": "公差 / 表面处理 / CAD 图纸说明",
    "wf.rfq.submit": "提交技术询盘 →",
    "wf.rfq.outTitle": "[流程输出 / 工程回执确认]",
    "wf.rfq.wait": "<strong>等待表单提交...</strong>",
    "wf.rfq.waitSub": "请在左侧填写线框表单并点击提交，验证询盘闭环结束态。",
    "wf.rfq.chkTitle": "[原型流程核对清单]"
  };

  window.WF_I18N = {
    getLang: function () {
      try {
        return localStorage.getItem("apex_lang") === "zh" ? "zh" : "en";
      } catch (e) {
        return "en";
      }
    },
    setLang: function (lang) {
      const target = lang === "zh" ? "zh" : "en";
      try {
        localStorage.setItem("apex_lang", target);
      } catch (e) {
        // ignore
      }
      this.apply(target);
    },
    apply: function (lang) {
      const target = lang || this.getLang();
      document.querySelectorAll("[data-wf-btn]").forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-wf-btn") === target);
      });
      document.querySelectorAll("[data-wf-i18n]").forEach(function (el) {
        if (!el.dataset.wfOrig) el.dataset.wfOrig = el.innerHTML;
        const k = el.getAttribute("data-wf-i18n");
        el.innerHTML = target === "zh" && WF_ZH[k] ? WF_ZH[k] : el.dataset.wfOrig;
      });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-wf-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.WF_I18N.setLang(btn.getAttribute("data-wf-btn"));
      });
    });
    window.WF_I18N.apply(window.WF_I18N.getLang());
  });
})();
