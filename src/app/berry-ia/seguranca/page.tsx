import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Segurança & IA — Berry.IA",
  description:
    "Como a Berry.IA usa inteligência artificial com segurança e transparência: provedores, dados, criptografia e conformidade com a LGPD.",
};

const providers = [
  {
    name: "Google Gemini",
    use: "Assistente principal de conversa, leitura de imagens, geração de projetos, pesquisa de mercado e automações em tempo real.",
    models: "Gemini Flash + Gemini Pro",
  },
  {
    name: "OpenAI",
    use: "Geração de processos, instruções de trabalho, planejamento estratégico, análise de currículos, PDI, transcrição e síntese de voz.",
    models: "GPT-4o · GPT-4.1 · Whisper",
  },
  {
    name: "Perplexity",
    use: "Inteligência de mercado com busca em tempo real na internet, para mapear tendências, concorrentes e oportunidades do seu setor.",
    models: "Sonar Pro",
  },
];

const strategicData = [
  "Missão, visão e valores",
  "Análise SWOT",
  "Balanced Scorecard (BSC)",
  "Objetivos estratégicos",
  "Política de qualidade",
];

const operationalData = [
  "Tarefas e projetos ativos",
  "Indicadores e metas",
  "Riscos e problemas em aberto",
  "Membros da equipe e departamentos",
  "Processos documentados",
  "Reuniões e atas",
  "Leads do CRM",
  "Vagas de recrutamento",
];

const evolutionItems = [
  {
    title: "Com processos documentados",
    text: "A IA sugere checklists alinhados com os seus procedimentos reais.",
  },
  {
    title: "Com histórico de indicadores",
    text: "A IA reconhece tendências e aponta ações corretivas.",
  },
  {
    title: "Com SWOT e objetivos cadastrados",
    text: "A IA avalia o alinhamento estratégico de cada recomendação.",
  },
  {
    title: "Com histórico de problemas resolvidos",
    text: "A IA identifica padrões e antecipa recomendações preventivas.",
  },
];

const guarantees = [
  {
    title: "Sem treinamento com seus dados",
    text: "Os provedores utilizados possuem contratos corporativos que proíbem o uso de dados de clientes para treinar seus modelos.",
  },
  {
    title: "Sem venda nem compartilhamento",
    text: "A Berry.IA não vende nem compartilha dados além dos provedores estritamente necessários para o funcionamento da plataforma.",
  },
  {
    title: "Criptografia em trânsito",
    text: "Todos os dados trafegam com TLS 1.3 obrigatoriamente, sem exceção.",
  },
];

const securityLayers = [
  {
    title: "Criptografia em repouso",
    text: "Todos os dados armazenados são criptografados com AES-256.",
  },
  {
    title: "Criptografia em trânsito",
    text: "Toda comunicação usa TLS 1.3 obrigatoriamente.",
  },
  {
    title: "Isolamento por empresa",
    text: "Cada organização opera em ambiente isolado via Row Level Security (RLS). Nenhuma empresa acessa dados de outra.",
  },
  {
    title: "Controle de acesso granular",
    text: "RBAC com múltiplos níveis hierárquicos e suporte a autenticação multifator (MFA).",
  },
  {
    title: "Infraestrutura certificada",
    text: "Hospedagem em nuvem com certificações SOC 2 Tipo II e ISO 27001.",
  },
  {
    title: "Auditoria contínua",
    text: "Todas as operações administrativas ficam registradas em log de auditoria rastreável.",
  },
];

const lgpdRights = [
  "Acesso aos seus dados pessoais",
  "Correção de dados incompletos ou desatualizados",
  "Exclusão dos seus dados",
  "Revogação de consentimento a qualquer momento",
  "Portabilidade dos dados",
];

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-berry-orange">
      {n} — {label}
    </p>
  );
}

export default function SegurancaIAPage() {
  return (
    <main className="flex-1">
      <section className="bg-gradient-to-b from-[#fff8f2] to-white">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <Image
            src="/logos/berry-ia-logo.png"
            alt="Berry.IA"
            width={220}
            height={64}
            className="mx-auto h-10 w-auto object-contain"
          />
          <h1 className="mt-8 text-4xl font-bold tracking-tight text-berry-purple sm:text-5xl">
            Sua empresa na era da IA — com{" "}
            <span className="berry-gradient-text">segurança e transparência</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-berry-purple/70">
            Adotar inteligência artificial levanta dúvidas legítimas. Aqui
            respondemos: quais IAs a Berry.IA usa, o que fazemos com os seus
            dados e como sua informação está protegida em cada etapa.
          </p>
        </div>
      </section>

      {/* 01 — Provedores */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <SectionLabel n="01" label="Provedores" />
        <h2 className="mt-2 text-3xl font-bold text-berry-purple">
          As IAs por trás da Berry.IA
        </h2>
        <p className="mt-4 max-w-2xl text-berry-purple/70">
          A Berry.IA combina modelos de três provedores líderes globais, cada
          um acionado automaticamente conforme a tarefa — você não precisa
          escolher nem configurar nada.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {providers.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-black/5 p-6 shadow-sm"
            >
              <h3 className="font-semibold text-berry-purple">{p.name}</h3>
              <p className="mt-2 text-sm text-berry-purple/70">{p.use}</p>
              <p className="mt-4 text-xs font-medium text-berry-orange">
                Modelos: {p.models}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Contexto */}
      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <SectionLabel n="02" label="Contexto" />
          <h2 className="mt-2 text-3xl font-bold text-berry-purple">
            A IA fala sobre a sua empresa, não sobre empresas genéricas
          </h2>
          <p className="mt-4 max-w-2xl text-berry-purple/70">
            A plataforma monta automaticamente um contexto com os dados reais
            da sua organização já cadastrados nela.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-berry-purple">
                Dados estratégicos
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-berry-purple/70">
                {strategicData.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-berry-orange">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-berry-purple">
                Dados operacionais
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-berry-purple/70">
                {operationalData.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-berry-orange">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-sm text-berry-purple/60">
            Quanto mais completa a plataforma, mais precisa é a resposta da
            IA. Ela não inventa — analisa o que você construiu.
          </p>
        </div>
      </section>

      {/* 03 — Evolução */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <SectionLabel n="03" label="Evolução" />
        <h2 className="mt-2 text-3xl font-bold text-berry-purple">
          Suas recomendações evoluem conforme sua empresa cresce
        </h2>
        <p className="mt-4 max-w-2xl text-berry-purple/70">
          O modelo de IA em si não é treinado com os seus dados — o modelo
          base permanece o mesmo. O que evolui é o contexto disponível para
          ele.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {evolutionItems.map((item) => (
            <div key={item.title} className="rounded-2xl border border-black/5 p-6">
              <h3 className="font-semibold text-berry-purple">{item.title}</h3>
              <p className="mt-2 text-sm text-berry-purple/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — Transparência */}
      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <SectionLabel n="04" label="Transparência" />
          <h2 className="mt-2 text-3xl font-bold text-berry-purple">
            Transparência total sobre o fluxo de dados
          </h2>
          <p className="mt-4 max-w-2xl text-berry-purple/70">
            Sim — para que a IA responda sobre a sua empresa, os dados
            organizacionais são enviados aos provedores de IA no momento de
            cada requisição. Esse é o padrão de qualquer assistente de IA do
            mercado, incluindo ChatGPT Enterprise, Microsoft Copilot e Google
            Workspace AI.
          </p>
          <h3 className="mt-8 font-semibold text-berry-purple">
            O que garantimos
          </h3>
          <div className="mt-4 grid gap-4">
            {guarantees.map((g) => (
              <div key={g.title} className="flex gap-3">
                <span className="mt-1 text-berry-orange">✓</span>
                <p className="text-sm text-berry-purple/70">
                  <span className="font-semibold text-berry-purple">
                    {g.title}:
                  </span>{" "}
                  {g.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Confiabilidade */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <SectionLabel n="05" label="Confiabilidade" />
        <h2 className="mt-2 text-3xl font-bold text-berry-purple">
          Como evitamos que a IA invente informações
        </h2>
        <p className="mt-4 max-w-2xl text-berry-purple/70">
          A IA da Berry opera com regras explícitas de comportamento: é
          instruída a basear suas respostas exclusivamente nos dados reais da
          organização e a informar claramente quando não há dados
          suficientes para uma recomendação.
        </p>
        <p className="mt-4 max-w-2xl text-berry-purple/70">
          Existe uma regra de prioridade crítica no sistema que exige que a
          IA liste os dados reais antes de qualquer análise ou sugestão. Para
          funcionalidades que exigem maior precisão — geração de documentos,
          relatórios e políticas — usamos os modelos mais robustos das
          famílias GPT-4 e Gemini Pro, calibrados para menor variação nas
          respostas.
        </p>
      </section>

      {/* 06 — Segurança */}
      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <SectionLabel n="06" label="Segurança" />
          <h2 className="mt-2 text-3xl font-bold text-berry-purple">
            Sua informação protegida em cada camada
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {securityLayers.map((layer) => (
              <div key={layer.title} className="rounded-2xl border border-black/5 bg-white p-6">
                <h3 className="font-semibold text-berry-purple">
                  {layer.title}
                </h3>
                <p className="mt-2 text-sm text-berry-purple/70">
                  {layer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — Conformidade */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <SectionLabel n="07" label="Conformidade" />
        <h2 className="mt-2 text-3xl font-bold text-berry-purple">
          Em conformidade com a LGPD
        </h2>
        <p className="mt-4 max-w-2xl text-berry-purple/70">
          A plataforma respeita integralmente a Lei Geral de Proteção de
          Dados. Como titular dos seus dados, você tem direito a:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {lgpdRights.map((right) => (
            <li key={right} className="flex gap-2 text-sm text-berry-purple/70">
              <span className="text-berry-orange">✓</span> {right}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-berry-purple/70">
          Para exercer qualquer direito ou tirar dúvidas: {" "}
          <span className="font-medium text-berry-purple">
            [e-mail de contato a definir]
          </span>
        </p>
      </section>

      {/* 08 — Integrações */}
      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <SectionLabel n="08" label="Integrações" />
          <h2 className="mt-2 text-3xl font-bold text-berry-purple">
            A Berry.IA se conecta com seus sistemas existentes
          </h2>
          <p className="mt-4 max-w-2xl text-berry-purple/70">
            A plataforma conta com um módulo nativo de conectores de API que
            integra sistemas externos via HTTP (GET, POST, PUT, DELETE), com
            suporte a autenticação por Bearer Token, Basic Auth e API Key.
          </p>
          <p className="mt-4 max-w-2xl text-berry-purple/70">
            Sistemas como ponto eletrônico, ERP e outras ferramentas
            corporativas que disponibilizem uma API podem ser conectados para
            alimentar automaticamente os dados da plataforma.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-berry-purple/50">
            A solução é 100% SaaS — acessada via navegador, sem necessidade
            de instalação, acesso à rede interna ou VPN do cliente.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-berry-purple">
          Ainda tem dúvidas técnicas?
        </h2>
        <p className="mt-4 text-berry-purple/70">
          Nossa equipe pode agendar uma conversa com o time de TI da sua
          empresa para detalhar a arquitetura, os controles de segurança e
          responder qualquer questionamento técnico.
        </p>
        <a
          href="#"
          className="mt-8 inline-block rounded-full bg-berry-purple px-8 py-3 text-sm font-semibold text-white transition hover:bg-berry-purple-dark"
        >
          FALAR COM NOSSA EQUIPE
        </a>
      </section>
    </main>
  );
}
