/* Metadados dos domínios do exame CompTIA Linux+ XK0-006 (V8).
   Fonte: CompTIA Linux+ Certification Exam Objectives, versão 4.0. */
window.XK = window.XK || {};
XK.exam = {
  code: "XK0-006",
  maxQuestions: 90,
  minutes: 90,
  passScore: 720,
  minScore: 100,
  maxScore: 900
};
XK.domains = [
  {
    id: 1, slug: "dominio-1.html", title: "System Management", pt: "Gerenciamento do sistema", weight: 23,
    blurb: "Boot, FHS, hardware e módulos do kernel, storage e LVM, rede, shell, backup e virtualização.",
    objectives: [
      ["1.1", "Explicar conceitos básicos do Linux (boot, FHS, arquiteturas, distribuições, GUI, licenças)"],
      ["1.2", "Resumir conceitos e ferramentas de gerenciamento de dispositivos"],
      ["1.3", "Gerenciar storage (LVM, partições, filesystems, RAID, montagens)"],
      ["1.4", "Gerenciar serviços e configurações de rede"],
      ["1.5", "Usar operações comuns do shell"],
      ["1.6", "Fazer backup e restauração"],
      ["1.7", "Resumir virtualização no Linux"]
    ]
  },
  {
    id: 2, slug: "dominio-2.html", title: "Services and User Management", pt: "Serviços e usuários", weight: 20,
    blurb: "Arquivos e diretórios, contas locais, processos e agendamento, software, systemd e containers.",
    objectives: [
      ["2.1", "Gerenciar arquivos e diretórios"],
      ["2.2", "Gerenciar contas locais"],
      ["2.3", "Gerenciar processos e jobs"],
      ["2.4", "Configurar e gerenciar software"],
      ["2.5", "Gerenciar o Linux com systemd"],
      ["2.6", "Gerenciar aplicações em containers"]
    ]
  },
  {
    id: 3, slug: "dominio-3.html", title: "Security", pt: "Segurança", weight: 18,
    blurb: "Autenticação e logs, firewalls, hardening, SELinux, contas, criptografia e compliance.",
    objectives: [
      ["3.1", "Resumir autorização, autenticação e auditoria"],
      ["3.2", "Configurar firewalls"],
      ["3.3", "Aplicar hardening do sistema operacional"],
      ["3.4", "Explicar hardening de contas e boas práticas"],
      ["3.5", "Explicar conceitos de criptografia"],
      ["3.6", "Explicar compliance e auditoria"]
    ]
  },
  {
    id: 4, slug: "dominio-4.html", title: "Automation, Orchestration, and Scripting", pt: "Automação, orquestração e scripts", weight: 17,
    blurb: "Ansible, Puppet, OpenTofu, Kubernetes, scripts Bash, Python, Git e uso responsável de IA.",
    objectives: [
      ["4.1", "Resumir automação e orquestração"],
      ["4.2", "Automatizar tarefas com shell script"],
      ["4.3", "Resumir o básico de Python para administração"],
      ["4.4", "Usar controle de versão com Git"],
      ["4.5", "Resumir boas práticas e uso responsável de IA"]
    ]
  },
  {
    id: 5, slug: "dominio-5.html", title: "Troubleshooting", pt: "Solução de problemas", weight: 22,
    blurb: "Monitoramento, problemas de hardware, storage e SO, rede, segurança e desempenho.",
    objectives: [
      ["5.1", "Resumir conceitos e configurações de monitoramento"],
      ["5.2", "Resolver problemas de hardware, storage e SO"],
      ["5.3", "Resolver problemas de rede"],
      ["5.4", "Resolver problemas de segurança"],
      ["5.5", "Resolver problemas de desempenho"]
    ]
  }
];
XK.explainers = [
  { href: "explicacoes/boot.html", tag: "1.1 · Boot", title: "A loja abrindo de manhã", text: "O boot em 6 passos, animado, com terminal simulado e modo PXE." },
  { href: "explicacoes/fhs.html", tag: "1.1 · FHS", title: "A casa do Linux", text: "Cada diretório é um cômodo. Inclui o jogo Onde guardar?" },
  { href: "explicacoes/arquiteturas.html", tag: "1.1 · Arquiteturas", title: "Os idiomas da CPU", text: "x86, x86_64, AArch64 e RISC-V, com o simulador Vai rodar?" }
];
XK.content = XK.content || {};
