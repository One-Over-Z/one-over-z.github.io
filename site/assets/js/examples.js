(() => {
  const lab = document.querySelector('.lab');
  if (lab) {
    const walk = !!document.querySelector('#sec-glauber') || location.pathname.includes('glauber');
    const $ = sel => lab.querySelector(sel);
    const letters = [...'abcdefgh'];
    const neighbors = letters.map((_,i)=>[i^4,...(i%4===0?[]:[i-1]),...(i%4===3?[]:[i+1])]);
    const inSet = (i,m) => !!(m & (1<<i));
    const blocked = (i,m) => neighbors[i].find(j=>inSet(j,m));
    const sets = Array.from({length:256},(_,i)=>i).filter(m=>letters.every((_,i)=>!inSet(i,m)||blocked(i,m)===undefined));
    const uniform = n => {
      let x;
      do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= 4294967296 - 4294967296 % n);
      return x % n;
    };
    let state=walk?0:37, steps=0, last=-1;
    const nodes = letters.map((letter,i)=>{
      const b=document.createElement('button');
      b.type='button';
      b.textContent=letter;
      if(walk) b.disabled=true;
      b.onclick=()=>{
        const conflict=blocked(i,state);
        if(conflict!==undefined) return update('An occupied neighbor blocks '+letter+'. They share an edge.');
        state^=1<<i;
        update();
      };
      $('.vertices').appendChild(b);
      return b;
    });
    function update(note) {
      nodes.forEach((b,i)=>{
        b.classList.toggle('chosen',inSet(i,state));
        b.classList.toggle('visited',last===i);
        b.setAttribute('aria-pressed',String(inSet(i,state)));
        b.setAttribute('aria-label','Vertex '+letters[i]);
      });
      const chosen=letters.filter((_,i)=>inSet(i,state));
      $('.set').textContent=chosen.length?'I = {'+chosen.join(', ')+'}':'I = ∅';
      $('.feedback').textContent=note || (walk?'Start with the empty set. Each step updates one random vertex.':'Select any vertex to add or remove it.');
      if(walk) $('.lab-label').textContent='Step '+steps;
    }
    if(walk){
      $('.draw').textContent='Step';
      $('.clear').textContent='Reset';
      $('.draw').onclick=()=>{
        const i=last=uniform(8);
        const conflict=blocked(i,state);
        const add=conflict===undefined && uniform(2);
        if(add) state|=1<<i;
        else state&=~(1<<i);
        steps++;
        update('Vertex '+letters[i]+(conflict!==undefined?' is blocked by '+letters[conflict]+'.':add?' was set to occupied.':' was set to empty.'));
      };
    }else{
      $('.draw').onclick=()=>{
        state=sets[uniform(sets.length)];
        update('Uniform draw. Each of the 41 independent sets has probability 1/41.');
      };
    }
    $('.clear').onclick=()=>{state=0;steps=0;last=-1;update()};
    update();
  }
  const range=document.getElementById('activity');
  if(range) {
    const display=()=>{
      const x=2**Number(range.value);
      const weights=[1,8,18,12,2].map((a,i)=>a*x**i);
      const z=weights.reduce((a,b)=>a+b);
      document.getElementById('activity-value').textContent=x;
      range.setAttribute('aria-valuetext','λ = '+x);
      document.querySelector('.bars').innerHTML=weights.map((w,i)=>{
        const p=w*100/z;
        return '<div><span>Size '+i+'</span><div><i style="width:'+p+'%"></i></div><span>'+(p<0.05?'&lt;0.1':p.toFixed(1))+'%</span></div>';
      }).join('');
      document.querySelector('.summary').textContent='Z = '+z+'   ·   Mean size = '+(weights.reduce((a,b,i)=>a+i*b,0)/z).toFixed(2);
    };
    range.addEventListener('input',display);
    display();
  }
})();
