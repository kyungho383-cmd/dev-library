import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import shelves from './data/shelves.json';

function BookCard({ item }) {
  const Tag = item.href ? "a" : "article";
  return <Tag className="card" href={item.href || undefined}>
    {item.cover ? <img className="book-cover" src={item.cover} alt={item.title+' 표지'} loading="lazy" /> : <div className="icon" aria-hidden="true">{item.icon}</div>}
    <h3>{item.title}</h3>{item.credit && <small>{item.credit}</small>}
    <p>{item.description}</p><span className="status">{item.status}</span>
  </Tag>;
}
function Shelf({ items, searchable, emptyNote }) {
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (!searchable) return;
    const input = document.getElementById('searchInput');
    const form = document.getElementById('searchForm');
    const update = () => setQuery(input.value.trim().toLowerCase());
    const submit = e => { e.preventDefault(); update(); document.getElementById('shelves').scrollIntoView({behavior:'smooth'}); };
    input.addEventListener('input', update); form.addEventListener('submit', submit); update();
    return () => { input.removeEventListener('input', update); form.removeEventListener('submit', submit); };
  }, [searchable]);
  if (emptyNote) return <div className="note">{emptyNote}</div>;
  const visible = items.filter(item => !query || (item.search+' '+item.title+' '+item.description).toLowerCase().includes(query));
  return <>{visible.map(item => <BookCard key={item.href || item.title} item={item} />)}{!visible.length && <p className="empty">검색 결과가 없어요. 다른 검색어를 입력해 보세요.</p>}</>;
}
const scienceGroups = [
  {code:'300',title:'사회과학',sections:[['310','통계학'],['320','경제학'],['330','사회학·사회문제'],['340','정치학'],['350','행정학'],['360','법학'],['370','교육학'],['380','풍속·민속학'],['390','국방·군사학']]},
  {code:'400',title:'자연과학',sections:[['410','수학'],['420','물리학'],['430','화학'],['440','천문학'],['450','지학'],['460','광물학'],['470','생명과학'],['480','식물학'],['490','동물학']]},
  {code:'500',title:'기술과학',sections:[['510','의학'],['520','농업·농학'],['530','공학·공업일반'],['540','건축공학'],['550','기계공학'],['560','전기·전자·통신공학'],['570','화학공학'],['580','제조업'],['590','생활과학']]}
];
function ScienceShelf({items}) {
 const [group,setGroup]=useState('all');
 const [section,setSection]=useState('all');
 const count=code=>items.filter(x=>x.classification?.startsWith(code[0])).length;
 const availableGroups=scienceGroups.filter(g=>count(g.code)>0);
 const groups=group==='all'?availableGroups:availableGroups.filter(g=>g.code===group);
 return <div className="science-browser">
 <div className="science-tabs" role="group" aria-label="과학 서가 분야">
 { [['all','전체'],...availableGroups.map(g=>[g.code,g.title])].map(([code,title])=><button type="button" key={code} aria-pressed={group===code} onClick={()=>{setGroup(code);setSection('all')}}>{title} ({code==='all'?items.length:count(code)})</button>)}
 </div>
 {groups.map(g=><section className="science-group" key={g.code}>
 <details open={group===g.code?true:undefined}><summary>{g.code} {g.title} · {count(g.code)}권 · 세부 분류 보기</summary>
 <div className="science-tabs">{g.sections.filter(([code])=>items.some(x=>x.classification===code)).map(([code,title])=><button type="button" key={code} aria-pressed={section===code} onClick={()=>{setGroup(g.code);setSection(section===code?'all':code)}}>{code} {title} ({items.filter(x=>x.classification===code).length})</button>)}</div></details>
 {g.sections.filter(([code])=>section==='all'||section===code).map(([code,title])=>{const books=items.filter(x=>x.classification===code);return books.length||section===code?<div className="science-subgroup" key={code}><h3>{code} {title} · {books.length}권</h3>{books.length?<div className="grid">{books.map(item=><BookCard key={item.href} item={item}/>)}</div>:<p>아직 등록된 도서가 없어요.</p>}</div>:null})}
 </section>)}
 </div>;
}
for (const node of document.querySelectorAll('[data-react-shelf]')) {
  const key = node.dataset.reactShelf;
  if(key==='science'){createRoot(node).render(<ScienceShelf items={shelves.science}/>);continue;}
  createRoot(node).render(<Shelf items={shelves[key]} searchable={key==='home'} emptyNote={node.dataset.emptyNote} />);
}
