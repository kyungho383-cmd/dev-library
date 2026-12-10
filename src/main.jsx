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
for (const node of document.querySelectorAll('[data-react-shelf]')) {
  const key = node.dataset.reactShelf;
  createRoot(node).render(<Shelf items={shelves[key]} searchable={key==='home'} emptyNote={node.dataset.emptyNote} />);
}
