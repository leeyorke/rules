function main(config) {
  // ===== 添加 rule-providers =====
  if (!config['rule-providers']) {
    config['rule-providers'] = {};
  }

  config['rule-providers']['Copilot'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/copilot.list",
    path: "./ruleset/copilot.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Media'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/Inter-media.list",
    path: "./ruleset/Inter-media.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['OpenAI'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/openai.list",
    path: "./ruleset/openai.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Google'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/google.list",
    path: "./ruleset/google.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Gemini'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/gemini.list",
    path: "./ruleset/gemini.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Microsoft'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/microsoft.list",
    path: "./ruleset/microsoft.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Video'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/video.list",
    path: "./ruleset/video.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Twitter'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/twitter.list",
    path: "./ruleset/twitter.list",
    behavior: "classical",
    interval: 86400,
    format: "text",
    type: "http",
  };

  config['rule-providers']['Grok'] = {
    url: "https://raw.githubusercontent.com/leeyorke/rules/refs/heads/main/rulesets/grok.list",
    path: "./ruleset/grok.list",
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

  // RULE-SET 规则集规则
  config.rules.unshift(
    "RULE-SET,Video,DIRECT",
    "RULE-SET,ChinaMedia,DIRECT",
    "RULE-SET,Direct,DIRECT",
    "RULE-SET,Reject,REJECT",
    "RULE-SET,Twitter,Default Proxy",
    "RULE-SET,Media,Default Proxy",
    "RULE-SET,Copilot,Default Proxy",
    "RULE-SET,Grok,Default Proxy",
    "RULE-SET,OpenAI,Default Proxy",
    "RULE-SET,Gemini,Default Proxy",
    "RULE-SET,Google,Default Proxy",
    "RULE-SET,Microsoft,Default Proxy",
  );

  // 普通规则（域名 / 关键词等），插到最前面，优先级高于 RULE-SET
  config.rules.unshift(
    "DOMAIN-SUFFIX,zenmux.ai,Default Proxy",
    "DOMAIN-KEYWORD,huggingface,Default Proxy",
    "DOMAIN-SUFFIX,openrouter.ai,Default Proxy",
    "DOMAIN-KEYWORD,openrouter,Default Proxy",
    "DOMAIN-SUFFIX,bing.com,Default Proxy",
    "DOMAIN-SUFFIX,delivery.mp.microsoft.com,DIRECT",
    "DOMAIN-SUFFIX,events.data.microsoft.com,REJECT",
    "DOMAIN-SUFFIX,exp-tas.com,REJECT",
  );

  return config;
}