export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 24,
  slug: "ova-24-detector-alucinacao-ia",
  titulo: "Detector de “Alucinação” da IA (Checagem de Fatos)",
  tituloCurto: "Detector de Alucinação",
  subtitulo: "Leia respostas de IA e encontre afirmações falsas ou inventadas.",
  disciplina: "Inteligência Artificial",
  disciplinasVinculadas: ["Inteligência Artificial", "Língua Portuguesa"],
  descricao:
    "Jogo de leitura crítica que apresenta respostas geradas por IA sobre temas de informática em que o estudante deve identificar afirmações tecnicamente falsas ou inventadas.",
  objetivos: [
    "Avaliar criticamente respostas produzidas por IA.",
    "Identificar erros factuais e referências inexistentes.",
    "Verificar informações em fontes confiáveis.",
    "Compreender por que modelos generativos alucinam.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-24-detector-alucinacao-ia",
}
