function main(config) {
  // ===== 添加 rule-providers =====
  if (!config['rule-providers']) {
    config['rule-providers'] = {};
  }

  config['rule-providers']['BilibiliHMT'] = {
    url: "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/BilibiliHMT.list",
    path: "./ruleset/BilibiliHMT.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Bilibili'] = {
    url: "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Bilibili.list",
    path: "./ruleset/Bilibili.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['ChinaMedia'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/china-media.list",
    path: "./ruleset/china-media.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['ChinaDomain'] = {
    url: "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaDomain.list",
    path: "./ruleset/ChinaDomain.list",
    behavior: "domain",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['ChinaCompanyIp'] = {
    url: "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaCompanyIp.list",
    path: "./ruleset/ChinaCompanyIp.list",
    behavior: "ipcidr",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Direct'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/direct.list",
    path: "./ruleset/Direct.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Reject'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/reject.list",
    path: "./ruleset/Reject.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  // ===== 添加规则（非 RULE-SET 规则插到 RULE-SET 规则上面） =====
  if (!Array.isArray(config.rules)) {
    config.rules = [];
  }

  // IP 类规则（GEOIP / IP-CIDR 等），保持在 RULE-SET 之后
  config.rules.unshift(
    "GEOIP,CN,DIRECT",
  );

  // RULE-SET 规则集规则
  config.rules.unshift(
    "RULE-SET,Direct,DIRECT",
    "RULE-SET,Reject,REJECT",
    "RULE-SET,ChinaMedia,DIRECT",
    "RULE-SET,ChinaDomain,DIRECT",
    "RULE-SET,ChinaCompanyIp,DIRECT",
  );

  // 普通规则（域名 / 关键词等），插到最前面，优先级高于 RULE-SET
  config.rules.unshift(
    "DOMAIN-SUFFIX,msftconnecttest.com,DIRECT",
    "DOMAIN-SUFFIX,msftncsi.com,DIRECT",
    "DOMAIN,www.msftconnecttest.com,DIRECT",
    "DOMAIN,dns.msftncsi.com,DIRECT",
  );

  return config;
}