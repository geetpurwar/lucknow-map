const e="sgc-story",n=()=>{try{const t=JSON.parse(localStorage.getItem(e));return t&&t.v===1&&Number.isFinite(t.money)&&t.money>=0?t:null}catch{return null}};export{e as KEY,n as saved};
