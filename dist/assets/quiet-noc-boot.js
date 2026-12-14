// Sets the colour scheme before the first paint; quiet-noc.js applies it again later.
try{var t=localStorage.getItem('quiet-noc-theme');var dark=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';}catch(e){}
