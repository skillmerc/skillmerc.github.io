/* This script never sends data. Public click labels use the site's existing opt-out counter.
   Only a button press loads an exporter. The table reader never looks outside the example. */
(() => {
  'use strict';
  const doc = document, one = (sel,root=doc) => root.querySelector(sel), all = (sel,root=doc) => [...root.querySelectorAll(sel)];
  const stamp = new URL(doc.currentScript.src).search;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  const firefox = /Firefox\//.test(navigator.userAgent);
  for (const a of all('[data-firefox]')) {
    if (mobile) {a.href=a.dataset.for; a.textContent='See the extension';}
    else if (firefox) {a.href=a.dataset.firefox; a.textContent='Add to Firefox, free';}
  }
  if (firefox && !mobile) for (const a of all('[data-store-fox]')) {a.href=a.dataset.storeFox; a.textContent='Add to Firefox, free';}
  // Preserve both reviewed store destinations, including campaign tags, without guessing on a phone.
  if (firefox && !mobile) for (const parent of all('.hub .row-ctas')) {
    const a=one('a[href*="addons.mozilla.org"]',parent), b=one('a[href*="chromewebstore.google.com"]',parent);
    if (a && b) {parent.insertBefore(a,b); a.classList.remove('btn-line'); b.classList.add('btn-line');}
  }
  const download = (name, part, type) => {
    const a=doc.createElement('a'), url=URL.createObjectURL(new Blob([part],{type}));
    a.download=name; a.href=url; a.hidden=true;
    // Attached for Safari. Do not send a synthetic click through the statistics handler.
    a.addEventListener('click', e=>e.stopPropagation());
    doc.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  for (const btn of all('[data-show]')) {
    const el=doc.getElementById(btn.getAttribute('aria-controls'));
    if (!el) continue;
    btn.hidden=false;
    btn.addEventListener('click',()=>{
      el.hidden=!el.hidden; btn.setAttribute('aria-expanded',String(!el.hidden));
      one('span',btn).textContent=el.hidden?'+':'−';
      if (!el.hidden) el.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
    });
  }
  for (const btn of all('[data-chat-out]')) {
    btn.hidden=false;
    btn.addEventListener('click',async()=>{
      const root=btn.closest('[data-chat]'), msg=one('[role=status]',root);
      try {
        const lib=await import('./v13/chat.js'+stamp);
        const file=lib.exportOutput(lib.conversation(root.dataset.chat),btn.dataset.chatOut,{savedWith:true});
        download(file.name,file.data,file.mime); msg.textContent='Sample ready. Look in your downloads.';
      } catch {msg.textContent='Could not prepare the file. Try the sample PDF instead.';}
    });
  }
  for (const book of all('[data-book]')) {
    const home=book.dataset.book==='catalogue';
    const source=one(home?'.v-source':'.v-sheet',book), panel=home?one('.v-result',book):book;
    const output=one('.v-output',panel), bar=one('.v-save',panel), note=one('[data-msg]',bar);
    const error=one('.v-error',panel), wait=one('.v-wait',panel), table=one('table',source);
    const start=all('[data-run]',home?doc:book), expand=one('[data-expand]',book);
    const finished=one('.v-after',panel);
    let lib, data, pending=false;
    if (expand) {
      expand.hidden=false; const text=expand.textContent;
      expand.setAttribute('aria-expanded','false');expand.setAttribute('aria-controls',table.id);
      expand.addEventListener('click',()=>{
        const open=source.classList.toggle('v-unroll');
        expand.textContent=open?'Show fewer prices':text;expand.setAttribute('aria-expanded',String(open));
        if (!open) source.scrollIntoView({block:'start'});
      });
    }
    function show() {
      const result=doc.createElement('table'); result.className='v-table v-read';
      const head=result.createTHead().insertRow(), body=result.createTBody();
      const fields=home?[0,2]:data.headers.map((_,i)=>i);
      for (const title of ['#',...fields.map(i=>data.headers[i])]) {
        const th=doc.createElement('th'); th.scope='col'; th.textContent=title; head.append(th);
      }
      for (const [n,row] of data.rows.entries()) {
        const tr=body.insertRow();tr.style.setProperty('--row',Math.min(7,n));
        tr.insertCell().textContent=n+1;
        for (const i of fields) tr.insertCell().textContent=row[i];
      }
      const title=doc.createElement('strong');title.className='v-count';
      title.textContent=data.rows.length+' rows found · '+data.headers.length+' columns';
      const scroll=doc.createElement('div');scroll.className='v-preview-rows';scroll.tabIndex=0;
      scroll.setAttribute('role','region');scroll.setAttribute('aria-label','Extracted rows');scroll.append(result);
      output.replaceChildren(title,scroll);output.hidden=false;bar.hidden=false;wait.hidden=true;
      if (!home) source.hidden=true;
      if (finished) finished.hidden=false;
      book.classList.add('v-done');
      note.textContent='All '+data.rows.length+' rows';
      if (home) { one('.v-line span',panel).textContent='Ready'; }
      else {const back=doc.createElement('button'); back.type='button'; back.textContent='See original';
        back.addEventListener('click',()=>{book.classList.remove('v-done');source.hidden=false;wait.hidden=false;bar.hidden=true;output.hidden=true;one('[data-run]',wait).focus({preventScroll:true});});title.append(back);}
      one('button',bar).focus({preventScroll:true});
    }
    async function run(e) {
      e.preventDefault(); if (pending) return;
      pending=true;error.hidden=true;panel.setAttribute('aria-busy','true');
      const target=home?one('#kit',book):panel;
      if(home){if (location.hash!=='#kit') history.pushState(null,'','#kit');
        target.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});}
      try {
        lib=await import('./v13/reader.js'+stamp);
        data=lib.read(table); show();
      } catch {
        error.hidden=false;error.tabIndex=-1;error.focus({preventScroll:true});
      } finally {
        pending=false;panel.removeAttribute('aria-busy');
        if (home && matchMedia('(max-width: 850px)').matches) panel.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
      }
    }
    for (const el of start) {el.hidden=false;el.addEventListener('click',run);}
    for (const btn of all('[data-out]',bar)) btn.addEventListener('click',async()=>{
      if (!data) return;
      const type=btn.dataset.out, name=home?'skillmerc-prices':'sample-table';
      try {
        if(type==='copy') {
          await navigator.clipboard.writeText(lib.toCSV(data.headers,data.rows,{sep:'\t'}).replace(/^\uFEFF/,''));
          note.textContent='Copied '+data.rows.length+' rows';return;
        }
        const excel=type==='xlsx';
        const part=excel?lib.toXLSX(data.headers,data.rows,home?'Prices':'Example'):lib.toCSV(data.headers,data.rows);
        download(name+'.'+type,part,excel?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'text/csv;charset=utf-8');
        note.textContent=type.toUpperCase()+' ready';
      } catch {note.textContent=type==='copy'?'Copy blocked. Use CSV.':'Try the other format.';}
    });
  }
  // No wheel or touch handlers. Reading and purchasing are independent of the illustrations.
  const scenes=all('[data-flow],.v-work,.v-stage');
  if (!reduced.matches && scenes.length && 'IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('v-enter');observer.unobserve(entry.target);
      }
    },{threshold:.13});
    scenes.forEach(s=>observer.observe(s));
  }
})();
