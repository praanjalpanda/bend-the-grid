// Runs algebra beside the page, so a hard question can't freeze it. The first message lists the files to load: js/maths/*, then the algebra library.
onmessage=e=>{if(!e.data.files)return postMessage(answerFor(e.data));try{importScripts(...e.data.files)}catch{}postMessage({ready:typeof nerdamer!=='undefined'})};
