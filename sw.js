const CACHE='cozy-pants-v1';
const CORE=[
 "./",
 "index.html",
 "apple-touch-icon.png",
 "cp_ankle.jpg",
 "cp_cord.jpg",
 "cp_crotch_rise_front.jpg",
 "cp_crotch_rise_rear.jpg",
 "cp_cut_crotch.jpg",
 "cp_cut_edges.jpg",
 "cp_cut_fold.jpg",
 "cp_divide.jpg",
 "cp_draw_rise.jpg",
 "cp_eyelets.jpg",
 "cp_fold.jpg",
 "cp_front_seam.jpg",
 "cp_horizontal_width.jpg",
 "cp_inseam.jpg",
 "cp_ippw.jpg",
 "cp_join.jpg",
 "cp_label_lf.jpg",
 "cp_label_lr.jpg",
 "cp_label_rf.jpg",
 "cp_label_rr.jpg",
 "cp_mark_width.jpg",
 "cp_pocket.jpg",
 "cp_pocket_spot.jpg",
 "cp_rear_seam.jpg",
 "cp_sqin.jpg",
 "cp_tcl.jpg",
 "cp_top_seam.jpg",
 "cp_tpl.jpg",
 "cp_vertical_length.jpg",
 "cp_waist_size.jpg",
 "cp_waistband.jpg",
 "cp_yards.jpg",
 "cp_zipper.jpg",
 "icon-192.png",
 "icon-512.png",
 "tpw_sketchbook.jpeg",
 "manifest.json"
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{ if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone()); return res; }).catch(()=>null);
    if(hit){ e.waitUntil(net); return hit; }
    const res=await net;
    if(res)return res;
    if(r.mode==='navigate')return (await c.match('index.html'))||Response.error();
    return Response.error();
  }));
});
