'use strict';
// Enhancement only: the complete sample menu is readable without JavaScript.
const sections=[...document.querySelectorAll('.menu-section')];
const filters=[...document.querySelectorAll('[data-filter]')];
const search=document.querySelector('#menu-search');
const count=document.querySelector('#menu-count');
const empty=document.querySelector('#empty');
let category='all';
const normalize=(value)=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function filterMenu(){
 if(!search)return;
 const query=normalize(search.value);let total=0;
 sections.forEach(section=>{let visible=0;section.querySelectorAll('.dish').forEach(dish=>{const show=(category==='all'||section.dataset.category===category)&&normalize(dish.textContent).includes(query);dish.hidden=!show;if(show)visible++;});section.hidden=visible===0;total+=visible;});
 filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===category)));
 count.textContent=`${total} ${total===1?'preparat':'preparate'} afișate`;empty.hidden=total!==0;
}
if(search){document.querySelector('.menu-tools').hidden=false;filters.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;filterMenu();}));search.addEventListener('input',filterMenu);const requested=new URLSearchParams(location.search).get('categorie');if(filters.some(button=>button.dataset.filter===requested))category=requested;filterMenu();document.querySelector('#reset-menu').addEventListener('click',()=>{category='all';search.value='';filterMenu();search.focus();});}
document.querySelectorAll('img').forEach(img=>{const fail=()=>img.classList.add('failed');img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail();});
