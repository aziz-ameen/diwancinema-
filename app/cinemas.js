'use client';
import {useState} from 'react';
export const cinemaLabel=lang=>({en:'Cinemas',ar:'دور السينما',fr:'Cinémas',es:'Cines',ru:'Кинотеатры',zh:'电影院','zh-TW':'電影院'})[lang]||'Cinemas';
const countries=['Algeria','Bahrain','Comoros','Djibouti','Egypt','Iraq','Jordan','Kuwait','Lebanon','Libya','Mauritania','Morocco','Oman','Palestine','Qatar','Saudi Arabia','Somalia','Sudan','Syria','Tunisia','United Arab Emirates','Yemen'];
// Editorial research leads, not a verified operating directory.
const venues=[
['Egypt','Cairo','Zawya','Independent & Arthouse','Independent film programming and alternative cinema culture.'],
['Egypt','Cairo','Cinema Radio','Historic','A landmark of downtown Cairo cinema architecture.'],
['Morocco','Tangier','Cinémathèque de Tanger / Cinema Rif','Independent & Arthouse','Film culture and preservation in a historic cinema building.'],
['Lebanon','Beirut','Metropolis Cinema','Independent & Arthouse','Independent cinema and regional film programming.'],
['Tunisia','Tunis','Cinémathèque Tunisienne','Independent & Arthouse','Film heritage and curated screenings.'],
['Palestine','Ramallah','Al-Kasaba Theatre and Cinematheque','Independent & Arthouse','A venue associated with Palestinian cultural life.'],
['Qatar','Doha','Museum of Islamic Art Park screenings','Open-Air','Outdoor film events; seasonal programming to verify.'],
['Saudi Arabia','AlUla','Outdoor cinema events','Open-Air','Desert screening experiences; dates and operators to verify.'],
['United Arab Emirates','Dubai','Cinema Akil','Independent & Arthouse','Independent and international film programming.'],
['Saudi Arabia','Riyadh','VOX Cinemas','Contemporary','Commercial cinema exhibition.'],
['Kuwait','Kuwait City','Cinescape','Contemporary','Commercial cinema exhibition.'],
['Bahrain','Manama','Bahrain Cinema Company','Contemporary','Cinema operator; individual locations to verify.']
];
const facts=[
['Saudi Arabia','Commercial public cinemas reopened in 2018 after a decades-long absence.'],
['Morocco','Cinema Rif in Tangier is associated with the Cinémathèque de Tanger, an example of cinema heritage supporting contemporary film culture.'],
['Regional','Open-air screenings can take place in parks, courtyards, rooftops and desert settings. These are often seasonal events rather than permanent theatres.']
];
export default function Cinemas({lang}){const [country,C]=useState(''),[type,T]=useState(''),[q,Q]=useState('');const visible=venues.filter(v=>(!country||v[0]===country)&&(!type||v[3]===type)&&v.join(' ').toLowerCase().includes(q.toLowerCase()));return <section className="cinema-directory"><h2>{lang==='ar'?'دور السينما في العالم العربي':'Cinemas of the Arab World'}</h2><p>Discover the places where Arab cinema meets its audiences, from historic theatres to independent cinemas and outdoor screenings.</p><p className="catalogue-count">Preliminary editorial directory · Operating status, dates, addresses and official links awaiting verification.</p><div className="filters"><input aria-label="Search cinemas" placeholder="Search cinemas or cities" value={q} onChange={e=>Q(e.target.value)}/><select aria-label="Country" value={country} onChange={e=>C(e.target.value)}><option value="">All 22 Arab countries</option>{countries.map(c=><option key={c}>{c}</option>)}</select><select aria-label="Cinema type" value={type} onChange={e=>T(e.target.value)}><option value="">All cinema types</option>{['Historic','Independent & Arthouse','Open-Air','Contemporary','Lost & Forgotten'].map(t=><option key={t}>{t}</option>)}</select></div><p>{visible.length} preliminary listings</p><div className="people-grid">{visible.map(([country,city,name,type,description])=><article className="person-card" key={country+name}><small>{country} · {city} · {type}</small><h2>{name}</h2><p>{description}</p><small>Current status: Not verified</small>{!['Open-Air','Contemporary'].includes(type)&&<p><a href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+' '+city+' '+country)} target="_blank" rel="noopener noreferrer">Find on Google Maps</a><br/><small>Map search · exact location not verified</small></p>}</article>)}</div>{!visible.length&&<p>No research entries yet for this selection. This does not mean there are no cinemas.</p>}<section><h2>Interesting Facts & Cinema Heritage</h2><p>Editorial notes awaiting source verification.</p>{facts.map(([place,fact])=><article className="person-card" key={place}><small>{place}</small><p>{fact}</p></article>)}</section><section><h2>Open-Air Cinema</h2><p>Explore seasonal screenings, rooftop cinemas, parks and desert film events. Select Open-Air in the directory. Confirm event dates with the organizer before visiting.</p><button onClick={()=>{C('');Q('');T('Open-Air')}}>Show open-air listings</button></section></section>}
