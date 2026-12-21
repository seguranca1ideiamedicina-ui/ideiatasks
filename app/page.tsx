"use client";

import { useState } from "react";
import { Bell, CheckCircle2, ChevronDown, ClipboardList, Filter, LayoutDashboard, MessageSquare, Search, Settings, Users } from "lucide-react";

type TaskStatus = "Pendente" | "Em andamento" | "Concluída";

const demoTasks: { id: number; title: string; company: string; responsible: string; due: string; status: TaskStatus }[] = [
  { id: 1, title: "Atualização do PGR", company: "Empresa cliente", responsible: "Equipe de Segurança", due: "A definir", status: "Em andamento" },
  { id: 2, title: "Revisão do PCMSO", company: "Empresa cliente", responsible: "Medicina Ocupacional", due: "A definir", status: "Pendente" },
  { id: 3, title: "Análise de documentos", company: "Empresa cliente", responsible: "Equipe Técnica", due: "A definir", status: "Concluída" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todas");
  const [tasks] = useState(demoTasks);
  const visibleTasks = tasks.filter((task) =>
    (filter === "Todas" || task.status === filter) &&
    [task.title, task.company, task.responsible].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">I</div><div><strong>ideia<span>tasks</span></strong><small>SAÚDE OCUPACIONAL</small></div></div>
        <div className="workspace-label">ESPAÇO DE TRABALHO</div>
        <nav>
          <a className="nav-item active"><LayoutDashboard size={18}/> Visão geral</a>
          <a className="nav-item"><ClipboardList size={18}/> Tarefas</a>
          <a className="nav-item"><Users size={18}/> Empresas</a>
          <a className="nav-item"><MessageSquare size={18}/> Conversas</a>
        </nav>
        <div className="sidebar-bottom"><a className="nav-item"><Settings size={18}/> Configurações</a><div className="profile"><div className="avatar">IA</div><div><strong>Ideia Administração</strong><small>Painel administrativo</small></div><ChevronDown size={15}/></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">IdeiaTasks <span>/</span> Visão geral</div><div className="top-actions"><button className="icon-button" aria-label="Notificações"><Bell size={18}/></button><div className="avatar small">IA</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">PAINEL ADMINISTRATIVO</div><h1>Visão geral</h1><p>Acompanhe as tarefas e pendências de todas as empresas.</p></div><div className="date-chip">Ambiente de demonstração</div></div>
          <div className="notice"><span className="notice-dot"/> Estrutura inicial criada. Conecte o Supabase para carregar os dados reais.</div>
          <div className="stats-grid">
            <article className="stat-card"><div className="stat-icon blue"><ClipboardList size={19}/></div><span>Total de tarefas</span><strong>—</strong><small>Dados aguardando integração</small></article>
            <article className="stat-card"><div className="stat-icon amber"><MessageSquare size={19}/></div><span>Em andamento</span><strong>—</strong><small>Dados aguardando integração</small></article>
            <article className="stat-card"><div className="stat-icon green"><CheckCircle2 size={19}/></div><span>Concluídas</span><strong>—</strong><small>Dados aguardando integração</small></article>
            <article className="stat-card"><div className="stat-icon violet"><Users size={19}/></div><span>Empresas</span><strong>—</strong><small>Dados aguardando integração</small></article>
          </div>
          <section className="panel">
            <div className="panel-heading"><div><h2>Tarefas recentes</h2><p>Prévia visual da área administrativa.</p></div><button className="outline-button"><Filter size={15}/> Filtrar</button></div>
            <div className="toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar tarefa, empresa ou responsável..."/></div><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>Todas</option><option>Pendente</option><option>Em andamento</option><option>Concluída</option></select></div>
            <div className="table-wrap"><table><thead><tr><th>TAREFA</th><th>EMPRESA</th><th>RESPONSÁVEL</th><th>PRAZO</th><th>STATUS</th></tr></thead><tbody>{visibleTasks.map((task) => <tr key={task.id}><td className="task-name">{task.title}</td><td>{task.company}</td><td>{task.responsible}</td><td>{task.due}</td><td><span className={"status " + task.status.toLowerCase().replace(" ", "-")}>{task.status}</span></td></tr>)}</tbody></table></div>
            <div className="panel-foot">Exemplos ilustrativos — não representam tarefas cadastradas no sistema.</div>
          </section>
          <footer>Ideia Saúde Ocupacional <span>•</span> IdeiaTasks</footer>
        </div>
      </section>
    </main>
  );
}
