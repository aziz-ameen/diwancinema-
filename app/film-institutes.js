'use client';
import {useState} from 'react';
export const instituteLabel=lang=>({en:'Film Institutes & Funding',ar:'معاهد السينما والتمويل',fr:'Instituts et financement',es:'Institutos y financiación',ru:'Киноинституты и финансирование',zh:'电影学院与资助','zh-TW':'電影學院與資助'})[lang]||'Film Institutes & Funding';
const countries=['Algeria','Bahrain','Comoros','Djibouti','Egypt','Iraq','Jordan','Kuwait','Lebanon','Libya','Mauritania','Morocco','Oman','Palestine','Qatar','Saudi Arabia','Somalia','Sudan','Syria','Tunisia','United Arab Emirates','Yemen'];
const entries=[
['Egypt','Higher Institute of Cinema','Film Schools & Institutes','Film education and specialist training.'],
['Morocco','Institut Supérieur des Métiers de l’Audiovisuel et du Cinéma (ISMAC)','Film Schools & Institutes','Audiovisual and cinema education.'],
['Lebanon','IESAV — Saint Joseph University','Film Schools & Institutes','Audiovisual and cinema studies.'],
['Qatar','Doha Film Institute','Film Funding & Grants','Film grants and filmmaker development.'],
['Qatar','Qumra — Doha Film Institute','Film Labs & Professional Development','Mentorship and project development.'],
['Saudi Arabia','Red Sea Fund','Film Funding & Grants','Support for film projects; eligibility varies by cycle.'],
['Saudi Arabia','Red Sea Labs','Film Labs & Professional Development','Filmmaker and project development.'],
['Jordan','Royal Film Commission','Film Labs & Professional Development','Film training and industry support.'],
['Lebanon','Arab Fund for Arts and Culture (AFAC)','Film Funding & Grants','Regional arts and cinema funding.'],
['Tunisia','Cinémathèque Tunisienne','Film Archives & Cultural Institutions','Cinema heritage and curated screenings.'],
['Morocco','Centre Cinématographique Marocain','Film Archives & Cultural Institutions','National cinema institution and industry support.'],
['Egypt','National Film Center','Film Archives & Cultural Institutions','National film culture and heritage.']
];
export function InternationalRemakes(){return <section className="person-card"><h2>International Remakes</h2><p>Discover Arab films officially adapted for audiences in other languages and countries.</p><p>Verified original-to-remake relationships are awaiting research. No titles are listed until adaptation evidence is established.</p></section>}
export default function FilmInstitutes({lang}){const [country,C]=useState(''),[category,K]=useState(''),[q,Q]=useState('');const visible=entries.filter(e=>(!country||e[0]===country)&&(!category||e[2]===category)&&e.join(' ').toLowerCase().includes(q.toLowerCase()));return <section><h2>{instituteLabel(lang)}</h2><p>Explore film education, funding, professional development and preservation across the Arab world.</p><p className="catalogue-count">Preliminary research directory. Current programs, eligibility, application deadlines, grant amounts and official links require verification.</p><div className="filters"><input aria-label="Search institutions" placeholder="Search institutions or programs" value={q} onChange={e=>Q(e.target.value)}/><select aria-label="Country" value={country} onChange={e=>C(e.target.value)}><option value="">All 22 Arab countries</option>{countries.map(c=><option key={c}>{c}</option>)}</select><select aria-label="Category" value={category} onChange={e=>K(e.target.value)}><option value="">All categories</option>{['Film Schools & Institutes','Film Funding & Grants','Film Labs & Professional Development','Film Archives & Cultural Institutions'].map(c=><option key={c}>{c}</option>)}</select></div><div className="people-grid">{visible.map(([country,name,type,desc])=><article className="person-card" key={name}><small>{country} · {type}</small><h2>{name}</h2><p>{desc}</p><small>Program details awaiting verification</small></article>)}</div>{!visible.length&&<p>No research entries yet for this selection.</p>}</section>}
