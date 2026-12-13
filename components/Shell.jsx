'use client';

import { useCallback, useEffect, useState } from 'react';
import TopBar from './TopBar';
import Intro from './Intro';
import Routing from './Routing';
import Finder from './Finder';
import Consignment from './Consignment';
import Record from './Record';
import Profiles from './Profiles';
import Contact from './Contact';
import CommandPalette from './CommandPalette';
import { useLocale } from './LocaleProvider';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

const DEMOS = [
  {name:'Inventory Insights', slug:'inventory-insights', stack:'Python · CSV · JSON', tests:5},
  {name:'CSV Reconciler', slug:'csv-reconciler', stack:'Python · Decimal · CSV', tests:4},
  {name:'Application Tracker', slug:'application-tracker', stack:'JavaScript · HTML · CSS', tests:4},
];
const COPY = {
  en: ['Software development, data engineering & applied AI.', 'Computer science graduate pursuing an M.Tech in Machine Learning. I build practical web applications, data tools and automation, and am open to software engineering and data-focused roles.', 'Selected developer projects', 'AI-assisted portfolio demonstrations with documented setup and automated tests.', 'Inventory analysis, reorder recommendations and decimal-based costing.', 'Transaction matching, data validation and traceable exception reports.', 'Local-first dashboard to track opportunities, filter records and export JSON.', 'View source', 'tests passed', 'GitHub profile', 'LinkedIn', 'Earlier product case studies'],
  de: ['Softwareentwicklung, Data Engineering & angewandte KI.', 'Informatikabsolvent im M.Tech-Studium für maschinelles Lernen. Ich entwickle Webanwendungen, Datenwerkzeuge und Automatisierung und bin offen für Software- und Datenrollen.', 'Ausgewählte Entwicklerprojekte', 'KI-unterstützte Portfolio-Demos mit dokumentierter Einrichtung und automatisierten Tests.', 'Bestandsanalyse, Nachbestellung und dezimalgenaue Kostenrechnung.', 'Transaktionsabgleich, Datenvalidierung und nachvollziehbare Ausnahmeberichte.', 'Lokales Dashboard für Bewerbungen, Filter und JSON-Export.', 'Quellcode ansehen', 'Tests bestanden', 'GitHub-Profil', 'LinkedIn', 'Frühere Produktprojekte'],
  fr: ['Développement logiciel, ingénierie des données et IA appliquée.', 'Diplômé en informatique, je poursuis un M.Tech en apprentissage automatique. Je développe des applications web, des outils de données et des automatisations, et je recherche des postes logiciels et data.', 'Projets de développement sélectionnés', 'Démonstrations assistées par IA avec installation documentée et tests automatisés.', 'Analyse des stocks, recommandations de réapprovisionnement et calcul décimal des coûts.', 'Rapprochement des transactions, validation et rapports d’anomalies traçables.', 'Tableau de bord local pour suivre les candidatures, filtrer et exporter en JSON.', 'Voir le code', 'tests réussis', 'Profil GitHub', 'LinkedIn', 'Études de cas antérieures'],
  es: ['Desarrollo de software, ingeniería de datos e IA aplicada.', 'Graduado en informática, cursando un M.Tech en aprendizaje automático. Desarrollo aplicaciones web, herramientas de datos y automatización, y busco puestos de software y datos.', 'Proyectos destacados', 'Demostraciones asistidas por IA con instalación documentada y pruebas automatizadas.', 'Análisis de inventario, recomendaciones de reposición y cálculo decimal de costes.', 'Conciliación de transacciones, validación y excepciones trazables.', 'Panel local para seguir candidaturas, filtrar y exportar JSON.', 'Ver código', 'pruebas superadas', 'Perfil de GitHub', 'LinkedIn', 'Casos de productos anteriores'],
  pt: ['Desenvolvimento de software, engenharia de dados e IA aplicada.', 'Graduado em ciência da computação e cursando M.Tech em aprendizado de máquina. Desenvolvo aplicações web, ferramentas de dados e automação, e busco oportunidades em software e dados.', 'Projetos selecionados', 'Demonstrações assistidas por IA com instalação documentada e testes automatizados.', 'Análise de estoque, reposição e cálculo decimal de custos.', 'Conciliação de transações, validação e relatórios de exceções rastreáveis.', 'Painel local para acompanhar candidaturas, filtrar e exportar JSON.', 'Ver código', 'testes aprovados', 'Perfil GitHub', 'LinkedIn', 'Estudos de caso anteriores'],
  ja: ['ソフトウェア開発、データエンジニアリング、応用AI。', 'コンピュータサイエンスを卒業し、機械学習のM.Techを履修中です。Webアプリ、データツール、自動化に取り組み、ソフトウェア開発とデータ関連の機会を探しています。', '開発プロジェクト', 'AI支援で制作したポートフォリオデモ。セットアップ手順と自動テストを収録。', '在庫分析、補充提案、十進数による原価計算。', '取引照合、データ検証、追跡可能な例外レポート。', '応募状況を管理し、検索・JSON出力できるローカルダッシュボード。', 'ソースを見る', '件のテスト合格', 'GitHubプロフィール', 'LinkedIn', '以前の製品事例'],
  hi: ['सॉफ्टवेयर विकास, डेटा इंजीनियरिंग और अनुप्रयुक्त एआई।', 'कंप्यूटर साइंस स्नातक और मशीन लर्निंग में M.Tech कर रहा हूँ। वेब ऐप्स, डेटा टूल्स और ऑटोमेशन विकसित करता हूँ और सॉफ्टवेयर व डेटा भूमिकाओं के लिए उपलब्ध हूँ।', 'चुनिंदा डेवलपर प्रोजेक्ट', 'एआई-सहायता से बनाए गए डेमो, सेटअप निर्देश और स्वचालित परीक्षण के साथ।', 'इन्वेंटरी विश्लेषण, रीऑर्डर सुझाव और दशमलव लागत गणना।', 'लेनदेन मिलान, डेटा सत्यापन और ट्रेस करने योग्य रिपोर्ट।', 'आवेदन ट्रैकिंग, फ़िल्टर और JSON एक्सपोर्ट के लिए स्थानीय डैशबोर्ड।', 'सोर्स कोड देखें', 'टेस्ट पास', 'GitHub प्रोफ़ाइल', 'LinkedIn', 'पिछले प्रोडक्ट केस स्टडी'],
};

function DeveloperProjects({copy}) {
  return (
    <section className="sec tint" id="work" style={{'--sc':'var(--teal)'}}>
      <div className="wrap">
        <h2>{copy[2]}</h2>
        <p className="bd">{copy[3]}</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',gap:'18px',marginTop:'28px'}}>
          {DEMOS.map((project, i) => (
            <article key={project.slug} style={{display:'flex',flexDirection:'column',padding:'clamp(18px,3vw,28px)',border:'1px solid var(--rule)',borderRadius:'12px',background:'var(--panel)',minWidth:0}}>
              <div className="mono" style={{color:'var(--teal)',fontSize:'12px'}}>{project.stack}</div>
              <h3 style={{fontSize:'clamp(20px,2vw,25px)',lineHeight:1.25,marginTop:'16px'}}>{project.name}</h3>
              <p className="bd" style={{flex:1}}>{copy[i+4]}</p>
              <div style={{marginTop:'18px',color:'var(--ink-2)',fontSize:'13px'}}>{project.tests} {copy[8]}</div>
              <a className="open" href={`https://github.com/vinnymadasu/vinnymadasu/tree/main/projects/${project.slug}`} target="_blank" rel="noopener noreferrer">{copy[7]} ↗</a>
            </article>
          ))}
        </div>
        <a className="open" href="https://github.com/vinnymadasu" target="_blank" rel="noopener noreferrer">{copy[9]} ↗</a>
      </div>
    </section>
  );
}

export default function Shell() {
  const { t, lang } = useLocale();
  const copy = COPY[lang] || COPY.en;
  const [palOpen, setPalOpen] = useState(false);
  const openPalette = useCallback(() => setPalOpen(true), []);
  const closePalette = useCallback(() => setPalOpen(false), []);

  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalOpen((v) => !v);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <Intro />
      <TopBar onOpenPalette={openPalette} />
      <Routing />

      <header className="hero">
        <div className="wrap">
          <div className="heroGrid">
            <div>
              <h1>{copy[0]}</h1>
              <p className="heroSub">{copy[1]}</p>
              <div className="chiprow"><a className="ch" href="#work">{copy[2]}</a><a className="ch" href="https://github.com/vinnymadasu" target="_blank" rel="noopener noreferrer">{copy[9]}</a><a className="ch" href="https://www.linkedin.com/in/vineeth-rao-madasu-bb46651a5/" target="_blank" rel="noopener noreferrer">{copy[10]}</a></div>
            </div>
            <div className="portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/vineeth.jpg`} alt="Vineeth Rao Madasu" width={500} height={500} />
              <span className="openBadge"><i />{t('s.availv')}</span>
            </div>
          </div>
          <div className="strip">
            <div className="cellx"><div className="k mono">{t('s.base')}</div><div className="v">Hyderabad, India</div></div>
            <div className="cellx"><div className="k mono">{t('s.avail')}</div><div className="v">{t('s.availv')}</div></div>
            <div className="cellx"><div className="k mono">{t('s.stack')}</div><div className="v">Python · React · Next.js · SQL</div></div>
            <div className="cellx"><div className="k mono">{t('s.mode')}</div><div className="v">{t('s.modev')}</div></div>
          </div>
        </div>
      </header>

      <DeveloperProjects copy={copy} />
      <div id="case-studies">
        <Consignment
          tone="var(--indigo)"
          index="01" id="indiaunbox.com" name="IndiaUnbox" prefix="iu"
          href="https://indiaunbox.com" image={`${base}/indiaunbox.jpg`}
          alt="IndiaUnbox homepage showing a live sourcing order moving through verification stages"
        />
      </div>
      <Consignment
        tone="var(--teal)"
        index="02" id="skilledmba.com" name="SkilledMBA" prefix="sm" reverse
        href="https://skilledmba.com" image={`${base}/skilledmba.jpg`}
        alt="SkilledMBA homepage showing search and subject filters over a catalogue of AI tools"
      />

      <Finder />
      <Record />
      <Profiles />
      <Contact />

      <CommandPalette open={palOpen} onClose={closePalette} />
    </>
  );
}
