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

  // ===== 添加规则（插入到最前面） =====
  config.rules.unshift("RULE-SET,Microsoft,Default Proxy");
  config.rules.unshift("RULE-SET,Google,Default Proxy");
  config.rules.unshift("RULE-SET,Gemini,Default Proxy");
  config.rules.unshift("RULE-SET,OpenAI,Default Proxy");
  config.rules.unshift("RULE-SET,Grok,Default Proxy");
  config.rules.unshift("RULE-SET,Copilot,Default Proxy");
  config.rules.unshift("RULE-SET,Media,Default Proxy");
  config.rules.unshift("RULE-SET,Twitter,Default Proxy");
  config.rules.unshift("RULE-SET,Reject,REJECT");
  config.rules.unshift("RULE-SET,Direct,DIRECT");
  config.rules.unshift("RULE-SET,ChinaMedia,DIRECT");
  config.rules.unshift("RULE-SET,Video,DIRECT");
  config.rules.unshift("DOMAIN-SUFFIX,exp-tas.com,REJECT");
  config.rules.unshift("DOMAIN-SUFFIX,events.data.microsoft.com,REJECT");
  config.rules.unshift("DOMAIN-SUFFIX,delivery.mp.microsoft.com,DIRECT");
  config.rules.unshift("DOMAIN-SUFFIX,bing.com,Default Proxy");
  config.rules.unshift("DOMAIN-KEYWORD,openrouter,Default Proxy");
  config.rules.unshift("DOMAIN-SUFFIX,openrouter.ai,Default Proxy");
  config.rules.unshift("DOMAIN-KEYWORD,huggingface,Default Proxy");
  config.rules.unshift("DOMAIN-SUFFIX,zenmux.ai,Default Proxy");

  return config;
}