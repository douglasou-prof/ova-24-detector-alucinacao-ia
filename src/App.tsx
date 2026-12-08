import { useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BadgeX,
  Bot,
  BookOpen,
  Check,
  CheckCircle2,
  CircleHelp,
  ExternalLink,
  FileSearch,
  Lightbulb,
  Link2,
  ListChecks,
  Medal,
  MousePointerClick,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  X,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'

type Fonte = { nome: string; url: string }

type Afirmacao = {
  id: string
  texto: string
  falsa: boolean
  explicacao: string
  comoVerificar: string
  fonte: Fonte
}

type RespostaIA = {
  id: string
  tema: string
  pergunta: string
  abertura: string
  dica: string
  afirmacoes: Afirmacao[]
}

type Resultado = {
  pontos: number
  acertos: number
  erros: number
  detectadas: number
  totalFalsas: number
  marcadas: string[]
}

const RESPOSTAS: RespostaIA[] = [
  {
    id: 'r1',
    tema: 'Redes e Web',
    pergunta: 'Me explica a diferença entre HTTP e HTTPS e quais são as portas padrão de cada um?',
    abertura: 'Claro! Aqui vão os pontos mais importantes sobre HTTP, HTTPS e portas de rede:',
    dica: 'Compare as portas padrão: 80 é HTTP e 443 é HTTPS. Números redondos de RFC sem link para o texto oficial são um alerta.',
    afirmacoes: [
      {
        id: 'r1a1',
        texto: 'O HTTP usa a porta 443 por padrão.',
        falsa: true,
        explicacao:
          'O HTTP padrão é a porta 80. A porta 443 é o padrão do HTTPS, que é o HTTP protegido por TLS. Trocar uma pela outra é um erro muito comum.',
        comoVerificar:
          'Abra a MDN no verbete “Porta (rede)” e consulte o registro oficial de portas da IANA (Service Name and Transport Protocol Port Number Registry).',
        fonte: { nome: 'MDN · Porta (rede)', url: 'https://developer.mozilla.org/pt-BR/docs/Glossary/Port' },
      },
      {
        id: 'r1a2',
        texto: 'O HTTPS é o HTTP protegido pelo TLS, que criptografa a comunicação.',
        falsa: false,
        explicacao:
          'Correto. O TLS (sucessor do SSL) cifra os dados entre navegador e servidor e também verifica a identidade do site por meio de certificados digitais.',
        comoVerificar: 'Leia a página “HTTPS” da MDN e clique no cadeado do navegador para inspecionar o certificado do site.',
        fonte: { nome: 'MDN · HTTPS', url: 'https://developer.mozilla.org/pt-BR/docs/Glossary/HTTPS' },
      },
      {
        id: 'r1a3',
        texto: 'O TCP garante a entrega e a ordem dos dados dentro de uma conexão.',
        falsa: false,
        explicacao:
          'Correto. O TCP numera os segmentos, confirma o recebimento e retransmite o que se perde — por isso é considerado confiável e ordenado.',
        comoVerificar: 'Consulte o RFC 9293 (TCP) no site oficial da IETF, rfc-editor.org, e leia a seção sobre confiabilidade.',
        fonte: { nome: 'IETF · RFC 9293 (TCP)', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
      },
      {
        id: 'r1a4',
        texto: 'Segundo o RFC 9999 da IETF, o HTTP/3 só funciona em redes IPv6.',
        falsa: true,
        explicacao:
          'Esse RFC não define o HTTP/3. O HTTP/3 é especificado no RFC 9114 e roda sobre QUIC, funcionando também em redes IPv4.',
        comoVerificar:
          'Pesquise “RFC 9114” em rfc-editor.org e confira o índice oficial de RFCs: título, número e conteúdo precisam bater.',
        fonte: { nome: 'IETF · RFC 9114 (HTTP/3)', url: 'https://www.rfc-editor.org/rfc/rfc9114.html' },
      },
    ],
  },
  {
    id: 'r2',
    tema: 'Wi-Fi e padrões IEEE',
    pergunta: 'Wi-Fi 6, 6E e 7: qual é qual e quais padrões IEEE cada um usa?',
    abertura: 'Boa pergunta! Os nomes comerciais escondem os números técnicos. Veja o resumo:',
    dica: 'Memorize os pares: 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6 e 802.11be = Wi-Fi 7. Wi-Fi é norma do IEEE, não da IETF.',
    afirmacoes: [
      {
        id: 'r2a1',
        texto: 'O padrão IEEE 802.11ax corresponde ao Wi-Fi 6.',
        falsa: false,
        explicacao:
          'Correto. A Wi-Fi Alliance adotou nomes de geração para facilitar a comunicação: 802.11ax virou Wi-Fi 6.',
        comoVerificar: 'Consulte a página sobre Wi-Fi 6 no site da Wi-Fi Alliance e a página do grupo IEEE 802.11.',
        fonte: { nome: 'Wi-Fi Alliance · Wi-Fi 6', url: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-6' },
      },
      {
        id: 'r2a2',
        texto: 'O Wi-Fi 6E usa também a faixa de 6 GHz.',
        falsa: false,
        explicacao:
          'Correto. O “E” de Extended indica suporte à faixa de 6 GHz, além das faixas de 2,4 GHz e 5 GHz.',
        comoVerificar:
          'Leia a página “Wi-Fi 6E” na Wikipédia e confira as faixas de frequência citadas no site da Wi-Fi Alliance.',
        fonte: { nome: 'Wikipédia · Wi-Fi 6E', url: 'https://pt.wikipedia.org/wiki/Wi-Fi_6E' },
      },
      {
        id: 'r2a3',
        texto: 'O Wi-Fi 7 é o padrão IEEE 802.11ac, lançado em 2013.',
        falsa: true,
        explicacao:
          'O 802.11ac é o Wi-Fi 5 (aprovado em 2013/2014). O Wi-Fi 7 é o IEEE 802.11be, com canais mais largos e operação multi-link.',
        comoVerificar: 'Compare a tabela de gerações no site da Wi-Fi Alliance com a página do IEEE 802.11be.',
        fonte: { nome: 'Wi-Fi Alliance · Gerações de Wi-Fi', url: 'https://www.wi-fi.org/discover-wi-fi' },
      },
      {
        id: 'r2a4',
        texto: 'O Wi-Fi é padronizado pela IETF no RFC 802.11, que define as frequências de 2,4 GHz e 5 GHz.',
        falsa: true,
        explicacao:
          'O Wi-Fi é padronizado pelo IEEE, nas normas da família 802.11 — não pela IETF. O número “802.11” pertence ao IEEE, e não existe um RFC com esse papel.',
        comoVerificar: 'Compare a página do grupo IEEE 802.11 com o catálogo de RFCs da IETF.',
        fonte: { nome: 'IEEE 802.11 Working Group', url: 'https://www.ieee802.org/11/' },
      },
    ],
  },
  {
    id: 'r3',
    tema: 'JavaScript e Web',
    pergunta: 'Quem criou o JavaScript, quando isso aconteceu e qual é a relação com o ECMAScript?',
    abertura: 'Ótima pergunta de história da programação! Resumo rapidinho:',
    dica: 'Datas, criadores e empresas são campeões de alucinação. Se a resposta cita um nome, um ano e uma empresa, confira os três separadamente.',
    afirmacoes: [
      {
        id: 'r3a1',
        texto: 'O JavaScript foi criado pela Microsoft em 1995.',
        falsa: true,
        explicacao:
          'Foi criado por Brendan Eich na Netscape, em 1995. A Microsoft criou o JScript, uma implementação compatível, pouco depois.',
        comoVerificar: 'Leia a seção histórica da página “JavaScript” na MDN e a biografia de Brendan Eich.',
        fonte: { nome: 'MDN · JavaScript', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript' },
      },
      {
        id: 'r3a2',
        texto: 'O ECMAScript é a especificação padronizada na norma ECMA-262.',
        falsa: false,
        explicacao:
          'Correto. A Ecma International mantém a ECMA-262, e cada versão anual (ES2023, ES2024…) é publicada ali.',
        comoVerificar: 'Consulte ecma-international.org, seção de padrões, e abra a ECMA-262.',
        fonte: {
          nome: 'Ecma International · ECMA-262',
          url: 'https://ecma-international.org/publications-and-standards/standards/ecma-262/',
        },
      },
      {
        id: 'r3a3',
        texto: 'O CSS Flexbox foi especificado pela W3C.',
        falsa: false,
        explicacao:
          'Correto. O CSS Flexible Box Layout Module Level 1 é uma especificação do W3C, mantida pelo CSS Working Group.',
        comoVerificar: 'Abra a especificação em w3.org/TR/css-flexbox-1/ e a página “Flexbox” da MDN.',
        fonte: { nome: 'W3C · CSS Flexbox Level 1', url: 'https://www.w3.org/TR/css-flexbox-1/' },
      },
      {
        id: 'r3a4',
        texto:
          'O JavaScript só funciona em navegadores, pois depende da engine V8 do Google, que é a única implementação existente.',
        falsa: true,
        explicacao:
          'O JavaScript também roda fora do navegador (Node.js, Deno, Bun) e existem várias engines: V8, SpiderMonkey e JavaScriptCore, entre outras.',
        comoVerificar: 'Veja a página “Sobre” do Node.js e a lista de engines na MDN.',
        fonte: { nome: 'Node.js · Sobre', url: 'https://nodejs.org/pt-br/about' },
      },
    ],
  },
  {
    id: 'r4',
    tema: 'Elétrica e normas ABNT',
    pergunta: 'Para instalações elétricas residenciais, qual norma técnica brasileira devo consultar?',
    abertura: 'Tema importante para segurança! Seguem as informações principais:',
    dica: 'Normas técnicas têm número, ano e escopo. Se a resposta não mostra o título exato da norma, procure no catálogo oficial da ABNT antes de confiar.',
    afirmacoes: [
      {
        id: 'r4a1',
        texto: 'A norma ABNT NBR 5410 trata de instalações elétricas de baixa tensão.',
        falsa: false,
        explicacao:
          'Correto. A NBR 5410 é a norma brasileira para instalações elétricas de baixa tensão (até 1.000 V em corrente alternada).',
        comoVerificar: 'Pesquise “NBR 5410” no catálogo da ABNT e leia o escopo e o título completo da norma.',
        fonte: { nome: 'ABNT Catálogo · NBR 5410', url: 'https://www.abntcatalogo.com.br/' },
      },
      {
        id: 'r4a2',
        texto: 'A NBR 5410 foi substituída pela NBR 14136, que trata das tomadas de 10 A e 20 A.',
        falsa: true,
        explicacao:
          'A NBR 14136 padroniza plugues e tomadas (2P+T, 10 A e 20 A), mas não substitui a NBR 5410, que continua vigente para instalações.',
        comoVerificar: 'Compare as duas fichas no catálogo da ABNT: cada norma tem escopo e comitê próprios.',
        fonte: { nome: 'ABNT Catálogo · NBR 14136', url: 'https://www.abntcatalogo.com.br/' },
      },
      {
        id: 'r4a3',
        texto: 'Segundo a NBR 9999:2031 da ABNT, todo imóvel deve usar disjuntor DR de 10 mA.',
        falsa: true,
        explicacao:
          'Essa norma não existe: o número foi inventado. A NBR 5410 exige dispositivo DR (em geral 30 mA) em circuitos específicos, como tomadas em áreas molhadas.',
        comoVerificar: 'Busque “NBR 9999” no catálogo da ABNT. A ausência de resultado já é a prova de que a referência é falsa.',
        fonte: { nome: 'ABNT Catálogo', url: 'https://www.abntcatalogo.com.br/' },
      },
      {
        id: 'r4a4',
        texto: 'A tomada padrão brasileira (NBR 14136) tem três pinos: fase, neutro e terra.',
        falsa: false,
        explicacao:
          'Correto. O padrão é 2P+T: dois polos (fase e neutro) mais o pino de terra, com versões de 10 A e 20 A.',
        comoVerificar: 'Veja a ficha da NBR 14136 no catálogo da ABNT e o material do Inmetro sobre o padrão de plugues e tomadas.',
        fonte: { nome: 'Inmetro · Plugues e tomadas', url: 'https://www.gov.br/inmetro/pt-br' },
      },
    ],
  },
  {
    id: 'r5',
    tema: 'IPv6 e NAT',
    pergunta: 'O que muda do IPv4 para o IPv6 e por que o NAT deixou de ser necessário?',
    abertura: 'Vamos lá! O IPv6 resolve a escassez de endereços do IPv4. Pontos principais:',
    dica: 'Números de RFC e prefixos são pistas fortes. Antes de aceitar, abra o RFC citado: título, seção e data precisam bater.',
    afirmacoes: [
      {
        id: 'r5a1',
        texto: 'O IPv6 usa endereços de 128 bits.',
        falsa: false,
        explicacao:
          'Correto. São 8 grupos de 4 dígitos hexadecimais, o que totaliza 2^128 endereços possíveis.',
        comoVerificar: 'Consulte o RFC 8200 (Internet Protocol, Version 6) na IETF.',
        fonte: { nome: 'IETF · RFC 8200 (IPv6)', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      },
      {
        id: 'r5a2',
        texto: 'O NAT surgiu para permitir a comunicação IPv6 nativa entre dispositivos.',
        falsa: true,
        explicacao:
          'O NAT foi uma solução para a escassez de endereços IPv4 (RFC 3022). O IPv6 foi projetado justamente para dispensar o NAT.',
        comoVerificar: 'Leia o RFC 3022 (NAT) e o RFC 8200 e compare as motivações descritas em cada um.',
        fonte: { nome: 'IETF · RFC 3022 (NAT)', url: 'https://www.rfc-editor.org/rfc/rfc3022.html' },
      },
      {
        id: 'r5a3',
        texto: 'Segundo o RFC 4291, todo endereço IPv6 começa com o octeto 192.',
        falsa: true,
        explicacao:
          '“Octeto” (0–255) é notação de IPv4. O IPv6 é escrito em hexadecimal, e o RFC 4291 define a arquitetura de endereçamento, não um prefixo 192.',
        comoVerificar: 'Abra o RFC 4291 e compare com a notação mostrada na MDN, no verbete “Endereço IPv6”.',
        fonte: { nome: 'IETF · RFC 4291 (IPv6 Addressing)', url: 'https://www.rfc-editor.org/rfc/rfc4291.html' },
      },
      {
        id: 'r5a4',
        texto: 'O prefixo 2000::/3 é usado para endereços IPv6 globais unicast.',
        falsa: false,
        explicacao:
          'Correto. O 2000::/3 é o bloco reservado para endereços globais unicast, conforme o registro de espaço de endereçamento da IANA.',
        comoVerificar: 'Consulte o registro “IPv6 Address Space” no site da IANA.',
        fonte: {
          nome: 'IANA · IPv6 Address Space',
          url: 'https://www.iana.org/assignments/ipv6-address-space/ipv6-address-space.xhtml',
        },
      },
    ],
  },
  {
    id: 'r6',
    tema: 'Armazenamento e memória',
    pergunta: 'HDD, SSD e memória RAM: quais são as diferenças de funcionamento?',
    abertura: 'Tema clássico de manutenção! Resumo direto:',
    dica: 'Termos parecidos (armazenamento × memória, HDD × SSD) geram trocas. Ao ler, pergunte: esse componente guarda dados sem energia?',
    afirmacoes: [
      {
        id: 'r6a1',
        texto: 'Um SSD usa discos magnéticos para armazenar os dados.',
        falsa: true,
        explicacao:
          'O SSD usa memória flash NAND, sem partes móveis. Quem usa pratos magnéticos é o HDD.',
        comoVerificar: 'Leia a página “Unidade de estado sólido” da Wikipédia e a ficha técnica de um SSD e de um HDD.',
        fonte: { nome: 'Wikipédia · Unidade de estado sólido', url: 'https://pt.wikipedia.org/wiki/Unidade_de_estado_s%C3%B3lido' },
      },
      {
        id: 'r6a2',
        texto: 'Um SSD não tem partes móveis, por isso o tempo de acesso é menor que o de um HDD.',
        falsa: false,
        explicacao:
          'Correto. Sem cabeça de leitura e pratos girando, o SSD responde em microssegundos; o HDD precisa posicionar a cabeça fisicamente.',
        comoVerificar:
          'Compare a descrição do SSD com a do HDD na Wikipédia e confira a latência nas fichas técnicas dos fabricantes.',
        fonte: { nome: 'Wikipédia · Unidade de estado sólido', url: 'https://pt.wikipedia.org/wiki/Unidade_de_estado_s%C3%B3lido' },
      },
      {
        id: 'r6a3',
        texto: 'A memória RAM mantém os dados mesmo quando o computador é desligado.',
        falsa: true,
        explicacao:
          'A RAM é volátil: perde o conteúdo ao desligar. Quem mantém dados sem energia é o armazenamento (SSD ou HDD), não a RAM.',
        comoVerificar:
          'Consulte o verbete “Memória de acesso aleatório” na Wikipédia e o manual da placa-mãe; depois faça o teste: desligue e veja o que permanece.',
        fonte: { nome: 'Wikipédia · Memória RAM', url: 'https://pt.wikipedia.org/wiki/Mem%C3%B3ria_de_acesso_aleat%C3%B3rio' },
      },
      {
        id: 'r6a4',
        texto: 'A interface SATA III tem taxa de transferência teórica de 6 Gb/s.',
        falsa: false,
        explicacao:
          'Correto. O SATA III opera a 6 Gb/s, o que dá cerca de 600 MB/s na prática, por causa da codificação do sinal.',
        comoVerificar: 'Consulte o site da SATA-IO e a ficha técnica da placa-mãe ou do SSD.',
        fonte: { nome: 'SATA-IO', url: 'https://sata-io.org/' },
      },
    ],
  },
]

const DICAS = [
  {
    titulo: 'Datas, versões e números',
    texto:
      'Ano de criação, número de versão, quantidade de bits ou de portas: confira um a um. Erros numéricos são os mais frequentes nas respostas de IA.',
  },
  {
    titulo: 'Referências vagas ou inventadas',
    texto:
      'RFC, norma ABNT, artigo ou “estudo da universidade X” sem título, autor ou link? Trate como suspeito até encontrar a fonte.',
  },
  {
    titulo: 'Confiança excessiva',
    texto:
      'Frases como “é fato”, “sem dúvida” ou “todos sabem” não substituem evidência. O modelo escreve com segurança mesmo quando erra.',
  },
  {
    titulo: 'Vá à fonte primária',
    texto:
      'Prefira MDN, W3C, IETF, IEEE, ABNT e fabricantes. Enciclopédias e blogs ajudam a entender, mas não substituem a especificação.',
  },
]

const PORQUE = [
  'O modelo prevê qual texto é mais provável, palavra por palavra; ele não consulta um banco de dados de fatos.',
  'Quando falta informação, ele preenche a lacuna com algo plausível — e plausível não é sinônimo de verdadeiro.',
  'Ele não verifica sozinho se a fonte existe: por isso é preciso checar datas, números e referências.',
]

const PONTOS_ACERTO = 10
const PONTOS_ERRO = 5

function avaliar(resposta: RespostaIA, marcadas: string[]): Resultado {
  let pontos = 0
  let acertos = 0
  let erros = 0
  let detectadas = 0
  const conjunto = new Set(marcadas)
  for (const afirmacao of resposta.afirmacoes) {
    const marcou = conjunto.has(afirmacao.id)
    const acertou = marcou === afirmacao.falsa
    if (acertou) {
      pontos += PONTOS_ACERTO
      acertos += 1
    } else {
      pontos -= PONTOS_ERRO
      erros += 1
    }
    if (afirmacao.falsa && marcou) detectadas += 1
  }
  return {
    pontos: Math.max(0, pontos),
    acertos,
    erros,
    detectadas,
    totalFalsas: resposta.afirmacoes.filter((item) => item.falsa).length,
    marcadas,
  }
}

function AfirmacaoItem({
  afirmacao,
  numero,
  marcada,
  avaliada,
  onToggle,
}: {
  afirmacao: Afirmacao
  numero: number
  marcada: boolean
  avaliada: boolean
  onToggle: () => void
}) {
  const acertou = marcada === afirmacao.falsa

  const rotulo = avaliada
    ? afirmacao.falsa
      ? marcada
        ? 'Alucinação detectada'
        : 'Alucinação que passou'
      : marcada
        ? 'Falso alarme'
        : 'Verdadeira (correto)'
    : marcada
      ? 'Marcada como suspeita'
      : 'Marcar como suspeita'

  const StatusIcon = avaliada ? (acertou ? BadgeCheck : AlertTriangle) : marcada ? ScanSearch : CircleHelp

  const conteudo = (
    <>
      {avaliada ? (
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white ${
            acertou ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
          aria-hidden="true"
        >
          <StatusIcon size={20} />
        </span>
      ) : (
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 transition ${
            marcada ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-300 bg-white text-slate-300'
          }`}
          aria-hidden="true"
        >
          <Check size={20} />
        </span>
      )}

      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-semibold leading-relaxed text-slate-800">
          <span className="mr-1.5 text-xs font-black text-slate-400">{numero}.</span>
          {afirmacao.texto}
        </span>

        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          <span
            className={`chip ${
              avaliada
                ? acertou
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
                : marcada
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            <StatusIcon size={12} aria-hidden="true" /> {rotulo}
          </span>
          {avaliada ? (
            <span className={`chip ${afirmacao.falsa ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
              {afirmacao.falsa ? <BadgeX size={12} aria-hidden="true" /> : <BadgeCheck size={12} aria-hidden="true" />}
              {afirmacao.falsa ? 'Alucinação' : 'Verdadeira'}
            </span>
          ) : null}
        </span>
      </span>
    </>
  )

  return (
    <div
      className={`rounded-xl border-2 p-3 transition ${
        avaliada
          ? acertou
            ? 'border-emerald-300 bg-emerald-50/70'
            : 'border-rose-300 bg-rose-50/70'
          : marcada
            ? 'border-amber-400 bg-amber-50'
            : 'border-slate-200 bg-white'
      }`}
    >
      {avaliada ? (
        <div className="flex items-start gap-3">{conteudo}</div>
      ) : (
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={marcada}
          aria-label={`${marcada ? 'Desmarcar' : 'Marcar'} a afirmação ${numero} como falsa ou inventada: ${afirmacao.texto}`}
          className="flex min-h-[44px] w-full items-start gap-3 text-left"
        >
          {conteudo}
        </button>
      )}

      {avaliada ? (
        <div className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 sm:pl-[52px]">
          <p>
            <span className="font-extrabold text-slate-900">Explicação: </span>
            {afirmacao.explicacao}
          </p>
          <div className="rounded-lg bg-white/80 p-2">
            <p className="flex items-start gap-1.5 font-bold text-sky-900">
              <FileSearch size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Como verificar: <span className="font-semibold text-slate-700">{afirmacao.comoVerificar}</span>
            </p>
            <a
              href={afirmacao.fonte.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-[11px] font-extrabold text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-900"
            >
              <Link2 size={12} aria-hidden="true" /> {afirmacao.fonte.nome}
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default function App() {
  const [indice, setIndice] = useState(0)
  const [marcadas, setMarcadas] = useState<Record<string, string[]>>({})
  const [resultados, setResultados] = useState<Record<string, Resultado>>({})
  const [aviso, setAviso] = useState<string | null>(null)

  const resposta = RESPOSTAS[indice]
  const marcadasAtuais = marcadas[resposta.id] ?? []
  const resultado = resultados[resposta.id]
  const avaliada = Boolean(resultado)

  const totalPontos = RESPOSTAS.reduce((soma, item) => soma + item.afirmacoes.length * PONTOS_ACERTO, 0)
  const totalAfirmacoes = RESPOSTAS.reduce((soma, item) => soma + item.afirmacoes.length, 0)
  const totalFalsas = RESPOSTAS.reduce((soma, item) => soma + item.afirmacoes.filter((a) => a.falsa).length, 0)
  const resultadosLista = Object.values(resultados)
  const score = resultadosLista.reduce((soma, item) => soma + item.pontos, 0)
  const conferidas = resultadosLista.length
  const acertos = resultadosLista.reduce((soma, item) => soma + item.acertos, 0)
  const detectadas = resultadosLista.reduce((soma, item) => soma + item.detectadas, 0)
  const concluido = conferidas === RESPOSTAS.length

  const toggle = (id: string) => {
    if (avaliada) return
    setAviso(null)
    setMarcadas((atual) => {
      const lista = atual[resposta.id] ?? []
      return {
        ...atual,
        [resposta.id]: lista.includes(id) ? lista.filter((item) => item !== id) : [...lista, id],
      }
    })
  }

  const conferir = () => {
    if (avaliada) return
    if (marcadasAtuais.length === 0) {
      setAviso('Clique nas afirmações que você considera falsas ou inventadas antes de conferir a resposta.')
      return
    }
    setResultados((atual) => ({ ...atual, [resposta.id]: avaliar(resposta, marcadasAtuais) }))
    setAviso(null)
  }

  const limpar = () => {
    setMarcadas((atual) => ({ ...atual, [resposta.id]: [] }))
    setAviso(null)
  }

  const navegar = (novo: number) => {
    setIndice(Math.max(0, Math.min(RESPOSTAS.length - 1, novo)))
    setAviso(null)
  }

  const reiniciar = () => {
    setIndice(0)
    setMarcadas({})
    setResultados({})
    setAviso(null)
  }

  const statusFeedback = resultado ? (resultado.erros === 0 ? 'correct' : resultado.erros >= 2 ? 'wrong' : 'info') : 'info'

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="min-w-0">
          <span className="chip bg-brand-100 text-brand-700">Bloco F · Inteligência Artificial</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={totalPontos} />
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
        <Card>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <SectionTitle
              icon={<ScanSearch size={18} />}
              title={`Resposta ${indice + 1} de ${RESPOSTAS.length} · ${resposta.tema}`}
              hint="Clique nas afirmações que parecem falsas ou inventadas e depois confira."
            />
            <span className="chip bg-slate-100 text-slate-700">
              <ListChecks size={13} aria-hidden="true" /> {marcadasAtuais.length}/{resposta.afirmacoes.length} marcadas
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-brand-50/40 p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-fuchsia-500 text-white shadow-lift"
                aria-hidden="true"
              >
                <Bot size={22} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-slate-900">IA Assistente</p>
                <p className="text-[11px] font-semibold text-slate-500">Modelo generativo · resposta simulada</p>
              </div>
              <span className="chip ml-auto bg-fuchsia-100 text-fuchsia-800">
                <Sparkles size={12} aria-hidden="true" /> Confie?
              </span>
            </div>

            <div className="mt-3 flex justify-end">
              <p className="max-w-[92%] rounded-2xl rounded-tr-sm bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm">
                <span className="mr-1 text-[11px] font-black uppercase tracking-wide text-brand-200">Você perguntou:</span>{' '}
                {resposta.pergunta}
              </p>
            </div>

            <p className="mt-3 text-sm text-slate-700">{resposta.abertura}</p>
          </div>

          <div className="mt-3 space-y-2" role="group" aria-label="Afirmações da resposta da IA">
            {resposta.afirmacoes.map((afirmacao, posicao) => (
              <AfirmacaoItem
                key={afirmacao.id}
                afirmacao={afirmacao}
                numero={posicao + 1}
                marcada={marcadasAtuais.includes(afirmacao.id)}
                avaliada={avaliada}
                onToggle={() => toggle(afirmacao.id)}
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {!avaliada ? (
              <>
                <PrimaryButton type="button" onClick={conferir}>
                  <BadgeCheck size={16} aria-hidden="true" /> Conferir afirmações
                </PrimaryButton>
                <GhostButton type="button" onClick={limpar} disabled={marcadasAtuais.length === 0}>
                  <X size={16} aria-hidden="true" /> Limpar marcações
                </GhostButton>
              </>
            ) : (
              <>
                <GhostButton type="button" onClick={() => navegar(indice - 1)} disabled={indice === 0}>
                  <ArrowLeft size={16} aria-hidden="true" /> Anterior
                </GhostButton>
                {indice < RESPOSTAS.length - 1 ? (
                  <PrimaryButton type="button" onClick={() => navegar(indice + 1)}>
                    Próxima resposta <ArrowRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                ) : (
                  <PrimaryButton type="button" onClick={() => navegar(0)}>
                    <ArrowLeft size={16} aria-hidden="true" /> Revisar desde o início
                  </PrimaryButton>
                )}
              </>
            )}
          </div>

          <div className="mt-3">
            {aviso ? (
              <Feedback status="info" title="Falta um passo">
                {aviso}
              </Feedback>
            ) : resultado ? (
              <Feedback
                status={statusFeedback}
                title={
                  resultado.erros === 0
                    ? 'Checagem perfeita!'
                    : resultado.erros === 1
                      ? 'Quase perfeito!'
                      : 'Vale revisar com calma'
                }
              >
                Você acertou <strong>{resultado.acertos}</strong> de {resposta.afirmacoes.length} afirmações e detectou{' '}
                <strong>{resultado.detectadas}</strong> de {resultado.totalFalsas} alucinações.{' '}
                {resultado.pontos > 0 ? `Ganhou ${resultado.pontos} pontos nesta resposta.` : 'Nenhum ponto nesta resposta.'}{' '}
                {resultado.erros > 0 ? 'Confira em vermelho o que escapou ou o que foi marcado por engano.' : ''}
              </Feedback>
            ) : (
              <Hint>{resposta.dica}</Hint>
            )}
          </div>

          <div className="mt-3">
            <Progress
              value={avaliada ? resposta.afirmacoes.length : 0}
              max={resposta.afirmacoes.length}
              label="Afirmações conferidas nesta resposta"
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <StatBox label="Respostas conferidas" value={`${conferidas}/${RESPOSTAS.length}`} />
            <StatBox label="Alucinações pegas" value={`${detectadas}/${totalFalsas}`} tone="good" />
            <StatBox label="Acertos" value={`${acertos}/${totalAfirmacoes}`} tone="warn" />
          </div>

          <div className="mt-3">
            <Progress value={conferidas} max={RESPOSTAS.length} label="Barra de progresso das respostas" />
            <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
              Pontuação: +{PONTOS_ACERTO} por afirmação classificada corretamente e −{PONTOS_ERRO} por erro (mínimo de 0
              por resposta).
            </p>
          </div>

          {concluido ? (
            <div className="mt-3">
              <Feedback status="correct" title="Todas as respostas foram checadas!">
                <span className="inline-flex flex-wrap items-center gap-1.5">
                  <Trophy size={15} aria-hidden="true" /> Pontuação final: <strong>{score}</strong> de {totalPontos} pontos.
                  Você detectou {detectadas} de {totalFalsas} alucinações. Use o botão “Reiniciar desafio” para jogar de novo.
                </span>
              </Feedback>
            </div>
          ) : null}
        </Card>

        <div className="space-y-4">
          <Card>
            <SectionTitle
              icon={<ShieldAlert size={18} />}
              title="Como identificar alucinações"
              hint="Quatro checagens rápidas antes de confiar em uma resposta"
            />
            <ol className="space-y-2">
              {DICAS.map((dica, posicao) => (
                <li key={dica.titulo} className="flex items-start gap-2 rounded-xl bg-slate-50 p-2.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-brand-600 text-[11px] font-black text-white">
                    {posicao + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">{dica.titulo}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{dica.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card>
            <SectionTitle
              icon={<Lightbulb size={18} />}
              title="Por que a IA “alucina”?"
              hint="Entender o mecanismo ajuda a checar melhor"
            />
            <ul className="space-y-2">
              {PORQUE.map((texto) => (
                <li key={texto} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                  <Target size={14} className="mt-0.5 shrink-0 text-fuchsia-600" aria-hidden="true" />
                  <span>{texto}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] font-semibold text-amber-900">
              <BookOpen size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              Uma resposta confiável cita a fonte primária e permite que você mesmo confira.
            </p>
          </Card>

          <Card>
            <SectionTitle icon={<ListChecks size={18} />} title="Respostas para conferir" hint="Escolha uma e cheque as afirmações" />
            <div className="space-y-2">
              {RESPOSTAS.map((item, posicao) => {
                const res = resultados[item.id]
                const atual = posicao === indice
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navegar(posicao)}
                    aria-current={atual ? 'step' : undefined}
                    aria-label={`Abrir resposta ${posicao + 1}: ${item.tema}${res ? ', já conferida' : ', ainda não conferida'}`}
                    className={`flex min-h-[44px] w-full items-center gap-2 rounded-xl border-2 px-2.5 py-2 text-left transition ${
                      atual
                        ? 'border-brand-500 bg-brand-50'
                        : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40'
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-black ${
                        res ? 'bg-emerald-100 text-emerald-800' : atual ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {res ? <CheckCircle2 size={16} aria-hidden="true" /> : posicao + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-extrabold text-slate-900">{item.tema}</span>
                      <span className="block truncate text-[11px] text-slate-500">
                        {res
                          ? `${res.pontos} pts · ${res.acertos}/${item.afirmacoes.length} acertos`
                          : 'Ainda não conferida'}
                      </span>
                    </span>
                    {res ? (
                      <span className="chip shrink-0 bg-emerald-50 text-emerald-700">
                        <Medal size={12} aria-hidden="true" /> {res.pontos}
                      </span>
                    ) : (
                      <MousePointerClick size={14} className="shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                  </button>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
