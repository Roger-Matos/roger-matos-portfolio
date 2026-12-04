(function () {
  let index = 0;
  function translated(pt, en) {
    const key = `roger.project.${++index}`;
    window.I18N_EN[key] = en;
    return `<span data-i18n="${key}">${pt}</span>`;
  }
  function scene(command, rows) {
    return () => `<p class="term__cmd"><span class="ok">$</span> ${command}</p>` + rows.map((row, i) => `<p class="pl" data-at="${500 + i * 700}"><span class="ok">✓</span> ${row}</p>`).join('');
  }
  window.PROJECTS = [
    {
      cat: 'dashboard',
      featured: true,
      title: 'Deskfy · Dashboard QA',
      origin: translated('Deskfy · ferramenta interna · em destaque', 'Deskfy · internal tool · featured'),
      desc: translated('Desenvolvi individualmente, do zero ao deploy na AWS, uma ferramenta interna de indicadores de QA para a Deskfy, onde atuo como Analista de Qualidade. Conectei registros do Linear, classificação assistida por IA, revisão humana e resultados do Allure em um dashboard para apoiar a análise de qualidade e a priorização de melhorias nos testes.', 'I independently built an internal QA metrics tool for Deskfy, where I work as a QA Analyst, from scratch through AWS deployment. I connected Linear records, AI-assisted classification, human review and Allure results in a dashboard supporting quality analysis and test improvement prioritization.'),
      tags: ['Next.js', 'Linear', 'Allure', 'AWS Amplify', 'S3'],
      accessNote: translated('Ferramenta de uso interno da Deskfy. Código e acesso restritos.', 'Internal Deskfy tool. Restricted code and access.'),
      loop: 7000,
      scene: scene('dashboard QA', ['Linear · coleta de evidências', 'IA · classificação + revisão humana', 'Allure · resultados de automação', 'Next.js · AWS Amplify'])
    },
    {
      cat: 'mobile',
      categories: ['mobile', 'api'],
      title: 'Mobile QA Portfolio · Android',
      origin: translated('Portfólio APP', 'Mobile portfolio'),
      desc: translated('Suíte E2E para o Gotify no Android com Appium, WebdriverIO e TypeScript. Dados isolados por cenário via API, validação pela UI nativa e confirmação da persistência no backend. Cobre entrega em tempo real, filtros, exclusão e isolamento entre contas, com quality gate no GitHub Actions e relatórios Allure.', 'End-to-end suite for Gotify on Android using Appium, WebdriverIO and TypeScript. Isolated test data via API, native UI validation and backend persistence checks. Covers real-time delivery, filters, deletion and account isolation, with a GitHub Actions quality gate and Allure reports.'),
      tags: ['Appium', 'WebdriverIO', 'TypeScript', 'Android', 'Allure'],
      url: 'https://github.com/Roger-Matos/mobile-qa-portfolio',
      label: 'github.com/Roger-Matos/mobile-qa-portfolio',
      reportUrl: 'https://roger-matos.github.io/mobile-qa-portfolio/',
      loop: 7000,
      scene: scene('npm test · Android', [
        translated('API · dados isolados por cenário', 'API · isolated data per scenario'),
        translated('UI nativa · entrega, filtros e exclusão', 'Native UI · delivery, filters and deletion'),
        translated('Backend · persistência e isolamento', 'Backend · persistence and isolation'),
        'GitHub Actions · Allure'
      ])
    },
    {
      cat: 'api',
      categories: ['web', 'api'],
      title: 'Playwright · Quality Engineering',
      origin: translated('Projeto de portfólio', 'Portfolio project'),
      desc: translated('30 cenários automatizados: 16 Web, 11 de API e 3 de acessibilidade. Page Objects, fixtures, autenticação e autorização, contratos com Zod e axe-core. Execução em Chromium, Firefox e WebKit, integrada ao GitHub Actions e Allure.', '30 automated scenarios: 16 Web, 11 API and 3 accessibility. Page Objects, fixtures, authentication and authorization, Zod contracts and axe-core. Chromium, Firefox and WebKit execution with GitHub Actions and Allure.'),
      tags: ['Playwright', 'TypeScript', 'Zod', 'axe-core', 'Docker'],
      url: 'https://github.com/Roger-Matos/playwright-quality-engineering-portfolio',
      label: 'github.com/Roger-Matos/playwright-quality-engineering-portfolio',
      loop: 7000,
      scene: scene('npx playwright test', ['Web · 16 cenários', 'API · 11 cenários', 'Acessibilidade · 3 cenários', 'Chromium · Firefox · WebKit'])
    },
    {
      cat: 'web',
      title: 'SauceDemo · Cypress E2E',
      origin: translated('Projeto de portfólio', 'Portfolio project'),
      desc: translated('Automação da jornada de compra, do login ao checkout, organizada por fluxos de negócio. Comandos reutilizáveis por domínio, cenários BDD/Gherkin, regressão cross-browser e integração com GitHub Actions.', 'Purchase journey automation from login to checkout, organized by business flow. Reusable domain commands, BDD/Gherkin scenarios, cross-browser regression and GitHub Actions integration.'),
      tags: ['Cypress', 'JavaScript', 'GitHub Actions', 'BDD'],
      url: 'https://github.com/Roger-Matos/qa-cypress-saucedemo-e2e',
      label: 'github.com/Roger-Matos/qa-cypress-saucedemo-e2e',
      loop: 6500,
      scene: scene('npx cypress run', ['Login', 'Catálogo', 'Carrinho', 'Checkout'])
    }
  ];
})();
