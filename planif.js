/* Module « Plan » de Mon Suivi CrossFit — planification muscu, course et activités.
   Depuis novembre 2026, ce fichier est la source de référence : il se modifie directement
   (il était auparavant généré à partir de l'artefact du planificateur, qui n'est plus utilisé).
   Les données vivent dans S.planif (sauvegarde locale + synchronisation Supabase de l'app). */
'use strict';
(function () {
  var PLCSS = "\n\n:host{display:block;color:var(--tx);font:14px/1.45 Barlow,system-ui,-apple-system,sans-serif;font-variant-numeric:tabular-nums;--bg:var(--cloud);--s1:var(--card);--s2:var(--sunk);--s3:var(--track);--bd:var(--line);--bd2:var(--seg0);--tx:var(--ink);--t2:var(--ink);--mu:var(--mute);--warn:var(--melon);--ok:var(--orchid);--bc:'Barlow Condensed',Barlow,system-ui,sans-serif}\n*{box-sizing:border-box}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--tx);outline-offset:2px}\n.wrap{padding:0 16px 24px;display:flex;flex-direction:column;gap:14px}\n\nh1,h2,h3,.bc{font-family:var(--bc);font-weight:700;letter-spacing:.01em;margin:0;line-height:1.05}\nh1{font-size:30px}@media(min-width:860px){h1{font-size:40px}}\nh2{font-size:24px}h3{font-size:18px}\np{margin:0}\n.mu{color:var(--mu)}.t2{color:var(--t2)}.small{font-size:12px}\n.eyebrow{font-family:var(--bc);font-weight:600;font-size:13.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}\n.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.between{justify-content:space-between}\n.col{display:flex;flex-direction:column;gap:8px}\n.grow{flex:1 1 auto;min-width:0}\n.card{background:var(--s1);border:1px solid var(--bd);border-radius:16px;padding:14px}\n@media(min-width:860px){.card{padding:16px}}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);font-weight:600;font-size:13.5px;white-space:nowrap}\n.btn.primary{background:var(--tx);color:var(--bg);border-color:var(--tx)}\n.btn.ghost{background:transparent}\n.btn.danger{border-color:color-mix(in srgb,var(--pl-rd) 60%,transparent);color:var(--pl-rd);background:transparent}.qbtn{flex-direction:column;gap:2px;white-space:normal;padding:10px 14px;width:100%;text-align:center;line-height:1.25}\n.b-ok{border-color:color-mix(in srgb,var(--pl-te) 65%,transparent);background:color-mix(in srgb,var(--pl-te) 14%,transparent);color:var(--pl-te)}\n.b-log{border-color:color-mix(in srgb,var(--pl-bl) 65%,transparent);background:color-mix(in srgb,var(--pl-bl) 14%,transparent);color:var(--pl-bl)}\n.b-skip{border-color:color-mix(in srgb,var(--pl-rd) 60%,transparent);background:color-mix(in srgb,var(--pl-rd) 10%,transparent);color:var(--pl-rd)}\n.b-edit{border-color:color-mix(in srgb,var(--pl-or) 65%,transparent);background:color-mix(in srgb,var(--pl-or) 12%,transparent);color:var(--pl-or)}\n.b-order{border-color:color-mix(in srgb,var(--pl-vi) 65%,transparent);background:color-mix(in srgb,var(--pl-vi) 14%,transparent);color:var(--pl-vi)}\n.btn.sm{min-height:44px;padding:0 12px;font-size:13.5px;border-radius:10px}\n.btn{min-width:44px}\n.acts2{display:flex;flex-wrap:wrap;gap:8px}.acts2>.col{flex-basis:100%}\n.exline{display:flex;align-items:center;gap:8px}\n.exsum{flex:1;min-width:0;min-height:44px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;padding:4px 0;background:none;border:0;text-align:left;color:inherit}\n.exsum .n{font-weight:600}\n.exsum.open{flex:1}\n/* Boutons teintés : texte rapproché de la couleur du texte pour rester lisible dans les deux thèmes */\n.b-ok{color:color-mix(in srgb,var(--pl-te) 72%,var(--tx))}.b-log{color:color-mix(in srgb,var(--pl-bl) 72%,var(--tx))}.b-skip{color:color-mix(in srgb,var(--pl-rd) 72%,var(--tx))}.b-edit{color:color-mix(in srgb,var(--pl-or) 72%,var(--tx))}.b-order{color:color-mix(in srgb,var(--pl-vi) 72%,var(--tx))}\n.btn.icon{width:44px;padding:0}\n.btn[disabled]{opacity:.35;cursor:default}\n.chip{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border-radius:999px;border:1px solid var(--bd);background:transparent;color:var(--t2);font-size:13.5px;font-weight:500;flex:none}\n.chip.on{color:var(--tx)}\n.dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}\n.pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;padding:3px 8px;border-radius:999px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.scrollx{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}\n.scrollx::-webkit-scrollbar{display:none}\n.tabs{display:flex;gap:4px;background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:4px}\n.tab{min-height:44px;padding:0 16px;border-radius:10px;border:0;background:transparent;color:var(--t2);font-weight:600}\n.tab.on{background:var(--tx);color:var(--bg)}\n.bnav{position:fixed;left:0;right:0;bottom:0;z-index:20;background:#12161A;border-top:1px solid var(--bd);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;padding:6px 8px calc(6px + env(safe-area-inset-bottom))}\n.bnav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:54px;border:0;border-radius:12px;background:transparent;color:var(--mu);font-size:12px;font-weight:600}\n.bnav button.on{background:var(--s3);color:#fff}\n.status{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--mu)}\n.kline{display:flex;gap:4px;background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:10px 6px}\n.kq{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px}\n.kq .small{white-space:nowrap}\n.kpis{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}\n.kpi{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:2px;min-width:0}\n.kpi .l{font-size:12px;color:var(--mu);text-transform:uppercase;letter-spacing:.08em}\n.kpi .v{font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.05}\n.alert{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;line-height:1.45;padding:10px 12px;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--t2)}\n.alert.warn{border-color:rgba(255,179,87,.5);background:rgba(255,179,87,.10);color:var(--tx)}\n.wk{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start}\n.wk-main{flex:999 1 600px;min-width:0;display:flex;flex-direction:column;gap:8px}\n.wk-side{flex:1 1 340px;min-width:0}\n.wgrid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}\n.dcol{display:flex;flex-direction:column;gap:6px;min-width:0;padding:6px;border-radius:12px;border:1px solid transparent}\n.dcol.today{background:var(--s2);border-color:var(--bd2)}\n.dhead{display:flex;justify-content:space-between;align-items:center;padding:2px 2px 4px}\n.dname{font-family:var(--bc);font-weight:600;font-size:16px;letter-spacing:.06em;text-transform:uppercase;color:var(--t2)}\n.dnum{font-size:13.5px;color:var(--mu)}\n.dnum.today{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;border-radius:13px;background:var(--tx);color:var(--bg);font-weight:700}\n.sess{display:flex;flex-direction:column;align-items:flex-start;gap:5px;width:100%;text-align:left;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);min-width:0}\n.sess.on{background:var(--s3)}\n.sess .t{font-weight:600;font-size:13.5px;line-height:1.3;overflow-wrap:anywhere}\n.sess .m{font-size:12px;line-height:1.35;color:var(--mu);overflow-wrap:anywhere}\n.done-tag{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;color:var(--pl-okt,var(--ok))}\n.rest{display:flex;align-items:center;justify-content:center;min-height:64px;border:1px dashed var(--bd);border-radius:12px;color:var(--mu);font-size:12px}\n.strip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}\n.strip button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:64px;padding:4px 0;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--tx)}\n.strip button.today{border-color:var(--bd2)}\n.strip button.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}\n.strip .n{font-family:var(--bc);font-weight:700;font-size:18px;line-height:1}\n.strip .l{font-size:12px;font-weight:600;text-transform:uppercase}\n.dots{display:flex;gap:3px;min-height:6px;flex-wrap:wrap;justify-content:center}\n.dots .dot{width:6px;height:6px}\n.items .it{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:9px 0;border-top:1px solid var(--bd)}\n.it .n{font-weight:500}\n.it .s{font-family:var(--bc);font-weight:600;font-size:18px;line-height:1.1;text-align:right}\n.it .no{font-size:12px;color:var(--mu)}\n.it .lo{font-size:13.5px;font-weight:600;text-align:right}\n.it .ed{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}\n.it .ed input{flex:1 1 110px;min-width:0}\n.linkbtn{border:0;background:transparent;color:var(--mu);font-size:12px;padding:6px 0;text-decoration:underline;text-underline-offset:2px;min-height:32px}\n.rpe{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:2px;width:100%}\n.rpe-ends{display:flex;justify-content:space-between;font-size:12px}\n.rpe button{position:relative;width:100%;height:48px;padding:0;border:0;border-radius:3px;color:#0F1215;font-family:var(--bc);font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center}\n.rpe button:first-child{border-radius:10px 3px 3px 10px}.rpe button:last-child{border-radius:3px 10px 10px 3px}\n.rpe button span{color:var(--tx)}\n.rpe button[style*=\"background:#\"] span{color:#FFFFFF;text-shadow:0 1px 2px rgba(0,0,0,.5)}\n.rpe button.on{outline:3px solid var(--tx);outline-offset:1px;z-index:1;transform:scaleY(1.12)}\n.rpe button.on span{color:#0F1215;text-shadow:none}\n/* Chiffres lisibles sur les couleurs claires de l’échelle (contraste ≥ 4,5:1) */\n.rpe button[style*=\"background:#4E9A7F\"] span,.rpe button[style*=\"background:#62AD84\"] span,.rpe button[style*=\"background:#86B86F\"] span,.rpe button[style*=\"background:#B5BE5E\"] span,.rpe button[style*=\"background:#D9B44F\"] span,.rpe button[style*=\"background:#E79A45\"] span,.rpe button[style*=\"background:#EC7D43\"] span,.rpe button[style*=\"background:#E8603F\"] span{color:#0F1215;text-shadow:none}\n.rpe button.plan::after{content:'';position:absolute;left:50%;bottom:-7px;transform:translateX(-50%);border:5px solid transparent;border-bottom-color:var(--tx);border-top:0}\n.advice{font-size:13.5px;line-height:1.45;padding:10px 12px;border-radius:10px;border:1px solid color-mix(in srgb,var(--ok) 50%,transparent);background:color-mix(in srgb,var(--ok) 8%,transparent)}\n.advice.warn{border-color:var(--warn);background:rgba(255,179,87,.10)}\ninput.in,select.in,textarea.in{width:100%;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);font-size:16px}input.in[type=date],input.in[type=time]{-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%;text-align:left}input.in::-webkit-date-and-time-value{text-align:left}.field{min-width:0}\ntextarea.in{padding:10px 12px;min-height:72px;resize:vertical}\nselect.in{appearance:none;background-image:linear-gradient(45deg,transparent 50%,#9AA4AE 50%),linear-gradient(135deg,#9AA4AE 50%,transparent 50%);background-position:calc(100% - 18px) 19px,calc(100% - 13px) 19px;background-size:5px 5px;background-repeat:no-repeat;padding-right:32px}\n.field{display:flex;flex-direction:column;gap:4px;min-width:0}\n.field>span{font-size:12px;color:var(--mu)}\n.fgrid{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}\n.fgrid.w2{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}\n.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}\n.cal .h{text-align:center;font-family:var(--bc);font-weight:600;font-size:13.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--mu)}\n.cal button{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:58px;min-width:0;padding:12px 2px 6px;border-radius:10px;border:1px solid var(--bd);background:var(--s2);color:var(--tx);text-align:left}\n@media(min-width:860px){.cal button{align-items:stretch;min-height:100px;padding:14px 6px 6px}}\n.cal button.out{opacity:.45}\n.cal button.today{border-color:var(--mu)}\n.cal button.on{border-color:var(--tx);background:var(--s3)}\n.cal .num{font-family:var(--bc);font-weight:700;font-size:16px;line-height:1;color:var(--t2)}\n.cal .chipm{display:block;font-size:12px;font-weight:600;line-height:1.25;padding:2px 6px;border-radius:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cal .stripe{position:absolute;left:5px;right:5px;top:5px;height:4px;border-radius:2px}\n.plist{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}\n.blocks{display:flex;gap:3px;height:28px;border-radius:8px;overflow:hidden}\n.blocks span{display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:#14181C;min-width:0;overflow:hidden;white-space:nowrap;padding:0 4px}\n.bars{display:flex;align-items:flex-end;gap:4px;height:210px;overflow-x:auto;overflow-y:hidden}\n.bars button{flex:1 0 44px;min-width:44px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;padding:0;border:0;background:transparent;color:var(--tx)}\n.bars .lab{font-family:var(--bc);font-weight:600;font-size:12px;min-height:15px;white-space:nowrap}\n.bars .bar{display:flex;flex-direction:column-reverse;width:76%;max-width:44px;border-radius:6px 6px 3px 3px;overflow:hidden}\n.bars .wn{font-family:var(--bc);font-weight:700;font-size:12px;color:var(--mu);min-height:16px;white-space:nowrap}\n.bars .cur .wn{color:var(--tx)}\n.bars .cur .bar{outline:2px solid var(--tx);outline-offset:2px}\n.bars .var{font-size:12px;font-weight:600;min-height:13px;color:var(--mu)}\n.bars .var.hot{color:var(--warn)}\n.legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--t2)}\n.legend span{display:inline-flex;align-items:center;gap:6px}\n.legend i{display:inline-block;width:12px;height:12px;border-radius:3px}\ntable.tb{width:100%;border-collapse:collapse;font-size:13.5px}\n.tb th{text-align:left;color:var(--mu);font-size:12px;text-transform:uppercase;letter-spacing:.06em;font-weight:600;padding:6px 6px}\n.tb td{padding:8px 6px;border-top:1px solid var(--bd);vertical-align:top}\n.tb tr.cur td{background:var(--s3)}\n.wcard{display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:12px;border:1px solid var(--bd);background:var(--bg)}\n.wcard.cur{border-color:var(--tx)}\n.badge{display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:32px;padding:0 8px;border-radius:9px;font-family:var(--bc);font-weight:700;font-size:15px;color:#14181C}\n.sheet{position:fixed;inset:0;z-index:240;background:rgba(5,7,9,.72);display:flex;justify-content:center;align-items:stretch}\n.sheet-in{width:100%;max-width:820px;background:var(--bg);display:flex;flex-direction:column;min-height:0;height:100%}\n@media(min-width:860px){.sheet{padding:24px}.sheet-in{border:1px solid var(--bd);border-radius:18px;overflow:hidden}}\n.sheet-head{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid var(--bd);background:var(--s1)}\n.sheet-head h2{flex:1;text-align:center;font-size:18px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sheet-body{flex:1;overflow-y:auto;padding:14px 12px calc(30px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:14px;-webkit-overflow-scrolling:touch}\n@media(min-width:860px){.sheet-body{padding:18px 20px 30px}}\n.sec{display:flex;flex-direction:column;gap:10px}\n.sec>h3{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.sub{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}\n.exr{background:var(--bg);border:1px solid var(--bd);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}\n.presets{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}\n.preset{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);min-height:56px}\n.preset b{font-size:13.5px}.preset span{font-size:12px;color:var(--mu)}\n.preset.on{border-color:var(--tx);background:var(--s3)}\n.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(104px + env(safe-area-inset-bottom));z-index:260;background:var(--tx);color:var(--bg);font-weight:600;padding:10px 16px;border-radius:12px;font-size:13.5px;box-shadow:0 6px 24px rgba(0,0,0,.4);max-width:calc(100% - 32px)}\n@media(min-width:860px){.toast{bottom:28px}}\n.empty{display:flex;flex-direction:column;gap:12px;align-items:flex-start}\n.kindbtn{display:flex;gap:12px;align-items:center;text-align:left;width:100%;padding:14px;border-radius:14px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);min-height:64px}\n.kindbtn b{display:block;font-size:15px}.kindbtn span{font-size:12px;color:var(--mu)}\n.swatch{width:44px;height:44px;border-radius:10px;border:2px solid transparent}\n.swatch.on{border-color:var(--tx)}\n.hr{height:1px;background:var(--bd);border:0;margin:2px 0}\n.restbtn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--bd);background:var(--s2);color:var(--t2);border-radius:999px;padding:4px 12px;font-size:13.5px;font-weight:600;min-height:44px;margin-right:4px}\n.restbtn svg{width:14px;height:14px}\n.xadd{width:100%;margin-top:10px;border-style:dashed;color:var(--t2)}\n.xbar{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px dashed var(--bd);border-radius:12px;background:var(--s2)}\n.xchips{display:flex;flex-wrap:wrap;gap:6px}\n.xchip{min-height:36px;font-size:13.5px}.xchip svg{width:14px;height:14px}\n.xrm{border:0;background:transparent;color:var(--mu);font-size:18px;line-height:1;padding:0 0 0 4px;min-height:28px;cursor:pointer}\n.pains{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:3px}\n.pains button{min-height:44px;padding:0;border-radius:8px;border:1px solid transparent;font-weight:700;font-size:13.5px;color:var(--tx);background:hsl(var(--h) 45% 50% / .16)}\n.pains button.on{background:hsl(var(--h) 60% 50%);color:#0F1215;border-color:var(--tx)}\n.sumcard{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--ok) 55%,transparent);background:color-mix(in srgb,var(--ok) 8%,transparent)}\n.sumgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n.sumgrid div{display:flex;flex-direction:column;gap:2px}\n.sumgrid .l{font-size:12px;color:var(--mu);text-transform:uppercase;letter-spacing:.06em}\n.sumgrid .v{font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.05}\n.wkhead{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:10px;width:100%}\n.exmeta{display:flex;align-items:center;gap:6px 10px;margin-top:10px}\n.exmeta .restbtn{flex:none;margin:0}\n.exmeta .prog{flex:1 1 0;min-width:0;font-size:12px;line-height:1.35;color:var(--t2)}\n.exnote{margin-top:8px;padding:8px 10px;border-radius:10px;background:var(--s2);color:var(--tx);line-height:1.45;display:flex;flex-wrap:wrap;align-items:center;gap:6px}\n.exnote.prev{color:var(--t2)}\n.exnote span{color:var(--t2);font-weight:600}\n.swtag{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:6px;padding:6px 10px;border-radius:10px;background:var(--s2);color:var(--t2)}\n.swp .xchips{margin:2px 0}\n.run{position:fixed;inset:0;z-index:80;background:var(--bg);display:flex;flex-direction:column;overflow:hidden}\n.runhead{display:flex;align-items:center;gap:8px;padding:calc(30px + env(safe-area-inset-top)) 12px 8px;border-bottom:1px solid var(--bd);flex:none}\n.runtt{font-size:15px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rundots{display:flex;gap:6px;overflow-x:auto;padding:10px 12px;flex:none;scrollbar-width:none}\n.rundots::-webkit-scrollbar{display:none}\n.rundots>:first-child{margin-left:auto}.rundots>:last-child{margin-right:auto}\n.rd{flex:none;min-width:44px;height:44px;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--mu);font-weight:700;font-size:15px}\n.rd.done{background:color-mix(in srgb,var(--ok) 18%,transparent);color:var(--pl-okt,var(--ok));border-color:color-mix(in srgb,var(--ok) 50%,transparent)}\n.rd.part{color:var(--tx);border-color:var(--warn)}\n.rd.skip{opacity:.55}\n.rd.on{outline:2px solid var(--tx);outline-offset:1px;color:var(--tx)}\n.runrest{display:flex;align-items:center;gap:6px;margin:0 12px;padding:8px 10px 8px 14px;border-radius:16px;background:var(--s2);border:1px solid var(--bd);flex:none}\n.runrest>.col{flex:1;min-width:0}\n.runt{font-family:var(--bc);font-size:42px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}\n.runt.end{color:var(--ok)}\n.runrest.end{background:color-mix(in srgb,var(--ok) 22%,var(--s2));border-color:var(--ok);animation:restend 1s ease-in-out 3}\n@keyframes restend{50%{background:color-mix(in srgb,var(--ok) 45%,var(--s2))}}\n@media (prefers-reduced-motion:reduce){.runrest.end{animation:none}}\n.runbody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 16px 0;display:flex;flex-direction:column;gap:14px;max-width:640px;width:100%;margin:0 auto}\n.runname{font-size:30px;line-height:1.05}\n.runsub{display:flex;flex-direction:column;gap:2px;font-size:13.5px}\n.runset{font-family:var(--bc);font-size:24px;font-weight:700;color:var(--ok)}\n.runlast{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:12px;background:var(--s2);font-size:15px}\n.runsets{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.runsets .chip{color:var(--tx);min-height:36px}\n.runfields{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n@media (max-width:359px){.runfields{grid-template-columns:1fr}}\n.runf{display:flex;flex-direction:column;gap:4px;min-width:0}\n.runst{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:5px}\n.runst .btn{min-height:56px;font-size:24px;padding:0}\n.runin{min-height:56px;text-align:center;font-family:var(--bc);font-size:24px;font-weight:700;padding:0 2px;width:100%}\n.runcue summary{cursor:pointer;font-size:13.5px;font-weight:600;color:var(--t2);min-height:44px;display:flex;align-items:center}\n.runfoot{display:flex;flex-direction:column;gap:8px;margin-top:auto;position:sticky;bottom:0;z-index:2;padding:18px 0 calc(12px + env(safe-area-inset-bottom));background:linear-gradient(to bottom,transparent,var(--bg) 16px)}\n.runmain{min-height:60px;font-size:18px}\n.runbtn{min-height:52px;font-size:16px}\n.cues{list-style:none;margin:8px 0 0;padding:7px 10px 7px 12px;border-left:3px solid var(--bd);background:var(--s2);border-radius:4px 10px 10px 4px}\n.cues li{position:relative;padding-left:12px;font-size:13.5px;line-height:1.4;color:var(--tx)}\n.cues li+li{margin-top:3px}\n.cues li:before{content:'';position:absolute;left:0;top:.62em;width:4px;height:4px;border-radius:50%;background:var(--mu)}\n.timer{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(98px + env(safe-area-inset-bottom));z-index:250;display:flex;align-items:center;gap:10px;background:#E8ECEF;color:#0F1215;border-radius:16px;padding:8px 10px 8px 16px;box-shadow:0 8px 30px rgba(0,0,0,.5);max-width:calc(100% - 24px)}\n@media(min-width:860px){.timer{bottom:24px}}\n.timer[hidden]{display:none}\n.timer .lbl{max-width:96px;line-height:1.2}\n.timer .t{font-family:var(--bc);font-weight:700;font-size:30px;min-width:72px}\n.timer .t.end{color:#B4561A}\n.timer button{white-space:nowrap;min-height:40px;border-radius:10px;border:1px solid #C9D1D8;background:#fff;color:#0F1215;font-weight:600;padding:0 10px}\n.scrollx .pill{flex:none}\n.ex{display:flex;flex-direction:column;gap:6px;padding:12px 0;border-top:1px solid var(--bd)}\n.exh{display:flex;align-items:center;gap:8px}.exh .n{flex:1;font-weight:600;font-size:15px}\n.tag{font-size:12px;font-weight:600;color:var(--warn);border:1px solid rgba(255,179,87,.5);border-radius:999px;padding:1px 7px}\n.pgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;background:var(--bg);border:1px solid var(--bd);border-radius:12px;padding:8px 4px}\n.pc{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;text-align:center}\n.pl{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--mu)}\n.pv{font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.1}\n.pv small{font-family:inherit;font-size:12px;font-weight:500;color:var(--mu);display:block}\n.ex.skipped .pgrid{opacity:.4}\n.realrow.skip span{font-size:13.5px;font-weight:600;color:var(--pl-rd)}\n.realrow.acts{display:grid;grid-template-columns:1fr 1fr auto;gap:6px}\n.realrow.acts .btn{white-space:normal;padding:0 8px;line-height:1.2;text-align:center}\n@media(max-width:520px){.realrow.acts .b-ok svg{display:none}}\n.realrow{display:flex;flex-wrap:wrap;align-items:center;gap:6px;justify-content:space-between}\n.realrow.done span{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:var(--ok)}\n.realrow.done b{color:var(--tx)}\n.sgrid{display:grid;grid-template-columns:44px repeat(3,minmax(0,1fr)) 40px;gap:6px;align-items:center}\n.snum{min-height:44px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:var(--t2);font-weight:700;font-size:13.5px;padding:0}\n.snum.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}\n.sdq{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.sdq .btn{min-height:44px;padding:0 4px}\n.sgrid .pl{text-align:center}\n.snum{font-family:var(--bc);font-weight:700;font-size:15px;color:var(--mu)}\n.lg{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:6px}\n.lg input::-webkit-outer-spin-button,.lg input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}\n.lg input{-moz-appearance:textfield}\n.lgres{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:13.5px;margin-top:6px;padding:8px 10px;border-radius:10px;background:var(--s2);border:1px solid var(--bd)}\n.bars .barw{position:relative;display:flex;justify-content:center;align-items:flex-end;width:100%}\n.bars .mark{position:absolute;left:8%;right:8%;height:3px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px #0F1215}\n.card.col>.pill,.col>.pill{align-self:flex-start}\n.wgrid .sess .pill{font-size:12px;letter-spacing:.02em;padding:2px 6px}\n.wgrid .sess .m{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n\n.phead{padding:calc(30px + env(safe-area-inset-top)) 0 4px}\n.phead .eyebrow{font-size:12px;letter-spacing:.13em}\n.phead h1{font-family:var(--bc);font-weight:700;text-transform:uppercase;font-size:44px;letter-spacing:.006em;line-height:.9;margin-top:5px}\n.subnav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:4px}\n.subnav button{min-height:40px;border:0;border-radius:10px;background:transparent;color:var(--mu);font-weight:600;font-size:13.5px;padding:0 4px}\n.subnav button.on{background:var(--aqua);color:var(--onacc)}\n.subnav button{min-height:44px}\n.card{border-radius:20px}\n.btn{border-radius:14px}\n.btn.sm{border-radius:999px}\n.btn.primary{background:var(--aqua);color:var(--onacc);border-color:var(--aqua)}\n.strip button.on{background:var(--aqua);color:var(--onacc);border-color:var(--aqua)}\n.chip{min-height:44px}\n.phead .eyebrow{font-size:12px}\n/* Détail de séance compact (lot 5) */\n.ex.exline{flex-direction:row;align-items:center;gap:10px;padding:6px 0}\n.ex .exsum{flex:1;min-width:0;min-height:44px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;padding:4px 0;background:none;border:0;text-align:left;color:inherit;font:inherit}\n.ex .exsum .n{font-weight:600}\n.exline .btn{flex:none}\n.acts2{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.acts2>.row{flex:0 1 auto;width:auto}\n.acts2>.col{flex:1 1 100%}\n/* Analyse (lot 6) : prévu en pâle, repère du prévu sur les semaines faites */\n.bars .bar.ghost{opacity:.42}\n.legend i.lg-ghost{background:var(--mu);opacity:.42}\n.blocks span[style*=\"#6B7680\"],.badge[style*=\"#6B7680\"],.bars [style*=\"#6B7680\"]{color:#FFFFFF}\n.exline[data-sw]{position:relative;overflow:hidden;touch-action:pan-y}\n.exline[data-sw]>:not(.exswipe){transform:translateX(var(--sx,0px));transition:transform .2s ease}\n.exline[data-sw].swiped{--sx:-104px}\n.exline[data-sw].dragging>*{transition:none}\n.exswipe{position:absolute;top:0;right:0;bottom:0;width:104px;min-height:44px;border:0;border-radius:10px 0 0 10px;background:#B3261E;color:#FFFFFF;font:700 15px Barlow,system-ui,sans-serif;cursor:pointer;transform:translateX(calc(104px + var(--sx,0px)));transition:transform .2s ease}\n.exline[data-sw].dragging .exswipe{transition:none}\n.danger-t{color:var(--pl-rd)}\n.rmlist{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 0;border-top:1px solid var(--bd)}\n.rmlist>span{flex:1 1 100%}\n@media (prefers-reduced-motion:reduce){.exline[data-sw]>*,.exswipe{transition:none}}\n.exnum{flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:var(--s2);color:var(--t2);font:700 13.5px var(--bc),sans-serif}\n.exsch{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:3px}\n.ldpill{display:inline-flex;align-items:center;min-height:24px;padding:0 9px;border-radius:999px;border:1px solid var(--bd);color:var(--tx);font-weight:700;font-size:13.5px}\n.rpet{color:var(--t2)}\n.ckc{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--tx);display:inline-flex;align-items:center;justify-content:center;font:700 12px var(--bc),sans-serif;cursor:pointer;padding:0;position:relative;z-index:0}\n.ckc::before{content:'';position:absolute;left:8px;top:8px;width:28px;height:28px;box-sizing:border-box;border-radius:50%;border:2px solid color-mix(in srgb,var(--ok) 60%,var(--bd));z-index:-1}\n.ckc svg{width:14px;height:14px}\n.ckc.on{color:var(--pl-onok,#0F1215)}\n.ckc.on::before{background:var(--ok);border-color:var(--ok)}\n.ckc.part::before{border-style:dashed}\n.ckc.skip{color:var(--pl-rd)}\n.ckc.skip::before{border-color:var(--pl-rd)}\n.pgline{display:flex;align-items:center;gap:6px}\n.pgcard{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;border:1px solid var(--bd);background:var(--s2)}\n.pgcard.fin{border-color:color-mix(in srgb,var(--ok) 55%,transparent)}\n.eyebrow-s{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--t2)}\n.pgstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:center;text-align:center}\n.pgstats>div{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}\n.pgstats .v{font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.1}\n.pgstats .l{font-size:12px;color:var(--t2)}\n.durbtn{display:flex;align-items:center;gap:4px;min-height:44px;padding:0 10px;background:none;border:0;font:inherit;font-size:13.5px;font-weight:700;color:var(--aqua)}\n.durbtn svg{width:14px;height:14px}\n.durlink{background:none;border:0;padding:0;min-height:44px;font:inherit;font-weight:700;color:var(--aqua);text-decoration:underline}\n.dured{display:flex;align-items:flex-end;gap:8px}\n.dured .field{flex:1;min-width:0}\n.dured .btn{flex:none;min-height:44px}\n.pgbar{height:8px;border-radius:999px;background:var(--s1);overflow:hidden}\n.pgbar i{display:block;height:100%;border-radius:999px;background:var(--ok)}\n.setlist{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:14px;border:1px solid var(--bd);background:var(--s1)}\n.setlist ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}\n.srow{display:grid;grid-template-columns:24px minmax(0,1fr) auto 32px;align-items:center;gap:8px;min-height:44px;border-top:1px solid var(--bd)}\n.srow:first-child{border-top:0}\n.srow .sn{color:var(--t2);font-weight:700}\n.srow .sr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}\n.srow .sk{font-weight:600;text-align:right;white-space:nowrap}\n.srow .sk small{font-size:12px;font-weight:500;color:var(--t2)}\n.srow .sc{width:28px;height:28px;border-radius:50%;border:2px solid var(--bd);display:inline-flex;align-items:center;justify-content:center;justify-self:end}\n.srow.done .sc{background:var(--ok);border-color:var(--ok);color:var(--pl-onok,#0F1215)}\n.srow.todo .sr,.srow.todo .sk{color:var(--t2);font-weight:500}\n.srow.todo .sr b{font-weight:600}\n.srow.cur{background:color-mix(in srgb,var(--ok) 10%,transparent);border-radius:10px;border-top-color:transparent;margin:0 -8px;padding:0 8px}\n.srow.cur .sc{border-color:var(--ok)}\n.sdelta{font-weight:700;font-size:13.5px}\n.sdelta.up{color:var(--pl-okt,var(--ok))}\n.sdelta.dn{color:var(--warn)}\n.sx{display:inline-flex;align-items:center;min-height:22px;padding:0 8px;border-radius:999px;background:var(--s2);color:var(--t2);font-size:12px;font-weight:700}\n.sx.cur{background:transparent;color:var(--pl-okt,var(--ok));padding:0}\n.exline.reord{background:color-mix(in srgb,var(--pl-pu,#8E6BC9) 6%,transparent)}\n.mvb{width:44px;height:44px;font-size:18px}\n.mvb[disabled]{opacity:.35}\n.srowb{display:grid;grid-template-columns:24px minmax(0,1fr) auto 32px;align-items:center;gap:8px;width:100%;min-height:44px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}\n.srow.done{display:block}\n.srow.edit{background:color-mix(in srgb,var(--pl-pu,#8E6BC9) 12%,transparent);border-radius:10px;margin:0 -8px;padding:0 8px}\n.sedbar{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--pl-pu,#8E6BC9) 12%,transparent)}\n.ordlist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}\n.ordrow{display:flex;align-items:center;gap:10px;min-height:52px;border-top:1px solid var(--bd)}\n.ordrow:first-child{border-top:0}\n.ordrow .n{flex:1;min-width:0;font-weight:600}\n.ordrow.cur .n{color:var(--pl-okt,var(--ok))}\n.sslink{display:flex;justify-content:center;padding:2px 0 6px}\n.debrief{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:14px;border:1px solid var(--bd);background:var(--s1)}\n.debrief ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}\n.debrief li{display:flex;flex-direction:column;gap:2px;padding:10px 0;border-top:1px solid var(--bd)}\n.debrief li:first-child{border-top:0}\n.debrief li .n{font-weight:700}\n.swrow{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;padding:4px 0;border-bottom:1px solid var(--bd)}\n.sw{flex:none;position:relative;width:52px;height:44px;border:0;background:none;padding:0;cursor:pointer}\n.sw i{position:absolute;left:0;top:10px;width:52px;height:24px;border-radius:999px;background:var(--s3,var(--bd));transition:background .15s}\n.sw i::after{content:'';position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#FFFFFF;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .15s}\n.sw.on i{background:var(--ok)}\n.sw.on i::after{transform:translateX(28px)}\n.badge[style*=\"var(--pl-\"],.blocks span[style*=\"var(--pl-\"]{color:var(--pl-onb,#14181C)}\n.kq .v{font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.1;white-space:nowrap}\n.kq>i{display:block;align-self:stretch;height:4px;border-radius:2px;background:var(--track);margin:6px 6px 0;overflow:hidden}\n.kq>i>i{display:block;height:100%}\n.kline{padding:14px 8px;border-radius:20px}\n.strip{gap:3px}\n.strip button{border:0;background:var(--track);min-height:62px}\n.strip button.today{box-shadow:inset 0 0 0 1.5px var(--bd2)}\n.strip button.on{box-shadow:none}\n.strip .l{text-transform:none}\n.strip .dot{width:7px;height:7px;box-sizing:border-box}\n.strip button.on .dot{border-color:var(--onacc)!important}\n.dname{font-family:inherit;font-size:12px;letter-spacing:.13em;font-weight:600;color:var(--mu);margin:10px 6px 2px}\n.sess.band{flex-direction:row;align-items:center;gap:6px;padding:14px 8px 14px 18px;border-radius:20px}\n.bm{flex:1;min-width:0;display:block}\n.be{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--mu)}\n.be.ok{color:var(--pl-okt,var(--ok))}\n.be.ec{color:color-mix(in srgb,var(--c) 62%,var(--tx))}\n.bt{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.15;text-transform:uppercase}\n.bs{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:13.5px;color:var(--mu);margin-top:1px}\n.bx{flex:none;width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;color:var(--mu)}\n.sess.band.fill{background:var(--c);border-color:var(--c);color:var(--on)}\n.sess.band.fill .be,.sess.band.fill .bs{color:color-mix(in srgb,var(--on) 82%,var(--c))}\n.sess.band.fill .bx{color:var(--on)}\n.sess.band.edge{border-color:color-mix(in srgb,var(--c) 55%,var(--bd));background:var(--s1)}\n.phead h1{font-size:24px;line-height:1.1;margin-top:1px}\n.padd{min-height:44px;border-radius:999px;padding:0 14px}\n.card.pgs{padding:4px 16px;border-radius:20px;display:block}\n.pgl{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:8px 0;background:none;border:0;color:var(--tx);text-align:left;font:inherit}\n.pgl+.pgl{border-top:1px solid var(--bd)}\n.pgl .dot{width:9px;height:9px}\n.pgt{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;font-size:13.5px;line-height:1.3;color:var(--mu);overflow:hidden}\n.pgt b{color:var(--tx)}\n.pgl i{display:block;height:4px;border-radius:2px;background:var(--track);margin-top:6px;overflow:hidden}\n.pgl i i{height:100%;margin:0}\n.pgl.off{opacity:.6}\n.dname.tod{color:var(--tx)}\n.dname{display:flex;align-items:center;gap:8px;margin:10px 6px 0}\n.todb{background:var(--aqua);color:var(--onacc);border-radius:999px;padding:2px 9px;letter-spacing:.06em}\n.arow{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 8px 10px 16px;border-radius:16px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);text-align:left;font:inherit}\n.arow .dot{width:9px;height:9px;box-sizing:border-box}\n.arow b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.arow .small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.arow .arr{flex:none;width:28px;text-align:center;color:var(--mu);font-size:18px}\n.arow .done-tag{flex:none}\n.rest0{font-weight:500;letter-spacing:.04em;text-transform:none}\n.wksum{margin:0;text-align:center;color:var(--mu);line-height:1.5}\n.tlink{align-self:center;min-height:44px;padding:0 14px;background:none;border:0;font:inherit;font-size:13.5px;font-weight:700;color:var(--aqua)}\ndiv.sess.band{padding:14px 12px 14px 18px}\n.bm{background:none;border:0;color:inherit;text-align:left;font:inherit;padding:0}\n button.bx{background:none;border:0}\n.bgo{flex:none;width:52px;height:52px;border-radius:50%;border:0;background:var(--on);color:var(--c);display:flex;align-items:center;justify-content:center}\n.bgo svg{width:20px;height:20px;margin-left:3px}\n.card.dsel{border-radius:20px;border-color:color-mix(in srgb,var(--c) 55%,var(--bd))}\n.dhd{display:flex;align-items:flex-start;gap:2px}\n.dtt{font-family:var(--bc);font-weight:700;font-size:30px;line-height:1.1;text-transform:uppercase;margin-top:4px}\n.btn.icon.bare{border:0;background:none;color:var(--mu);flex:none}\n.dtiles{display:flex;gap:6px}\n.dtiles>div{flex:1;min-width:0;background:var(--track);border-radius:12px;padding:9px 6px;text-align:center}\n.dtiles b{display:block;font-family:var(--bc);font-weight:700;font-size:18px;line-height:1.1}\n.dtiles span{font-size:12px;color:var(--mu)}\n.morep{padding:10px;border-radius:14px;background:var(--s2,var(--track))}\n.cxd{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--warn) 45%,var(--bd));background:color-mix(in srgb,var(--warn) 7%,transparent)}\n.cxo{display:block;width:100%;text-align:left;min-height:44px;padding:11px 14px;border-radius:12px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);font:inherit}\n.cxo b{display:block;font-size:15px}\n.cxo span{display:block;font-size:13.5px;color:var(--mu);margin-top:2px;line-height:1.4}\n.cxr b{text-decoration:line-through;color:var(--mu)}\n.chip.evch.on{background:var(--aqua);border-color:var(--aqua);color:var(--onacc);font-weight:700}\n.evc{border-radius:20px;border-color:color-mix(in srgb,#E0B000 50%,var(--bd))}\n.evh{display:flex;gap:12px;align-items:flex-start}\n.evi{flex:none;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,#E0B000 18%,transparent);color:color-mix(in srgb,#E0B000 70%,var(--tx))}\n.evi svg{width:18px;height:18px}\n.evt{display:block;font-family:var(--bc);font-weight:700;font-size:24px;line-height:1.15;text-transform:uppercase}\n.evl{display:flex;flex-direction:column;margin-top:10px;border-top:1px solid var(--bd)}\n.evr{display:flex;gap:10px;align-items:center;min-height:52px;padding:8px 0;border-bottom:1px solid var(--bd);cursor:pointer}\n.evr{position:relative}\n.evr input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}\n.evb{flex:none;width:24px;height:24px;border-radius:7px;border:2px solid var(--bd2);display:flex;align-items:center;justify-content:center;color:transparent}\n.evr input:checked+.evb{background:var(--aqua);border-color:var(--aqua);color:var(--onacc)}\n.evr input:focus-visible+.evb{outline:2px solid var(--aqua);outline-offset:2px}\n.evr b{display:block;font-size:13.5px}\n.evr .small{display:block}\n.evr.off b{color:var(--mu);text-decoration:line-through}\n.card.evnext{padding:2px 16px;border-radius:20px}\n.evn{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 0;background:none;border:0;color:var(--tx);text-align:left;font:inherit}\n.evn+.evn{border-top:1px solid var(--bd)}\n.evn b{display:block;font-size:15px}\n.evn .small{display:block}\n.evn .arr{flex:none;color:var(--mu);font-size:18px}\n.skic{flex:none;vertical-align:-3px;margin-right:4px}\n.skh{margin:6px 2px 0;font-size:13.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mu)}\n.skcard{display:flex;align-items:center;gap:12px;width:100%;text-align:left;color:var(--tx);min-height:64px}\n.skcard .grow{display:flex;flex-direction:column;gap:2px;min-width:0}\n.skcard b{font-size:16px}\n.skcard.soon{opacity:.6}\n.skb{width:46px;height:46px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--sk) 22%,transparent);color:color-mix(in srgb,var(--sk) 72%,var(--tx))}\n.skb .skic{margin:0}\n.skb.lg{width:54px;height:54px}\n.skpills{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}\n.skpill{font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;background:color-mix(in srgb,var(--sk) 18%,transparent);color:color-mix(in srgb,var(--sk) 55%,var(--tx))}\n.skpill.g{background:var(--s2);color:var(--mu)}\n.skcard .chev{margin-left:auto;font-size:24px;color:var(--mu)}\n.vh{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;clip:rect(0 0 0 0)}\n.skimp{position:relative;cursor:pointer}\n.skimp:focus-within{outline:2px solid var(--pl-te);outline-offset:2px}\n.skfiche{border-color:color-mix(in srgb,var(--sk) 45%,var(--bd))}\n.ske{display:block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:color-mix(in srgb,var(--sk) 55%,var(--tx))}\n.skph{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}\n.skph>div{background:var(--s2);border-radius:12px;padding:8px;font-size:12px;line-height:1.3;color:var(--mu)}\n.skph b{display:block;color:var(--tx);font-family:var(--bc);font-size:15px}\n.skph>div.cur{outline:2px solid var(--sk);color:var(--tx)}\n.skrow{display:flex;gap:10px;align-items:baseline;padding:8px 0;border-top:1px solid var(--bd)}\n.skrow .grow{display:flex;flex-direction:column;min-width:0}\n.skc{font-family:var(--bc);font-weight:700;color:color-mix(in srgb,var(--sk) 55%,var(--tx));width:18px;flex:none}\n.skl{font-size:13.5px;font-weight:700;color:var(--mu);margin-top:4px}\n.skdays{display:flex;gap:2px}\n.skdays .skd{flex:1;min-width:0;padding:0}\n.skd{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:var(--tx);font-weight:700;font-size:13.5px;padding:0 8px}\n.skd.wide{padding:0 14px}\n.skd.on{background:var(--sk);border-color:var(--sk);color:var(--pl-skon,#1A1033)}\n.skopt{display:flex;gap:10px;align-items:flex-start;text-align:left;width:100%;padding:12px;border:1px solid var(--bd);border-radius:14px;background:transparent;color:var(--tx);min-height:44px}\n.skopt>span:last-child{display:flex;flex-direction:column;gap:2px}\n.skopt.on{border-color:var(--sk);background:color-mix(in srgb,var(--sk) 10%,transparent)}\n.skr{width:20px;height:20px;border-radius:50%;border:2px solid var(--mu);flex:none;margin-top:2px}\n.skopt.on .skr{border:6px solid var(--sk)}\n.sksum{background:var(--s2);border-radius:14px;padding:12px;font-size:13.5px;line-height:1.5;color:var(--mu)}\n.sksum b{color:var(--tx)}\n.btn.primary.skgo{background:var(--sk);border-color:var(--sk);color:var(--pl-skon,#1A1033)}\n.skcode{display:inline-block;font-family:var(--bc);font-weight:700;font-size:13.5px;color:var(--mu);margin-right:6px}\n.skwarm{margin:0;line-height:1.45}\n.skfeu{display:flex;flex-direction:column;gap:8px}\n.skfb{flex:1;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:var(--tx);font-weight:700}\n.skfb.f-vert.on{background:#2F8F55;border-color:#2F8F55;color:#fff}\n.skfb.f-orange.on{background:#E39A2D;border-color:#E39A2D;color:#1A1206}\n.skfb.f-rouge.on{background:#D2453C;border-color:#D2453C;color:#fff}\n.skfx{margin:0;padding:8px 10px;border-radius:10px;line-height:1.45}\n.skfx.f-orange{background:color-mix(in srgb,#E39A2D 16%,transparent)}\n.skfx.f-rouge{background:color-mix(in srgb,#D2453C 16%,transparent)}\n.skbox{display:flex;flex-direction:column;gap:3px;border-radius:14px;padding:10px 12px;font-size:13.5px;line-height:1.45}\n.skbox b{font-size:12px;letter-spacing:.08em;text-transform:uppercase}\n.skbox.f{background:color-mix(in srgb,var(--sk) 13%,transparent)}\n.skbox.f b{color:color-mix(in srgb,var(--sk) 55%,var(--tx))}\n.skbox.st{background:color-mix(in srgb,#D2453C 12%,transparent)}\n.skbox.st b{color:color-mix(in srgb,#E0574D 70%,var(--tx))}\n.skbox.ad{background:color-mix(in srgb,#E39A2D 14%,transparent)}\n.skbox.ad b{color:color-mix(in srgb,#E39A2D 60%,var(--tx))}\n.skbil{display:flex;flex-direction:column;gap:6px;border:1px solid color-mix(in srgb,var(--sk) 50%,var(--bd));border-radius:16px;padding:12px}\n.skbt{font-size:15px}\n.skck{display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-height:48px;padding:6px 0;border:0;border-bottom:1px solid var(--bd);background:transparent;color:var(--tx);font-size:15px}\n.skck i{width:26px;height:26px;border-radius:8px;border:2px solid var(--mu);flex:none;display:flex;align-items:center;justify-content:center;font-style:normal}\n.skck.on i{background:var(--ok);border-color:var(--ok);color:var(--pl-onok,#0F1215)}\n.skck i svg{width:16px;height:16px;margin:0}\n.skck>span{display:flex;flex-direction:column;gap:2px}\n.skck em{font-style:normal;font-size:12px;color:var(--mu)}\n.sktst{display:grid;grid-template-columns:1fr auto auto auto;column-gap:14px;font-size:13.5px;align-items:center}\n.sktst>span{padding:7px 0;border-bottom:1px solid var(--bd)}\n.sktst .h{font-size:12px;font-weight:700;color:var(--mu);letter-spacing:.06em;text-transform:uppercase}\n.sktst .up{color:var(--ok);font-weight:700}\n.sktst .mu{color:var(--mu)}\n.plkind{border-color:color-mix(in srgb,#9BD45B 50%,var(--bd))}\n.pltag{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:99px;margin-right:6px;vertical-align:1px}\n.pl-co{background:color-mix(in srgb,#5FB7CF 20%,transparent);color:color-mix(in srgb,#5FB7CF 48%,var(--tx))}\n.pl-ex{background:color-mix(in srgb,#7FB843 20%,transparent);color:color-mix(in srgb,#7FB843 48%,var(--tx))}\n.pl-in{background:color-mix(in srgb,#E0883A 20%,transparent);color:color-mix(in srgb,#E0883A 48%,var(--tx))}\n.plbars i.pl-co{background:#5FB7CF}\n.plbars i.pl-ex{background:#7FB843}\n.plbars i.pl-in{background:#E0883A}\n.plst{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px}\n.plst>div{background:var(--s2);border-radius:12px;padding:8px 10px}\n.plst small{display:block;font-size:12px;font-weight:700;color:var(--mu)}\n.plst b{font-family:var(--bc);font-size:24px}\n.plsc{display:flex;gap:2px}\n.plsb{flex:1;min-width:0;min-height:44px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:var(--tx);font-weight:700;padding:0}\n.plsb.on{background:var(--ok);border-color:var(--ok);color:#0F1215}\n.plsb.hi.on{background:#E39A2D;border-color:#E39A2D;color:#1A1206}\n.plbars{display:flex;align-items:flex-end;gap:6px;height:150px}\n.plbars>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px;min-width:0}\n.plcol{display:flex;flex-direction:column;width:100%;gap:2px}\n.plcol i{display:block;width:100%;border-radius:3px}\n.plv{font-size:12px;font-weight:700}\n.plw{font-size:12px;color:var(--mu);white-space:nowrap}\n.ivdots{display:flex;gap:5px;justify-content:center;flex-wrap:wrap}\n.ivdots i{width:10px;height:10px;border-radius:50%;background:var(--s3)}\n.ivdots i.d{background:var(--pl-te)}\n.ivdots i.c{background:transparent;box-shadow:inset 0 0 0 2px var(--pl-te)}\n.plfg{background:color-mix(in srgb,#9BD45B 8%,transparent);border-radius:12px;padding:8px}\n.plq{display:flex;background:var(--s2);border-radius:12px;padding:3px;gap:3px}\n.plq button{flex:1;min-width:0;min-height:44px;border-radius:9px;border:0;background:transparent;color:var(--mu);font-weight:700;font-size:13.5px;padding:0 4px}\n.plq button.on{background:var(--s1,var(--bg));color:var(--tx);box-shadow:0 0 0 1px var(--bd)}\n.hold{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;background:var(--s2);border:1px solid var(--bd)}\n.hold .holdgo{min-height:52px}\n.hold.hlive{align-items:center;text-align:center;padding:16px 12px}\n.hold.hlive .btn{align-self:stretch}\n.holdl{font-weight:700;font-size:15px}\n.hold.ph-prep .holdl,.hold.ph-sw .holdl{color:var(--mu)}\n.holdt{font-family:var(--bc);font-weight:700;font-size:88px;line-height:1;font-variant-numeric:tabular-nums}\n.hold.ph-hold .holdt{color:color-mix(in srgb,var(--pl-te) 80%,var(--tx))}\n.holdbar{align-self:stretch;height:8px;border-radius:4px;background:var(--s3);overflow:hidden}\n.holdbar i{display:block;height:100%;background:var(--pl-te);transition:width .2s linear}\n.hold.hdone b{display:flex;align-items:center;gap:6px;font-size:15px}\n.hold.hdone .btn{align-self:flex-start}\n.evg{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.evres{margin-top:12px;padding-top:12px;border-top:1px solid var(--bd);display:flex;flex-direction:column;gap:10px}\n.evrh{font-size:15px}\n.evbig b{display:block;font-family:var(--bc);font-weight:700;font-size:40px;line-height:1;color:color-mix(in srgb,#E0B000 70%,var(--tx))}\n.evbig span{display:block;font-size:13.5px;color:var(--mu);margin-top:4px}\n.evrank{display:flex;align-items:center;gap:6px;margin:0;font-weight:700;font-size:15px}\n.evnote{margin:0;font-style:italic;color:var(--mu);font-size:13.5px}\n.evep{display:flex;flex-direction:column}\n.evep>div{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--bd);font-size:13.5px}\n.evep>div>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.evep>div>b{flex:none}\n.stepq{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:12px;border:1px dashed var(--bd)}\n.stepq .btn{align-self:flex-start}\n.dblm{display:block;margin-top:4px;color:var(--t2)}\n.stpv summary{min-height:44px;display:flex;align-items:center;cursor:pointer}\n.stepr{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--s2)}\n.sstag{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:22px;padding:0 6px;margin-right:8px;border-radius:6px;background:var(--aqua);color:var(--onacc);font-family:var(--bc);font-weight:700;font-size:13.5px;vertical-align:2px}\n.ex.ssg{border-left:3px solid var(--aqua);padding-left:10px}\n.ex.ssg.ssin{border-top:1px dashed var(--bd)}\n.legend i.lg-mark{height:3px;width:14px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px #0F1215}\n";

  if (typeof S === 'undefined') return;
  // ---------- Utilitaires ----------
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var parseISO = function (s) { var a = String(s || '').split('-').map(Number); return (a[0] && a[1] && a[2]) ? new Date(a[0], a[1] - 1, a[2]) : null; };
  var addDays = function (d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
  var mondayOf = function (d) { return addDays(d, -((d.getDay() + 6) % 7)); };
  var dayDiff = function (a, b) { return Math.round((a - b) / 86400000); };
  var today0 = function () { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
  var dow = function (d) { return (d.getDay() + 6) % 7; };
  var fmtN = function (x) { return String(Math.round(x * 10) / 10).replace('.', ','); };
  var kg = function (x) { return fmtN(x) + ' kg'; };
  var r25 = function (x) { return Math.round(x / 2.5) * 2.5; };
  var r05 = function (x) { return Math.round(x * 2) / 2; };
  var num = function (v, d) { var n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : (d === undefined ? 0 : d); };
  var uid = function () { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var rpeNum = function (s) { var p = String(s).split(/[–-]/); return p.length > 1 ? (num(p[0]) + num(p[1])) / 2 : num(p[0]); };
  // 1RM estimé : Epley sur les répétitions faites + répétitions en réserve (10 − RPE)
  var e1rm = function (kgv, reps, rpe) { kgv = num(kgv); reps = num(reps); if (!(kgv > 0 && reps > 0)) return null; var rir = rpe ? Math.max(0, 10 - num(rpe)) : 0, tot = reps + rir; if (tot <= 1) return kgv; return kgv * (1 + tot / 30); };
  var thou = function (x) { var s = String(Math.round(x)); return s.length > 3 ? s.slice(0, -3) + ' ' + s.slice(-3) : s; };
  var JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  var JOURSL = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var MOISL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var dLabel = function (d) { return JOURSL[dow(d)] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]; };
  var tint = function (c, a) { return 'color-mix(in srgb, ' + c + ' ' + Math.round(a * 100) + '%, transparent)'; };
  var PALV = { '#FF9F43': 'var(--pl-or)', '#5AA9FF': 'var(--pl-te)', '#C792EA': 'var(--pl-vi)', '#7FE0C9': 'var(--pl-te)', '#E8D36A': 'var(--pl-ye)', '#F59BC0': 'var(--pl-pk)', '#9FB4C7': 'var(--pl-gy)', '#3D7BD9': 'var(--pl-db)', '#B794F6': 'var(--pl-sk)', '#F28C6B': 'var(--pl-kp)', '#9BD45B': 'var(--pl-pl)' };
  var ICON = {
    trophy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/></svg>',
    pen: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    note: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 20h8M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/></svg>',
    belloff: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M6 16V11a6 6 0 0 1 9.5-4.9M18 11v5l1.5 2H8M10 20.5a2 2 0 0 0 4 0M3 3l18 18"/></svg>',
    left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
    warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:1px"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:1px"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    week: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
    month: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 10h18M3 15h18M9 10v11M15 10v11"/></svg>',
    progs: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h9M3 12h14M3 18h18"/></svg>',
    chart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20V13M11 20V9M17 20V5M3 20h18"/></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };

  // ---------- Modèles ----------
  var GOALS = {
    hyp: { label: 'Hypertrophie', sh: 'Hyp.', color: '#FFC37A', rest: '2–3 min', desc: '8–10 reps · 62,5 → 72,5 % du 1RM', week: function (k) { return { s: 4, r: [10, 9, 8, 8, 8, 8, 8, 8, 8][k] || 8, p: 62.5 + 2.5 * k, rpe: k < 2 ? '7' : (k < 3 ? '7–8' : '8') }; } },
    force: { label: 'Force', sh: 'Force', color: '#FF8A4C', rest: '3 min', desc: '5 → 3 reps · 75 → 85 % du 1RM', week: function (k) { return { s: 5, r: [5, 5, 4, 3, 3, 3, 3, 3, 3][k] || 3, p: 75 + 2.5 * k, rpe: ['7', '7–8', '8', '8–9'][k] || '9' }; } },
    max: { label: 'Force max', sh: 'Max', color: '#F2555A', rest: '3–5 min', desc: '3 → 1 reps · 85 → 92,5 % du 1RM', week: function (k) { return { s: k < 2 ? 4 : 3, r: [3, 2, 2, 1, 1, 1, 1][k] || 1, p: Math.min(95, 85 + 2.5 * k), rpe: ['8', '8–9', '9', '9'][k] || '9' }; } },
    endu: { label: 'Endurance de force', sh: 'Endu.', color: '#E8D36A', rest: '60–90 s', desc: '15 → 12 reps · 55 → 67,5 % du 1RM', week: function (k) { return { s: 3, r: k < 2 ? 15 : 12, p: k < 2 ? 55 + 2.5 * k : Math.min(67.5, 62.5 + 2.5 * (k - 2)), rpe: k < 1 ? '7' : (k < 2 ? '7–8' : '8') }; } },
    puis: { label: 'Puissance', sh: 'Puiss.', color: '#F59BC0', rest: '2–3 min', desc: '2–3 reps explosives · 60 → 70 % du 1RM', week: function (k) { return { s: k < 2 ? 6 : 5, r: k < 3 ? 3 : 2, p: Math.min(75, 60 + 2.5 * k), rpe: '5–6' }; } },
    perso: { label: 'Personnalisé', sh: 'Perso', color: '#9FB4C7', rest: 'à ta main', desc: 'Ton schéma de départ + ta progression', week: function (k, c) { return { s: c.s, r: c.r, p: c.p0 + c.inc * k, rpe: String(c.rpe) }; } }
  };
  var GOAL_ORDER = ['hyp', 'force', 'max', 'endu', 'puis', 'perso'];
  var DEF_CUSTOM = { s: 4, r: 6, p0: 70, inc: 2.5, rpe: 8 };
  var CYCLE_PRESETS = [
    { id: 'force14', label: 'Force · 14 semaines', desc: 'Hypertrophie → Force → Force max + test', blocks: [{ goal: 'hyp', weeks: 5, end: 'deload' }, { goal: 'force', weeks: 5, end: 'deload' }, { goal: 'max', weeks: 4, end: 'test' }] },
    { id: 'force6', label: 'Force · 6 semaines', desc: '5 semaines de force puis test 1RM', blocks: [{ goal: 'force', weeks: 6, end: 'test' }] },
    { id: 'hyp8', label: 'Hypertrophie · 8 semaines', desc: '2 blocs de 4 semaines avec décharge', blocks: [{ goal: 'hyp', weeks: 4, end: 'deload' }, { goal: 'hyp', weeks: 4, end: 'deload' }] },
    { id: 'endu6', label: 'Endurance de force · 6 sem.', desc: 'Séries longues, repos courts', blocks: [{ goal: 'endu', weeks: 6, end: 'deload' }] },
    { id: 'puis4', label: 'Puissance · 4 semaines', desc: 'Charges moyennes, vitesse max', blocks: [{ goal: 'puis', weeks: 4, end: 'deload' }] },
    { id: 'perso', label: 'Personnalisé', desc: 'Tu fixes séries, reps, % et progression', blocks: [{ goal: 'perso', weeks: 4, end: 'deload' }] }
  ];
  var RUN_PRESETS = [
    { id: 'reprise', label: 'Reprise course continue', desc: '1 sortie / sem, +2 min jusqu’à 40 min', weeks: 12, deloadEvery: 0, deloadPct: 25, capPct: 15, runs: [{ name: 'Course continue', day: 6, type: 'continu', startMin: 20, mode: 'min', inc: 2, maxMin: 40, rpe: 4, note: 'Allure facile, aisance respiratoire' }] },
    { id: 'marche', label: 'Marche / course', desc: 'Retour progressif, 2 séances / sem', weeks: 8, deloadEvery: 4, deloadPct: 25, capPct: 15, runs: [{ name: 'Marche-course', day: 2, type: 'intervalles', reps0: 6, repsInc: 1, maxReps: 12, effort: 2, recup: 1, warm: 5, rpe: 5, note: 'Course facile / marche active' }, { name: 'Marche-course', day: 6, type: 'intervalles', reps0: 6, repsInc: 1, maxReps: 12, effort: 2, recup: 1, warm: 5, rpe: 5, note: 'Course facile / marche active' }] },
    { id: 'base10', label: 'Base 10 km · 3 séances', desc: 'Footing, fractionné court, sortie longue', weeks: 10, deloadEvery: 4, deloadPct: 25, capPct: 10, runs: [{ name: 'Footing', day: 1, type: 'continu', startMin: 30, mode: 'pct', inc: 5, maxMin: 45, rpe: 4, note: 'Zone 2' }, { name: 'Fractionné', day: 3, type: 'intervalles', reps0: 6, repsInc: 1, maxReps: 10, effort: 2, recup: 1.5, warm: 15, rpe: 7, note: 'Allure 10 km, récup trottinée' }, { name: 'Sortie longue', day: 6, type: 'continu', startMin: 45, mode: 'pct', inc: 8, maxMin: 80, rpe: 4, note: 'Très facile' }] },
    { id: 'vide', label: 'Vide', desc: 'Je crée mes séances moi-même', weeks: 8, deloadEvery: 0, deloadPct: 25, capPct: 15, runs: [] }
  ];
  var FIXED_PRESETS = [
    { id: 'cf', label: 'CrossFit · lun + jeu', desc: '2 séances box de 60 min', name: 'CrossFit', color: '#C792EA', weeks: 14, fixed: [{ name: 'CrossFit — WOD box', day: 0, dur: 60, rpe: 7, note: 'Soir', detail: 'WOD de la box\nTractions strictes 5×2–3 RIR 1–2' }, { name: 'CrossFit — WOD box', day: 3, dur: 60, rpe: 7, note: 'Soir', detail: 'WOD de la box' }] },
    { id: 'hsr', label: 'Rééduc HSR', desc: 'Achille + coude, 3 séances', name: 'Rééduc HSR', color: '#7FE0C9', weeks: 14, fixed: [{ name: 'HSR Achille', day: 1, dur: 20, rpe: 5, note: 'Lourd et lent', detail: 'Mollets debout unilatéral 3×8\nMollets assis (soléaire) 3×8' }, { name: 'HSR coude', day: 2, dur: 15, rpe: 4, note: '15 RM', detail: 'Extension de poignet 3×15\nInclinaison radiale 3×15\nProno-supination 3×15' }, { name: 'HSR Achille + coude', day: 6, dur: 30, rpe: 5, note: '', detail: 'Mollets debout unilatéral 3×8\nMollets assis 3×8\nCoude 3 exercices 3×15' }] },
    { id: 'mob', label: 'Mobilité', desc: '2 × 20 min', name: 'Mobilité', color: '#E8D36A', weeks: 8, fixed: [{ name: 'Mobilité', day: 2, dur: 20, rpe: 3, note: '', detail: 'Hanches, chevilles, épaules' }, { name: 'Mobilité', day: 4, dur: 20, rpe: 3, note: '', detail: 'Hanches, chevilles, épaules' }] },
    { id: 'vide', label: 'Vide', desc: 'Je crée mes séances moi-même', name: '', color: '#C792EA', weeks: 8, fixed: [] }
  ];
  var KIND = {
    muscu: { label: 'Musculation', color: '#FF9F43', desc: 'Cycles et blocs : force, hypertrophie, endurance de force…' },
    course: { label: 'Course à pied', color: '#5AA9FF', desc: 'Progression de durée, fractionné, semaines allégées' },
    fixe: { label: 'Activité fixe', color: '#C792EA', desc: 'CrossFit, rééduc, mobilité : séances récurrentes' }
  };
  var COLORS = ['#FF9F43', '#5AA9FF', '#C792EA', '#7FE0C9', '#E8D36A', '#F59BC0', '#9FB4C7', '#3D7BD9'];
  var EX_MODES = [['pct', 'Principal (% du 1RM)'], ['kg', 'Charge en kg'], ['reps', 'Poids du corps'], ['dbl', 'Double progression (selon tes séances)'], ['plan', 'Progression planifiée (paliers)'], ['libre', 'Texte libre']];
  var FX_MODES = [['plan', 'Séries · reps · charge (paliers)'], ['dbl', 'Double progression (selon tes séances)'], ['libre', 'Texte libre']];
  /* Modèle HSR (Beyer et al. 2015) : 15 → 6 RM sur 12 semaines, tempo lent */
  /* Saisie rapide de paliers : « 2x15, 3x15 8kg, 3x12 2sem, 4x10 @10 rpe8 » → un palier par élément, chacun dure 1 semaine (ou « N sem »). La charge se reporte d'un palier à l'autre tant qu'elle n'est pas redonnée. */
  var parseSteps = function (txt, base, w0) {
    base = base || {}; var w = Math.max(1, Math.round(num(w0, 1))) || 1, kg = num(base.kg, 0) || 0, rpe = base.rpe, rest = base.rest, out = [], bad = [];
    String(txt || '').split(/(?:;|\n|,(?!\d+(?:[.,]\d+)?\s*kg))+|\s+(?:puis|then|→|->)\s+/i).forEach(function (raw) {
      var t = raw.trim(); if (!t) return;
      var m = t.match(/^(\d+)\s*[x×*]\s*(\d+(?:\s*[-–]\s*\d+)?)/i); if (!m) { bad.push(t); return; }
      var r = t.slice(m[0].length), k = r.match(/@?\s*(\d+(?:[.,]\d+)?)\s*kg|@\s*(\d+(?:[.,]\d+)?)/i), q = r.match(/rpe\s*(\d+(?:[.,]\d+)?)/i), d = r.match(/(\d+)\s*(?:sem|sm|semaines?|wk|w)\b/i);
      if (k) kg = num(String(k[1] || k[2]).replace(',', '.'), kg); if (q) rpe = num(q[1].replace(',', '.'), rpe);
      var reps = m[2].replace(/\s+/g, '').replace('–', '-'); out.push({ w: w, sets: +m[1], reps: /-/.test(reps) ? reps : +reps, kg: kg, rpe: rpe, rest: rest });
      w += d ? Math.max(1, +d[1]) : 1;
    });
    return { steps: out, bad: bad };
  };
  var HSR_STEPS = [{ w: 1, sets: 3, reps: 15, rpe: 8, rest: '2 min' }, { w: 2, sets: 3, reps: 12, rpe: 8, rest: '2 min' }, { w: 4, sets: 4, reps: 10, rpe: 8, rest: '2–3 min' }, { w: 6, sets: 4, reps: 8, rpe: 8, rest: '2–3 min' }, { w: 9, sets: 4, reps: 6, rpe: 8, rest: '3 min' }];

  var sampleSessions = function () {
    return [
      { id: uid(), name: 'Muscu A — Squat / Bench', day: 1, dur: 70, exercises: [
        { id: uid(), name: 'Back squat', mode: 'pct', orm: 120, offset: 0 },
        { id: uid(), name: 'Développé couché', mode: 'pct', orm: 90, offset: 0 },
        { id: uid(), name: 'Tractions strictes', mode: 'reps', sets: 5, reps: 3, incReps: 0.5, maxReps: 8, note: 'RIR 1–2' },
        { id: uid(), name: 'Rowing buste appuyé', mode: 'kg', sets: 3, reps: 10, startKg: 22, incKg: 1, note: 'Haltères, RPE 8' },
        { id: uid(), name: 'Hip thrust', mode: 'kg', sets: 3, reps: 10, startKg: 80, incKg: 2.5, note: 'RPE 8' }] },
      { id: uid(), name: 'Muscu B — Soulevé de terre / Press', day: 5, dur: 70, exercises: [
        { id: uid(), name: 'Soulevé de terre', mode: 'pct', orm: 150, offset: 0 },
        { id: uid(), name: 'Strict press', mode: 'pct', orm: 55, offset: 0 },
        { id: uid(), name: 'Squat secondaire', mode: 'pct', orm: 120, offset: -10 },
        { id: uid(), name: 'Tractions strictes', mode: 'reps', sets: 5, reps: 3, incReps: 0.5, maxReps: 8, note: 'RIR 1–2' },
        { id: uid(), name: 'Rowing poulie basse', mode: 'kg', sets: 3, reps: 10, startKg: 50, incKg: 2.5, note: 'RPE 8' }] }
    ];
  };
  var withIds = function (list) { return (list || []).map(function (x) { var y = clone(x); y.id = uid(); return y; }); };
  var newBlocks = function (bl) { return bl.map(function (b) { return { goal: b.goal, weeks: b.weeks, end: b.end, custom: clone(DEF_CUSTOM) }; }); };
  var nextMondayISO = function () { return iso(mondayOf(today0())); };
  var newProgram = function (kind) {
    var base = { id: uid(), kind: kind, name: '', start: nextMondayISO(), color: KIND[kind].color, logs: {}, overrides: {}, createdAt: Date.now() };
    if (kind === 'muscu') { base.name = 'Cycle force'; base.preset = 'force14'; base.blocks = newBlocks(CYCLE_PRESETS[0].blocks); base.sessions = []; }
    if (kind === 'course') { var rp = RUN_PRESETS[0]; base.name = rp.label; base.preset = rp.id; base.weeks = rp.weeks; base.deloadEvery = rp.deloadEvery; base.deloadPct = rp.deloadPct; base.capPct = rp.capPct; base.runs = withIds(rp.runs); }
    if (kind === 'fixe') { var fp = FIXED_PRESETS[0]; base.name = fp.name; base.preset = fp.id; base.color = fp.color; base.weeks = fp.weeks; base.fixed = withIds(fp.fixed); }
    var used = state.programs.map(function (q) { return q.color; });
    if (used.indexOf(base.color) >= 0) { var free = COLORS.filter(function (c) { return used.indexOf(c) < 0; }); if (free.length) base.color = free[0]; }
    return base;
  };

  // ---------- Moteur de génération ----------
  /* Séances supprimées (p.cancels['w|sid']) et semaines « décalées » (p.pauses[w]) :
     quand une séance prévue est supprimée avec « décaler la suite », la semaine w compte comme une pause.
     À partir de la semaine suivante, chaque semaine reprend le contenu prévu une semaine plus tôt (gwOf) et le programme dure une semaine de plus.
     Les clés (logs, overrides, déplacements) restent en semaines du calendrier ; seul le contenu généré suit gwOf. */
  var pauseList = function (p) { return Object.keys(p.pauses || {}).filter(function (k) { return p.pauses[k]; }).map(function (k) { return num(k, 0) | 0; }).filter(function (k) { return k > 0; }); };
  var gwOf = function (p, w) { var n = 0; pauseList(p).forEach(function (k) { if (k < w) n++; }); return Math.max(1, w - n); };
  var isCancelled = function (p, w, sid) { return !!(p.cancels || {})[w + '|' + sid]; };
  var progLen0 = function (p) { if (p.kind === 'muscu') return Math.max(1, (p.blocks || []).reduce(function (a, b) { return a + Math.max(1, num(b.weeks, 1) | 0); }, 0)); return Math.max(1, num(p.weeks, 1) | 0); };
  var progLen = function (p) { var b = progLen0(p); return b + pauseList(p).filter(function (k) { return k <= b; }).length; };
  var progStart = function (p) { return mondayOf(parseISO(p.start) || today0()); };
  var progEnd = function (p) { return addDays(progStart(p), progLen(p) * 7 - 1); };
  var weekOf = function (p, date) { var dd = dayDiff(mondayOf(date), progStart(p)); if (dd < 0) return 0; var w = Math.round(dd / 7) + 1; return w <= progLen(p) ? w : 0; };
  var effDay = function (p, s, w) { var m = (p.moves || {})[w + '|' + s.id]; return m != null ? (num(m, 0) | 0) : (num(s.day, 0) | 0); };
  // Séances ajoutées à la main : rangées par date, rattachées à un programme
  var extraW = function (p, e) { var d = parseISO(e.date); return d ? Math.round(dayDiff(mondayOf(d), progStart(p)) / 7) + 1 : 0; };
  var extrasIn = function (p, w) { return (p.extras || []).filter(function (e) { return extraW(p, e) === w; }); };
  /* Séance avec exercices et séries : muscu, ou séance d'activité fixe dont les exercices sont structurés (rééduc…) */
  var hasExos = function (p, s) { return p.kind === 'muscu' || (p.kind === 'fixe' && !!s && !s.extra && ((s.exercises || []).length > 0 || !!(p.skill && s.slot))); };
  var isMuscuInst = function (x) { return x.s && x.s.extra ? (x.s.kind === 'muscu' || x.s.kind === 'plio') : hasExos(x.p, x.s); };
  var fmtPace = function (mpk) { var m = Math.floor(mpk), sc = Math.round((mpk - m) * 60); if (sc === 60) { m++; sc = 0; } return m + '′' + pad(sc) + ' /km'; };
  var sessList = function (p) { return p.kind === 'muscu' ? (p.sessions || []) : (p.kind === 'course' ? (p.runs || []) : (p.fixed || [])); };

  var muscuSpec = function (p, w) { return muscuSpec0(p, w >= 1 ? gwOf(p, w) : w); };
  var muscuSpec0 = function (p, w) {
    if (!(w >= 1)) return null;
    var acc = 0, seen = {}, blocks = p.blocks || [], tNo = 0;
    for (var bi = 0; bi < blocks.length; bi++) {
      var b = blocks[bi], n = Math.max(1, num(b.weeks, 1) | 0), G = GOALS[b.goal] || GOALS.force;
      var rep = seen[b.goal] || 0; seen[b.goal] = rep + 1;
      if (w <= acc + n) {
        var k = w - acc - 1;
        var nWork = b.end === 'none' ? n : Math.max(1, n - 1);
        if (n === 1) nWork = b.end === 'test' ? 0 : 1;
        var off = b.goal === 'perso' ? 0 : 2.5 * rep;
        var c = Object.assign({}, DEF_CUSTOM, b.custom || {});
        c.s = num(c.s, 4); c.r = num(c.r, 6); c.p0 = num(c.p0, 70); c.inc = num(c.inc, 0); c.rpe = num(c.rpe, 8);
        var base = function (kk) { var x = G.week(kk, c); return { s: Math.max(1, Math.round(x.s)), r: Math.max(1, Math.round(x.r)), p: Math.max(30, Math.min(97.5, x.p + off)), rpe: x.rpe }; };
        var info = { r0: base(0).r, bi: bi, k: k, n: n, nWork: nWork, goal: b.goal, blockLabel: 'Bloc ' + (bi + 1) + ' · ' + G.label, color: G.color, rest: G.rest };
        if (k < nWork) { var x = base(k); return Object.assign(info, x, { ph: G.label, sh: G.sh }); }
        var last = base(Math.max(0, nWork - 1));
        if (b.end === 'test') return Object.assign(info, { s: 1, r: 1, p: 100, rpe: '10', ph: 'Test 1RM', sh: 'Test', test: true, testNo: tNo + 1, rest: '4–5 min' });
        return Object.assign(info, { s: Math.max(2, last.s - 2), r: last.r, p: Math.max(40, last.p - 12.5), rpe: '6', ph: 'Décharge', sh: 'Déch.', deload: true, color: '#6B7680' });
      }
      if (b.end === 'test') tNo++;
      acc += n;
    }
    return null;
  };
  var workBefore = function (w, isLight) { var c = 0; for (var i = 1; i < w; i++) if (!isLight(i)) c++; return c; };
  var muscuLight = function (p) { return function (i) { var s = muscuSpec(p, i); return !s || s.deload || s.test; }; };
  /* Semaines de travail avant la semaine w (en contenu : une semaine « décalée » ne compte pas deux fois) */
  var kWork = function (p, w) { var g = gwOf(p, w); return workBefore(g, function (i) { var s = muscuSpec0(p, i); return !s || s.deload || s.test; }); };
  var runIsDeload = function (p, w) { var e = num(p.deloadEvery, 0) | 0; return e > 1 && w % e === 0; };

  var orderedEx = function (p, sess, w) {
    var list = (sess.exercises || []).slice(), ord = (p.orders || {})[w + '|' + sess.id];
    if (!ord) return list;
    var pos = {}; ord.forEach(function (id, i) { pos[id] = i; if (/~sw$/.test(id) && pos[id.slice(0, -3)] == null) pos[id.slice(0, -3)] = i; });
    return list.sort(function (a, b) { return (pos[a.id] != null ? pos[a.id] : 999) - (pos[b.id] != null ? pos[b.id] : 999); });
  };
  // ---------- Autorégulation ----------
  // Pas de charge : 2,5 kg par défaut (barre), réglable par exercice (1 kg avec micro-disques, 2 kg aux haltères…)
  /* Matériel et pas de charge : les charges proposées sont toujours des charges qu'on peut réellement prendre.
     - barre : plus petits disques 1,25 kg → de 2,5 en 2,5 kg ;
     - haltères : de 2 en 2 kg ;
     - poulie (câble, tirage) : plaques de 5 kg → de 5 en 5 kg.
     Ce pas s'impose même si un pas plus fin avait été enregistré. Le matériel est celui choisi dans l'éditeur (ex.eq), sinon il est déduit du nom ;
     sans indice, un exercice « % du 1RM » ou au nom typique (squat, soulevé de terre, développé couché…) est à la barre.
     « libre » (choisi dans l'éditeur) ou matériel non reconnu (kettlebell, machine, lest…) : le pas indiqué, tel quel. */
  var EQ_STEP = { barre: 2.5, halt: 2, poulie: 5 };
  var HALT = /halt[eè]re|dumbbell|\bdb\b/i, POULIE = /poulie|c[aâ]ble|cable|tirage|pulley|face pull|pushdown|vis-[àa]-vis/i;
  var NONBAR = /kettlebell|\bkb\b|machine|[eé]lastique|lest[eé]|gilet|goblet|presse|guid[eé]|smith|trx|anneaux|sangle/i;
  var BARRE = /barre|barbell|squat|soulev[eé]|deadlift|d[eé]velopp[eé] couch[eé]|bench|hip thrust|pendlay|good morning|snatch|clean|arrach[eé]|[eé]paul[eé]|jerk|thruster|push press|strict press|\bohp\b|d[eé]velopp[eé] militaire/i;
  var eqOf = function (ex) { if (!ex) return 'autre'; if (EQ_STEP[ex.eq] || ex.eq === 'libre') return ex.eq; var n = String(ex.name || '');
    if (HALT.test(n)) return 'halt'; if (POULIE.test(n)) return 'poulie'; if (NONBAR.test(n)) return 'autre'; return ex.mode === 'pct' || BARRE.test(n) ? 'barre' : 'autre'; };
  var stepOf = function (ex, dflt) { var st = num(ex && ex.step, 0), m = EQ_STEP[eqOf(ex)]; if (m) return st >= m ? Math.round(st / m) * m : m; return st > 0 ? st : (dflt || 2.5); };
  var rstep = function (x, ex) { var st = stepOf(ex, 2.5); return Math.round(Math.round(x / st) * st * 100) / 100; };
  /* Charges en kg (hors % du 1RM) : au demi-kilo comme avant, sauf à la barre (2,5 kg) ou si un pas est indiqué */
  var rkg = function (x, ex) { var st = stepOf(ex, 0.5); return Math.round(Math.round(x / st) * st * 100) / 100; };
  /* % du 1RM : la charge théorique est arrondie au pas possible. Si l'arrondi l'éloigne de 3 % ou plus (charges légères, ou plaques de 5 kg à la poulie),
     on compense en répétitions — 1 rep par tranche de 3 %, 2 au plus : en plus si la charge est plus légère que prévu, en moins si elle est plus lourde. */
  var pctFit = function (T, r, ex, cap) { var L = rstep(T, ex), d = 0; if (T > 0 && L > 0) { var gap = (L - T) / T; d = (gap < 0 ? 1 : -1) * Math.min(2, Math.floor(Math.abs(gap) / 0.03 + 1e-9)); } while (d && (r + d < 1 || (cap > 0 && r + d > cap))) d += d > 0 ? -1 : 1; return { L: L, r: r + d, d: d }; };
  // Paramètres d'une semaine pour un mouvement en % du 1RM (sans la charge)
  var pctParams = function (sp, ex) {
    var off = num(ex.offset, 0), rc = num(ex.repCap, 0), rr0 = sp.r, pAdj = 0;
    if (rc > 0 && rr0 > rc) { pAdj = Math.max(0, (sp.r0 || rr0) - rc) * 2; rr0 = rc; }
    var s = off < 0 ? Math.min(3, sp.s) : sp.s; if (num(ex.setCap, 0) > 0) s = Math.min(s, num(ex.setCap) | 0);
    return { s: s, r: rr0, pp: Math.min(97.5, sp.p + off + pAdj), pAdj: pAdj, rc: rc };
  };
  // Toutes les saisies d'un exercice sur une semaine : séances prévues puis séances ajoutées
  var logsFor = function (p, ex, k) {
    var res = [];
    (p.sessions || []).concat(extrasIn(p, k)).forEach(function (s) {
      var has = (s.exercises || []).some(function (e) { return s.extra ? e.ref === ex.id : e.id === ex.id; }) || (((p.overrides || {})[k + '|' + s.id + '|+add'] || {}).adds || []).some(function (z) { return z.ref === ex.id; }); if (!has) return;
      var lg = (p.logs || {})[k + '|' + s.id]; if (lg && lg.ex && lg.ex[ex.id]) res.push({ raw: lg.ex[ex.id], sess: s });
    });
    cfLifts(p, ex).forEach(function (c) { if (c.w === k) res.push(c); });
    return res;
  };
  // Séries CrossFit d'un mouvement principal, notées après la référence du programme
  var cfLifts = function (p, ex) {
    if (p.kind !== 'muscu' || ex.mode !== 'pct' || num(ex.offset, 0) !== 0) return [];
    var id = cfIdOf(ex); if (!id) return [];
    var since = iso(new Date(Math.max(num(p.createdAt, 0), num(ex.refAt, 0)) || 0));
    var out = [];
    cfSessions().forEach(function (c) {
      if (c.date < since) return;
      (c.lifts || []).forEach(function (l) { if (l.id !== id || !(l.sets || []).length) return; var d = parseISO(c.date); out.push({ raw: { sets: l.sets }, sess: { id: 'cf-' + c.id, extra: true, cf: true }, w: Math.round(dayDiff(mondayOf(d), progStart(p)) / 7) + 1 }); });
    });
    return out;
  };
  // ---------- Séances externes (CrossFit de l'app hôte) ----------
  // L'app hôte peut exposer window.PLAN_HOST = { sessions(), open(id) } ; seule ici, la liste est vide.
  var HOST = function () { return window.PLAN_HOST || null; };
  var cfCache = null, cfCacheT = 0;
  var cfSessions = function () { var t = Date.now(); if (cfCache && t - cfCacheT < 300) return cfCache; var h = HOST(), r = []; try { r = h && h.sessions ? (h.sessions() || []) : []; } catch (e) { r = []; } cfCache = r; cfCacheT = t; return r; };
  var cfOn = function (d) { var k = iso(d); return cfSessions().filter(function (c) { return c.date === k; }); };
  var painApi = function () { var h = HOST(); return h && h.pain ? h.pain : null; };
  var painFlags = function (d) { var pa = painApi(); try { return (pa && pa.flags ? pa.flags(iso(d)) : null) || {}; } catch (e) { return {}; } };
  var CFP = { id: '__cf', name: 'CrossFit', kind: 'fixe', color: 'var(--aqua, #6E9BEA)' };
  var normTxt = function (t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };

  // ---------- Bibliothèque de mouvements de musculation ----------
  // [identifiant, nom(s) séparés par |, type de charge (barbell/db/gym), groupe, famille, mode conseillé]
  // Les identifiants sans « mu- » sont ceux du suivi CrossFit (même mouvement, pas de doublon).
  var LIB = [
    ['back-squat', 'Back squat|Squat', 'barbell', 'Jambes', 'squat', 'pct'], ['front-squat', 'Front squat', 'barbell', 'Jambes', 'squat', 'pct'],
    ['mu-pause-squat', 'Squat pause', 'barbell', 'Jambes', 'squat', 'pct'], ['mu-box-squat', 'Box squat', 'barbell', 'Jambes', 'squat', 'kg'],
    ['mu-zercher', 'Zercher squat', 'barbell', 'Jambes', 'squat', 'kg'], ['mu-ssb', 'Squat safety bar', 'barbell', 'Jambes', 'squat', 'kg'],
    ['mu-goblet', 'Goblet squat', 'db', 'Jambes', 'squat', 'kg'], ['mu-hack', 'Hack squat', 'db', 'Jambes', 'squat', 'kg'],
    ['mu-legpress', 'Presse à cuisses|Leg press', 'db', 'Jambes', 'squat', 'kg'], ['mu-bss', 'Fentes bulgares|Bulgarian split squat', 'db', 'Jambes', 'squat', 'kg'],
    ['mu-split', 'Split squat', 'db', 'Jambes', 'squat', 'kg'], ['db-lunge', 'Fentes haltères', 'db', 'Jambes', 'squat', 'kg'],
    ['mu-walk-lunge', 'Fentes marchées', 'db', 'Jambes', 'squat', 'kg'], ['front-lunge', 'Fentes barre', 'barbell', 'Jambes', 'squat', 'kg'],
    ['mu-stepup', 'Step-up haltères', 'db', 'Jambes', 'squat', 'kg'], ['mu-legext', 'Leg extension', 'db', 'Jambes', 'squat', 'kg'],
    ['mu-sissy', 'Sissy squat', 'gym', 'Jambes', 'squat', 'reps'], ['mu-adduct', 'Adduction machine|Adduction hanche machine', 'db', 'Jambes', null, 'kg'],
    ['mu-abduct', 'Abduction machine|Abduction hanche machine', 'db', 'Jambes', null, 'kg'],
    ['deadlift', 'Soulevé de terre|Deadlift', 'barbell', 'Ischios & fessiers', 'hinge', 'pct'], ['mu-sumo', 'Soulevé de terre sumo', 'barbell', 'Ischios & fessiers', 'hinge', 'pct'],
    ['mu-trapbar', 'Soulevé de terre trap bar', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-rdl', 'Soulevé de terre roumain|RDL', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'],
    ['mu-db-rdl', 'Soulevé de terre roumain haltères', 'db', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-sldl', 'Soulevé de terre jambes tendues', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'],
    ['mu-deficit-dl', 'Soulevé de terre déficit', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-rack-pull', 'Rack pull', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'],
    ['hip-thrust', 'Hip thrust', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-glute-bridge', 'Pont fessier', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'],
    ['good-morning', 'Good morning', 'barbell', 'Ischios & fessiers', 'hinge', 'kg'], ['back-ext', 'Hyperextension lombaire|Extension lombaire', 'gym', 'Ischios & fessiers', 'hinge', 'reps'],
    ['mu-legcurl-lying', 'Leg curl allongé|Leg curl allongé unilatéral', 'db', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-legcurl-seated', 'Leg curl assis', 'db', 'Ischios & fessiers', 'hinge', 'kg'],
    ['mu-nordic', 'Nordic hamstring curl', 'gym', 'Ischios & fessiers', 'hinge', 'reps'], ['kb-swing', 'Kettlebell swing', 'db', 'Ischios & fessiers', 'hinge', 'kg'],
    ['mu-pullthrough', 'Pull-through poulie', 'db', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-revhyper', 'Reverse hyper', 'db', 'Ischios & fessiers', 'hinge', 'kg'],
    ['bench', 'Développé couché|Bench press', 'barbell', 'Pectoraux', 'pushH', 'pct'], ['mu-bench-pause', 'Développé couché pause', 'barbell', 'Pectoraux', 'pushH', 'pct'],
    ['mu-closegrip', 'Développé couché prise serrée', 'barbell', 'Pectoraux', 'pushH', 'kg'], ['mu-incline-bb', 'Développé incliné barre', 'barbell', 'Pectoraux', 'pushH', 'kg'],
    ['mu-decline', 'Développé décliné', 'barbell', 'Pectoraux', 'pushH', 'kg'], ['mu-floor', 'Floor press', 'barbell', 'Pectoraux', 'pushH', 'kg'],
    ['mu-db-bench', 'Développé couché haltères', 'db', 'Pectoraux', 'pushH', 'kg'], ['mu-db-incline', 'Développé incliné haltères', 'db', 'Pectoraux', 'pushH', 'kg'],
    ['mu-chestpress', 'Chest press machine', 'db', 'Pectoraux', 'pushH', 'kg'], ['mu-flyes', 'Écarté haltères', 'db', 'Pectoraux', 'pushH', 'kg'],
    ['mu-cablefly', 'Écarté poulie', 'db', 'Pectoraux', 'pushH', 'kg'], ['mu-pecdeck', 'Pec deck', 'db', 'Pectoraux', 'pushH', 'kg'],
    ['push-up', 'Pompes', 'gym', 'Pectoraux', 'pushH', 'reps'], ['mu-dips', 'Dips barres|Dips', 'gym', 'Pectoraux', 'pushH', 'reps'], ['ring-dip', 'Dips anneaux', 'gym', 'Pectoraux', 'pushH', 'reps'],
    ['strict-press', 'Strict press|Développé militaire barre', 'barbell', 'Épaules', 'pushV', 'pct'], ['push-press', 'Push press', 'barbell', 'Épaules', 'pushV', 'kg'],
    ['mu-db-ohp', 'Développé militaire haltères', 'db', 'Épaules', 'pushV', 'kg'], ['mu-db-seated', 'Développé épaules assis haltères', 'db', 'Épaules', 'pushV', 'kg'],
    ['mu-arnold', 'Développé Arnold', 'db', 'Épaules', 'pushV', 'kg'], ['mu-landmine', 'Landmine press', 'barbell', 'Épaules', 'pushV', 'kg'],
    ['mu-zpress', 'Z press', 'barbell', 'Épaules', 'pushV', 'kg'], ['mu-lateral', 'Élévations latérales', 'db', 'Épaules', null, 'kg'],
    ['mu-front-raise', 'Élévations frontales', 'db', 'Épaules', null, 'kg'], ['mu-reardelt', 'Oiseau|Deltoïde postérieur', 'db', 'Épaules', 'pull', 'kg'],
    ['mu-facepull', 'Face pull', 'db', 'Épaules', 'pull', 'kg'], ['mu-upright', 'Tirage menton', 'barbell', 'Épaules', 'pull', 'kg'], ['mu-shrug', 'Shrugs', 'barbell', 'Épaules', null, 'kg'],
    ['pull-up', 'Tractions strictes|Tractions', 'gym', 'Dos', 'pull', 'reps'], ['mu-pullup-w', 'Tractions lestées', 'db', 'Dos', 'pull', 'kg'],
    ['mu-chinup', 'Tractions supination|Chin-up', 'gym', 'Dos', 'pull', 'reps'], ['mu-neg-pullup', 'Tractions négatives|Tractions négatives lentes', 'gym', 'Dos', 'pull', 'reps'],
    ['mu-latpull', 'Tirage vertical poulie|Lat pulldown', 'db', 'Dos', 'pull', 'kg'], ['mu-seated-row', 'Tirage horizontal poulie', 'db', 'Dos', 'pull', 'kg'],
    ['bent-row', 'Rowing barre', 'barbell', 'Dos', 'pull', 'kg'], ['mu-pendlay', 'Rowing Pendlay', 'barbell', 'Dos', 'pull', 'kg'],
    ['mu-db-row', 'Rowing haltère un bras', 'db', 'Dos', 'pull', 'kg'], ['mu-chest-row', 'Rowing poitrine appuyée|Rowing poitrine appuyée (haltères)', 'db', 'Dos', 'pull', 'kg'],
    ['mu-tbar', 'Rowing T-bar', 'barbell', 'Dos', 'pull', 'kg'], ['mu-machine-row', 'Rowing machine', 'db', 'Dos', 'pull', 'kg'],
    ['mu-pullover', 'Pull-over', 'db', 'Dos', 'pull', 'kg'], ['mu-straight-pd', 'Tirage bras tendus poulie', 'db', 'Dos', 'pull', 'kg'],
    ['mu-inverted', 'Rowing inversé', 'gym', 'Dos', 'pull', 'reps'],
    ['mu-curl-bb', 'Curl barre', 'barbell', 'Bras', 'bras', 'kg'], ['mu-curl-db', 'Curl haltères', 'db', 'Bras', 'bras', 'kg'], ['mu-hammer', 'Curl marteau', 'db', 'Bras', 'bras', 'kg'],
    ['mu-curl-cable', 'Curl poulie', 'db', 'Bras', 'bras', 'kg'], ['mu-preacher', 'Curl pupitre', 'db', 'Bras', 'bras', 'kg'], ['mu-rev-curl', 'Curl prise inversée', 'db', 'Bras', 'bras', 'kg'],
    ['mu-wrist-curl', 'Curl poignet', 'db', 'Bras', 'bras', 'kg'], ['mu-wrist-ext', 'Extension poignet', 'db', 'Bras', 'bras', 'kg'],
    ['mu-skull', 'Barre au front', 'barbell', 'Bras', 'bras', 'kg'], ['mu-tri-pd', 'Extension triceps poulie', 'db', 'Bras', 'bras', 'kg'],
    ['mu-tri-oh', 'Extension triceps au-dessus de la tête', 'db', 'Bras', 'bras', 'kg'], ['mu-bench-dips', 'Dips sur banc', 'gym', 'Bras', 'bras', 'reps'],
    ['mu-calf-stand', 'Mollets debout|Calf raise debout', 'db', 'Mollets', null, 'kg'], ['mu-calf-seated', 'Mollets assis|Seated calf raise|Seated calf raise (machine)', 'db', 'Mollets', null, 'kg'],
    ['mu-calf-single', 'Mollet unilatéral debout|Mollet debout unilatéral|Mollet debout unilatéral (barre)', 'db', 'Mollets', null, 'kg'],
    ['mu-tibialis', 'Releveurs (tibial antérieur)', 'db', 'Mollets', null, 'kg'],
    ['mu-crunch', 'Crunch', 'gym', 'Abdos & gainage', null, 'reps'], ['mu-decl-crunch', 'Crunch décliné', 'gym', 'Abdos & gainage', null, 'reps'],
    ['mu-cable-crunch', 'Crunch poulie', 'db', 'Abdos & gainage', null, 'kg'], ['mu-hang-leg', 'Relevés de jambes suspendu', 'gym', 'Abdos & gainage', 'pull', 'reps'],
    ['mu-abwheel', 'Roulette abdominale', 'gym', 'Abdos & gainage', null, 'reps'], ['mu-pallof', 'Pallof press', 'db', 'Abdos & gainage', null, 'kg'],
    ['plank', 'Gainage|Planche|Gainage ventral|Plank', 'gym', 'Abdos & gainage', null, 'sec'], ['mu-side-plank', 'Gainage latéral|Side plank', 'gym', 'Abdos & gainage', null, 'sec'],
    ['hollow', 'Hollow hold', 'gym', 'Abdos & gainage', null, 'sec'], ['mu-russian', 'Russian twist', 'db', 'Abdos & gainage', null, 'kg'],
    ['mu-deadbug', 'Dead bug', 'gym', 'Abdos & gainage', null, 'reps'], ['farmer', 'Farmer walk|Marche du fermier', 'db', 'Abdos & gainage', 'hinge', 'kg'],
    ['air-squat', 'Air squat|Squat au poids du corps|Squat PDC', 'gym', 'Jambes', 'squat', 'reps'], ['mu-jump-squat', 'Squat sauté|Jump squat', 'gym', 'Jambes', 'squat', 'reps'],
    ['pistol', 'Pistol squat|Pistol', 'gym', 'Jambes', 'squat', 'reps'], ['mu-cossack', 'Cossack squat', 'gym', 'Jambes', 'squat', 'reps'],
    ['mu-skater', 'Skater squat', 'gym', 'Jambes', 'squat', 'reps'], ['lunge', 'Fentes avant|Fentes|Lunge', 'gym', 'Jambes', 'squat', 'reps'],
    ['mu-reverse-lunge', 'Fentes arrière', 'gym', 'Jambes', 'squat', 'reps'], ['mu-lateral-lunge', 'Fentes latérales|Fentes chassées', 'gym', 'Jambes', 'squat', 'reps'],
    ['box-step', 'Step-up|Montée sur box', 'gym', 'Jambes', 'squat', 'reps'], ['box-jump', 'Box jump|Saut sur box', 'gym', 'Jambes', 'squat', 'reps'],
    ['mu-wall-sit', 'Chaise|Wall sit', 'gym', 'Jambes', 'squat', 'sec'],
    ['mu-calf-iso', 'Isométrie mollet|Mollet isométrique|Mollets isométrie', 'db', 'Mollets', null, 'sec'], ['mu-split-iso', 'Fente isométrique|Split squat isométrique', 'gym', 'Jambes', 'squat', 'sec'],
    ['mu-spanish-squat', 'Spanish squat', 'gym', 'Jambes', 'squat', 'sec'], ['mu-add-iso', 'Adducteurs isométriques|Squeeze adducteurs', 'gym', 'Jambes', null, 'sec'],
    ['mu-bridge-hold', 'Pont fessier tenu|Glute bridge hold', 'gym', 'Ischios & fessiers', 'hinge', 'sec'], ['mu-superman-hold', 'Superman tenu', 'gym', 'Abdos & gainage', null, 'sec'], ['mu-calf-bw', 'Mollets au poids du corps', 'gym', 'Mollets', null, 'reps'],
    ['mu-glute-bridge-bw', 'Pont fessier au sol|Glute bridge', 'gym', 'Ischios & fessiers', 'hinge', 'reps'], ['mu-sl-bridge', 'Pont fessier unilatéral', 'gym', 'Ischios & fessiers', 'hinge', 'reps'],
    ['mu-sl-rdl', 'Soulevé de terre unilatéral|RDL unilatéral', 'db', 'Ischios & fessiers', 'hinge', 'kg'], ['mu-clamshell', 'Clamshell|Coquillage', 'gym', 'Ischios & fessiers', null, 'reps'],
    ['mu-monster-walk', 'Marche latérale élastique|Monster walk', 'gym', 'Ischios & fessiers', null, 'reps'], ['mu-superman', 'Superman', 'gym', 'Ischios & fessiers', null, 'reps'],
    ['mu-knee-pushup', 'Pompes sur les genoux', 'gym', 'Pectoraux', 'pushH', 'reps'], ['mu-incline-pushup', 'Pompes inclinées|Pompes mains surélevées', 'gym', 'Pectoraux', 'pushH', 'reps'],
    ['mu-decline-pushup', 'Pompes déclinées|Pompes pieds surélevés', 'gym', 'Pectoraux', 'pushH', 'reps'], ['mu-diamond', 'Pompes diamant|Pompes serrées', 'gym', 'Bras', 'pushH', 'reps'],
    ['mu-pike', 'Pompes piquées|Pike push-up', 'gym', 'Épaules', 'pushV', 'reps'], ['hspu', 'Pompes en équilibre|Handstand push-up|HSPU', 'gym', 'Épaules', 'pushV', 'reps'],
    ['mu-hs-hold', 'Équilibre contre le mur|Handstand hold', 'gym', 'Épaules', 'pushV', 'sec'], ['mu-band-pullapart', 'Écartés élastique|Band pull-apart', 'gym', 'Épaules', 'pull', 'reps'],
    ['mu-ext-rot', 'Rotation externe épaule|Rotation externe élastique', 'db', 'Épaules', null, 'kg'], ['mu-ytw', 'Y-T-W', 'db', 'Épaules', null, 'kg'],
    ['mu-scap-pull', 'Tractions scapulaires', 'gym', 'Dos', 'pull', 'reps'], ['mu-dead-hang', 'Suspension barre|Dead hang', 'gym', 'Dos', 'pull', 'sec'],
    ['mu-knee-raise', 'Relevés de genoux', 'gym', 'Abdos & gainage', null, 'reps'], ['mu-leg-raise', 'Relevés de jambes au sol', 'gym', 'Abdos & gainage', null, 'reps'],
    ['t2b', 'Toes-to-bar', 'gym', 'Abdos & gainage', 'pull', 'reps'], ['k2e', 'Knees-to-elbows', 'gym', 'Abdos & gainage', 'pull', 'reps'],
    ['sit-up', 'Sit-up|Relevé de buste', 'gym', 'Abdos & gainage', null, 'reps'], ['ghd', 'GHD sit-up', 'gym', 'Abdos & gainage', null, 'reps'],
    ['mu-vup', 'V-ups', 'gym', 'Abdos & gainage', null, 'reps'], ['mu-rev-crunch', 'Crunch inversé', 'gym', 'Abdos & gainage', null, 'reps'],
    ['mu-bicycle', 'Crunch bicyclette', 'gym', 'Abdos & gainage', null, 'reps'], ['mu-mountain', 'Mountain climbers', 'gym', 'Abdos & gainage', null, 'reps'],
    ['mu-birddog', 'Bird dog', 'gym', 'Abdos & gainage', null, 'reps'], ['mu-copenhagen', 'Gainage Copenhague|Copenhagen plank', 'gym', 'Abdos & gainage', null, 'sec'],
    ['mu-lsit', 'L-sit', 'gym', 'Abdos & gainage', null, 'sec'], ['tgu', 'Turkish get-up', 'db', 'Abdos & gainage', null, 'kg'],
    ['burpee', 'Burpees|Burpee', 'gym', 'Cardio & divers', null, 'reps'], ['mu-jumping-jack', 'Jumping jacks', 'gym', 'Cardio & divers', null, 'reps']
  ];
  var libKey = function (t) { return normTxt(String(t || '').replace(/^\s*hsr\s*·\s*/i, '').replace(/\([^)]*\)/g, '')).replace(/[^a-z0-9]/g, ''); };
  var LIBN = {}; LIB.forEach(function (l) { l[1].split('|').forEach(function (n) { LIBN[libKey(n)] = l; }); });
  var libFind = function (name) { return LIBN[libKey(name)] || LIBN[normTxt(name).replace(/[^a-z0-9]/g, '')] || null; };
  /* Unité d'un exercice : 's' = secondes de maintien (isométrie, gainage), '' = répétitions.
     ex.unit = 's' ou 'r' (choisi dans l'éditeur) ; sinon, selon la bibliothèque (planche, chaise… = secondes).
     Les secondes sont rangées dans le champ « reps » des séries : rien ne change dans les données notées. */
  var exUnit = function (ex) { if (!ex || ex.mode === 'pct' || ex.mode === 'libre') return ''; if (ex.unit === 's') return 's'; if (ex.unit === 'r') return ''; var lb = libFind(ex.name); return lb && lb[5] === 'sec' ? 's' : ''; };
  /* « Par côté » : réglé dans l'éditeur, sinon d'office pour les gainages latéraux / Copenhague / fente isométrique */
  var SIDE_LIB = { 'mu-side-plank': 1, 'mu-copenhagen': 1, 'mu-split-iso': 1 };
  var exSide = function (ex) { if (!ex) return false; if (ex.side != null && ex.side !== '') return num(ex.side, 0) > 0; var lb = libFind(ex.name); return !!(lb && SIDE_LIB[lb[0]]); };
  var unitIt = function (it, ex) { if (!it || !ex) return it; if (exUnit(ex) === 's') it.unit = 's'; if (exSide(ex)) it.side = true; return it; };
  var libName = function (l) { return l[1].split('|')[0]; };
  var libDatalist = function (id) { return '<datalist id="' + id + '">' + LIB.map(function (l) { return '<option value="' + esc(libName(l)) + '">' + esc(l[3]) + '</option>'; }).join('') +
    PL_LIB.filter(function (r) { return !libFind(r[0].split('|')[0]); }).map(function (r) { return '<option value="' + esc(r[0].split('|')[0]) + '">Pliométrie</option>'; }).join('') + '</datalist>'; };
  // Mouvement CrossFit correspondant à un exercice du plan (champ cf, sinon bibliothèque, sinon d'après le nom)
  var cfIdOf = function (ex) {
    if (ex.cf) return ex.cf; var lb = libFind(ex.name); if (lb) return lb[0]; var n = normTxt(ex.name);
    if (/pause|tempo|leger/.test(n)) return null;
    if (/front squat/.test(n)) return 'front-squat';
    if (/back squat|^squat$/.test(n)) return 'back-squat';
    if (/souleve de terre|deadlift/.test(n) && !/roumain|jambes tendues/.test(n)) return 'deadlift';
    if (/developpe couche|bench/.test(n) && !/haltere|incline/.test(n)) return 'bench';
    if (/strict press|developpe militaire barre|^militaire$/.test(n)) return 'strict-press';
    if (/push press/.test(n)) return 'push-press';
    return null;
  };
  // Grandes familles de mouvements, pour repérer la fatigue croisée
  var PAT_L = { squat: 'squat', hinge: 'fessiers & lombaires', pushV: 'poussée verticale', pushH: 'poussée horizontale', pull: 'tirage', bras: 'bras (biceps, triceps, avant-bras)' };
  /* Famille d'un exercice du plan d'après son nom, pour la page « Ce que tu travailles » (plus fin qu'exPattern :
     tirage vertical / horizontal, fentes, gainage, port de charge, bras). null = non classé. L'ordre des tests compte. */
  var famOf = function (name) {
    var n = normTxt(name);
    if (/leg curl|ischio|nordic/.test(n)) return 'hinge';
    if (/curl|biceps|triceps|barre au front|skull|avant-bras|poignet|zottman|pima|supinat|pronat|extenseurs|flechisseurs/.test(n)) return 'bras';
    if (/gainage|planche|plank|crunch|abdo|sit-?up|hollow|toes|t2b|releve de (jambes|genoux)|knee raise|leg raise|russian|pallof|roulette|ab wheel|dead ?bug|bird ?dog|l-sit|v-up/.test(n)) return 'core';
    if (/farmer|carry|sled|traineau|sandbag|yoke|port de charge|marche du fermier/.test(n)) return 'carry';
    if (/fente|lunge|split squat|bulgare|step-?up/.test(n)) return 'lunge';
    if (/traction|pull-?up|chin-?up|tirage vertical|tirage (poulie )?haute?|lat pull|muscle-?up|rope climb|grimper/.test(n) && !/australien/.test(n)) return 'pullV';
    if (/rowing|tirage|australien|ring row|face pull|oiseau|rear delt|pendlay|\brow\b/.test(n)) return 'pullH';
    if (/militaire|strict press|overhead|\bohp\b|push press|shoulder press|developpe (assis|debout|epaule)|epaules|jerk|hspu|handstand|pike|arnold|landmine press/.test(n)) return 'pushV';
    if (/couche|incline|decline|bench|dips|pompe|push-?up|ecarte|pec|developpe/.test(n)) return 'pushH';
    if (/soulev|deadlift|hip thrust|good morning|extension (du |de )?(dos|lombaire)|hyperextension|back ext|swing|\brdl\b|roumain|pont|glute|fessier|epaule|clean|arrache|snatch|lombaire/.test(n)) return 'hinge';
    if (/squat|presse|leg press|leg extension|wall ?ball|thruster|box jump|pistol|hack/.test(n)) return 'squat';
    return null;
  };
  /* Volume du plan par exercice, entre deux dates : répétitions faites (séries notées, ou prévues si « comme prévu »)
     et répétitions encore prévues (séances à venir ou en cours). */
  var famLogList = function (fromIso, toIso) {
    var out = [], d0 = parseISO(fromIso), d1 = parseISO(toIso); if (!d0 || !d1) return out;
    for (var dt = d0; iso(dt) <= iso(d1); dt = addDays(dt, 1)) instancesOn(dt, true).forEach(function (x) {
      if (!isMuscuInst(x)) return; var fin = isFin(x), fut = iso(x.date) >= iso(T0);
      x.g.items.forEach(function (it) { var fam = famOf(it.name); if (!fam || it.test) return; /* tests d'un skill : une mesure, pas du travail */
        var r = runRaw(x, it); if (r && r.skipped) return;
        /* Maintien (secondes) : chaque série compte pour 1, pas les secondes */
        var hold = it.unit === 's', plan = (parseInt(it.sets, 10) || 0) * (hold ? 1 : (num(it.repsPlan, 0) || parseInt(it.reps, 10) || 0)), ss = getSets(r).filter(function (z) { return num(z.reps, 0) > 0; });
        var done = ss.length ? (hold ? ss.length : ss.reduce(function (a, z) { return a + num(z.reps, 0); }, 0)) : ((r && r.plan) || (fin && !r) ? plan : 0);
        var left = !fin && fut ? Math.max(0, plan - done) : 0;
        if (done || left) out.push({ date: iso(x.date), fam: fam, name: it.name, reps: done, left: left, hold: hold, lab: hold ? done + ' maintien' + (done > 1 ? 's' : '') + (ss.length ? ' · ' + ss.map(function (z) { return num(z.reps, 0); }).join('/') + ' s' : '') : '', key: x.key, title: x.g.title, txt: (it.scheme || '') + (it.loadNum ? ' @ ' + fmtN(it.loadNum) + ' kg' : '') });
      });
    });
    return out;
  };
  var exPattern = function (name) {
    var lb = libFind(name); if (lb) return lb[4];
    var n = normTxt(name);
    if (/mollet|calf|adduction|abduction|crunch|gainage|hollow/.test(n)) return null;
    if (/militaire|strict press|overhead|push press|epaule/.test(n)) return 'pushV';
    if (/couche|incline|bench|dips|pompe|push-up/.test(n)) return 'pushH';
    if (/traction|pull|rowing|tirage|row/.test(n)) return 'pull';
    if (/curl|triceps|biceps|barre au front|poignet/.test(n) && !/leg curl/.test(n)) return 'bras';
    if (/souleve|deadlift|rdl|hip thrust|good morning|hyperextension|leg curl|swing/.test(n)) return 'hinge';
    if (/squat|fente|lunge|presse/.test(n)) return 'squat';
    return null;
  };
  // Avant chaque action : repère de l'état du suivi (utilisé par l'app hôte pour dater chaque saisie)
  var editBegin = function () {};
  var kc = function (c) { return PALV[String(c).toUpperCase()] || c; };
  var AUTO_ALPHA = 0.5, AUTO_CAP = 0.05;
  // Première semaine à prendre en compte : S1, ou plus tôt si une séance a été ajoutée avant le cycle
  var firstWeek = function (p) { var k0 = 1; (p.extras || []).forEach(function (e) { var k = extraW(p, e); if (k < k0) k0 = k; });
    (p.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e) { cfLifts(p, e).forEach(function (c) { if (c.w < k0) k0 = c.w; }); }); });
    return k0; };
  var horsPlan = function (sp, sess) { return !sp || sp.deload || (sp.test && sess && sess.extra); };
  // Semaine de travail la plus proche (la précédente en priorité) : sert de repère aux séances hors plan
  var refSpec = function (p, k) {
    var best = null, bd = 1e9, L = progLen(p);
    for (var j = 1; j <= L; j++) { var sj = muscuSpec(p, j); if (!sj || sj.deload || sj.test) continue; var dd = Math.abs(j - k) + (j > k ? 0.5 : 0); if (dd < bd) { bd = dd; best = sj; } }
    return best;
  };
  /* 1RM de travail : la référence est recalée après chaque séance notée, à partir
     de l'écart entre ce que tu as fait et ce que le plan attendait (charge, reps et
     RPE convertis en 1RM estimé). Lissage à 50 % et ±5 % maximum par séance pour ne
     pas sur-réagir à un RPE mal coté. « Comme prévu », décharges et séances marquées
     « ne pas en tenir compte » ne changent rien. Un test 1RM réel compte en entier. */
  var tmTrace = function (p, ex, w) {
    var f = 1, steps = [];
    if (ex.mode !== 'pct' || num(ex.offset, 0) !== 0 || ex.noAuto || !(num(ex.orm, 0) > 0)) return { f: 1, steps: steps };
    var orm = num(ex.orm);
    for (var k = firstWeek(p); k < w; k++) {
      var sp = muscuSpec(p, k);
      logsFor(p, ex, k).forEach(function (lg) {
        if (lg.raw.plan || lg.raw.noAdj || lg.raw.skipped) return;
        var r = flat(lg.raw); if (!(num(r.kg) > 0 && num(r.reps) > 0)) return;
        var ov = (p.overrides || {})[k + '|' + lg.sess.id + '|' + ex.id] || {};
        var before = f, L, reps, rpe;
        if (sp && sp.goal === 'puis' && !sp.deload && !sp.test) return; // puissance : charges volontairement légères, pas un repère de force
        if (horsPlan(sp, lg.sess)) {
          // Séance sans repère de plan (avant/après le cycle, décharge, séance ajoutée en semaine test) :
          // comparée au plan de la semaine de travail la plus proche, si le RPE noté est fiable (7 ou plus)
          if (!(num(r.rpe) >= 7)) return;
          var rs = refSpec(p, k); if (!rs) return;
          var pr0 = pctParams(rs, ex), Lr = orm * f * pr0.pp / 100, rr = rpeNum(rs.rpe);
          var t0 = f * e1rm(r.kg, r.reps, r.rpe) / e1rm(Lr, pr0.r, rr);
          f = Math.max(f * (1 - AUTO_CAP), Math.min(f * (1 + AUTO_CAP), f + AUTO_ALPHA * (t0 - f)));
        }
        else if (sp.test) { L = rstep(orm * f * 1.025, ex); var e = e1rm(r.kg, r.reps, r.rpe || 10); f = Math.max(f * 0.85, Math.min(f * 1.15, e / orm)); }
        else {
          var pr = pctParams(sp, ex), ft = pctFit(orm * f * pr.pp / 100, pr.r, ex, pr.rc); L = ov.kg != null ? num(ov.kg) : ft.L; reps = ov.reps != null ? num(ov.reps) : ft.r; rpe = ov.rpe != null ? num(ov.rpe) : rpeNum(sp.rpe);
          var target = f * e1rm(r.kg, r.reps, r.rpe || rpe) / e1rm(L, reps, rpe);
          var nf = f + AUTO_ALPHA * (target - f);
          f = Math.max(f * (1 - AUTO_CAP), Math.min(f * (1 + AUTO_CAP), nf));
        }
        steps.push({ w: k, from: orm * before, to: orm * f, extra: !!lg.sess.extra, cf: !!lg.sess.cf });
      });
    }
    return { f: f, steps: steps };
  };
  /* Exercices en kg : on repart de la charge réellement utilisée si les reps prévues
     ont été faites sans dépasser le RPE prévu de plus d'un point ; sinon on ne
     garde que les baisses. */
  var kgShift = function (p, ex, w, planFn) {
    var d = 0;
    if (ex.mode !== 'kg' || ex.keep || ex.noAuto) return 0;
    for (var k = firstWeek(p); k < w; k++) {
      logsFor(p, ex, k).forEach(function (lg) {
        if (lg.raw.plan || lg.raw.noAdj || lg.raw.skipped) return;
        var r = flat(lg.raw); if (!(num(r.kg) > 0)) return;
        var pl = planFn(Math.max(1, k), d); if (!pl.L) { d += num(r.kg) - 0; return; }
        var diff = num(r.kg) - pl.L, okReps = num(r.reps) >= pl.reps - (exUnit(ex) === 's' ? 5 : 1), okRpe = !r.rpe || num(r.rpe) <= 9;
        d += (okReps && okRpe) ? diff : Math.min(0, diff);
      });
    }
    return d;
  };
  /* Double progression selon les séances réelles (ex.mode 'dbl') : plage de reps [rMin, rMax].
     Quand toutes les séries atteignent rMax pendant ex.need séances de suite (2 par défaut), la charge monte de ex.incKg
     et l'objectif redevient le bas de la plage (rMin à rMin+2), puis remonte d'une rep par séance jusqu'à rMax.
     Deux séances de suite sous rMin : la charge redescend d'un cran. Une charge notée différente devient la nouvelle référence.
     Les séances des semaines de décharge / test ne comptent pas. « Comme prévu » = objectif atteint à la charge prévue. */
  var dblHist = function (p, ex, before) {
    var out = [], lg = p.logs || {};
    Object.keys(lg).forEach(function (k) {
      var l = lg[k], r = l && l.ex && l.ex[ex.id]; if (!r || r.skipped || r.noAdj) return;
      var pr = k.split('|'), w = num(pr[0]) | 0, s = null; sessList(p).forEach(function (z) { if (z.id === pr[1]) s = z; });
      var xe = s ? null : (p.extras || []).filter(function (z) { return z.id === pr[1]; })[0], ord;
      if (s) ord = (w - 1) * 7 + effDay(p, s, w); else if (xe && parseISO(xe.date)) { ord = dayDiff(parseISO(xe.date), progStart(p)); w = extraW(p, xe); } else return;
      if (ord >= before) return;
      if (p.kind === 'muscu') { var sp = muscuSpec(p, w); if (sp && (sp.deload || sp.test)) return; }
      out.push({ ord: ord, raw: r });
    });
    return out.sort(function (a, b) { return a.ord - b.ord; });
  };
  var dblState = function (p, ex, before) {
    var stD = stepOf(ex, 0.5), lo = Math.max(1, num(ex.reps, 8) | 0), hi = Math.max(lo, num(ex.repsMax, 12) | 0), inc = Math.max(stD, Math.round((num(ex.incKg, 2.5) || 2.5) / stD) * stD), need = Math.max(1, num(ex.need, 2) | 0);
    var st = { L: rkg(num(ex.startKg, 0) || 0, ex), lo: lo, hi: hi, inc: inc, need: need, streak: 0, low: 0, tgt: lo, phase: 'start', n: 0, last: null, du: exUnit(ex) === 's' ? 5 : 1 };
    dblHist(p, ex, before).forEach(function (h) {
      var ss = getSets(h.raw).filter(function (z) { return num(z.reps, 0) > 0; }), kgU, minR;
      if (!ss.length) { if (!h.raw.plan) return; kgU = st.L; minR = st.tgt; }
      else { kgU = ss.reduce(function (m, z) { return Math.max(m, num(z.kg, 0)); }, 0) || st.L; minR = ss.reduce(function (m, z) { return Math.min(m, num(z.reps, 0)); }, 1e9); }
      if (Math.abs(kgU - st.L) > 0.01) { st.L = kgU; st.streak = 0; st.low = 0; }
      st.n++; st.last = { kg: kgU, reps: minR };
      st.streak = minR >= hi ? st.streak + 1 : 0; st.low = minR < lo ? st.low + 1 : 0;
      if (st.streak >= need) { st.L = rkg(st.L + inc, ex); st.streak = 0; st.low = 0; st.tgt = lo; st.phase = 'up'; }
      else if (st.low >= 2 && st.L > 0) { st.L = Math.max(0, rkg(st.L - inc, ex)); st.low = 0; st.streak = 0; st.tgt = lo; st.phase = 'down'; }
      else { st.tgt = Math.min(hi, Math.max(lo, minR + st.du)); st.phase = minR >= hi ? 'valid' : 'climb'; }
    });
    return st;
  };
  var dblItem = function (p, ex, w, sess, sp) {
    sp = sp || {};
    var s0 = sess && !sess.extra ? (w - 1) * 7 + effDay(p, sess, w) : (sess && sess.date && parseISO(sess.date) ? dayDiff(parseISO(sess.date), progStart(p)) : (w - 1) * 7);
    var st = dblState(p, ex, s0), light = !!(sp.deload || sp.test), sets = Math.max(1, num(ex.sets, 3) | 0);
    if (light) sets = Math.max(1, sets - 1);
    var lo = st.lo, hi = st.hi, reps, rp, msg;
    if (st.phase === 'up') { reps = lo + '–' + Math.min(hi, lo + 2 * st.du); rp = lo; msg = 'Charge +' + fmtN(st.inc) + ' kg : ' + st.need + ' séance' + (st.need > 1 ? 's' : '') + ' à ' + hi + ' reps validée' + (st.need > 1 ? 's' : '') + '. Vise ' + reps + ' reps, puis remonte vers ' + hi + '.'; }
    else if (st.phase === 'down') { reps = lo + '–' + hi; rp = lo; msg = 'Charge −' + fmtN(st.inc) + ' kg : 2 séances sous ' + lo + ' reps.'; }
    else if (st.phase === 'start') { reps = lo + '–' + hi; rp = lo; msg = 'Double progression ' + lo + '–' + hi + ' reps : la charge monte après ' + st.need + ' séance' + (st.need > 1 ? 's' : '') + ' de suite à ' + hi + ' reps sur toutes les séries.'; }
    else { rp = st.tgt; reps = st.tgt >= hi ? String(hi) : st.tgt + '–' + hi; msg = st.phase === 'valid' ? hi + ' reps atteintes (' + st.streak + '/' + st.need + ') : encore ' + (st.need - st.streak) + ' séance à ' + hi + ' reps pour monter la charge.' : 'Dernière séance : ' + st.last.reps + ' reps mini. Vise ' + reps + ' reps.'; }
    if (st.du > 1) msg = msg.replace(/ reps\b/g, ' s');
    var L = st.L > 0 ? st.L : null;
    var it = { id: ex.id, name: ex.name || 'Exercice', mode: L ? 'kg' : 'reps', dbl: true, sets: sets, reps: reps, repsPlan: rp, loadNum: L, load: L ? kg(L) : 'charge à définir', rpePlan: light ? 6 : 8, rpeTxt: light ? '6' : '8', rest: ex.rest || '90 s – 2 min', note: ex.note || '', scheme: sets + '×' + reps, ton: L ? sets * rp * L : 0, info: (light ? 'Semaine allégée : 1 série en moins, ne compte pas pour la progression · ' : '') + msg, dblMsg: msg };
    if (num(ex.ss, 0) > 0) it.ssNext = true;
    return it;
  };
  var genMuscu = function (p, sess, w) {
    var sp = muscuSpec(p, w); if (!sp) return null;
    var kEff = kWork(p, w);
    /* ex.alt : 1 = semaines impaires seulement, 2 = semaines paires (ex. squat / soulevé de terre en alternance).
       ex.testOn : n° de la semaine de test où cet exercice est testé (tests répartis sur plusieurs semaines) ;
       les autres semaines de test il est fait léger. */
    var testHere = function (ex) { return !num(ex.testOn, 0) || num(ex.testOn, 0) === num(sp.testNo, 1); };
    var gwA = gwOf(p, w), items = orderedEx(p, sess, w).filter(function (ex) { var a = num(ex.alt, 0); return !a || (a === 1 ? gwA % 2 === 1 : gwA % 2 === 0); }).map(function (ex) { return unitIt((function () {
      if (ex.mode === 'plan') { var ip = planItem(ex, gwOf(p, w)); if (num(ex.ss, 0) > 0) ip.ssNext = true; return ip; }
      if (ex.mode === 'dbl') return dblItem(p, ex, w, sess, sp);
      var it = { id: ex.id, name: ex.name || 'Exercice', scheme: '', load: '', note: ex.note || '', ton: 0, loadNum: null, mode: ex.mode, rpePlan: rpeNum(sp.rpe), repsPlan: null, main: ex.mode === 'pct' && num(ex.offset, 0) === 0, orm: num(ex.orm, 0) };
      if (ex.mode === 'pct') {
        var off = num(ex.offset, 0), orm0 = num(ex.orm, 0), tr = tmTrace(p, ex, w), orm = orm0 * tr.f;
        it.tmFrom = orm0; it.tmF = tr.f; it.orm = orm;
        if (sp.test) {
          if (off === 0 && testHere(ex)) { it.scheme = '1RM'; it.load = orm ? 'visé ' + kg(rstep(orm * 1.025, ex)) : ''; it.note = 'Montée progressive, 3–5 essais'; it.loadNum = orm ? rstep(orm * 1.025, ex) : null; it.repsPlan = 1; it.rpePlan = 10; it.sets = '3–5'; it.reps = 1; it.rpeTxt = '9–10'; it.rest = '4–5 min'; it.info = 'Test : montée progressive par paliers'; }
          else { it.scheme = '3×3'; it.load = orm ? kg(rstep(orm * 0.6, ex)) : ''; it.note = 'Léger, garde de la fraîcheur pour le test'; it.loadNum = orm ? rstep(orm * 0.6, ex) : null; it.repsPlan = 3; it.rpePlan = 6; it.sets = 3; it.reps = 3; it.rpeTxt = '6'; it.rest = '2 min'; it.info = 'Léger avant le test'; }
        } else {
          var prm = pctParams(sp, ex), rc = prm.rc, rr0 = prm.r, pAdj = prm.pAdj, s = prm.s;
          var pp = prm.pp, fit = pctFit(orm * pp / 100, rr0, ex, rc), L = fit.L, L0 = rstep(orm0 * pp / 100, ex); it.pp = pp; rr0 = fit.r;
          it.adjKg = L - L0;
          it.scheme = s + '×' + rr0; it.load = orm ? kg(L) : fmtN(pp) + ' %';
          it.note = fmtN(pp) + ' % 1RM · RPE ' + sp.rpe + ' · repos ' + sp.rest + (pAdj ? ' · reps plafonnées à ' + rc + ', intensité ajustée' : '') + (ex.note ? ' · ' + ex.note : '');
          if (sp.goal === 'puis' && !sp.deload) it.note += ' · vitesse max';
          it.ton = orm ? s * rr0 * L : 0; it.loadNum = orm ? L : null; it.repsPlan = rr0; it.sets = s; it.reps = rr0; it.rpeTxt = sp.rpe; it.rest = off < 0 ? '2 min' : sp.rest; it.info = fmtN(pp) + ' % du 1RM' + (orm ? (Math.abs(tr.f - 1) > 0.001 ? ' · 1RM de travail ' + kg(Math.round(orm * 2) / 2) + ' (réf. ' + kg(orm0) + ')' : ' (1RM ' + kg(orm0) + ')') : ' · 1RM à renseigner') + (pAdj ? ' · reps limitées à ' + rc : '') + (orm && fit.d ? ' · charge arrondie à ' + fmtN(stepOf(ex, 2.5)) + ' kg près : ' + Math.abs(fit.d) + ' rep' + (Math.abs(fit.d) > 1 ? 's' : '') + (fit.d > 0 ? ' de plus' : ' de moins') + ' pour compenser' : '');
        }
      } else if (ex.mode === 'kg') {
        var kgPlan = function (wk, shift) {
          var kE = kWork(p, wk), r0 = Math.max(1, num(ex.reps, 10) | 0), mx0 = num(ex.repsMax, 0), base = num(ex.startKg, 0) + shift, Lk, rk = r0;
          var du0 = exUnit(ex) === 's' ? 5 : 1;
          if (mx0 > r0) { var sp0 = Math.floor((mx0 - r0) / du0) + 1; rk = Math.min(mx0, r0 + du0 * (kE % sp0)); Lk = base + num(ex.incKg, 0) * Math.floor(kE / sp0); } else Lk = base + num(ex.incKg, 0) * kE;
          return { L: num(ex.startKg, 0) > 0 || shift ? rkg(Lk, ex) : 0, reps: rk };
        };
        var shiftKg = kgShift(p, ex, w, kgPlan), kp = kgPlan(w, shiftKg);
        var s2 = Math.max(1, num(ex.sets, 3) | 0), rr = kp.reps, L2 = kp.L, rmx = num(ex.repsMax, 0), dbl = rmx > num(ex.reps, 10);
        it.adjKg = shiftKg;
        if ((sp.deload || sp.test) && !ex.keep) { s2 = Math.max(1, s2 - 1); }
        L2 = rkg(L2, ex); it.scheme = s2 + '×' + rr; it.load = L2 ? kg(L2) : 'charge à définir'; it.ton = s2 * rr * L2; it.loadNum = L2 || null; it.repsPlan = rr; it.rpePlan = (sp.deload || sp.test) && !ex.keep ? 6 : 8; it.sets = s2; it.reps = rr; it.rpeTxt = String(it.rpePlan); it.rest = '90 s – 2 min'; it.info = ex.keep ? 'Charge fixe' : (dbl ? 'Double progression : ' + num(ex.reps) + ' → ' + rmx + ' reps, puis +' + kg(num(ex.incKg, 0)) : (num(ex.incKg, 0) && String(ex.note || '').indexOf('par semaine') < 0 ? '+' + kg(num(ex.incKg)) + ' par semaine' : ''));
        if (sp.deload && !ex.keep) it.info = 'Semaine allégée : 1 série en moins' + (it.info ? ' · ' + it.info : '');
      } else if (ex.mode === 'reps') {
        var s3 = Math.max(1, num(ex.sets, 3) | 0), r3 = Math.floor(num(ex.reps, 5) + num(ex.incReps, 0) * kEff), mx = num(ex.maxReps, 0);
        if (mx > 0) r3 = Math.min(mx, r3);
        if (sp.deload || sp.test) s3 = Math.max(1, s3 - 1);
        var dlInfo = sp.deload ? 'Semaine allégée : 1 série en moins' : '';
        it.scheme = s3 + '×' + Math.max(1, r3); it.load = 'Poids du corps'; it.loadNum = r3; it.repsPlan = Math.max(1, r3); it.rpePlan = 8; it.sets = s3; it.reps = Math.max(1, r3); it.rpeTxt = '8'; it.rest = '2 min'; it.info = num(ex.incReps, 0) ? 'Reps qui augmentent au fil des semaines' + (num(ex.maxReps, 0) ? ' (jusqu’à ' + num(ex.maxReps) + ')' : '') : '';
        if (dlInfo) it.info = dlInfo + (it.info ? ' · ' + it.info : '');
        if (sp.test && (ex.testMax === true || num(ex.testMax, 0) > 0) && testHere(ex)) {
          it.testMax = true; it.sets = 1; it.reps = 'Max'; it.scheme = '1×max'; it.repsPlan = Math.max(1, r3); it.rpePlan = 10; it.rpeTxt = '9–10'; it.rest = '2–3 min';
          it.info = exUnit(ex) === 's' ? 'Test du maintien le plus long' : 'Test du max de reps unbroken';
          it.note = 'Échauffement : 2 séries courtes faciles · Une seule série, au max, technique stricte · Arrête dès que la technique casse · Coude qui tire : arrête la série';
        }
      } else { it.scheme = ex.text || ''; }
      if (ex.rest && !it.testMax) it.rest = ex.rest;
      if (num(ex.ss, 0) > 0) it.ssNext = true;
      return it;
    })(), ex); });
    var dur = sp.deload ? Math.round(num(sess.dur, 60) * 0.8) : num(sess.dur, 60);
    return { title: sess.name || 'Séance', short: sess.name || 'Muscu', meta: sp.test ? 'Semaine test 1RM' : (sp.ph + ' · ' + sp.s + '×' + sp.r + ' @ ' + fmtN(sp.p) + ' % · RPE ' + sp.rpe), dur: dur, rpe: rpeNum(sp.rpe), items: items, spec: sp, light: !!(sp.deload || sp.test), lightLabel: sp.deload ? 'Décharge' : (sp.test ? 'Test' : '') };
  };
  var genRun = function (p, rs, w) {
    var k = workBefore(w, function (i) { return runIsDeload(p, i); }), dl = runIsDeload(p, w), red = 1 - num(p.deloadPct, 25) / 100;
    if (rs.type === 'intervalles') {
      var reps = Math.floor(num(rs.reps0, 6) + num(rs.repsInc, 1) * k), mx = num(rs.maxReps, 0);
      if (mx > 0) reps = Math.min(mx, reps);
      if (dl) reps = Math.max(1, Math.round(reps * red));
      var ef = num(rs.effort, 2), rc = num(rs.recup, 1), wu = num(rs.warm, 10);
      var sc = reps + ' × ' + fmtN(ef) + '′ / ' + fmtN(rc) + '′';
      return { title: (rs.name || 'Intervalles') + ' — ' + sc, short: (rs.name || 'Interv.') + ' ' + reps + '×', meta: (dl ? 'Semaine allégée · ' : '') + (rs.note || 'Effort / récupération'), dur: Math.round(reps * (ef + rc) + wu), rpe: num(rs.rpe, 6), runMin: Math.round(reps * (ef + rc) + wu), items: [{ id: 'wu', name: 'Échauffement', scheme: fmtN(wu) + ' min', load: '', note: 'Footing lent ou marche active' }, { id: 'bl', name: 'Bloc principal', scheme: sc, load: '', note: rs.note || '' }], light: dl, lightLabel: dl ? 'Allégée' : '' };
    }
    if (rs.type === 'libre') { var d0 = num(rs.startMin, 30); return { title: rs.name || 'Séance', short: rs.name || 'Course', meta: rs.note || '', dur: d0, rpe: num(rs.rpe, 5), runMin: d0, items: [{ id: 'lb', name: rs.name || 'Séance', scheme: d0 + ' min', load: '', note: rs.note || '' }], light: false }; }
    var d = num(rs.startMin, 30);
    if (rs.mode === 'pct') d = d * Math.pow(1 + num(rs.inc, 0) / 100, k);
    else { var sw = num(rs.switchMin, 0), i2 = num(rs.inc2, 0); for (var kk = 0; kk < k; kk++) d += (sw > 0 && i2 > 0 && d >= sw) ? i2 : num(rs.inc, 0); }
    var mxm = num(rs.maxMin, 0); if (mxm > 0) d = Math.min(mxm, d);
    if (dl) d = d * red;
    d = Math.round(d);
    return { title: (rs.name || 'Course') + ' — ' + d + ' min', short: (rs.name || 'Course') + ' ' + d + '′', meta: (dl ? 'Semaine allégée · ' : '') + (rs.note || 'Allure facile'), dur: d, rpe: num(rs.rpe, 4), runMin: d, items: [{ id: 'ct', name: rs.name || 'Course continue', scheme: d + ' min', load: '', note: rs.note || '' }], light: dl, lightLabel: dl ? 'Allégée' : '' };
  };
  /* Progression planifiée (ex.mode = 'plan') : paliers écrits à l'avance, ex.steps = [{ w: semaine de
     début, sets, reps (« 15 » ou « 12-15 »), kg (0 ou vide = sans charge), rpe, rest }]. La semaine w prend
     le dernier palier commencé. Pas d'ajustement automatique : c'est toi qui décides de la progression. */
  var planSteps = function (ex) { return (ex.steps || []).slice().sort(function (a, b) { return num(a.w, 1) - num(b.w, 1); }); };
  var planItem = function (ex, w) {
    var st = planSteps(ex), k = -1; st.forEach(function (z, i) { if (num(z.w, 1) <= w) k = i; }); if (k < 0) k = 0;
    var z = st[k] || {}, sets = Math.max(1, num(z.sets, 3) | 0), rr = String(z.reps != null && z.reps !== '' ? z.reps : 10).replace(/\s/g, '').replace('–', '-'), kgv = num(z.kg, 0) || null, rpe = num(z.rpe, 0) || null, un = exUnit(ex);
    var nxt = st[k + 1], to = nxt ? num(nxt.w, 1) - 1 : null;
    return { id: ex.id, name: ex.name || 'Exercice', mode: kgv ? 'kg' : 'reps', plan: true, unit: un, sets: sets, reps: rr.replace('-', '–'), repsPlan: parseInt(rr, 10) || 10, loadNum: kgv, load: kgv ? kg(kgv) : '',
      rpePlan: rpe, rpeTxt: rpe ? fmtN(rpe) : '', rest: z.rest || ex.rest || '', note: ex.note || '', scheme: sets + '×' + rr.replace('-', '–') + (un ? ' s' : ''), ton: sets * (parseInt(rr, 10) || 0) * (kgv || 0),
      info: st.length > 1 ? 'Palier ' + (k + 1) + '/' + st.length + ' · S' + num(z.w, 1) + (to ? (to > num(z.w, 1) ? '–S' + to : '') : ' et après') : '', main: false };
  };
  /* Séance d'activité encore en texte libre alors qu'une séance du même programme (même nom, ou mêmes lignes) a des exercices structurés.
     Cas typique : « HSR Coude » du mercredi convertie, celle du dimanche oubliée → pas de mode séance ce jour-là. */
  var fxTwin = function (p, fs) {
    if (!p || p.kind !== 'fixe' || !fs || (fs.exercises || []).length) return null;
    var nm = normTxt(fs.name).trim(), lines = String(fs.detail || '').split('\n').map(function (l) { return normTxt(l).trim(); }).filter(Boolean);
    return (p.fixed || []).filter(function (f) { if (f === fs || !(f.exercises || []).length) return false; if (nm && normTxt(f.name).trim() === nm) return true;
      var fl = String(f.detail || '').split('\n').map(function (l) { return normTxt(l).trim(); }).filter(Boolean); return lines.length > 0 && fl.join('|') === lines.join('|'); })[0] || null;
  };
  /* Copie des exercices (mêmes identifiants : la progression et l'historique restent communs aux deux séances) */
  var fxCopy = function (from, to) { to.exercises = clone(from.exercises || []); };
  /* ══════ Programmes « skill » (débloquer un mouvement) ══════
     Un programme skill est un programme d'activité (kind 'fixe') avec p.skill = { id, def?, place, reps: [{ w, len }], bilans: {}, feu: {} }.
     Deux séances par semaine (créneaux A et B, jours choisis à l'activation). Le contenu change chaque semaine (def.weeks[i].A / .B),
     les tests remplacent la séance A de S1 et la séance B de S8. On avance selon les bilans de fin de phase :
     « Refaire la phase » ajoute les semaines de la phase (p.skill.reps) et repousse la fin ; une ligne non validée affiche sa consigne
     dans les séances de la phase suivante. Le contenu est intégré à l'app (TTB) ou importé d'un fichier (def stocké dans le programme). */
  var SK_ICON = {
    ttb: '<path d="M3 3.5h18" stroke-width="2.4"/><path d="M8.6 4v5.4"/><circle cx="6.4" cy="8.6" r="1.75" fill="currentColor" stroke="none"/><path d="M8.6 9.4l1.6 6.4"/><path d="M10.2 15.8l5.6-11.3"/>',
    mu: '<path d="M3 12h18" stroke-width="2.4"/><circle cx="12" cy="4" r="1.75" fill="currentColor" stroke="none"/><path d="M12 6.4v5.8"/><path d="M12 7.4L8.6 12M12 7.4l3.4 4.6"/><path d="M12 12.2l-1.2 8.3"/>',
    kpu: '<path d="M3 7h18" stroke-width="2.4"/><circle cx="12" cy="3.6" r="1.75" fill="currentColor" stroke="none"/><path d="M8.4 7.4l2.4 2.6M15.6 7.4l-2.4 2.6"/><path d="M12 9.6v5.2"/><path d="M12 14.8c1.6 1.4 2.6 3.2 3.4 5.6"/>',
    plio: '<path d="M3 21c2.5-1.6 5-1.6 9 0s6.5 1.6 9 0" stroke-width="1.8"/><circle cx="12" cy="3.6" r="1.75" fill="currentColor" stroke="none"/><path d="M12 6v6.4"/><path d="M12 8.2L8 6.4M12 8.2l4-1.8"/><path d="M12 12.4l-3 4.2M12 12.4l3 4.2"/>',
    hspu: '<path d="M3 21h18" stroke-width="2.4"/><circle cx="12" cy="18.2" r="1.75" fill="currentColor" stroke="none"/><path d="M12 16V7.2"/><path d="M12 15.4l-3.4 5M12 15.4l3.4 5"/><path d="M12 7.2l-1-4.4M12 7.2l1-4.4"/>'
  };
  var skCol = function (D) { var c = (D && D.color) || '#B794F6'; return PALV[c] || esc(c); };
  var skIcon = function (id, sz) { return '<svg class="skic" width="' + (sz || 18) + '" height="' + (sz || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (SK_ICON[id] || SK_ICON.ttb) + '</svg>'; };
  /* Exercice : [code, nom, séries, reps, repos, RPE, tempo / précision, options] — options : u:'s' (secondes), kg:1 (charge), ss:1 (superset avec le suivant), libre:'texte' */
  var skx = function (c, n, s, r, rest, rpe, t, o) { var e = { c: c, n: n, s: s, r: r, rest: rest, rpe: rpe, t: t || '' }; if (o) Object.keys(o).forEach(function (k) { e[k] = o[k]; }); return e; };
  var TTB_FOCUS_A1 = '« Pousse la barre vers les hanches » avant chaque rep : scapulas abaissées, côtes rentrées. Le knee raise démarre par une rétroversion du bassin.';
  var SKILL_TTB = {
    format: 'msc-skill-1', id: 'ttb', code: 'TTB-01', name: 'Toes-to-bar', icon: 'ttb', color: '#B794F6',
    tagline: 'Hang · Kip · Compress', goal: 'Du premier TTB à la régularité',
    desc: 'On avance selon des critères mesurables, jamais selon le calendrier. Le skill avant la fatigue : jamais à l’échec (RPE 5–7 sur le skill, 7–8 sur la force), une série s’arrête à la première rep hors critères. Filme-toi de profil pour vérifier.',
    slots: { A: { label: 'Force et contrôle', day: 1 }, B: { label: 'Skill', day: 5 } },
    warm: 'Échauffement commun · 4 min : 30 s de cercles de poignets, 2 × 10 band dislocates, 1 × 15 straight-arm pulldown léger, 1 × 5 scap pulls faciles.',
    feu: { orange: 'Séance allégée : −40 % de suspension, pas de TTB ni de E7, RPE ≤ 6. E3 en 2 séries, puis au sol : E9, E10, E11, E12.', rouge: 'Pas de suspension : 15 min au sol sans douleur (E9, E10, E11, E13). Douleur plus de 7 jours ou à chaque séance : fais un bilan.' },
    feuQ: 'Douleur au hang (épaule, coude, main), lendemain de séance, WOD très « gym » la veille, mains abîmées : la couleur la plus sévère l’emporte.',
    tests: [
      { id: 't1', n: 'Beat swing', lab: 'Score /10', sfx: '/10', how: '6 cycles filmés, 1 essai. 2 points par critère : bras verrouillés, jambes tendues et serrées, départ des épaules, amplitude, régularité.', obj: 8, objTxt: '≥ 8' },
      { id: 't2', n: 'Niveau TTB', lab: 'Niveau 0 à 6', how: 'Du bas vers le haut, 3 réussites sur 5 par niveau. N0 hang + 6 beat swings · N1 kipping KR · N2 K2C · N3 tuck-to-extend cible 20 cm · N4 TTB single · N5 TTB × 2–3 · N6 TTB × 5 unbroken.', obj: 4, objTxt: 'N4', pre: 'N' },
      { id: 't4', n: 'Strict knee raise', lab: 'Reps', sfx: ' reps', how: 'Tempo 1 s montée / 2 s descente, cuisses ≥ horizontale, pieds stables. Plafond 15.', obj: 10, objTxt: '≥ 10' },
      { id: 't6', n: 'Hollow hold', u: 's', cap: 60, how: 'Bras au-dessus de la tête, jambes à 20 cm du sol, lombaires plaquées. Plafond 60 s.', obj: 45, objTxt: '≥ 45 s' },
      { id: 't8', n: 'Active hang', u: 's', cap: 60, how: 'Scapulas abaissées, bras verrouillés : arrêt si les épaules montent. Plafond 60 s.', obj: 45, objTxt: '≥ 45 s' }
    ],
    testInfo: 'Même barre, prise pronation largeur d’épaules, pouce autour, magnésie. Pas de WOD de tirage la veille. 2 min de repos entre les tests, aucun test à l’échec : plafond, ou arrêt à la première rep non valide.',
    phases: [
      { id: 'P1', name: 'Fondations et contrôle', from: 1, to: 2,
        rule: 'On passe de S1 à S2 si toutes les reps de S1 étaient valides. Sinon, on refait S1.',
        stop: 'Coudes qui plient ou jambes qui pédalent 2 cycles de suite : série arrêtée, la suivante à ± 30 cm d’amplitude.',
        bilan: [['Active hang 30 s', '+ 2 × 20 s de hang en fin de séance A'], ['6 beat swings, grille ≥ 6/10', 'Séance B sans E4 : E3 en 5 × 6, regrille'], ['8 strict KR, 1 série, RPE ≤ 8', 'E5 reste à 4 × 6 en séance A'], ['Hollow hold 30 s', 'Hollow hold 3 × 20 s au lieu des rocks'], ['Douleur ≤ 2/10 le lendemain', 'Séances en feu orange (allégées)']] },
      { id: 'P2', name: 'Développement du kip', from: 3, to: 4,
        rule: 'Reps enchaînées en S4 si, en S3, au moins 12 singles sur 15 étaient valides.',
        stop: 'Rythme cassé 2 fois dans une série : retour aux singles pour la fin de séance.',
        bilan: [['2 × 5 kipping KR enchaînés, sans arrêt ni réajustement', 'Refaire B2 (S4) le samedi S5'], ['6 strict KR, genoux nettement au-dessus des hanches', 'Séance A avec E5 haut au lieu de E6'], ['8 lying tuck-to-extend, pieds sur la cible', 'Garder E10 3 × 8 en séance A'], ['Active hang 40 s', '+ 2 × 25 s en fin de séance A']] },
      { id: 'P3', name: 'Préparation au TTB', from: 5, to: 6, gate: true,
        rule: 'E7 : 3 réussites sur 4 → cible + 10 cm (30 → 20 → 10 cm → barre). E8 seulement si le GATE est ouvert.',
        stop: 'E8 : 2 échecs désorganisés de suite → 2 singles de E7, fin. GATE fermé : E8 remplacé par 3 singles de E7 à la meilleure cible.',
        bilan: [['GATE · active hang ≥ 40 s', 'GATE fermé : E8 → 6 singles de E7 à la meilleure cible + 3 TTB « d’exposition » max, combo de la séance A avec E7'], ['GATE · 5 kipping KR enchaînés propres', 'GATE fermé (voir ci-dessus)'], ['GATE · 3 kipping K2C enchaînés', 'GATE fermé (voir ci-dessus)'], ['GATE · E7 : cible à 20 cm, 3 sur 4', 'GATE fermé (voir ci-dessus)'], ['GATE · douleur ≤ 2/10', 'GATE fermé (voir ci-dessus)'], ['K2C 2 × 4 enchaînés propres', 'K2C 5 × 3 à la place des TTB en B4'], ['Retour en 1 balancier, sans fouetter', 'TTB en singles, retour immobile']] },
      { id: 'P4', name: 'Acquisition et consolidation', from: 7, to: 8,
        rule: 'TTB réussi mais moins de 6 sur 8 : singles uniquement, 8 tentatives. ≥ 6 sur 8 sur 2 séances : 5 × 2 TTB enchaînés, repos 90 s.',
        stop: '2 échecs désorganisés → 2 singles de E7 + 1 dernière tentative. Qualité vidéo en baisse 3 fois → fin des TTB. Pas de butterfly, pas de TTB en fin de muscu.' }
    ],
    weeks: [
      { A: { test: true, code: 'Tests', title: 'Tests de départ', dur: 30, rpe: 6 },
        B: { code: 'B1', title: 'Kip et suspension', dur: 24, rpe: 6, ex: [skx('E1', 'Scap pull', 2, 8, '45 s', '5', 'tempo 1-2-2'), skx('E3', 'Beat swing', 5, 5, '60 s', '6', 'cycles · rythmé'), skx('E2', 'Active hang', 3, 20, '60 s', '7', 'iso', { u: 's' }), skx('E5', 'Strict hanging knee raise', 3, 6, '90 s', '7', 'tempo 2-1-2'), skx('E11', 'Seated pike lift', 3, 8, '45 s', '7', '1 s en haut')] } },
      { A: { code: 'A1', title: 'Force et contrôle', dur: 22, rpe: 7, focus: TTB_FOCUS_A1, ex: [skx('E1', 'Scap pull', 3, 8, '60 s', '5–6', '1 s · pause 2 s · 2 s'), skx('E3', 'Beat swing', 5, 5, '60 s', '5–6', 'cycles · rythmé, régulier'), skx('E5', 'Strict hanging knee raise', 4, 6, '90 s', '7', 'tempo 2-1-2'), skx('E9', 'Hollow hold', 3, 30, '45 s', '7', 'superset', { u: 's', ss: 1 }), skx('E13', 'Straight-arm pulldown', 2, 15, '45 s', '6', 'pause 1 s aux hanches', { kg: 1 })] },
        B: { code: 'B1', title: 'Kip et suspension', dur: 24, rpe: 6, ex: [skx('E1', 'Scap pull', 2, 8, '45 s', '5', 'tempo 1-2-2'), skx('E3', 'Beat swing', 5, 6, '60 s', '6', 'cycles · rythmé'), skx('E2', 'Active hang', 3, 30, '60 s', '7', 'iso', { u: 's' }), skx('E5', 'Strict hanging knee raise', 3, 8, '90 s', '7', 'tempo 2-1-2'), skx('E11', 'Seated pike lift', 3, 10, '45 s', '7', '1 s en haut')] } },
      { A: { code: 'A2', title: 'Force et compression', dur: 25, rpe: 7, focus: 'E5 : genoux au-dessus des hanches, vers les pectoraux. La première rep sous l’horizontale termine la série.', ex: [skx('E1', 'Scap pull', 2, 8, '45 s', '5', 'tempo 1-2-2'), skx('E3', 'Beat swing', 3, 6, '60 s', '6', 'cycles · rythmé'), skx('E5', 'Strict knee raise, version haute', 4, 6, '90 s', '7–8', 'tempo 2-1-3'), skx('E10', 'Lying tuck-to-extend', 3, 6, '60 s', '7', '1 s tuck · 1 s ext. · 2 s'), skx('E12', 'Tuck L-sit hold', 3, 15, '60 s', '7–8', 'iso', { u: 's' })] },
        B: { code: 'B2', title: 'Coordination du kip', dur: 22, rpe: 6, focus: 'Le genou monte pendant qu’on pousse la barre vers le bas, au passage en hollow. Jamais en bout de balancier.', ex: [skx('E1', 'Scap pull', 1, 8, '45 s', '5', 'activation', { ss: 1 }), skx('E13', 'Straight-arm pulldown', 1, 15, '45 s', '5', 'activation', { kg: 1 }), skx('E3', 'Beat swing', 3, 6, '60 s', '6', 'cycles · rythmé'), skx('E4', 'Kipping knee raise', 5, 3, '75 s', '6–7', 'singles : 2 beats → 1 KR → reset'), skx('E9', 'Hollow rocks', 3, 12, '45 s', '7', 'superset', { ss: 1 }), skx('E13', 'Straight-arm pulldown', 3, 12, '45 s', '7', '', { kg: 1 })] } },
      { A: { code: 'A2', title: 'Force et compression', dur: 25, rpe: 7, focus: 'E5 : genoux au-dessus des hanches, vers les pectoraux. La première rep sous l’horizontale termine la série.', ex: [skx('E1', 'Scap pull', 2, 8, '45 s', '5', 'tempo 1-2-2'), skx('E3', 'Beat swing', 3, 6, '60 s', '6', 'cycles · rythmé'), skx('E5', 'Strict knee raise, version haute', 4, 8, '90 s', '7–8', 'tempo 2-1-3'), skx('E10', 'Lying tuck-to-extend', 3, 8, '60 s', '7', '1 s tuck · 1 s ext. · 2 s'), skx('E12', 'Tuck L-sit hold', 3, 20, '60 s', '7–8', 'iso', { u: 's' })] },
        B: { code: 'B2', title: 'Coordination du kip', dur: 22, rpe: 6, focus: 'Le genou monte pendant qu’on pousse la barre vers le bas, au passage en hollow. Jamais en bout de balancier.', ex: [skx('E1', 'Scap pull', 1, 8, '45 s', '5', 'activation', { ss: 1 }), skx('E13', 'Straight-arm pulldown', 1, 15, '45 s', '5', 'activation', { kg: 1 }), skx('E3', 'Beat swing', 3, 6, '60 s', '6', 'cycles · rythmé'), skx('E4', 'Kipping knee raise', 5, 4, '75 s', '6–7', 'enchaînés'), skx('E9', 'Hollow rocks', 3, 15, '45 s', '7', 'superset', { ss: 1 }), skx('E13', 'Straight-arm pulldown', 3, 12, '45 s', '7', '', { kg: 1 })] } },
      { A: { code: 'A3', title: 'Force spécifique', dur: 25, rpe: 7, ex: [skx('E1', 'Scap pull', 2, 6, '45 s', '5', 'tempo 1-2-2'), skx('E4', 'Kipping knee raise', 3, 5, '60 s', '6', 'rythmé'), skx('E6', 'Strict tuck-to-extend', 4, 4, '90 s', '7–8', 'genoux au torse 1 s · ext. · descente 3 s'), skx('E11', 'Seated pike lift', 3, 10, '45 s', '7', '1 s en haut'), skx('E13', 'Straight-arm pulldown', 3, 12, '45 s', '7', 'pause 1 s', { kg: 1 })] },
        B: { code: 'B3', title: 'Skill spécifique', dur: 26, rpe: 7, focus: 'Genoux à la poitrine avec le kip, puis extension vers la cible. Premiers TTB seulement si le GATE est ouvert : 1 tentative = 2 beat swings + 1 TTB, puis stabilisation, chaque tentative filmée.', ex: [skx('E3', 'Beat swing', 2, 5, '45 s', '5', 'cycles'), skx('E4', 'Kipping knees-to-chest', 5, 3, '75 s', '7', 'enchaînés'), skx('E7', 'Tuck-to-extend vers cible', 4, 2, '60 s', '7', 'cible 30 cm sous la barre'), skx('E8', 'TTB singles', 4, 1, '60–90 s', '7–8', 'tentatives · seulement si GATE ouvert'), skx('E9', 'Hollow rocks', 2, 15, '45 s', '6')] } },
      { A: { code: 'A3', title: 'Force spécifique', dur: 25, rpe: 7, ex: [skx('E1', 'Scap pull', 2, 6, '45 s', '5', 'tempo 1-2-2'), skx('E4', 'Kipping knee raise', 3, 5, '60 s', '6', 'rythmé'), skx('E6', 'Strict tuck-to-extend', 4, 5, '90 s', '7–8', 'genoux au torse 1 s · ext. · descente 3 s'), skx('E11', 'Seated pike lift', 3, 12, '45 s', '7', '1 s en haut'), skx('E13', 'Straight-arm pulldown', 3, 12, '45 s', '7', 'pause 1 s', { kg: 1 })] },
        B: { code: 'B3', title: 'Skill spécifique', dur: 26, rpe: 7, focus: 'Genoux à la poitrine avec le kip, puis extension vers la cible. Premiers TTB seulement si le GATE est ouvert : 1 tentative = 2 beat swings + 1 TTB, puis stabilisation, chaque tentative filmée.', ex: [skx('E3', 'Beat swing', 2, 5, '45 s', '5', 'cycles'), skx('E4', 'Kipping knees-to-chest', 5, 4, '75 s', '7', 'enchaînés'), skx('E7', 'Tuck-to-extend vers cible', 5, 2, '60 s', '7', 'cible 20 cm sous la barre'), skx('E8', 'TTB singles', 6, 1, '60–90 s', '7–8', 'tentatives · seulement si GATE ouvert'), skx('E9', 'Hollow rocks', 2, 15, '45 s', '6')] } },
      { A: { code: 'A4', title: 'Consolidation', dur: 22, rpe: 7, focus: 'Le combo apprend le retour : après le TTB, les jambes repartent activement en arrière (arch) et relancent un knee raise.', ex: [skx('E1', 'Scap pull', 2, 6, '45 s', '5', '', { ss: 1 }), skx('E3', 'Beat swing', 2, 5, '45 s', '5', 'cycles'), skx('E6', 'Strict tuck-to-extend', 3, 5, '90 s', '7', 'descente 3 s'), skx('E4', 'Kipping knees-to-chest', 3, 4, '75 s', '7', 'enchaînés'), skx('Combo', 'Combo TTB + kipping KR', 5, 1, '75–90 s', '7', 'rounds : 1 TTB (ou E7 au meilleur niveau) + 2–3 kipping KR enchaînés'), skx('E13', 'Straight-arm pulldown', 2, 12, '45 s', '6', '', { kg: 1 })] },
        B: { code: 'B4', title: 'Acquisition', dur: 25, rpe: 7, focus: 'Compte tes TTB réussis sur 8 tentatives. Réussite = deux pieds sur la barre, bras verrouillés au départ. Un TTB tiré aux bras ne compte pas.', ex: [skx('E3', 'Beat swing', 3, 5, '45 s', '5', 'cycles'), skx('E4', 'Kipping knees-to-chest', 3, 3, '60 s', '6'), skx('E8', 'TTB singles', 8, 1, '60–90 s', '7–8', 'tentatives (10 max avec reprises)'), skx('E9', 'Hollow rocks', 3, 15, '45 s', '6')] } },
      { A: { code: 'A4', title: 'Décharge (−30 %)', dur: 18, rpe: 6, deload: true, focus: 'Semaine de décharge avant les tests finaux : qualité maximale, aucune série difficile.', ex: [skx('E1', 'Scap pull', 1, 6, '45 s', '5', '', { ss: 1 }), skx('E3', 'Beat swing', 2, 5, '45 s', '5', 'cycles'), skx('E6', 'Strict tuck-to-extend', 2, 5, '90 s', '7', 'descente 3 s'), skx('E4', 'Kipping knees-to-chest', 2, 4, '75 s', '7', 'enchaînés'), skx('Combo', 'Combo TTB + kipping KR', 4, 1, '75–90 s', '7', 'rounds : 1 TTB (ou E7) + 2–3 kipping KR')] },
        B: { test: true, code: 'Tests', title: 'Tests finaux', dur: 30, rpe: 7 } }
    ]
  };
  var SKILL_KPU = {
    format: 'msc-skill-1', id: 'kpu', code: 'KPU-01', name: 'Kipping pull-up', icon: 'kpu', color: '#F28C6B', after: 'ttb',
    tagline: 'Kip · Timing · Tirage', goal: 'Du premier kipping pull-up à la régularité',
    desc: 'Acquisition d’abord : environ 65 % de kip et de timing, 35 % de force. RPE 5–7, jamais à l’échec : la première rep hors critères termine la série. Repos 30–45 s pour les drills, 60–90 s pour les tirages et les tentatives. Budget : 150 reps de tirage par semaine au maximum (WOD + muscu + skill).',
    pre: 'Prérequis : au moins 1 strict pull-up propre, active hang 20 s, aucune douleur en suspension. À démarrer après le cycle Toes-to-bar. Sans strict pull-up : séance A seule (K13, K6) jusqu’au premier strict.',
    integr: 'Bloc avant la muscu. Pas de tirage vertical lourd ni de curls le samedi. Si ta muscu du mardi contient des tractions, supprime K6.',
    gateTxt: 'tentatives de kipping pull-up en phase suivante',
    slots: { A: { label: 'Force et timing', day: 1 }, B: { label: 'Skill', day: 5 } },
    warm: 'Échauffement commun · 3 min : 30 s de cercles de poignets, 2 × 10 band dislocates, 1 × 15 straight-arm pulldown (K8). Micro-dose lundi et jeudi : 2 × 5 beat swings dans l’échauffement du WOD (+ 1 × 3 K7 dès P2).',
    feu: { orange: 'Séance −30 à 50 % : K3, K7 et K10 à l’élastique épais. Pas de K5, K6, K13 ni K11, pas de micro-dose. RPE ≤ 6.', rouge: 'Pas de kip : 10–12 min sans douleur (hollow au sol, K8 léger, band pull-aparts). Douleur plus d’une semaine : fais un bilan.' },
    feuQ: 'Check : 10 s d’active hang et 1 série de beat swing. WOD des 48 h chargé en tirage, épaules, coudes ou poignets, grip : la couleur la plus sévère l’emporte.',
    tests: [
      { id: 't1', n: 'Beat swing', lab: 'Score /10', sfx: '/10', how: '1 série filmée, plafond 12 cycles. 2 points par critère : bras verrouillés, arch et hollow nets, départ des épaules, pas d’hyperextension lombaire, rythme stable et sortie en 2 cycles.', obj: 8, objTxt: '≥ 8' },
      { id: 't2', n: 'Initiation du tirage', lab: 'Score /6', sfx: '/6', how: '3 reps enchaînées de K7, filmées. 0 à 2 par critère : coudes tendus jusqu’au hollow, hanches vers la barre, rythme conservé.', obj: 5, objTxt: '≥ 5' },
      { id: 't3', n: 'Niveau KPU', lab: 'Niveau 0 à 7', pre: 'N', how: 'Du bas vers le haut, 3 réussites sur 5. N0 8 beat swings · N1 kip + initiation × 3 · N2 jumping kipping (box) · N3 élastique épais ou moyen × 3 · N4 élastique fin × 3 · N5 kipping pull-up · N6 2–3 enchaînés · N7 5 unbroken.', obj: 4, objTxt: 'N4, visé N5' },
      { id: 't5', n: 'Strict pull-up', lab: 'Reps', sfx: ' reps', how: '1 série, plafond 5 : menton au-dessus, bras tendus en bas, sans kip. 3 min de repos avant ce test.', objTxt: '+1 à +2' },
      { id: 't7', n: 'Active hang', u: 's', cap: 60, how: 'Scapulas abaissées : arrêt si les épaules montent. Plafond 60 s.', obj: 45, objTxt: '≥ 45 s' }
    ],
    testInfo: 'Même barre, prise à peine plus large que les épaules, pouce autour, magnésie. Pas de WOD de tirage la veille. Vidéo de profil. 2 min entre les tests. Stop si douleur > 4/10, prise qui glisse ou technique qui s’effondre : note la valeur atteinte.',
    phases: [
      { id: 'P1', name: 'Suspension, scapulas, beat swing', from: 1, to: 2,
        rule: '6 cycles en S2 si au moins 4 séries sur 5 étaient propres en S1 (grille ≥ 7/10).',
        stop: 'Coudes qui plient ou cambrure marquée 2 cycles de suite : série arrêtée, la suivante à ± 30 cm.',
        bilan: [['Kip : 8 cycles, grille ≥ 7/10', 'B1 en 5 × 6 ; en séance B suivante, K3 remplace K7'], ['Sortie : swing stoppé en 2 cycles max', '+2 sorties par série de K3'], ['Force : 3 singles à RPE ≤ 7 (2 si le strict pull-up du test = 1)', 'K5 3 × 1, K6 4 × 5'], ['Suspension : active hang 30 s', '+1 × 20 s d’active hang en fin de séance B'], ['Douleur ≤ 2/10, à 0 le lendemain', 'Séances en feu orange (allégées)']] },
      { id: 'P2', name: 'Timing kip → tirage', from: 3, to: 4,
        rule: 'S4 si, en S3, au moins 12 reps de K7 sur 15 avaient les coudes tendus jusqu’au hollow (vidéo).',
        stop: 'Coudes pliés pendant l’arch sur 2 reps : 2 × 6 de K3, puis K7 en singles.',
        bilan: [['Kip : 10 beat swings, grille ≥ 8/10', 'K3 3 × 6, K7 en singles'], ['Timing : initiation ≥ 5/6, coudes tendus 4 reps sur 4', 'Refaire B2 (S4), K9 à 3 × 3'], ['Trajectoire : K9 4 × 4, menton au-dessus', 'Box plus haute pour K9'], ['Force : 2 strict pull-ups enchaînés', 'GATE fermé ; K5 + K13 en séance A'], ['RPE ≤ 7, douleur ≤ 2/10', 'Séances en feu orange (allégées)']] },
      { id: 'P3', name: 'Kipping assisté', from: 5, to: 6, gate: true,
        rule: 'Élastique : le plus fin qui donne 3 reps à RPE ≤ 6, un genou dedans, kip court. 2 samedis tout validé → plus fin. Tentative réussie = 3/3 : coudes tendus jusqu’au hollow · menton au-dessus, cou neutre · push-away → arch en 1 balancier.',
        stop: '2 tentatives mal séquencées → K10, fin. GATE fermé : sauter K11, K10 en 4 × 3 puis 4 × 4. Environ 30 reps de kipping par semaine, pas plus.',
        bilan: [['GATE · beat swing : grille ≥ 8/10', 'GATE fermé : P4 = P3 bis, aucune tentative (B4 = K3, K10 au plus fin 4 × 4, K9 3 × 3)'], ['GATE · initiation ≥ 5/6, coudes tendus jusqu’au hollow', 'GATE fermé (voir ci-dessus)'], ['GATE · K10 élastique moyen : 3 enchaînés, check-list 3/3', 'GATE fermé (voir ci-dessus)'], ['GATE · 2 strict pull-ups enchaînés', 'GATE fermé (voir ci-dessus)'], ['GATE · douleur ≤ 2/10', 'GATE fermé (voir ci-dessus)'], ['Assistance : K10 élastique fin, 3 × 3, 3/3 (N4)', 'Même élastique en P4'], ['Tentatives : au moins 50 % bien séquencées', '4 tentatives max en P4'], ['Retour : K12, arch en 1 balancier, 3 sur 3', 'K12 à l’élastique plus épais, 4 rounds']] },
      { id: 'P4', name: 'Singles et répétabilité', from: 7, to: 8,
        rule: 'Selon ton niveau : non acquis → 8 tentatives puis K10 3 × 3 ; 1re rep acquise → 8 × 1 ; au moins 6 sur 8 sur 2 séances → 5 × 2 singles (20–30 s entre les reps) ; puis 4 × 2 enchaînés.',
        stop: '2 ratés de suite, prise qui glisse ou douleur > 4/10 → K10. Pas de butterfly ni de chest-to-bar dans ce cycle, pas de séries « au max » en fin de séance.' }
    ],
    weeks: [
      { A: { test: true, code: 'Tests', title: 'Tests de départ', dur: 25, rpe: 6 },
        B: { code: 'B1', title: 'Kip', dur: 16, rpe: 5, focus: '« Pousse la barre vers tes pieds » (hollow), « tête par la fenêtre » (arch).', ex: [skx('K1', 'Scapular pull-up', 2, 5, '45 s', '5', 'pause 2 s en haut', { ss: 1 }), skx('K2', 'Active hang', 2, 20, '45 s', '5', '', { u: 's' }), skx('K3', 'Beat swing + sortie propre', 5, 5, '45–60 s', '5–6', 'cycles'), skx('K4', 'Hollow hang hold', 2, 15, '45 s', '6', 'suspendu', { u: 's' })] } },
      { A: { code: 'A1', title: 'Force et contrôle', dur: 20, rpe: 7, focus: 'Chaque single commence par un scap pull. K13 : freiner sur toute la descente. K6 : l’élastique laisse 3 reps en réserve.', ex: [skx('K1', 'Scapular pull-up', 2, 5, '45 s', '5', 'pause 2 s'), skx('K5', 'Strict pull-up en cluster', 4, 1, '60–75 s', '6–7', '3 à 5 singles · stop si RPE > 7'), skx('K13', 'Négative stricte', 3, 1, '90 s', '7', 'descente 5 s'), skx('K6', 'Band-assisted strict pull-up', 3, 5, '60 s', '7', '1 s · 3 s')] },
        B: { code: 'B1', title: 'Kip', dur: 16, rpe: 5, focus: '« Pousse la barre vers tes pieds » (hollow), « tête par la fenêtre » (arch).', ex: [skx('K1', 'Scapular pull-up', 2, 5, '45 s', '5', 'pause 2 s en haut', { ss: 1 }), skx('K2', 'Active hang', 2, 30, '45 s', '5', '', { u: 's' }), skx('K3', 'Beat swing + sortie propre', 5, 6, '45–60 s', '5–6', 'cycles, puis test 1 × 8'), skx('K4', 'Hollow hang hold', 2, 20, '45 s', '6', 'suspendu', { u: 's' })] } },
      { A: { code: 'A2', title: 'Force et timing', dur: 21, rpe: 7, focus: 'Arch → barre poussée vers les hanches, bras tendus → hanches qui montent → seulement là, coudes vers les côtes.', ex: [skx('K1', 'Scapular pull-up', 2, 5, '45 s', '5', 'pause 2 s'), skx('K7', 'Kip + initiation du tirage', 3, 3, '60 s', '5–6'), skx('K5', 'Strict pull-up en cluster', 4, 1, '60–75 s', '6–7', '4 à 5 singles'), skx('K13', 'Négative stricte', 3, 1, '90 s', '7', 'descente 5 s'), skx('K6', 'Band-assisted strict pull-up', 3, 5, '60 s', '7', 'descente 3 s')] },
        B: { code: 'B2', title: 'Coordination', dur: 20, rpe: 6, focus: 'Arch → barre poussée vers les hanches, bras tendus → hanches qui montent → seulement là, coudes vers les côtes.', ex: [skx('K3', 'Beat swing', 3, 5, '45 s', '5', 'cycles'), skx('K7', 'Kip + initiation du tirage', 5, 3, '60–75 s', '6'), skx('K9', 'Jumping kipping pull-up (box)', 4, 3, '60 s', '6–7')] } },
      { A: { code: 'A2', title: 'Force et timing', dur: 21, rpe: 7, focus: 'Arch → barre poussée vers les hanches, bras tendus → hanches qui montent → seulement là, coudes vers les côtes.', ex: [skx('K1', 'Scapular pull-up', 2, 5, '45 s', '5', 'pause 2 s'), skx('K7', 'Kip + initiation du tirage', 3, 3, '60 s', '5–6'), skx('K5', 'Strict pull-up en cluster', 5, 1, '60–75 s', '6–7'), skx('K13', 'Négative stricte', 3, 1, '90 s', '7', 'descente 5 s'), skx('K6', 'Band-assisted strict pull-up', 3, 5, '60 s', '7', 'descente 3 s · élastique plus fin')] },
        B: { code: 'B2', title: 'Coordination', dur: 20, rpe: 6, focus: 'Arch → barre poussée vers les hanches, bras tendus → hanches qui montent → seulement là, coudes vers les côtes.', ex: [skx('K3', 'Beat swing', 3, 6, '45 s', '5', 'cycles'), skx('K7', 'Kip + initiation du tirage', 5, 4, '60–75 s', '6'), skx('K9', 'Jumping kipping pull-up (box)', 4, 4, '60 s', '6–7')] } },
      { A: { code: 'A3', title: 'Force et retour', dur: 22, rpe: 7, focus: 'K10 : un élastique d’un niveau plus épais que samedi. K12 : 1 rep, repousser la barre, arch, 2 beats, stop.', ex: [skx('K1', 'Scapular pull-up', 2, 6, '45 s', '5'), skx('K5', 'Strict pull-up en cluster', 5, 1, '60–75 s', '6–7', '3 × 2 si ton strict pull-up du test ≥ 3'), skx('K13', 'Négative stricte', 2, 1, '90 s', '7', 'descente 5 s'), skx('K10', 'Kipping pull-up à l’élastique', 3, 4, '75 s', '6', 'élastique plus épais que samedi'), skx('K12', 'Single + push-away à l’élastique', 3, 1, '60 s', '6', 'rounds')] },
        B: { code: 'B3', title: 'Acquisition', dur: 20, rpe: 7, focus: 'Ordre : amorce assistée → tentatives à frais → reps assistées. Check-list d’une tentative : coudes tendus jusqu’au hollow · menton au-dessus, cou neutre · push-away → arch en 1 balancier. Réussie = 3/3.', ex: [skx('K3', 'Beat swing', 3, 4, '45 s', '5', 'cycles'), skx('K10', 'Kipping à l’élastique · amorce', 1, 3, '75 s', '6'), skx('K11', 'Kipping pull-up non assisté', 4, 1, '75–90 s', '7', 'tentatives · seulement si GATE ouvert'), skx('K10', 'Kipping pull-up à l’élastique', 3, 3, '75 s', '6–7')] } },
      { A: { code: 'A3', title: 'Force et retour', dur: 22, rpe: 7, focus: 'K10 : un élastique d’un niveau plus épais que samedi. K12 : 1 rep, repousser la barre, arch, 2 beats, stop.', ex: [skx('K1', 'Scapular pull-up', 2, 6, '45 s', '5'), skx('K5', 'Strict pull-up en cluster', 5, 1, '60–75 s', '6–7', '3 × 2 si ton strict pull-up du test ≥ 3'), skx('K13', 'Négative stricte', 2, 1, '90 s', '7', 'descente 5 s'), skx('K10', 'Kipping pull-up à l’élastique', 3, 4, '75 s', '6', 'élastique plus épais que samedi'), skx('K12', 'Single + push-away à l’élastique', 3, 1, '60 s', '6', 'rounds')] },
        B: { code: 'B3', title: 'Acquisition', dur: 20, rpe: 7, focus: 'Ordre : amorce assistée → tentatives à frais → reps assistées. Check-list d’une tentative : coudes tendus jusqu’au hollow · menton au-dessus, cou neutre · push-away → arch en 1 balancier. Réussie = 3/3.', ex: [skx('K3', 'Beat swing', 3, 4, '45 s', '5', 'cycles'), skx('K10', 'Kipping à l’élastique · amorce', 1, 3, '75 s', '6'), skx('K11', 'Kipping pull-up non assisté', 6, 1, '75–90 s', '7', 'tentatives (6 max) · seulement si GATE ouvert'), skx('K10', 'Kipping pull-up à l’élastique', 3, 3, '75 s', '6–7')] } },
      { A: { code: 'A4', title: 'Retour et consolidation', dur: 18, rpe: 7, focus: 'K12 sans assistance si le kipping est acquis, sinon à l’élastique fin.', ex: [skx('K1', 'Scapular pull-up', 2, 5, '45 s', '5', '', { ss: 1 }), skx('K3', 'Beat swing', 2, 4, '45 s', '5', 'cycles'), skx('K5', 'Strict pull-up en cluster', 4, 1, '60–75 s', '6–7', '4 à 5 singles'), skx('K12', 'Single + push-away', 5, 1, '75 s', '6–7', 'rounds'), skx('K10', 'Kipping pull-up à l’élastique', 2, 4, '60 s', '6', 'élastique maîtrisé')] },
        B: { code: 'B4', title: 'Kipping pull-up', dur: 22, rpe: 7, focus: 'Compte tes singles réussis 3/3 sur 8. K11 acquis : fin après les singles. Stop : 2 ratés de suite, prise qui glisse ou douleur > 4/10 → K10.', ex: [skx('K3', 'Beat swing', 2, 4, '45 s', '5', 'cycles'), skx('K10', 'Kipping à l’élastique fin · amorce', 1, 3, '60 s', '6'), skx('K11', 'Kipping pull-up singles', 8, 1, '60–90 s', '7', 'check-list 3/3'), skx('K10', 'Kipping pull-up à l’élastique', 3, 3, '60 s', '6–7', 'seulement si K11 non acquis')] } },
      { A: { code: 'A4', title: 'Décharge (−30 %)', dur: 15, rpe: 6, deload: true, focus: 'Semaine de décharge avant les tests finaux : qualité maximale, aucune série difficile.', ex: [skx('K1', 'Scapular pull-up', 1, 5, '45 s', '5', '', { ss: 1 }), skx('K3', 'Beat swing', 2, 4, '45 s', '5', 'cycles'), skx('K5', 'Strict pull-up en cluster', 3, 1, '60–75 s', '6'), skx('K12', 'Single + push-away', 4, 1, '75 s', '6', 'rounds'), skx('K10', 'Kipping pull-up à l’élastique', 1, 4, '60 s', '6')] },
        B: { test: true, code: 'Tests', title: 'Tests finaux', dur: 25, rpe: 7 } }
    ]
  };
  var SKILLS = [SKILL_TTB, SKILL_KPU, { id: 'mu', name: 'Muscle-up barre', icon: 'mu', color: '#F2A65A', soon: true }, { id: 'hspu', name: 'Handstand push-up', icon: 'hspu', color: '#7FD3E8', soon: true }];
  /* Bilans et feux du jour : rangés à part (p.skbil, p.skfeu) pour être fusionnés entrée par entrée entre appareils, comme les séances notées */
  var skB = function (p) { if (!p.skbil) { p.skbil = {}; var o = (p.skill || {}).bilans; if (o) Object.keys(o).forEach(function (k) { p.skbil[k] = o[k]; }); } return p.skbil; };
  var skF = function (p) { if (!p.skfeu) { p.skfeu = {}; var o = (p.skill || {}).feu; if (o) Object.keys(o).forEach(function (k) { p.skfeu[k] = o[k]; }); } return p.skfeu; };
  var skDef = function (p) { if (!p || !p.skill) return null; if (p.skill.def && p.skill.def.weeks) return p.skill.def; return SKILLS.concat([PLIO6]).filter(function (x) { return x.id === p.skill.id && !x.soon; })[0] || null; };
  var isSkill = function (p) { return !!skDef(p); };
  /* Semaine de contenu : semaines décalées (gwOf), puis phases refaites (chaque répétition rejoue ses semaines) */
  var skCi = function (p, w) { var gw = gwOf(p, w), n = 0; ((p.skill || {}).reps || []).forEach(function (r) { if (gw >= num(r.w, 0)) n += num(r.len, 0); }); return Math.max(1, gw - n); };
  var skPhase = function (D, ci) { var ph = null; (D.phases || []).forEach(function (q) { if (ci >= q.from && ci <= q.to) ph = q; }); return ph || (D.phases || [])[(D.phases || []).length - 1] || { id: '', name: '' }; };
  var skSlug = function (t) { return normTxt(t).replace(/[^a-z0-9]+/g, '').slice(0, 14); };
  var skN = function (v) { var m = String(v == null ? '' : v).match(/\d+(?:[.,]\d+)?/); return m ? num(m[0].replace(',', '.'), 0) : 0; };
  /* Bilan de la phase précédente (le plus récent validé) : lignes non validées → consignes à appliquer */
  var skAdapt = function (p, D, ph) {
    var i = (D.phases || []).indexOf(ph); if (i < 1) return []; var prev = D.phases[i - 1], best = null;
    var BB = p.skbil || (p.skill || {}).bilans || {}; Object.keys(BB).forEach(function (k) { var b = BB[k]; if (k.split('@')[0] === prev.id && b && b.done && !b.redo && (!best || num(k.split('@')[1], 0) > num(best.k.split('@')[1], 0))) best = { k: k, b: b }; });
    if (!best) return []; var out = [];
    (prev.bilan || []).forEach(function (l, j) { if (!(best.b.ok || {})[j] && out.indexOf(l[1]) < 0) out.push(l[1]); });
    return out;
  };
  var skSlotDef = function (D, ci, slot, repeated) {
    var wk = D.weeks[Math.min(D.weeks.length, ci) - 1] || {}, sd = wk[slot];
    /* phase refaite : pas de nouveaux tests, on prend la séance de la semaine suivante de la phase */
    if (sd && sd.test && repeated) { var nx = (D.weeks[ci] || {})[slot]; if (nx && !nx.test) sd = nx; }
    return sd || null;
  };
  var genSkill = function (p, fs, w) {
    var D = skDef(p), gw = gwOf(p, w), ci = skCi(p, w), sd = skSlotDef(D, ci, fs.slot, ci !== gw); if (!sd) return null;
    var ph = skPhase(D, ci), seen = {}, items;
    if (sd.test) items = (D.tests || []).map(function (t) { return { id: 'test-' + t.id, name: t.n, mode: 'reps', sets: 1, reps: t.cap || 'max', repsPlan: t.cap || null, unit: t.u === 's' ? 's' : '', lab: t.lab || '', test: t.id, pre: t.pre || '', sfx: t.sfx || '', loadNum: null, load: '', rpePlan: null, rpeTxt: '', rest: '2 min', note: t.how || '', scheme: '1 essai', ton: 0, code: t.id.toUpperCase() }; });
    else items = (sd.ex || []).map(function (e) {
      var id0 = 'sk-' + skSlug(e.c) + '-' + skSlug(e.n); seen[id0] = (seen[id0] || 0) + 1; var id = seen[id0] > 1 ? id0 + '-' + seen[id0] : id0;
      var rp = skN(e.rpe), lib = !!e.libre;
      var it = { id: id, name: e.n, code: e.c, mode: lib ? 'libre' : (e.kg ? 'kg' : 'reps'), sets: e.s, reps: e.r, repsPlan: skN(e.r) || null, unit: e.u === 's' ? 's' : '', loadNum: null, load: '', rpePlan: rp || null, rpeTxt: e.rpe ? String(e.rpe) : '', rest: e.rest || '', note: e.t || '', scheme: lib ? e.libre : e.s + '×' + e.r, ton: 0 };
      if (e.ss) it.ssNext = true;
      if (e.pl) { it.plio = clone(e.pl); it.plio.dos = it.plio.dos || 'ct'; if (e.pl.app === 'uni') it.side = true; }
      return it; });
    var bil = fs.slot === 'B' && ci === ph.to && (ph.bilan || []).length ? ph.id : null;
    return { title: D.name + ' · ' + sd.code + ' ' + sd.title, short: sd.code + ' ' + sd.title, meta: ph.id + ' · ' + ph.name + ' · ≈ ' + num(sd.dur, 25) + ' min', dur: num(sd.dur, 25), rpe: num(sd.rpe, 6), items: items, light: !!sd.deload,
      skill: { ci: ci, gw: gw, phase: ph.id, phaseName: ph.name, code: sd.code, test: !!sd.test, focus: sd.focus || '', rule: ph.rule || '', stop: ph.stop || '', bilan: bil, adapt: skAdapt(p, D, ph), icon: D.icon || 'ttb' } };
  };
  /* Résultats des tests : première et dernière séance de tests notées */
  var skTests = function (p) {
    var D = skDef(p); if (!D) return null; var runs = [], L = progLen(p);
    for (var w = 1; w <= L; w++) sessList(p).forEach(function (s) { var g = gen(p, s, w); if (!g || !g.skill || !g.skill.test) return; var lg = (p.logs || {})[w + '|' + s.id], v = {}, any = false;
      (D.tests || []).forEach(function (t) { var ss = getSets(((lg || {}).ex || {})['test-' + t.id]); var best = null; ss.forEach(function (z) { var r = num(z.reps, NaN); if (r >= 0 && (best == null || r > best)) best = r; }); if (best != null) { v[t.id] = best; any = true; } });
      runs.push({ w: w, sid: s.id, key: p.id + '|' + w + '|' + s.id, any: any, v: v, final: g.skill.ci >= D.weeks.length }); });
    var first = runs.filter(function (r) { return !r.final; })[0] || null, last = runs.filter(function (r) { return r.final; })[0] || null;
    return { D: D, first: first, last: last, done: !!(last && last.any) };
  };
  var skVal = function (t, v) { return v == null ? '—' : (t.pre || '') + fmtN(v) + (t.u === 's' ? ' s' : ''); };
  /* ---------- Skills : catalogue, fiche + activation, panneau du programme, encarts de séance ---------- */
  var JOURS1 = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  var skProgs = function () { return state.programs.filter(function (p) { return isSkill(p) && !p.plio; }); };
  var skNow = function (p) { var w = weekOf(p, T0); if (!w) return null; return { w: w, ci: skCi(p, w), ph: skPhase(skDef(p), skCi(p, w)) }; };
  var skStrip = function (D, curId) { return '<div class="skph">' + (D.phases || []).map(function (q) { return '<div class="' + (q.id === curId ? 'cur' : '') + '"><b>' + esc(q.id) + ' · S' + q.from + '–S' + q.to + '</b>' + esc(q.name) + '</div>'; }).join('') + '</div>'; };
  var skillsHtml = function () {
    var cards = SKILLS.map(function (D) {
      if (D.soon) return '<div class="card skcard soon" style="--sk:' + skCol(D) + '"><span class="skb">' + skIcon(D.icon, 26) + '</span><span class="grow"><b>' + esc(D.name) + '</b><span class="small mu">Bientôt</span></span></div>';
      var act = skProgs().filter(function (p) { return p.skill.id === D.id && !p.skill.def; })[0], nw = act ? skNow(act) : null;
      return '<button class="card skcard" style="--sk:' + skCol(D) + '" data-a="' + (act ? 'plan' : 'sk-open') + '" data-id="' + esc(act ? act.id : D.id) + '"><span class="skb">' + skIcon(D.icon, 26) + '</span><span class="grow"><b>' + esc(D.name) + '</b><span class="small mu">' +
        (act ? (nw ? 'En cours · ' + esc(nw.ph.id) + ' · semaine ' + nw.ci + ' sur ' + D.weeks.length : weekOf(act, T0) === 0 && progStart(act) > T0 ? 'Commence le ' + dLabel(progStart(act)).toLowerCase() : 'Terminé') : D.weeks.length + ' semaines · 2 séances de 20–30 min') + '</span>' +
        (act ? '' : '<span class="skpills"><span class="skpill">' + esc(D.tagline || '') + '</span><span class="skpill g">' + esc(D.goal || '') + '</span></span>') + '</span><span class="chev" aria-hidden="true">›</span></button>';
    }).join('');
    skProgs().filter(function (p) { return p.skill.def; }).forEach(function (p) { var D = skDef(p), nw = skNow(p); cards += '<button class="card skcard" style="--sk:' + skCol(D) + '" data-a="plan" data-id="' + esc(p.id) + '"><span class="skb">' + skIcon(D.icon, 26) + '</span><span class="grow"><b>' + esc(D.name) + '</b><span class="small mu">' + (nw ? 'En cours · ' + esc(nw.ph.id) + ' · semaine ' + nw.ci + ' sur ' + D.weeks.length : 'Programme importé') + '</span></span><span class="chev" aria-hidden="true">›</span></button>'; });
    return '<section class="col" style="gap:10px" aria-label="Débloquer un skill"><h3 class="skh">Débloquer un skill</h3>' + cards +
      '<label class="btn skimp">' + ICON.plus + 'Importer un programme (fichier)<input type="file" accept=".json,application/json" data-skimp="1" class="vh"></label></section>';
  };
  var skCur = function () { return ui.skDef || SKILLS.concat([PLIO6]).filter(function (x) { return x.id === ui.skId && !x.soon; })[0] || null; };
  /* Programme à faire après un autre (KPU après TTB) : on propose la semaine qui suit sa fin, par défaut */
  var skAfterMon = function (D) { if (!D || !D.after) return null; var q = skProgs().filter(function (p) { return p.skill.id === D.after && progEnd(p) >= T0; })[0]; return q ? addDays(mondayOf(progEnd(q)), 7) : null; };
  var skMonOpts = function (D) { var m0 = mondayOf(T0), a = Math.min(num((ui.ska || {}).A, 1), num((ui.ska || {}).B, 5)), out = []; if (dow(T0) <= a) out.push(m0); out.push(addDays(m0, 7), addDays(m0, 14)); out = out.slice(0, 3);
    var am = skAfterMon(D); if (am && !out.some(function (m) { return iso(m) === iso(am); })) out.push(am); return out; };
  var skillHtml = function () {
    var D = skCur(); if (!D) { ui.view = 'programmes'; return programsHtml(); }
    var F = ui.ska = ui.ska || {}; if (F.A == null) F.A = num(((D.slots || {}).A || {}).day, 1); if (F.B == null) F.B = num(((D.slots || {}).B || {}).day, 5); if (!F.place) F.place = 'avant';
    var mons = skMonOpts(D), am = skAfterMon(D); if (!F.start || !mons.some(function (m) { return iso(m) === F.start; })) F.start = iso(am || mons[0]);
    var afterN = am ? (SKILLS.filter(function (x) { return x.id === D.after; })[0] || {}).name : '';
    var w2 = D.weeks[1] || D.weeks[0], sl = D.slots || {};
    var h = '<div class="row between"><button class="btn sm ghost" data-a="view" data-v="programmes">Retour</button></div>' +
      '<div class="card col skfiche" style="gap:12px;--sk:' + skCol(D) + '"><div class="row" style="gap:12px;align-items:center"><span class="skb lg">' + skIcon(D.icon, 30) + '</span><div><span class="ske">' + (D.plio ? 'Pliométrie · modèle' : 'Skill' + (D.code ? ' · cycle ' + esc(D.code) : '')) + '</span><h2 style="margin:0">' + esc(D.name) + '</h2></div></div>' +
      (D.goal ? '<b>' + esc(D.goal) + '</b>' : '') + '<p class="small t2" style="margin:0;line-height:1.5">' + esc(D.desc || '') + '</p>' +
      (D.pre ? '<div class="skbox ad"><b>Avant de commencer</b><span>' + esc(D.pre) + '</span></div>' : '') + skStrip(D, (D.phases[0] || {}).id) +
      '<div class="skrow"><span class="skc">A</span><span class="grow"><b>' + esc((sl.A || {}).label || 'Séance A') + '</b><span class="small mu">' + esc(((w2.A || {}).ex || []).slice(0, 3).map(function (e) { return e.n; }).join(', ')) + '…</span></span><b class="small">≈ ' + num((w2.A || {}).dur, 25) + ' min</b></div>' +
      '<div class="skrow"><span class="skc">B</span><span class="grow"><b>' + esc((sl.B || {}).label || 'Séance B') + '</b><span class="small mu">' + esc(((w2.B || {}).ex || []).slice(0, 3).map(function (e) { return e.n; }).join(', ')) + '…</span></span><b class="small">≈ ' + num((w2.B || {}).dur, 25) + ' min</b></div>' +
      ((D.tests || []).length ? '<p class="small t2" style="margin:0;line-height:1.5"><b>Tests au début et à la fin</b> : ' + esc(D.tests.map(function (t) { return t.n; }).join(', ')) + '. Tu compares ton avant / après.</p>' : '') +
      (D.integr ? '<p class="small t2" style="margin:0;line-height:1.5"><b>Avec ta muscu</b> : ' + esc(D.integr) + '</p>' : '') +
      '<p class="small t2" style="margin:0;line-height:1.5"><b>Bilan à chaque fin de phase</b> : validé, tu passes à la suite ; une ligne non validée affiche sa consigne dans les séances suivantes, ou tu refais la phase.</p></div>';
    /* Activation */
    var chips = function (k, v) { return '<div class="skdays" role="group">' + JOURS1.map(function (l, i) { return '<button class="skd' + (v === i ? ' on' : '') + '" data-a="ska-set" data-k="' + k + '" data-v="' + i + '" aria-pressed="' + (v === i) + '" aria-label="' + JOURSL[i] + '">' + l + '</button>'; }).join('') + '</div>'; };
    var start = parseISO(F.start), endD = addDays(start, (D.weeks.length - 1) * 7 + Math.max(F.A, F.B)), nS = D.weeks.length * 2;
    var other = function (d) { var nm = []; visible().forEach(function (p) { if (p.kind === 'muscu' || (p.kind === 'fixe' && !isSkill(p))) sessList(p).forEach(function (s) { if ((num(s.day, 0) | 0) === d && nm.indexOf(s.name) < 0) nm.push(s.name || p.name); }); }); return nm; };
    var oA = other(F.A), oB = other(F.B), same = F.A === F.B;
    h += '<div class="card col skfiche" style="gap:10px;--sk:' + skCol(D) + '"><h3 style="margin:0">Quand le travailler ?</h3>' +
      '<span class="skl">Début</span><div class="row" style="gap:8px;flex-wrap:wrap">' + mons.map(function (m) { var on = iso(m) === F.start; return '<button class="skd wide' + (on ? ' on' : '') + '" data-a="ska-set" data-k="start" data-v="' + iso(m) + '" aria-pressed="' + on + '">' + (am && iso(m) === iso(am) ? 'Après ' + esc(afterN) + ' · ' + m.getDate() + ' ' + MOIS[m.getMonth()] : 'Semaine du ' + m.getDate() + ' ' + MOIS[m.getMonth()]) + '</button>'; }).join('') + '</div>' +
      '<span class="skl">Séance A · ' + esc(((sl.A || {}).label || '').toLowerCase()) + '</span>' + chips('A', F.A) + '<span class="skl">Séance B · ' + esc(((sl.B || {}).label || '').toLowerCase()) + '</span>' + chips('B', F.B) +
      (same ? '<p class="small" style="margin:0;color:var(--warn)">Choisis deux jours différents pour A et B.</p>' : '') +
      '<span class="skl">Ces jours-là</span>' +
      '<button class="skopt' + (F.place === 'avant' ? ' on' : '') + '" data-a="ska-set" data-k="place" data-v="avant" aria-pressed="' + (F.place === 'avant') + '"><span class="skr"></span><span><b>En début de ma séance prévue</b><span class="small t2">' + (oA.length || oB.length ? esc([oA.length ? JOURSL[F.A] + ' : avant « ' + oA.join(' », « ') + ' »' : '', oB.length ? JOURSL[F.B] + ' : avant « ' + oB.join(' », « ') + ' »' : ''].filter(Boolean).join('. ')) + '. ' : '') + 'Le skill avant la fatigue.</span></span></button>' +
      '<button class="skopt' + (F.place === 'part' ? ' on' : '') + '" data-a="ska-set" data-k="place" data-v="part" aria-pressed="' + (F.place === 'part') + '"><span class="skr"></span><span><b>Séance à part</b><span class="small t2">Une carte séparée dans le plan, après tes autres séances du jour.</span></span></button>' +
      '<div class="sksum">Fin le <b>' + esc(dLabel(endD).toLowerCase()) + '</b> · <b>' + nS + ' séances</b>' + ((D.tests || []).length ? ' · tests à la première et à la dernière séance' : '') + '. Ta charge et ta durée de séance en tiennent compte (≈ ' + num((w2.A || {}).dur, 25) + ' min par séance).</div>' +
      '<button class="btn primary skgo" data-a="sk-activate"' + (same ? ' disabled' : '') + '>Ajouter au plan</button></div>' +
      (D.plio ? '<div class="card col" style="gap:8px"><h3 style="margin:0">Ou un programme libre</h3><p class="small t2" style="margin:0">Tes propres séances : corde à sauter, plio extensive ou intensive, en contacts ou en intervalles (travail / repos × tours), bipodal ou unipodal.</p><button class="btn" style="align-self:flex-start" data-a="plio-free">' + ICON.plus + 'Créer mon programme de pliométrie</button></div>' : '');
    return '<section class="col" style="gap:14px" aria-label="' + esc(D.name) + '">' + h + '</section>';
  };
  var skActivate = function () {
    var D = skCur(), F = ui.ska || {}; if (!D || F.A === F.B) return null;
    var used = state.programs.map(function (q) { return q.color; });
    var p = { id: uid(), kind: 'fixe', name: D.name, start: F.start, color: D.color || '#B794F6', weeks: D.weeks.length, logs: {}, overrides: {}, createdAt: Date.now(),
      skill: { id: D.id, place: F.place || 'avant', reps: [] }, skbil: {}, skfeu: {}, plio: !!D.plio || undefined,
      fixed: [{ id: 'A', slot: 'A', name: D.name + ' · A', day: num(F.A, 1), dur: num((D.weeks[1] || D.weeks[0]).A.dur, 25), rpe: 7, note: '', exercises: [] }, { id: 'B', slot: 'B', name: D.name + ' · B', day: num(F.B, 5), dur: num((D.weeks[1] || D.weeks[0]).B.dur, 25), rpe: 6, note: '', exercises: [] }] };
    if (ui.skDef) p.skill.def = clone(ui.skDef);
    if (used.indexOf(p.color) >= 0 && !ui.skDef) { /* on garde la couleur du skill : c'est son repère */ }
    state.programs.push(p); persist(p); ui.ska = null; ui.skDef = null; return p;
  };
  /* Fichier importé : format « msc-skill-1 » (même structure que SKILL_TTB) */
  var skParse = function (txt) {
    var D; try { D = JSON.parse(txt); } catch (e) { return { err: 'Ce fichier n’est pas un programme lisible (JSON attendu).' }; }
    if (!D || typeof D !== 'object') return { err: 'Fichier vide.' };
    if (D.format && D.format !== 'msc-skill-1') return { err: 'Format « ' + D.format + ' » inconnu.' };
    if (!D.name || !Array.isArray(D.weeks) || !D.weeks.length) return { err: 'Il manque le nom ou les semaines du programme.' };
    if (D.weeks.length > 30) return { err: 'Programme trop long (30 semaines maximum).' };
    var bad = D.weeks.some(function (w) { return !w || ['A', 'B'].some(function (k) { var s = w[k]; return s && !s.test && !Array.isArray(s.ex); }); });
    if (bad) return { err: 'Une séance du fichier n’a pas de liste d’exercices.' };
    D.id = 'imp-' + skSlug(D.name || 'skill'); D.icon = SK_ICON[D.icon] ? D.icon : 'ttb'; D.color = /^#[0-9a-f]{6}$/i.test(D.color || '') ? D.color : '#B794F6';
    D.phases = Array.isArray(D.phases) && D.phases.length ? D.phases : [{ id: 'P1', name: 'Programme', from: 1, to: D.weeks.length }];
    D.tests = Array.isArray(D.tests) ? D.tests : []; D.slots = D.slots || { A: { label: 'Séance A', day: 1 }, B: { label: 'Séance B', day: 5 } };
    return { def: D };
  };
  /* Panneau du programme skill (vue « Voir le plan ») */
  var skPanelHtml = function (p) {
    var D = skDef(p); if (!D) return ''; var nw = skNow(p), T = skTests(p), reps = (p.skill.reps || []);
    var h = '<div class="card col skfiche" style="gap:10px;--sk:' + skCol(D) + '"><div class="row" style="gap:10px;align-items:center"><span class="skb">' + skIcon(D.icon, 24) + '</span><div class="grow"><span class="ske">' + (nw ? 'En cours · semaine ' + nw.ci + ' sur ' + D.weeks.length : progStart(p) > T0 ? 'Commence le ' + esc(dLabel(progStart(p)).toLowerCase()) : 'Programme terminé') + '</span><b style="display:block">' + esc(nw ? nw.ph.id + ' · ' + nw.ph.name : D.goal || D.name) + '</b></div></div>' +
      skStrip(D, nw ? nw.ph.id : '') + (reps.length ? '<p class="small t2" style="margin:0">' + reps.length + ' phase' + (reps.length > 1 ? 's' : '') + ' refaite' + (reps.length > 1 ? 's' : '') + ' : fin repoussée au ' + esc(dLabel(progEnd(p)).toLowerCase()) + '.</p>' : '');
    if (T && (D.tests || []).length) {
      h += '<div class="sktst"><span class="h">Test</span><span class="h">Début</span><span class="h">Fin</span><span class="h">Objectif</span>' + D.tests.map(function (t) {
        var a = T.first ? T.first.v[t.id] : null, b = T.last ? T.last.v[t.id] : null, up = a != null && b != null && b > a;
        return '<span>' + esc(t.n) + '</span><span>' + skVal(t, a) + '</span><span' + (up ? ' class="up"' : '') + '>' + skVal(t, b) + '</span><span class="mu">' + esc(t.objTxt || '') + '</span>'; }).join('') + '</div>' +
        (T.done ? '<button class="btn sm primary" style="align-self:flex-start" data-a="sk-share" data-id="' + esc(p.id) + '">Partager en image</button>' : '<p class="small mu" style="margin:0">Les tests se notent dans les séances « Tests » du plan, comme des séries.</p>');
    }
    return h + '</div>';
  };
  /* Encarts d'une séance skill : feu du jour, consignes du bilan précédent, focus, stop, bilan de phase, comparaison des tests */
  var skBoxHtml = function (x) {
    var S0 = x.g.skill; if (!S0) return ''; var p = x.p, D = skDef(p), k = x.w + '|' + x.s.id, h = '', done = !!(x.log && x.log.done);
    if (D.warm && !S0.test) h += '<p class="small t2 skwarm">' + esc(D.warm) + '</p>';
    if (D.feu && !S0.test) { var fv = ((p.skfeu || (p.skill || {}).feu || {})[k]) || ''; h += '<div class="skfeu"><span class="small"><b>Feu du jour</b> · ' + esc(D.feuQ || '') + '</span><div class="row" style="gap:6px">' + [['vert', 'Vert'], ['orange', 'Orange'], ['rouge', 'Rouge']].map(function (f) { return '<button class="skfb f-' + f[0] + (fv === f[0] ? ' on' : '') + '" data-a="sk-feu" data-key="' + esc(x.key) + '" data-v="' + f[0] + '" aria-pressed="' + (fv === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div>' + (fv && D.feu[fv] ? '<p class="small skfx f-' + fv + '">' + esc(D.feu[fv]) + '</p>' : '') + '</div>'; }
    if (S0.adapt.length) h += '<div class="skbox ad"><b>À appliquer (bilan de la phase précédente)</b>' + S0.adapt.map(function (t) { return '<span>• ' + esc(t) + '</span>'; }).join('') + '</div>';
    if (S0.test) h += '<div class="skbox f"><b>Conditions des tests</b><span>' + esc(D.testInfo || '') + '</span><span>Note chaque test comme une série : ' + esc((D.tests || []).map(function (t) { return t.n + (t.lab ? ' (' + t.lab.toLowerCase() + ')' : t.u === 's' ? ' (secondes)' : ''); }).join(', ')) + '.</span></div>';
    if (S0.focus) h += '<div class="skbox f"><b>Technical focus</b><span>' + esc(S0.focus) + '</span></div>';
    if (S0.stop && !S0.test) h += '<div class="skbox st"><b>Stop / régression</b><span>' + esc(S0.stop) + '</span></div>';
    if (S0.rule && !S0.test) h += '<p class="small t2" style="margin:0"><b>Progression</b> · ' + esc(S0.rule) + '</p>';
    if (D.integr && !S0.test) h += '<p class="small t2" style="margin:0"><b>Avec ta muscu</b> · ' + esc(D.integr) + '</p>';
    if (S0.bilan) {
      var ph = skPhase(D, S0.ci), bk = ph.id + '@' + S0.gw, b = (p.skbil || (p.skill || {}).bilans || {})[bk] || { ok: {} }, nx = D.phases[D.phases.indexOf(ph) + 1];
      var gateOk = ph.gate ? (ph.bilan || []).every(function (l, j) { return !/^GATE/.test(l[0]) || (b.ok || {})[j]; }) : null;
      h += '<div class="skbil"><b class="skbt">Bilan ' + esc(ph.id) + ' · ' + esc(ph.name) + '</b>';
      if (!b.done) h += '<span class="small t2">Coche ce qui est validé. Une ligne non validée affiche sa consigne dans les séances suivantes.</span>' + (ph.bilan || []).map(function (l, j) { var on = !!(b.ok || {})[j]; return '<button class="skck' + (on ? ' on' : '') + '" data-a="sk-bil" data-key="' + esc(x.key) + '" data-j="' + j + '" aria-pressed="' + on + '"><i>' + (on ? ICON.check : '') + '</i><span>' + esc(l[0]) + (on ? '' : '<em>Sinon : ' + esc(l[1]) + '</em>') + '</span></button>'; }).join('') +
        (ph.gate ? '<p class="small" style="margin:0;font-weight:700;color:' + (gateOk ? 'var(--ok)' : 'var(--warn)') + '">' + (gateOk ? 'GATE ouvert : ' + esc(D.gateTxt || (D.id === 'ttb' ? 'TTB en phase suivante' : 'tentatives en phase suivante')) : 'GATE fermé pour l’instant') + '</p>' : '') +
        '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm primary" data-a="sk-bil-ok" data-key="' + esc(x.key) + '">Valider le bilan' + (nx ? ' · passer en ' + esc(nx.id) : '') + '</button><button class="btn sm ghost" data-a="sk-bil-redo" data-key="' + esc(x.key) + '">Refaire la phase ' + esc(ph.id) + '</button></div>';
      else if (b.redo) h += '<span class="small t2">Phase ' + esc(ph.id) + ' refaite : ' + (ph.to - ph.from + 1) + ' semaine' + (ph.to > ph.from ? 's' : '') + ' ajoutée' + (ph.to > ph.from ? 's' : '') + ', fin du programme le ' + esc(dLabel(progEnd(p)).toLowerCase()) + '.</span><button class="btn sm ghost" style="align-self:flex-start" data-a="sk-bil-undo" data-key="' + esc(x.key) + '">Annuler</button>';
      else { var ko = (ph.bilan || []).filter(function (l, j) { return !(b.ok || {})[j]; }); h += '<span class="small t2">Validé' + (nx ? ' : passage en ' + esc(nx.id) + ' · ' + esc(nx.name) : '') + '.' + (ko.length ? ' À appliquer ensuite : ' + esc(ko.map(function (l) { return l[1]; }).filter(function (t, i, a) { return a.indexOf(t) === i; }).join(' · ')) + '.' : ' Tout est validé.') + '</span><button class="btn sm ghost" style="align-self:flex-start" data-a="sk-bil-edit" data-key="' + esc(x.key) + '">Modifier le bilan</button>'; }
      h += '</div>';
    }
    if (S0.test && S0.ci >= D.weeks.length) { var T = skTests(p); if (T && T.first) h += '<div class="sktst"><span class="h">Test</span><span class="h">Début</span><span class="h">Fin</span><span class="h">Objectif</span>' + D.tests.map(function (t) { var a = T.first.v[t.id], b2 = T.last ? T.last.v[t.id] : null; return '<span>' + esc(t.n) + '</span><span>' + skVal(t, a) + '</span><span' + (a != null && b2 != null && b2 > a ? ' class="up"' : '') + '>' + skVal(t, b2) + '</span><span class="mu">' + esc(t.objTxt || '') + '</span>'; }).join('') + '</div>' + (T.done ? '<button class="btn sm primary" style="align-self:flex-start" data-a="sk-share" data-id="' + esc(p.id) + '">Partager en image</button>' : ''); }
    return h ? '<div class="col skzone" style="gap:10px;--sk:' + skCol(D) + '">' + h + '</div>' : '';
  };
  var plioBtn = function () { return '<button class="kindbtn plkind" data-a="plio-new"><span class="dot" style="width:14px;height:14px;background:#9BD45B"></span><span><b>Pliométrie</b><span>Corde à sauter, plio extensive et intensive : suivi des contacts au sol</span></span></button>'; };
  var plAct = function (a, b) {
    if (a === 'plio-new') { ui.skId = 'plio6'; ui.skDef = null; ui.ska = null; ui.view = 'skill'; window.scrollTo(0, 0); return; }
    if (a === 'plio-free') { var np = newProgram('fixe'); np.name = 'Pliométrie'; np.plio = true; np.preset = ''; np.color = '#9BD45B'; np.weeks = 6;
      np.fixed = [{ id: uid(), name: 'Plio', day: 1, dur: 25, rpe: 6, note: '', exercises: [{ id: uid(), name: 'Pogo jumps', mode: 'plan', steps: [{ w: 1, sets: 3, reps: 10, kg: 0, rpe: 5 }], rest: '60 s', pl: plDef('Pogo jumps') }] }];
      ui.view = 'programmes'; openEditor(np, true); return; }
    var key = b.getAttribute('data-key'), x = key ? findInst(key) : null; if (!x) return; var p = x.p, k = x.w + '|' + x.s.id; p.plpain = p.plpain || {};
    if (a === 'pl-pain') { var v = num(b.getAttribute('data-v'), 0), o = p.plpain[k]; if (o && num(o.v, -1) === v) delete p.plpain[k]; else p.plpain[k] = { v: v, full: !!(o && o.full && v > 3) }; }
    else if (a === 'pl-full') { var o2 = p.plpain[k]; if (o2) p.plpain[k] = { v: o2.v, full: !o2.full }; }
    persist(p);
  };
  var skHasLogs = function (p, fromGw) { var hit = false; Object.keys(p.logs || {}).forEach(function (k) { var w = num(k.split('|')[0], 0); if (gwOf(p, w) >= fromGw && p.logs[k] && (p.logs[k].done || (p.logs[k].ex && Object.keys(p.logs[k].ex).length))) hit = true; }); return hit; };
  var skAct = function (a, b) {
    var key = b.getAttribute('data-key'), x = key ? findInst(key) : null;
    if (a === 'sk-open') { ui.skId = b.getAttribute('data-id'); ui.skDef = null; ui.ska = null; ui.view = 'skill'; window.scrollTo(0, 0); return; }
    if (a === 'ska-set') { var F = ui.ska = ui.ska || {}, kk = b.getAttribute('data-k'), v = b.getAttribute('data-v'); F[kk] = kk === 'A' || kk === 'B' ? num(v, 0) : v; return; }
    if (a === 'sk-activate') { var np = skActivate(); if (np) { ui.view = 'plan'; ui.planId = np.id; ui.weekStart = iso(progStart(np)); window.scrollTo(0, 0); toast(np.name + ' ajouté au plan'); } return; }
    if (a === 'sk-share') { var hh = HOST(); if (hh && hh.shareSkill) hh.shareSkill(b.getAttribute('data-id')); return; }
    if (!x || !x.g.skill) return; var p = x.p, D = skDef(p), S0 = x.g.skill, ph = skPhase(D, S0.ci), bk = ph.id + '@' + S0.gw, k = x.w + '|' + x.s.id;
    var BL = skB(p), FE = skF(p); delete p.skill.bilans; delete p.skill.feu; var bl = BL[bk] || { ok: {} }; if (/^sk-bil/.test(a)) BL[bk] = bl;
    if (a === 'sk-feu') { var fv = b.getAttribute('data-v'); if (FE[k] === fv) delete FE[k]; else FE[k] = fv; }
    else if (a === 'sk-bil') { var j = b.getAttribute('data-j'); bl.ok = bl.ok || {}; if (bl.ok[j]) delete bl.ok[j]; else bl.ok[j] = true; }
    else if (a === 'sk-bil-ok') { bl.done = true; bl.redo = false; bl.at = iso(T0); toast('Bilan ' + ph.id + ' validé'); }
    else if (a === 'sk-bil-redo') { var len = ph.to - ph.from + 1; bl.done = true; bl.redo = true; bl.at = iso(T0); p.skill.reps = (p.skill.reps || []).filter(function (r) { return r.w !== S0.gw + 1; }); p.skill.reps.push({ w: S0.gw + 1, len: len }); p.weeks = num(p.weeks, D.weeks.length) + len; toast('Phase ' + ph.id + ' refaite : ' + len + ' semaine' + (len > 1 ? 's' : '') + ' ajoutée' + (len > 1 ? 's' : '')); }
    else if (a === 'sk-bil-undo' || a === 'sk-bil-edit') {
      if (bl.redo) { if (skHasLogs(p, S0.gw + 1)) { toast('Des séances de la phase refaite sont déjà notées : impossible d’annuler'); return; }
        var r0 = (p.skill.reps || []).filter(function (r) { return r.w === S0.gw + 1; })[0]; if (r0) { p.skill.reps = p.skill.reps.filter(function (r) { return r !== r0; }); p.weeks = Math.max(D.weeks.length, num(p.weeks, 0) - num(r0.len, 0)); } }
      bl.done = false; bl.redo = false; }
    persist(p);
  };
  /* ══════ Pliométrie ══════
     Un programme de pliométrie est un programme d'activité (kind 'fixe') avec p.plio = true : soit libre (exercices avec ex.pl),
     soit guidé par le modèle « Retour à l'impact » (moteur des skills : phases, bilans). Chaque exercice porte it.plio =
     { cat: 'co' corde | 'ex' extensive | 'in' intensive, app: 'bi' | 'uni' | 'alt', dir: 'v' | 'h' | 'l' | 'm', h: cm, surf, int: intention,
       dos: 'ct' contacts | 'int' intervalles, work, rest, rounds, incW }.
     Mesure de référence : les contacts au sol (unipodal = compté par jambe, donc × 2). Douleur au tendon le matin (p.plpain) :
     au-dessus de 3/10, la séance est allégée (contacts ÷ 2, pas d'intensif), sauf si l'athlète choisit de la garder complète. */
  var PL_CAT = { co: 'Corde', ex: 'Extensive', in: 'Intensive' }, PL_APP = { bi: 'Bipodal', uni: 'Unipodal', alt: 'Alterné' }, PL_DIR = { v: 'Vertical', h: 'Horizontal', l: 'Latéral', m: 'Multidirectionnel' };
  var PL_SURF = [['', '—'], ['dur', 'Sol dur'], ['souple', 'Sol souple'], ['herbe', 'Herbe'], ['piste', 'Piste']], PL_INT = [['', '—'], ['reactif', 'Réactif, contact court'], ['hauteur', 'Hauteur ou distance max'], ['modere', 'Vitesse et amplitude modérées'], ['technique', 'Technique, rythme']];
  /* Bibliothèque : [nom|alias, catégorie, appuis, direction] */
  var PL_LIB = [
    ['Single under|Corde simple', 'co', 'bi', 'v'], ['Double under|DU', 'co', 'bi', 'v'], ['Corde alternée|Run in place corde', 'co', 'alt', 'v'], ['Corde unipodale', 'co', 'uni', 'v'],
    ['Pogo jumps|Pogos', 'ex', 'bi', 'v'], ['Pogo unipodal', 'ex', 'uni', 'v'], ['Ankle hops avant-arrière', 'ex', 'bi', 'h'], ['Sauts latéraux bas|Line hops', 'ex', 'bi', 'l'],
    ['Skipping A', 'ex', 'alt', 'h'], ['Jumping jacks', 'ex', 'bi', 'l'], ['Bonds alternés bas', 'ex', 'alt', 'h'], ['Sauts latéraux unipodaux bas', 'ex', 'uni', 'l'], ['Hops unipodaux avant', 'ex', 'uni', 'h'],
    ['Box jump|Saut sur box', 'in', 'bi', 'v'], ['Depth jump', 'in', 'bi', 'v'], ['Drop jump', 'in', 'bi', 'v'], ['Countermovement jump|CMJ', 'in', 'bi', 'v'], ['Broad jump|Saut en longueur', 'in', 'bi', 'h'],
    ['Hops sur haies', 'in', 'bi', 'h'], ['Hop unipodal sur haies', 'in', 'uni', 'h'], ['Triple hop', 'in', 'uni', 'h'], ['Split jumps', 'in', 'alt', 'v'], ['Tuck jumps', 'in', 'bi', 'v'],
    ['Skater jumps|Sauts latéraux unipodaux', 'in', 'uni', 'l'], ['Bounds', 'in', 'alt', 'h'], ['Hop unipodal avant', 'in', 'uni', 'h'], ['Hop multidirectionnel', 'in', 'uni', 'm']
  ];
  var PL_IDX = {}; PL_LIB.forEach(function (r) { r[0].split('|').forEach(function (n) { PL_IDX[normTxt(n).replace(/[^a-z0-9]/g, '')] = { n: r[0].split('|')[0], cat: r[1], app: r[2], dir: r[3] }; }); });
  var plFind = function (name) { return PL_IDX[normTxt(name || '').replace(/[^a-z0-9]/g, '')] || null; };
  var plDef = function (name) { var f = plFind(name); return { cat: f ? f.cat : 'ex', app: f ? f.app : 'bi', dir: f ? f.dir : 'v', dos: 'ct' }; };
  var plTag = function (it) { var c = it && it.plio && it.plio.cat; return c ? '<span class="pltag pl-' + c + '">' + PL_CAT[c] + '</span>' : ''; };
  /* Contacts : prévus (séries × contacts, × 2 en unipodal) et faits (somme des séries notées) */
  var plInfo = function (it) { var P0 = it.plio; return (PL_APP[P0.app] || '') + (P0.dir && P0.dir !== 'v' ? ' · ' + (PL_DIR[P0.dir] || '').toLowerCase() : '') + (num(P0.h, 0) ? ' · ' + num(P0.h) + ' cm' : ''); };
  var plPlanned = function (it) { var P0 = it.plio; if (!P0 || P0.dos === 'int' || it.mode === 'libre') return 0; return (parseInt(it.sets, 10) || 0) * (parseInt(it.reps, 10) || 0) * (it.side ? 2 : 1); };
  var plDone = function (x, it) { if (!it.plio) return 0; return getSets(runRaw(x, it)).reduce(function (a, z) { return a + num(z.reps, 0); }, 0) * (it.side ? 2 : 1); };
  var plPain = function (p, k) { return ((p.plpain || {})[k]) || null; };
  /* Item d'un exercice libre de pliométrie */
  var plioIt = function (it, ex, gw) {
    if (!it || !ex || !ex.pl) return it; var P0 = clone(ex.pl); it.plio = P0; if (P0.app === 'uni') it.side = true;
    if (P0.dos === 'int') { var R = Math.max(1, num(P0.rounds, 6)), W = Math.max(5, num(P0.work, 30) + num(P0.incW, 0) * Math.max(0, gw - 1)), Rs = Math.max(0, num(P0.rest, 30));
      P0.workNow = W; it.sets = R; it.reps = 'max'; it.repsPlan = null; it.unit = ''; it.scheme = R + ' × ' + W + ' s / ' + Rs + ' s'; it.rest = Rs + ' s'; }
    if (P0.cat === 'co') it.lab = P0.dos === 'int' ? 'Sauts réussis (tour)' : 'Sauts réussis'; else if (P0.dos === 'int') it.lab = 'Contacts (tour)';
    return it;
  };
  /* Douleur au tendon > 3/10 : séance allégée */
  var plLighten = function (p, g, k) {
    var pp = plPain(p, k); if (!pp || !(num(pp.v, 0) > 3) || pp.full) return;
    g.items = g.items.filter(function (it) { return !(it.plio && it.plio.cat === 'in'); }).map(function (it) {
      if (!it.plio || it.mode === 'libre') return it; var n = clone(it); n.sets = Math.max(1, Math.ceil((parseInt(it.sets, 10) || 1) / 2));
      n.scheme = it.plio.dos === 'int' ? n.sets + ' × ' + it.plio.workNow + ' s / ' + num(it.plio.rest, 30) + ' s' : n.sets + '×' + it.reps; return n; });
    g.plLight = true; g.dur = Math.max(10, Math.round(g.dur * 0.6));
  };
  /* Modèle guidé : arbre décisionnel « Retour à l'impact » (extensive → intermédiaire → intensive, 2 semaines par étape) */
  var plx = function (n, s, r, rest, rpe, t, pl, o) { var e = skx('', n, s, r, rest, rpe, t, o); var d = plDef(n); e.pl = { cat: pl.cat || d.cat, app: pl.app || d.app, dir: pl.dir || d.dir, h: pl.h || 0, int: pl.int || '' }; return e; };
  var PLIO6 = {
    format: 'msc-skill-1', id: 'plio6', plio: true, code: 'PLIO-6', name: 'Retour à l’impact', icon: 'plio', color: '#9BD45B',
    tagline: 'Extensive → intermédiaire → intensive', goal: 'Volume avant intensité : construire un tendon « beau » avant de le rendre fort',
    desc: 'Six semaines en trois étapes de 2 semaines : la plio extensive augmente la tolérance, la phase intermédiaire la capacité élastique, la plio intensive prépare à la spécificité. On passe à l’étape suivante seulement si le bilan est validé ; sinon on la refait.',
    pre: 'HSR et isométrie chargée doivent être tolérés sans aggravation. Sinon : poursuis ton HSR et l’isométrie chargée, puis reviens quand c’est le cas.',
    integr: 'Au moins 48 h entre deux séances d’impact (course comprise). Plio avant la muscu, jamais après un WOD de sauts. Une exposition trop précoce augmente le risque de récidive.',
    slots: { A: { label: 'Séance 1', day: 1 }, B: { label: 'Séance 2', day: 4 } },
    warm: 'Échauffement · 5 min : 2 min de vélo ou de marche rapide, 2 × 10 montées sur pointes de pieds, 1 × 10 squats, 2 × 20 m de skipping facile.',
    tests: [],
    phases: [
      { id: 'P1', name: 'Extensive · tolérance', from: 1, to: 2,
        rule: '20 à 40 contacts par séance. Bilatéral d’abord ; l’unipodal arrive en S2 si la S1 est tolérée.',
        stop: 'Douleur au tendon > 3/10 ou contacts qui deviennent bruyants : on arrête l’exercice.',
        bilan: [['Tolérance à l’impact : douleur ≤ 3/10 pendant et le lendemain', 'Refaire l’étape extensive (2 semaines)'], ['Pas de raideur matinale accrue au-delà de 24 h', 'Refaire l’étape extensive (2 semaines)'], ['Contacts silencieux et réguliers jusqu’au bout des séries', 'Garder plus de bipodal en S3']] },
      { id: 'P2', name: 'Intermédiaire · capacité élastique', from: 3, to: 4,
        rule: '30 à 60 contacts, en unipodal, vitesse et amplitude modérées.',
        stop: 'Contact qui s’allonge ou s’écrase : fin de série. Douleur > 3/10 : séance allégée.',
        bilan: [['Amélioration de la restitution : contacts plus courts et plus rebondissants qu’en S1', 'Refaire l’étape intermédiaire (2 semaines)'], ['Hauteur ou distance maintenue sur toutes les séries', 'Garder les volumes de S4'], ['Douleur au tendon ≤ 3/10 le lendemain', 'Séances allégées, pas d’intensif']] },
      { id: 'P3', name: 'Intensive · spécificité', from: 5, to: 6,
        rule: '20 à 40 contacts à haute intensité, une seule séance intensive par semaine : la 2e reste extensive. Du directionnel au multidirectionnel, récupération complète (≥ 90 s).',
        stop: '1 contact lent ou bruyant = fin de série. Douleur > 3/10 : retour à l’intermédiaire.' }
    ],
    weeks: [
      { A: { code: 'S1·1', title: 'Extensive bipodale', dur: 18, rpe: 5, focus: 'Contacts courts et silencieux, genoux souples, talons qui ne touchent pas le sol.', ex: [plx('Pogo jumps', 2, 10, '60 s', '5', 'contacts courts', {}), plx('Ankle hops avant-arrière', 1, 10, '60 s', '5', '', {})] },
        B: { code: 'S1·2', title: 'Extensive bipodale', dur: 18, rpe: 5, focus: 'Contacts courts et silencieux, genoux souples, talons qui ne touchent pas le sol.', ex: [plx('Pogo jumps', 2, 10, '60 s', '5', 'contacts courts', {}), plx('Sauts latéraux bas', 2, 5, '60 s', '5', 'aller-retour = 2 contacts', {})] } },
      { A: { code: 'S2·1', title: 'Bilatéral → unilatéral', dur: 20, rpe: 5, focus: 'Unipodal : genou dans l’axe, bassin stable, même rythme que les pogos.', ex: [plx('Pogo jumps', 2, 10, '60 s', '5', '', {}), plx('Pogo unipodal', 2, 5, '60 s', '6', 'par jambe', {})] },
        B: { code: 'S2·2', title: 'Bilatéral → unilatéral', dur: 20, rpe: 5, focus: 'Unipodal : genou dans l’axe, bassin stable, même rythme que les pogos.', ex: [plx('Pogo jumps', 2, 10, '60 s', '5', '', {}), plx('Sauts latéraux bas', 1, 10, '60 s', '5', '', {}), plx('Pogo unipodal', 1, 5, '60 s', '6', 'par jambe', {})] } },
      { A: { code: 'S3·1', title: 'Intermédiaire unipodal', dur: 22, rpe: 6, focus: 'Vitesse et amplitude modérées : chercher le rebond, pas la hauteur.', ex: [plx('Pogo jumps', 1, 10, '60 s', '5', 'activation', {}), plx('Pogo unipodal', 2, 6, '75 s', '6', 'par jambe', {}), plx('Bonds alternés bas', 2, 5, '75 s', '6', 'amplitude modérée', {})] },
        B: { code: 'S3·2', title: 'Intermédiaire unipodal', dur: 22, rpe: 6, focus: 'Vitesse et amplitude modérées : chercher le rebond, pas la hauteur.', ex: [plx('Pogo jumps', 1, 10, '60 s', '5', 'activation', {}), plx('Sauts latéraux unipodaux bas', 2, 5, '75 s', '6', 'par jambe', {}), plx('Hops unipodaux avant', 2, 5, '75 s', '6', 'par jambe, amplitude modérée', {})] } },
      { A: { code: 'S4·1', title: 'Intermédiaire unipodal', dur: 24, rpe: 6, focus: 'Vitesse et amplitude modérées : chercher le rebond, pas la hauteur.', ex: [plx('Pogo jumps', 1, 10, '60 s', '5', 'activation', {}), plx('Pogo unipodal', 3, 6, '75 s', '6', 'par jambe', {}), plx('Bonds alternés bas', 2, 6, '75 s', '6', 'amplitude modérée', {})] },
        B: { code: 'S4·2', title: 'Intermédiaire unipodal', dur: 24, rpe: 6, focus: 'Vitesse et amplitude modérées : chercher le rebond, pas la hauteur.', ex: [plx('Pogo jumps', 1, 10, '60 s', '5', 'activation', {}), plx('Sauts latéraux unipodaux bas', 2, 6, '75 s', '6', 'par jambe', {}), plx('Hops unipodaux avant', 2, 6, '75 s', '6', 'par jambe, amplitude modérée', {})] } },
      { A: { code: 'S5·1', title: 'Intensive directionnelle', dur: 25, rpe: 8, focus: 'Intention maximale, contacts courts, réception stable. Récupération complète entre les séries.', ex: [plx('Pogo jumps', 1, 8, '60 s', '5', 'activation', {}), plx('Depth jump', 3, 4, '2 min', '8', 'box 30 cm', { h: 30, int: 'reactif' }), plx('Hops sur haies', 3, 4, '2 min', '8', 'haies 30 cm', { h: 30, int: 'reactif' }), plx('Hop unipodal avant', 2, 3, '2 min', '8', 'par jambe', { int: 'hauteur' })] },
        B: { code: 'S5·2', title: 'Extensive · entretien', dur: 15, rpe: 5, focus: 'Une seule séance intensive par semaine : celle-ci entretient la tolérance.', ex: [plx('Pogo jumps', 2, 10, '60 s', '5', '', {}), plx('Sauts latéraux bas', 1, 10, '60 s', '5', '', {})] } },
      { A: { code: 'S6·1', title: 'Intensive multidirectionnelle', dur: 25, rpe: 8, focus: 'Du directionnel au multidirectionnel : réception stable avant de repartir.', ex: [plx('Pogo jumps', 1, 8, '60 s', '5', 'activation', {}), plx('Depth jump', 3, 4, '2 min', '8', 'box 40 cm', { h: 40, int: 'reactif' }), plx('Skater jumps', 2, 4, '2 min', '8', 'par jambe', { int: 'reactif' }), plx('Hop multidirectionnel', 2, 3, '2 min', '8', 'par jambe : avant, côté, arrière', { int: 'reactif' })] },
        B: { code: 'S6·2', title: 'Extensive · entretien', dur: 15, rpe: 5, focus: 'Une seule séance intensive par semaine : celle-ci entretient la tolérance.', ex: [plx('Pogo jumps', 2, 10, '60 s', '5', '', {}), plx('Sauts latéraux bas', 1, 10, '60 s', '5', '', {})] } }
    ]
  };
  /* Encart d'une séance de pliométrie : contacts, douleur au tendon, séance allégée */
  var plBoxHtml = function (x) {
    if (!x.p.plio && !(x.s.extra && x.s.kind === 'plio')) return ''; var its = x.g.items.filter(function (it) { return it.plio; }); if (!its.length && !x.g.plLight) return '';
    var k = x.w + '|' + x.s.id, pp = plPain(x.p, k), v = pp ? num(pp.v, -1) : -1, by = { co: 0, ex: 0, in: 0 }, intv = 0;
    its.forEach(function (it) { var c = plPlanned(it); by[it.plio.cat] = (by[it.plio.cat] || 0) + c; if (it.plio.dos === 'int') intv++; });
    var tot = by.co + by.ex + by.in, h = '<div class="col plbox" style="gap:10px">';
    h += '<div class="plst"><div><small>Contacts prévus</small><b>' + tot + (intv ? ' +' : '') + '</b></div>' + ['co', 'ex', 'in'].filter(function (c) { return by[c]; }).map(function (c) { return '<div><small>' + PL_CAT[c] + '</small><b>' + by[c] + '</b></div>'; }).join('') + '</div>';
    if (intv) h += '<p class="small t2" style="margin:0">+ ' + intv + ' exercice' + (intv > 1 ? 's' : '') + ' en intervalles : les sauts se comptent pendant la séance.</p>';
    h += '<div class="col" style="gap:6px"><span class="small"><b>Douleur au tendon ce matin</b> · lendemain de ta dernière séance d’impact (0 = rien, 10 = maximale)</span><div class="plsc" role="group" aria-label="Douleur au tendon">' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button class="plsb' + (v === n ? ' on' : '') + (n > 3 ? ' hi' : '') + '" data-a="pl-pain" data-key="' + esc(x.key) + '" data-v="' + n + '" aria-pressed="' + (v === n) + '">' + n + '</button>'; }).join('') + '</div>';
    if (v > 3) h += pp.full ? '<div class="skbox st"><b>Séance complète gardée</b><span>Douleur à ' + v + '/10 : surveille le tendon demain matin.</span><button class="btn sm ghost" style="align-self:flex-start;margin-top:6px" data-a="pl-full" data-key="' + esc(x.key) + '">Revenir à la séance allégée</button></div>'
      : '<div class="skbox ad"><b>Séance allégée (douleur ' + v + '/10)</b><span>Contacts divisés par deux, pas d’exercice intensif. Si la douleur dépasse 3/10 plusieurs fois, reste à l’étape précédente.</span><button class="btn sm ghost" style="align-self:flex-start;margin-top:6px" data-a="pl-full" data-key="' + esc(x.key) + '">Garder la séance complète</button></div>';
    return h + '</div></div>';
  };
  /* Analyse : contacts par semaine (faits), par catégorie ; double unders */
  var plioCard = function () {
    var ps = state.programs.filter(function (p) { return (p.plio || (p.extras || []).some(function (e) { return e.kind === 'plio'; })) && !ui.hidden[p.id]; }); if (!ps.length) return '';
    var m0 = mondayOf(T0), wk = [], du = { best: 0, ok: 0, miss: 0 };
    for (var i = 7; i >= 0; i--) { var m = addDays(m0, -7 * i), o = { m: m, co: 0, ex: 0, in: 0 };
      for (var j = 0; j < 7; j++) instancesOn(addDays(m, j), true).forEach(function (x) { if (!x.p.plio && !(x.s.extra && x.s.kind === 'plio')) return; x.g.items.forEach(function (it) { if (!it.plio) return; var c = plDone(x, it); o[it.plio.cat] += c;
        if (/double under|^du$/i.test(it.name)) getSets(runRaw(x, it)).forEach(function (z) { du.best = Math.max(du.best, num(z.reps, 0)); du.ok += num(z.reps, 0); du.miss += num(z.miss, 0); }); }); });
      wk.push(o); }
    var mx = Math.max.apply(null, wk.map(function (o) { return o.co + o.ex + o.in; }).concat([1])), cur = wk[7], prev = wk[6], ct = cur.co + cur.ex + cur.in, pt = prev.co + prev.ex + prev.in;
    var bars = '<div class="plbars" role="img" aria-label="Contacts au sol par semaine">' + wk.map(function (o, i) { var t = o.co + o.ex + o.in; return '<div><span class="plv">' + (t || '') + '</span><div class="plcol">' + ['in', 'ex', 'co'].map(function (c) { return o[c] ? '<i class="pl-' + c + '" style="height:' + Math.max(3, Math.round(o[c] / mx * 100)) + 'px"></i>' : ''; }).join('') + '</div><span class="plw">' + (i === 7 ? 'Cette' : o.m.getDate() + '/' + (o.m.getMonth() + 1)) + '</span></div>'; }).join('') + '</div>';
    var tot = { co: 0, ex: 0, in: 0 }; wk.forEach(function (o) { tot.co += o.co; tot.ex += o.ex; tot.in += o.in; });
    var vr = pt ? Math.round((ct - pt) / pt * 100) : null;
    return '<div class="card col" style="gap:10px"><h3>Pliométrie · contacts au sol</h3><p class="small mu" style="margin:0">Contacts faits par semaine (unipodal compté par jambe), 8 dernières semaines.</p>' + bars +
      '<div class="row" style="gap:6px;flex-wrap:wrap">' + ['co', 'ex', 'in'].map(function (c) { return '<span class="pltag pl-' + c + '">' + PL_CAT[c] + ' ' + tot[c] + '</span>'; }).join('') + '</div>' +
      (vr != null ? '<p class="small" style="margin:0;' + (vr > 10 ? 'color:var(--warn);font-weight:700' : 'color:var(--mu)') + '">' + (vr > 0 ? '+' : '') + vr + ' % vs semaine dernière · repère : +10 % maximum</p>' : '') +
      (du.ok + du.miss ? '<div class="plst"><div><small>Double under · meilleure série</small><b>' + du.best + '</b></div><div><small>Taux de réussite</small><b>' + Math.round(du.ok / (du.ok + du.miss) * 100) + ' %</b></div></div>' : '') + '</div>';
  };
  var skCode = function (it) { return (it && it.code ? '<span class="skcode">' + esc(it.code) + '</span>' : '') + plTag(it); };
  var genFixed = function (p, fs, w) {
    if (p.skill && fs.slot) { var gsk = genSkill(p, fs, w); if (gsk) return gsk; }
    if ((fs.exercises || []).length) {
      var gw0 = gwOf(p, w), its = fs.exercises.filter(function (ex) { var a = num(ex.alt, 0); return !a || (a === 1 ? gw0 % 2 === 1 : gw0 % 2 === 0); }).map(function (ex) {
        if (ex.mode === 'dbl') return plioIt(unitIt(dblItem(p, ex, w, fs, {}), ex), ex, gwOf(p, w));
        var it = ex.mode === 'plan' ? planItem(ex, gwOf(p, w)) : { id: ex.id, name: ex.name || 'Exercice', mode: 'libre', scheme: ex.text || '', load: '', note: ex.note || '', ton: 0, loadNum: null };
        if (num(ex.ss, 0) > 0) it.ssNext = true; return plioIt(unitIt(it, ex), ex, gwOf(p, w)); });
      return { title: fs.name || 'Séance', short: fs.name || 'Séance', meta: (fs.note ? fs.note + ' · ' : '') + num(fs.dur, 60) + ' min', dur: num(fs.dur, 60), rpe: num(fs.rpe, 6), items: its, light: false };
    }
    var lines = String(fs.detail || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    var items = lines.length ? lines.map(function (l, i) { return { id: 'l' + i, name: l, scheme: '', load: '', note: '' }; }) : [{ id: 'l0', name: fs.name || 'Séance', scheme: num(fs.dur, 60) + ' min', load: '', note: '' }];
    return { title: fs.name || 'Séance', short: fs.name || 'Séance', meta: (fs.note ? fs.note + ' · ' : '') + num(fs.dur, 60) + ' min', dur: num(fs.dur, 60), rpe: num(fs.rpe, 6), items: items, light: false };
  };
  var genExtra = function (p, e, w) {
    var lg = (p.logs || {})[w + '|' + e.id] || {}, rpe = num(lg.rpe, 0) || num(e.rpe, 6) || 6;
    var dur = Math.max(1, num(e.dur, 0) || (e.kind === 'course' ? 30 : 60));
    if (e.kind === 'autre') {
      return { title: e.name || 'Activité', short: e.name || 'Activité', meta: 'Ajoutée · ' + dur + ' min', dur: dur, rpe: rpe, items: [{ id: 'ac', name: e.name || 'Activité', scheme: dur + ' min', load: '', note: e.note || '' }], light: false, extra: true };
    }
    if (e.kind === 'course') {
      var km = num(e.km, 0), pace = km > 0 ? fmtPace(dur / km) : '';
      return { title: e.name || 'Course ajoutée', short: (e.name || 'Course') + ' ' + dur + '′', meta: 'Ajoutée · ' + dur + ' min' + (km ? ' · ' + fmtN(km) + ' km' : ''), dur: dur, rpe: rpe, runMin: dur, km: km, items: [{ id: 'ct', name: e.name || 'Course', scheme: dur + ' min' + (km ? ' · ' + fmtN(km) + ' km' : ''), load: pace, note: e.note || '' }], light: false, extra: true };
    }
    if (e.kind === 'plio') {
      /* Séance de pliométrie libre : exercices de la bibliothèque plio (catégorie, appuis réglables dans le lecteur) */
      var pit = (e.exercises || []).map(function (xe) { var P1 = Object.assign(plDef(xe.name), xe.pl || {}), co = P1.cat === 'co';
        var it = { id: xe.id, name: xe.name || 'Exercice', mode: 'reps', sets: num(xe.sets, 0) || 3, reps: num(xe.reps, 0) || (co ? 30 : 10), unit: '', loadNum: null, load: '', rpePlan: 6, rpeTxt: '', rest: co ? '45 s' : '60 s', note: '', ton: 0, plio: P1, free: true };
        it.repsPlan = it.reps; if (P1.app === 'uni') it.side = true; it.scheme = it.sets + '×' + it.reps; if (co) it.lab = 'Sauts réussis'; return it; });
      var dur0 = Math.max(1, num(e.dur, 0) || 20), cts = 0; pit.forEach(function (it) { cts += getSets(((lg.ex || {})[it.id]) || null).reduce(function (a, z) { return a + num(z.reps, 0); }, 0) * (it.side ? 2 : 1); });
      return { title: e.name || 'Pliométrie libre', short: e.name || 'Plio', meta: 'Ajoutée · ' + dur0 + ' min' + (cts ? ' · ' + cts + ' contacts' : '') + ' · ' + pit.length + ' exercice' + (pit.length > 1 ? 's' : ''), dur: dur0, rpe: rpe, items: pit, light: false, extra: true };
    }
    var items = (e.exercises || []).map(function (xe) {
      var base = null;
      if (xe.ref) {
        (p.sessions || []).forEach(function (s) { if (base || !(s.exercises || []).some(function (z) { return z.id === xe.ref; })) return; var g0 = genMuscu(p, s, w); if (g0) base = g0.items.filter(function (z) { return z.id === xe.ref; })[0] || null; });
        if (!base) { var e0 = findEx(p, xe.ref); var rs0 = e0 && e0.mode === 'pct' ? refSpec(p, w) : null;
          if (rs0) { var pr1 = pctParams(rs0, e0), tf = tmTrace(p, e0, w).f, o1 = num(e0.orm, 0), ft1 = pctFit(o1 * tf * pr1.pp / 100, pr1.r, e0, pr1.rc), L1 = o1 ? ft1.L : null;
            base = { id: xe.ref, name: e0.name, mode: 'pct', main: num(e0.offset, 0) === 0, orm: o1, sets: pr1.s, reps: ft1.r, repsPlan: ft1.r, loadNum: L1, rpePlan: rpeNum(rs0.rpe), rpeTxt: String(rs0.rpe), rest: e0.rest || rs0.rest || '2–3 min', note: e0.note || '', info: 'Hors cycle : repère = semaine de travail la plus proche' + (o1 ? ' · 1RM de travail ' + kg(Math.round(o1 * tf * 2) / 2) : '') + ' · note un RPE de 7 ou plus pour recaler ton 1RM' }; } }
        if (!base && e0) { if (e0) base = { id: xe.ref, name: e0.name, unit: exUnit(e0), mode: e0.mode === 'reps' ? 'reps' : 'kg', sets: num(e0.sets, 3) || 3, reps: num(e0.reps, 8) || 8, loadNum: e0.mode === 'kg' && num(e0.startKg, 0) ? num(e0.startKg) : null, rpePlan: 8, rpeTxt: '8', rest: e0.rest || '2 min', note: e0.note || '' }; }
      }
      if (!base) { var lbe = libFind(xe.name), sec = !!(lbe && lbe[5] === 'sec'); base = { id: xe.id, name: xe.name || 'Exercice', mode: lbe && (lbe[5] === 'reps' || sec) ? 'reps' : 'kg', unit: sec ? 's' : '', sets: 3, reps: sec ? 30 : 10, loadNum: null, rpePlan: 8, rpeTxt: '8', rest: '2 min', note: '' }; }
      var it = clone(base); it.repsPlan = it.repsPlan || it.reps; it.scheme = it.sets + '×' + it.reps; it.load = it.loadNum ? kg(it.loadNum) : '';
      var done = getSets(((lg.ex || {})[it.id]) || null);
      it.ton = done.length ? done.reduce(function (a, z) { return a + num(z.kg, 0) * num(z.reps, 0); }, 0) : num(it.sets, 0) * num(it.reps, 0) * num(it.loadNum, 0);
      return it;
    });
    return { title: e.name || 'Muscu ajoutée', short: e.name || 'Muscu +', meta: 'Ajoutée · ' + dur + ' min · ' + items.length + ' exercice' + (items.length > 1 ? 's' : ''), dur: dur, rpe: rpe, items: items, spec: muscuSpec(p, w) || {}, light: false, extra: true };
  };
  /* Supersets (lot 7) : un exercice marqué « enchaîné avec le suivant » (ex.ss) forme un groupe avec
     l'exercice affiché juste après lui, dans l'ordre de la séance (réordonnée ou non). Groupes A, B, C…,
     exercices A1, A2… ; pas de repos entre deux exercices d'un groupe, le repos se prend après le dernier.
     Une semaine de test (max) n'est jamais enchaînée. */
  var labelSupersets = function (items) {
    var L = 0, i = 0;
    items.forEach(function (it) { delete it.grp; delete it.gi; delete it.gn; delete it.chain; });
    while (i < items.length) {
      var j = i; while (j < items.length - 1 && items[j].ssNext && !items[j].testMax && !items[j + 1].testMax && items[j].mode !== 'libre' && items[j + 1].mode !== 'libre') j++;
      if (j > i) { var g = String.fromCharCode(65 + (L++ % 26)); for (var k = i; k <= j; k++) { items[k].grp = g; items[k].gi = k - i + 1; items[k].gn = j - i + 1; items[k].chain = k < j; } i = j + 1; } else i++;
    }
    return items;
  };
  var ssTag = function (it) { return it.grp ? '<span class="sstag" aria-label="Superset ' + it.grp + ', exercice ' + it.gi + ' sur ' + it.gn + '">' + it.grp + it.gi + '</span>' : ''; };
  var ssCls = function (it) { return it.grp ? ' ssg' + (it.gi > 1 ? ' ssin' : '') : ''; };
  var gen = function (p, s, w) {
    var g = s.extra ? genExtra(p, s, w) : p.kind === 'muscu' ? genMuscu(p, s, w) : (p.kind === 'course' ? genRun(p, s, gwOf(p, w)) : genFixed(p, s, w));
    if (!g) return null;
    var ovs = p.overrides || {};
    g.items.forEach(function (it) { var ov = ovs[w + '|' + s.id + '|' + it.id]; if (ov) { if (ov.scheme) it.scheme = ov.scheme; if (ov.load) it.load = ov.load; if (ov.sets != null) it.sets = ov.sets; if (ov.reps != null) { it.reps = ov.reps; it.repsPlan = ov.reps; } if (ov.sets != null || ov.reps != null) it.scheme = it.sets + '×' + it.reps; if (ov.kg != null) { it.loadNum = ov.kg; it.load = kg(ov.kg); } if (ov.rpe != null) { it.rpeTxt = String(ov.rpe); it.rpePlan = ov.rpe; } if (ov.rest) it.rest = ov.rest; it.edited = true; } });
    /* Exercice remplacé (overrides[...].swap) : nouvel identifiant « ~sw » pour que ses séries
       ne se mélangent pas à l'historique ni au 1RM de l'exercice d'origine */
    g.items = g.items.map(function (it) {
      var ov = ovs[w + '|' + s.id + '|' + it.id]; if (!ov || !ov.swap || !ov.swap.name || it.mode === 'libre') return it;
      var lb = libFind(ov.swap.name), sec = !!(lb && lb[5] === 'sec'), rp = !!(lb && (lb[5] === 'reps' || sec)), wasSec = it.unit === 's';
      var n2 = { id: it.id + '~sw', origId: it.id, origName: it.name, name: ov.swap.name, mode: rp ? 'reps' : 'kg', unit: sec ? 's' : '', side: exSide({ name: ov.swap.name }), sets: it.sets,
        reps: sec && !wasSec ? 30 : (!sec && wasSec ? 10 : it.reps), loadNum: null, rpePlan: it.rpePlan, rpeTxt: it.rpeTxt, rest: it.rest, ssNext: it.ssNext, note: '', swapped: true, info: ov.swap.all ? 'Remplacement appliqué aussi aux semaines suivantes' : '' };
      n2.repsPlan = n2.reps;
      /* Remplaçant prévu dans le programme (ex.subs : nom + 1RM) : charge calculée au même % que l'exercice remplacé */
      var e0 = (s.exercises || []).filter(function (q) { return q.id === it.id; })[0], sb = e0 && (e0.subs || []).filter(function (q) { return q.name === ov.swap.name; })[0];
      if (sb && num(sb.orm, 0) > 0) { var st0 = { step: num(sb.step, 0) || num(e0.step, 0), name: sb.name, mode: 'pct', eq: sb.eq };
        if (it.scheme === '1RM') { n2.loadNum = rstep(num(sb.orm) * 1.025, st0); n2.sets = '3–5'; n2.reps = 1; n2.repsPlan = 1; n2.info = 'Test 1RM · ' + ov.swap.name + ' (réf. ' + kg(num(sb.orm)) + ')'; n2.note = 'Montée progressive, 3–5 essais'; }
        else if (it.pp) { n2.loadNum = rstep(num(sb.orm) * it.pp / 100, st0); n2.info = fmtN(it.pp) + ' % du 1RM ' + ov.swap.name + ' (' + kg(num(sb.orm)) + ')'; }
        else if (it.loadNum && it.orm) { n2.loadNum = rstep(num(sb.orm) * it.loadNum / it.orm, st0); n2.info = 'Même intensité que ' + it.name; }
        if (sb.note) n2.note = sb.note; }
      var o2 = ovs[w + '|' + s.id + '|' + n2.id];
      if (o2) { if (o2.sets != null) n2.sets = o2.sets; if (o2.reps != null) { n2.reps = o2.reps; n2.repsPlan = o2.reps; } if (o2.kg != null) n2.loadNum = o2.kg; if (o2.rpe != null) { n2.rpePlan = o2.rpe; n2.rpeTxt = String(o2.rpe); } n2.edited = true; }
      n2.scheme = n2.sets + '×' + n2.reps; n2.load = n2.loadNum ? kg(n2.loadNum) : '';
      n2.ton = num(n2.sets, 0) * num(n2.reps, 0) * num(n2.loadNum, 0);
      return n2;
    });
    var adds = ovs[w + '|' + s.id + '|+add'];
    if (adds && (adds.adds || []).length && (s.extra ? s.kind === 'muscu' : hasExos(p, s))) adds.adds.forEach(function (z) {
      if (!z || !z.id || g.items.some(function (q) { return q.id === z.id; })) return;
      if (z.ref) {
        var b3 = null; (p.sessions || []).forEach(function (s0) { if (b3 || s0.id === s.id || !(s0.exercises || []).some(function (e) { return e.id === z.ref; })) return; var g0 = genMuscu(p, s0, w); if (g0) b3 = g0.items.filter(function (q) { return q.id === z.ref; })[0] || null; });
        if (b3) { var r3 = clone(b3); r3.added = true; r3.info = 'Ajouté à cette séance' + (r3.info ? ' · ' + r3.info : '');
          var o4 = ovs[w + '|' + s.id + '|' + r3.id]; if (o4) { if (o4.sets != null) r3.sets = o4.sets; if (o4.reps != null) { r3.reps = o4.reps; r3.repsPlan = o4.reps; } if (o4.kg != null) { r3.loadNum = o4.kg; r3.load = kg(o4.kg); } if (o4.rpe != null) { r3.rpePlan = o4.rpe; r3.rpeTxt = String(o4.rpe); } r3.scheme = r3.sets + '×' + r3.reps; r3.edited = true; }
          g.items.push(r3); return; }
      }
      var lb = libFind(z.name), sec = !!(lb && lb[5] === 'sec'), rp = !!(lb && (lb[5] === 'reps' || sec));
      var n3 = { id: z.id, name: z.name, mode: rp ? 'reps' : 'kg', unit: sec ? 's' : '', side: exSide({ name: z.name }), sets: 3, reps: sec ? 30 : 10, loadNum: null, rpePlan: 8, rpeTxt: '8', rest: sec ? '60 s' : '2 min', note: '', added: true, info: 'Ajouté à cette séance' };
      var o3 = ovs[w + '|' + s.id + '|' + z.id];
      if (o3) { if (o3.sets != null) n3.sets = o3.sets; if (o3.reps != null) n3.reps = o3.reps; if (o3.kg != null) n3.loadNum = o3.kg; if (o3.rpe != null) { n3.rpePlan = o3.rpe; n3.rpeTxt = String(o3.rpe); } n3.edited = true; }
      n3.repsPlan = n3.reps; n3.scheme = n3.sets + '×' + n3.reps; n3.load = n3.loadNum ? kg(n3.loadNum) : '';
      n3.ton = num(n3.sets, 0) * num(n3.reps, 0) * num(n3.loadNum, 0);
      g.items.push(n3);
    });
    /* Ordre choisi pour cette séance (orders[semaine|séance]) appliqué à la liste finale : exercices
       du plan, remplacés, ajoutés, et séances copiées / ajoutées. Tri stable : un exercice absent de
       l'ordre garde sa place relative, en fin de liste. */
    var ordF = (p.orders || {})[w + '|' + s.id];
    if (ordF && ordF.length) { var pf = {}; ordF.forEach(function (id, i) { pf[id] = i; });
      var pk = function (it) { return pf[it.id] != null ? pf[it.id] : pf[it.origId] != null ? pf[it.origId] : 999; };
      g.items = g.items.map(function (it, i) { return [it, i]; }).sort(function (a, b) { return pk(a[0]) - pk(b[0]) || a[1] - b[1]; }).map(function (z) { return z[0]; }); }
    var dD = s.extra ? parseISO(s.date) : addDays(progStart(p), (w - 1) * 7 + effDay(p, s, w)), fl = dD ? painFlags(dD) : {};
    var isM = s.extra ? s.kind === 'muscu' : p.kind === 'muscu', isR = s.extra ? s.kind === 'course' : p.kind === 'course';
    if (fl.pats && isM) g.items.forEach(function (it) {
      var pt = exPattern(it.name), why = pt && fl.pats[pt]; if (!why || it.testMax) return;
      if (typeof it.sets === 'number' && it.sets > 1) { it.ton = it.ton ? it.ton * (it.sets - 1) / it.sets : 0; it.sets -= 1; it.scheme = it.sets + '×' + it.reps; }
      it.painAdj = why; it.info = 'Allégé : douleur ' + why + ', 1 série en moins' + (it.info ? ' · ' + it.info : '');
      it.note = 'Arrête la série si la douleur dépasse 3/10' + (it.note ? ' · ' + it.note : '');
    });
    if (fl.course && isR && g.runMin) {
      var nd = Math.max(10, Math.round(g.dur * 0.75));
      g.title = String(g.title).replace(g.dur + ' min', nd + ' min'); g.dur = nd; g.runMin = nd; g.meta = 'Allégée (douleur ' + fl.course + ') · ' + g.meta;
      g.items.forEach(function (it) { if (/min/.test(it.scheme || '')) it.scheme = nd + ' min'; });
    }
    /* Exercices retirés de cette séance seulement (overrides[w|séance|+rm].ids). Rien n'est effacé :
       « Remettre » les fait revenir avec ce qui avait été noté. */
    var rmo = ovs[w + '|' + s.id + '|+rm'], rmIds = rmo && rmo.ids || [];
    if (rmIds.length) { g.removed = g.items.filter(function (it) { return rmIds.indexOf(it.origId || it.id) >= 0 || rmIds.indexOf(it.id) >= 0; });
      g.items = g.items.filter(function (it) { return g.removed.indexOf(it) < 0; }); }
    if (s.extra) g.items.forEach(function (it) { delete it.ssNext; });
    /* Superset décidé pour cette séance seulement : on = lié au suivant, off = lien du programme défait */
    var sso = ovs[w + '|' + s.id + '|+ss'];
    if (sso) g.items.forEach(function (it) { var id = it.origId || it.id; if ((sso.on || []).indexOf(id) >= 0) it.ssNext = true; if ((sso.off || []).indexOf(id) >= 0) delete it.ssNext; });
    labelSupersets(g.items);
    if (!s.extra) { var phE = evPhase(p, instDate(p, s, w), p.id + '|' + w + '|' + s.id); if (phE && phE.act !== 'cancel') g = evApplyG(p, g, phE); }
    if (p.plio || (s.extra && s.kind === 'plio')) plLighten(p, g, w + '|' + s.id);
    /* Maintiens en secondes : pas de tonnage (kg × secondes n'a pas de sens), « 3×45 s », « par côté » */
    (g.items || []).forEach(function (it) {
      if (it.unit === 's') { it.ton = 0; if (/^\d+×[\d–-]+$/.test(String(it.scheme || ''))) it.scheme += ' s'; if (it.info) it.info = String(it.info).replace(/(\d) reps\b/g, '$1 s'); }
      if (it.side && it.scheme && !/côté/.test(it.scheme) && it.mode !== 'libre') it.scheme += ' /côté';
    });
    var lgd = (p.logs || {})[w + '|' + s.id]; if (lgd && lgd.done && num(lgd.dur, 0) > 0) { g.durPlan = g.dur; g.dur = num(lgd.dur); g.durReal = true; }
    g.ua = Math.round(g.dur * g.rpe);
    return g;
  };

  // ---------- État ----------
  var P = function () { if (!S.planif || !Array.isArray(S.planif.programs)) S.planif = { programs: [], deleted: [] }; return S.planif; };
  var state = { inbox: [] };
  Object.defineProperty(state, 'programs', { get: function () { return P().programs; }, set: function (v) { P().programs = v; } });
  var T0 = today0();
  var ui = { jump: 'today', view: 'semaine', weekStart: iso(mondayOf(T0)), day: dow(T0), sel: null, month: iso(new Date(T0.getFullYear(), T0.getMonth(), 1)), mDay: iso(T0), hidden: {}, planId: null, planEx: null, edit: null, confirm: null, importOpen: false };
  try { var savedUi = JSON.parse(localStorage.getItem('planif-ui') || 'null'); if (savedUi && savedUi.hidden) ui.hidden = savedUi.hidden; } catch (e) {}
  var wide = function () { try { return window.innerWidth >= 1000; } catch (e) { return false; } };
  var visible = function () { return state.programs.filter(function (p) { return !ui.hidden[p.id]; }); };
  var progById = function (id) { for (var i = 0; i < state.programs.length; i++) if (state.programs[i].id === id) return state.programs[i]; return null; };
  var instancesOn = function (date, all) {
    var out = [], d = dow(date);
    (all ? state.programs : visible()).forEach(function (p) {
      (p.extras || []).forEach(function (e) { if (e.date !== iso(date)) return; var w2 = extraW(p, e), g2 = gen(p, e, w2); if (!g2) return; out.push({ p: p, s: e, w: w2, g: g2, moved: false, key: p.id + '|' + w2 + '|' + e.id, date: date, log: (p.logs || {})[w2 + '|' + e.id] || null }); });
      var w = weekOf(p, date); if (!w) return;
      sessList(p).forEach(function (s) { if (effDay(p, s, w) !== d || isCancelled(p, w, s.id)) return; var phC = evPhase(p, date, p.id + '|' + w + '|' + s.id); if (phC && phC.act === 'cancel' && !((p.logs || {})[w + '|' + s.id] || {}).done) return; var g = gen(p, s, w); if (!g) return; out.push({ p: p, s: s, w: w, g: g, moved: effDay(p, s, w) !== (num(s.day, 0) | 0), key: p.id + '|' + w + '|' + s.id, date: date, log: (p.logs || {})[w + '|' + s.id] || null }); });
    });
    /* Skill « en début de ma séance prévue » : la carte passe avant les autres séances du jour */
    out.sort(function (a, b) { var f = function (x) { return x.p.skill && x.p.skill.place !== 'part' && !x.s.extra ? 1 : 0; }; return f(b) - f(a); });
    return out;
  };
  /* ══════ Compétitions et courses officielles (retroplanning) ══════
     S.planif.events = [{ id, name, date, type: 'run'|'cf'|'autre', km, main, taper: 1|2, applied, appliedAt, skip: { clé: true }, updatedAt }].
     Pour un objectif principal dont les adaptations sont validées, chaque séance de programme proche de la date est adaptée à la volée
     (rien n'est réécrit dans les programmes : retirer les adaptations ou supprimer l'événement remet tout comme avant) :
       J        : séances supprimées (jour de compétition) ;
       J-1      : muscu supprimée, course réduite à 20 min faciles ;
       J-2…J-7  : volume −50 % en muscu (séries), −40 % en course, intensité gardée ;
       J-8…J-14 : (affûtage de 2 semaines) −25 % en muscu pour une compétition CrossFit, −20 % en course ;
       J+1, J+2 : récupération, volume −50 % en muscu et en course.
     Repère : affûtage de 2 semaines, volume réduit de 41 à 60 %, intensité et fréquence gardées (Bosquet et al., 2007).
     Les séances de rééducation (programmes d'activité) ne sont pas modifiées, sauf le jour J. Les dates déjà passées au moment de la validation non plus. */
  var EV_T = { run: 'Course à pied', cf: 'Compétition CrossFit', autre: 'Compétition' };
  /* « 45:12 », « 1:02:30 », « 45 » (minutes) → secondes */
  var parseHMS = function (t) { var q = String(t || '').trim().replace(/[hH]/, ':').replace(/['’]/g, ':').replace(/"/g, '').split(':').map(function (v) { return num(v.replace(',', '.'), NaN); });
    if (!q.length || q.some(function (v) { return !(v >= 0); })) return null; if (q.length === 1) return Math.round(q[0] * 60); if (q.length === 2) return Math.round(q[0] * 60 + q[1]); return Math.round(q[0] * 3600 + q[1] * 60 + q[2]); };
  var fmtHMS = function (sec) { if (!(sec > 0)) return ''; var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), x = Math.round(sec % 60); if (x === 60) { m++; x = 0; } return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x; };
  var fmtPace = function (sec, km) { if (!(sec > 0) || !(km > 0)) return ''; var p = sec / km, m = Math.floor(p / 60), x = Math.round(p % 60); if (x === 60) { m++; x = 0; } return m + '′' + (x < 10 ? '0' : '') + x + '″/km'; };
  var evRes = function (ev) { var r = ev && ev.result; return r && (r.secs > 0 || r.rank > 0 || r.dur > 0 || r.note) ? r : null; };
  var events = function () { var d = P(); return (d.events || []).filter(function (e) { return e && e.id && parseISO(e.date); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); };
  var evById = function (id) { return events().filter(function (e) { return e.id === id; })[0] || null; };
  var saveEv = function (ev) { var d = P(); ev.updatedAt = Date.now(); d.events = (d.events || []).filter(function (e) { return e.id !== ev.id; }).concat([ev]); save(); };
  var dropEv = function (id) { var d = P(); d.events = (d.events || []).filter(function (e) { return e.id !== id; }); d.deleted = (d.deleted || []).filter(function (z) { return z.id !== id; }).concat([{ id: id, at: Date.now() }]); save(); };
  var evOff = false;
  /* Phase d'une séance de programme par rapport aux objectifs : { ev, act: 'cancel'|'scale'|'short', f, why } */
  var evPhase = function (p, date, key, preview) {
    if (evOff || !p || !date) return null; var di = iso(date), best = null;
    events().forEach(function (ev) {
      if (!ev.main || (!preview && !ev.applied) || (ev.skip || {})[key]) return;
      if (!preview && ev.appliedAt && di < ev.appliedAt) return;
      var d = dayDiff(parseISO(ev.date), date), tp = num(ev.taper, 2) === 1 ? 1 : 2, nm = ev.name || EV_T[ev.type] || 'Compétition', r = null, k = p.kind;
      if (d === 0) r = { act: 'cancel', why: 'Jour de ' + nm };
      else if (k === 'fixe') r = null;
      else if (d === 1) r = k === 'course' ? { act: 'short', why: 'Veille de ' + nm + ' : footing court' } : { act: 'cancel', why: 'Veille de ' + nm };
      else if (d >= 2 && d <= 7) r = { act: 'scale', f: k === 'course' ? 0.6 : 0.5, why: 'Affûtage ' + nm + ' (dernière semaine)' };
      else if (d >= 8 && d <= 14 && tp === 2) r = k === 'course' ? { act: 'scale', f: 0.8, why: 'Affûtage ' + nm + ' (2 semaines avant)' } : (ev.type === 'cf' ? { act: 'scale', f: 0.75, why: 'Affûtage ' + nm + ' (2 semaines avant)' } : null);
      else if (d === -1 || d === -2) r = { act: 'scale', f: 0.5, why: 'Récupération après ' + nm };
      if (r && (!best || Math.abs(d) < best.dist)) { r.ev = ev; r.dist = Math.abs(d); best = r; }
    });
    return best;
  };
  var instDate = function (p, s, w) { return s.extra ? parseISO(s.date) : addDays(progStart(p), (w - 1) * 7 + effDay(p, s, w)); };
  /* Applique une phase « scale » ou « short » à une séance générée */
  var evApplyG = function (p, g, ph) {
    if (!ph || ph.act === 'cancel') return g;
    var tag = ph.why;
    if (p.kind === 'course') {
      var d0 = g.runMin || g.dur, d1 = ph.act === 'short' ? Math.min(20, d0) : Math.max(10, Math.round(d0 * ph.f));
      var it0 = g.items.filter(function (it) { return it.id === 'bl'; })[0];
      if (it0 && ph.act === 'scale') { var m = String(it0.scheme).match(/^(\d+)/); if (m) { var r1 = Math.max(1, Math.round(+m[1] * ph.f)); it0.scheme = it0.scheme.replace(/^\d+/, r1); g.title = String(g.title).replace(/— \d+ ×/, '— ' + r1 + ' ×'); } }
      else if (ph.act === 'short') { g.items = [{ id: 'ct', name: 'Footing facile', scheme: d1 + ' min', load: '', note: 'Allure très facile, 3 à 4 accélérations de 15 s en fin de footing' }]; g.title = 'Footing — ' + d1 + ' min'; }
      else g.items.forEach(function (it) { if (/^\d+ min/.test(it.scheme)) it.scheme = it.scheme.replace(/^\d+/, d1); });
      if (!it0 || ph.act === 'short') g.title = String(g.title).replace(/— \d+ min/, '— ' + d1 + ' min');
      g.dur = d1; g.runMin = d1; g.meta = tag + ' · ' + g.meta; g.light = true; g.lightLabel = 'Affûtage'; g.ev = ph; return g;
    }
    g.items.forEach(function (it) {
      if (it.mode === 'libre') return;
      if (it.scheme === '1RM') { it.sets = 2; it.reps = 3; it.repsPlan = 3; it.loadNum = it.loadNum ? rstep(it.loadNum / 1.025 * 0.6, findEx(p, it.id) || { name: it.name }) : null; it.load = it.loadNum ? kg(it.loadNum) : ''; it.scheme = '2×3'; it.ton = 2 * 3 * (it.loadNum || 0); it.info = 'Pas de test de 1RM : ' + tag.toLowerCase(); return; }
      var s0 = parseInt(it.sets, 10); if (!(s0 > 0)) return; var s1 = Math.max(1, Math.round(s0 * ph.f)); if (s1 === s0) return;
      it.ton = (it.ton || 0) * s1 / s0; it.sets = s1; it.scheme = String(it.scheme).replace(/^\d+(?=×)/, s1);
      it.info = (it.info ? it.info + ' · ' : '') + s1 + ' série' + (s1 > 1 ? 's' : '') + ' au lieu de ' + s0 + ' (' + tag.toLowerCase() + ')';
    });
    g.dur = Math.max(15, Math.round(g.dur * (0.4 + 0.6 * ph.f))); g.meta = tag + ' · ' + g.meta; g.light = true; g.lightLabel = 'Affûtage'; g.ev = ph; return g;
  };
  /* Séances adaptées pour un événement (aperçu avant validation, ou liste après) */
  var evChanges = function (ev) {
    var out = [], E0 = parseISO(ev.date); if (!E0) return out; var was = evOff;
    for (var i = -14; i <= 2; i++) { var dt = addDays(E0, i);
      evOff = true; var list = instancesOn(dt, true); evOff = was;
      list.forEach(function (x) { if (x.s.extra) return; var ph = evPhaseOnly(ev, x.p, dt, x.key); if (!ph) return;
        var t; if (ph.act === 'cancel') t = 'Supprimée';
        else if (x.p.kind === 'course') { var d0 = x.g.runMin || x.g.dur; t = ph.act === 'short' ? 'Footing ' + Math.min(20, d0) + ' min au lieu de ' + d0 : (x.g.items.some(function (it) { return it.id === 'bl'; }) ? 'Répétitions −' + Math.round((1 - ph.f) * 100) + ' %' : d0 + ' → ' + Math.max(10, Math.round(d0 * ph.f)) + ' min'); }
        else { var it1 = x.g.items.filter(function (it) { return parseInt(it.sets, 10) > 0; })[0], s0 = it1 ? parseInt(it1.sets, 10) : 0; t = s0 ? 'Séries −' + Math.round((1 - ph.f) * 100) + ' % (ex. ' + s0 + ' → ' + Math.max(1, Math.round(s0 * ph.f)) + ')' : 'Volume −' + Math.round((1 - ph.f) * 100) + ' %'; }
        out.push({ key: x.key, date: iso(dt), d: i, title: x.g.title, prog: x.p.name || KIND[x.p.kind].label, color: colorOf(x.p), act: ph.act, why: ph.why, txt: t, off: !!(ev.skip || {})[x.key], done: !!(x.log && x.log.done), past: iso(dt) < iso(T0) }); }); }
    return out;
  };
  var evPhaseOnly = function (ev, p, date, key) { var keep = P().events; P().events = [Object.assign({}, ev, { main: true, applied: true, appliedAt: null, skip: {} })]; var r = evPhase(p, date, key, true); P().events = keep; return r; };
  /* Séances supprimées un jour donné (pour les afficher barrées, avec « Rétablir ») */
  var cancelledOn = function (date, all) {
    var out = [], d = dow(date);
    (all ? state.programs : visible()).forEach(function (p) { var w = weekOf(p, date); if (!w) return;
      sessList(p).forEach(function (s) { if (effDay(p, s, w) !== d) return; var k0 = p.id + '|' + w + '|' + s.id, phC = evPhase(p, date, k0);
        if (isCancelled(p, w, s.id)) { var g = gen(p, s, w); out.push({ p: p, s: s, w: w, key: k0, title: g ? g.title : (s.name || 'Séance'), shifted: !!(p.pauses || {})[w] }); }
        else if (phC && phC.act === 'cancel' && !((p.logs || {})[w + '|' + s.id] || {}).done) { var g1 = gen(p, s, w); out.push({ p: p, s: s, w: w, key: k0, title: g1 ? g1.title : (s.name || 'Séance'), ev: phC }); } }); });
    return out;
  };
  var cxRows = function (date) { return cancelledOn(date, false).map(function (c) {
      return '<div class="arow cxr"><span class="dot" style="border:1.5px dashed ' + colorOf(c.p) + '"></span><span class="grow" style="min-width:0"><b>' + esc(c.title) + '</b><span class="small mu">' + (c.ev ? esc(c.ev.why) + ' : séance retirée' : 'Supprimée' + (c.shifted ? ' · suite décalée d’une semaine' : '')) + '</span></span>' +
        (c.ev ? '<button class="btn sm ghost" style="flex:none" data-a="ev-keep" data-id="' + esc(c.ev.ev.id) + '" data-key="' + esc(c.key) + '">Garder</button>' : '<button class="btn sm ghost" style="flex:none" data-a="restore" data-key="' + esc(c.key) + '">Rétablir</button>') + '</div>'; }).join(''); };
  /* Carte d'un événement dans la semaine (et son aperçu des adaptations) */
  var evCardHtml = function (ev) {
    var E0 = parseISO(ev.date), dd = dayDiff(E0, T0), when = dd === 0 ? 'Aujourd’hui' : dd === 1 ? 'Demain' : dd > 0 ? 'Dans ' + dd + ' jours' : 'Passée';
    var ch = ev.main ? evChanges(ev).filter(function (c) { return !c.done && (ev.applied ? true : !c.past); }) : [], on = ch.filter(function (c) { return !c.off; });
    var nCx = on.filter(function (c) { return c.act === 'cancel'; }).length, nLt = on.length - nCx, open = ui.evPrev === ev.id;
    var h = '<div class="card evc" id="ev-' + esc(ev.id) + '"><div class="evh"><span class="evi">' + ICON.trophy + '</span><div class="grow" style="min-width:0"><span class="be" style="color:var(--c-rec,#E0B000)">' + esc(EV_T[ev.type] || 'Compétition') + (ev.km ? ' · ' + fmtN(num(ev.km, 0)) + ' km' : '') + ' · ' + (ev.main ? 'Objectif principal' : 'Compétition d’entraînement') + '</span><b class="evt">' + esc(ev.name || EV_T[ev.type]) + '</b><span class="small mu">' + esc(dLabel(E0)) + ' · ' + when + (ev.main ? ' · affûtage ' + (num(ev.taper, 2) === 1 ? '1 semaine' : '2 semaines') : '') + '</span></div></div>';
    if (ev.main && (dd >= 0 || ev.applied)) {
      if (!ev.applied) h += '<div class="advice" style="margin-top:10px">' + (ch.length ? ch.length + ' séance' + (ch.length > 1 ? 's' : '') + ' à adapter autour de cette date. Rien n’est changé tant que tu ne valides pas.' : 'Aucune séance de programme à adapter autour de cette date.') + '</div>';
      else h += '<p class="small" style="margin:10px 0 0">Plan adapté : <b>' + nLt + '</b> séance' + (nLt > 1 ? 's' : '') + ' allégée' + (nLt > 1 ? 's' : '') + (nCx ? ', <b>' + nCx + '</b> retirée' + (nCx > 1 ? 's' : '') : '') + '.</p>';
      if (open && ch.length) h += '<div class="evl">' + ch.map(function (c) { return '<label class="evr' + (c.off ? ' off' : '') + '"><input type="checkbox" data-evk="' + esc(ev.id) + '|' + esc(c.key) + '"' + (c.off ? '' : ' checked') + ' aria-label="Adapter : ' + esc(c.title) + '"><span class="evb" aria-hidden="true">' + ICON.check + '</span><span class="grow" style="min-width:0"><b>' + esc(dLabel(parseISO(c.date))) + ' · ' + esc(c.title) + '</b><span class="small mu">' + esc(c.txt) + ' · ' + esc(c.why) + '</span></span></label>'; }).join('') + '</div><p class="small mu" style="margin:6px 0 0">Décoche une séance pour la garder telle quelle. Repère : 2 semaines d’affûtage, volume réduit de 41 à 60 %, intensité gardée.</p>';
      h += '<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">' + (ch.length ? (ev.applied ? '' : (open ? '<button class="btn sm primary" data-a="ev-apply" data-id="' + esc(ev.id) + '">Appliquer ces adaptations</button>' : '<button class="btn sm primary" data-a="ev-prev" data-id="' + esc(ev.id) + '">Voir et valider</button>')) +
        (ev.applied ? '<button class="btn sm ghost" data-a="ev-prev" data-id="' + esc(ev.id) + '">' + (open ? 'Masquer le détail' : 'Voir le détail') + '</button><button class="btn sm ghost" data-a="ev-unapply" data-id="' + esc(ev.id) + '">Retirer les adaptations</button>' : '') : '');
    } else h += '<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">';
    if (dd <= 0) h += '</div>' + evResHtml(ev) + '<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">';
    return h + '<button class="btn sm ghost" data-a="ev-edit" data-id="' + esc(ev.id) + '">Modifier</button><button class="btn sm ghost" data-a="ev-del" data-id="' + esc(ev.id) + '">' + (ui.confirm === 'evdel|' + ev.id ? 'Confirmer la suppression' : 'Supprimer') + '</button></div></div>';
  };
  /* Résultat d'une compétition passée : course (temps, allure, FC, classement) ou épreuves CrossFit (séance liée dans Noter) */
  var evResHtml = function (ev) {
    var r = evRes(ev) || {}, f = ui.evr && ui.evr.id === ev.id ? ui.evr : null, hh = HOST(), info = ev.type !== 'run' && hh && hh.competInfo ? hh.competInfo(ev.id) : null;
    var rank = r.rank > 0 ? r.rank + (r.rank === 1 ? 'er' : 'e') + (r.tot > 0 ? ' sur ' + r.tot : '') : '';
    var h = '<div class="evres">';
    if (f) {
      var fl = function (k, l, ph, im) { return '<label class="field"><span>' + l + '</span><input class="in" type="text" inputmode="' + (im || 'decimal') + '" autocomplete="off" data-evr="' + k + '" value="' + esc(f[k] == null ? '' : f[k]) + '" placeholder="' + ph + '"></label>'; };
      h += '<b class="evrh">' + (ev.type === 'run' ? 'Ma course' : 'Ma compétition') + '</b>' + (ev.type === 'run' ? '<div class="evg">' + fl('km', 'Distance (km)', 'ex. 10') + fl('t', 'Temps (h:mm:ss)', '48:30', 'numeric') + fl('fc', 'FC moyenne', '172', 'numeric') + fl('rpe', 'RPE (1 à 10)', '9', 'numeric') + '</div>'
        : '<div class="evg">' + fl('dur', 'Durée d’effort (min)', '90', 'numeric') + fl('rpe', 'RPE (1 à 10)', '9', 'numeric') + '</div>') +
        '<div class="evg">' + fl('rank', 'Classement', '12', 'numeric') + fl('tot', 'Sur (participants)', '85', 'numeric') + '</div>' +
        '<label class="field"><span>Souvenir, ressenti</span><textarea class="in" rows="2" data-evr="note" placeholder="Ce que tu veux garder de cette journée">' + esc(f.note || '') + '</textarea></label>' +
        '<div class="row" style="gap:8px"><button class="btn sm primary" data-a="evr-save" data-id="' + esc(ev.id) + '">Enregistrer</button><button class="btn sm ghost" data-a="evr-cancel">Annuler</button></div>';
      return h + '</div>';
    }
    if (ev.type === 'run') {
      if (r.secs > 0) { var km = num(r.km, 0) || num(ev.km, 0);
        h += '<div class="evbig"><b>' + fmtHMS(r.secs) + '</b><span>' + [km ? fmtN(km) + ' km' : '', fmtPace(r.secs, km), r.fc ? 'FC ' + r.fc : '', r.rpe ? 'RPE ' + r.rpe : ''].filter(Boolean).join(' · ') + '</span></div>' + (rank ? '<p class="evrank">' + ICON.trophy + rank + '</p>' : '');
      } else h += '<p class="small mu" style="margin:0">Note ton temps : il comptera comme une sortie (graphiques, volume, charge).</p>';
    } else {
      if (info && info.n) h += '<div class="evep">' + info.items.map(function (z) { return '<div><span>' + esc(z.n) + '</span><b>' + esc(z.res || '—') + '</b></div>'; }).join('') + '</div>';
      else h += '<p class="small mu" style="margin:0">Note chaque épreuve comme un WOD : elles rejoignent ton historique, tes records et ta charge.</p>';
      if (rank || r.dur) h += '<p class="evrank">' + (rank ? ICON.trophy + rank : '') + (r.dur ? '<span class="small mu">' + (rank ? ' · ' : '') + r.dur + ' min · RPE ' + (r.rpe || '—') + '</span>' : '') + '</p>';
    }
    if (r.note) h += '<p class="evnote">« ' + esc(r.note) + ' »</p>';
    var has = ev.type === 'run' ? r.secs > 0 : !!(info && info.n);
    h += '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">' + (ev.type !== 'run' ? '<button class="btn sm ' + (info && info.n ? 'ghost' : 'primary') + '" data-a="ev-wods" data-id="' + esc(ev.id) + '">' + (info && info.n ? 'Modifier mes épreuves' : 'Noter mes épreuves') + '</button>' : '') +
      '<button class="btn sm ' + (ev.type === 'run' && !(r.secs > 0) ? 'primary' : 'ghost') + '" data-a="evr-open" data-id="' + esc(ev.id) + '">' + (ev.type === 'run' ? (r.secs > 0 ? 'Modifier mon résultat' : 'Noter ma course') : (rank || r.dur ? 'Modifier classement et ressenti' : 'Ajouter classement et ressenti')) + '</button>' +
      (has ? '<button class="btn sm primary" data-a="ev-share" data-id="' + esc(ev.id) + '">Partager en image</button>' : '') + '</div>';
    return h + '</div>';
  };
  var evFormHtml = function () {
    var f = ui.evf; if (!f) return '';
    var chip = function (k, v, l) { return '<button class="chip evch' + (f[k] === v ? ' on' : '') + '" data-a="evf-set" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + (f[k] === v) + '">' + l + '</button>'; };
    return '<div class="card col" id="evform" style="gap:12px;border-radius:20px"><h3>' + (f.id ? 'Modifier la compétition' : 'Compétition ou course officielle') + '</h3>' +
      '<label class="field"><span>Nom</span><input class="in" data-evf="name" value="' + esc(f.name || '') + '" placeholder="ex. 10 km de Calais, Open by Box…"></label>' +
      '<div class="fgrid w2"><label class="field"><span>Date</span><input class="in" type="date" data-evf="date" value="' + esc(f.date || '') + '"></label>' + (f.type === 'run' ? '<label class="field"><span>Distance (km)</span><input class="in" type="text" inputmode="decimal" data-evf="km" value="' + esc(f.km || '') + '" placeholder="10"></label>' : '') + '</div>' +
      '<div class="col" style="gap:6px"><span class="small mu">Type</span><div class="row" style="gap:6px;flex-wrap:wrap">' + chip('type', 'run', 'Course à pied') + chip('type', 'cf', 'CrossFit') + chip('type', 'autre', 'Autre') + '</div></div>' +
      '<div class="col" style="gap:6px"><span class="small mu">Importance</span><div class="row" style="gap:6px;flex-wrap:wrap">' + chip('main', '1', 'Objectif principal') + chip('main', '0', 'Compétition d’entraînement') + '</div><span class="small mu">' + (f.main === '1' ? 'Le plan te proposera un affûtage avant et une récupération après.' : 'Notée dans le plan, sans adaptation.') + '</span></div>' +
      (f.main === '1' ? '<div class="col" style="gap:6px"><span class="small mu">Affûtage</span><div class="row" style="gap:6px;flex-wrap:wrap">' + chip('taper', '2', '2 semaines') + chip('taper', '1', '1 semaine') + '</div></div>' : '') +
      '<div class="row" style="gap:8px"><button class="btn primary" data-a="evf-save">' + (f.id ? 'Enregistrer' : 'Ajouter au plan') + '</button><button class="btn ghost" data-a="evf-cancel">Annuler</button></div></div>';
  };
  /* Supprimer une séance prévue. shift : décaler la suite du programme d'une semaine. */
  var cancelInst = function (key, shift) {
    var x = findInst(key); if (!x || x.s.extra) return false;
    var p = x.p, k = x.w + '|' + x.s.id; p.cancels = Object.assign({}, p.cancels || {}); p.cancels[k] = true;
    if (shift && x.w < progLen(p)) { p.pauses = Object.assign({}, p.pauses || {}); p.pauses[x.w] = true; }
    if (p.logs && p.logs[k] && !p.logs[k].done) delete p.logs[k];
    persist(p); return true;
  };
  /* Rétablir : la séance revient. Si plus aucune séance de cette semaine n'est supprimée, le décalage est aussi retiré. */
  var restoreInst = function (key) {
    var pr = String(key).split('|'), p = progById(pr[0]); if (!p) return null; var w = num(pr[1], 0) | 0;
    if (p.cancels) { p.cancels = Object.assign({}, p.cancels); delete p.cancels[w + '|' + pr[2]]; }
    var unshift = false;
    if ((p.pauses || {})[w] && !Object.keys(p.cancels || {}).some(function (k) { return p.cancels[k] && (num(k.split('|')[0], 0) | 0) === w; })) { p.pauses = Object.assign({}, p.pauses); delete p.pauses[w]; unshift = true; }
    persist(p); return { unshift: unshift };
  };
  /* Tonnage réellement soulevé sur un exercice d'une séance faite : les séries notées ;
     sans détail noté, ce qui était prévu (séance validée « comme prévu ») ; 0 si non réalisé. */
  var tonDoneOf = function (x, it) {
    var r = ((x.log || {}).ex || {})[it.id];
    if ((r && r.skipped) || it.unit === 's') return 0;
    var ss = getSets(r);
    if (ss.length) return ss.reduce(function (a, z) { return a + num(z.kg, 0) * num(z.reps, 0); }, 0);
    return it.ton || 0;
  };
  /* ua, ton, runMin : tout ce qui est prévu sur la semaine (plus les CrossFit notés), comme avant ;
     uaDone, tonDone, runDone : seulement les séances faites (durée et RPE notés quand ils existent). */
  var weekStats = function (monday, all) {
    var o = { ua: 0, byProg: {}, byProgDone: {}, done: 0, total: 0, runMin: 0, ton: 0, light: false, uaDone: 0, tonDone: 0, runDone: 0 };
    for (var i = 0; i < 7; i++) instancesOn(addDays(monday, i), all).forEach(function (x) {
      o.ua += x.g.ua; o.byProg[x.p.id] = (o.byProg[x.p.id] || 0) + x.g.ua; o.total++;
      o.runMin += x.g.runMin || 0;
      x.g.items.forEach(function (it) { o.ton += it.ton || 0; });
      if (x.log && x.log.done) {
        o.done++;
        var uad = Math.round(num(x.g.dur, 0) * num(x.log.rpe, num(x.g.rpe, 0))); o.uaDone += uad; o.byProgDone[x.p.id] = (o.byProgDone[x.p.id] || 0) + uad;
        if (x.g.runMin) o.runDone += x.g.durReal ? Math.round(num(x.g.dur, 0)) : x.g.runMin;
        x.g.items.forEach(function (it) { o.tonDone += tonDoneOf(x, it); });
      }
      if (x.g.light) o.light = true;
    });
    events().forEach(function (ev) { var d = parseISO(ev.date), ua = evUA(ev); if (!ua || d < monday || d > addDays(monday, 6)) return; o.ua += ua; o.uaDone += ua; o.runMin += Math.round(ev.result.secs / 60); o.runDone += Math.round(ev.result.secs / 60); o.total++; o.done++; });
    for (var j = 0; j < 7; j++) cfOn(addDays(monday, j)).forEach(function (c) { var ua = Math.round(num(c.dur, 60) * num(c.rpe, 7)); o.ua += ua; o.uaDone += ua; o.byProg.__cf = (o.byProg.__cf || 0) + ua; o.byProgDone.__cf = (o.byProgDone.__cf || 0) + ua; o.cf = (o.cf || 0) + 1; });
    return o;
  };

  // ---------- Stockage : délégué à l'app (localStorage + Supabase) ----------
  var store = { mode: 'app' };
  var sortProgs = function (a) { return a.slice().sort(function (x, y) { return (x.createdAt || 0) - (y.createdAt || 0); }); };
  /* Chaque entrée du suivi (séance notée, modification, déplacement, ordre, séance ajoutée)
     est datée dans p.ts quand elle change : la synchro fusionne alors entrée par entrée. */
  var MAPF = ['logs', 'overrides', 'moves', 'orders', 'cancels', 'pauses', 'skbil', 'skfeu', 'plpain'], baseMaps = {};
  var snapP = function (p) { var o = {}; MAPF.forEach(function (f) { var m = {}; Object.keys(p[f] || {}).forEach(function (k) { m[k] = JSON.stringify(p[f][k]); }); o[f] = m; }); var x = {}; (p.extras || []).forEach(function (e) { if (e && e.id) x[e.id] = JSON.stringify(e); }); o.extras = x; return o; };
  editBegin = function () { baseMaps = {}; state.programs.forEach(function (p) { if (p && p.id) baseMaps[p.id] = snapP(p); }); };
  var stampP = function (p) {
    var now = Date.now(), old = baseMaps[p.id] || null, cur = snapP(p); p.ts = p.ts || {};
    Object.keys(cur).forEach(function (f) { var a = old ? old[f] : {}, b = cur[f], ks = {}; Object.keys(a).forEach(function (k) { ks[k] = 1; }); Object.keys(b).forEach(function (k) { ks[k] = 1; }); Object.keys(ks).forEach(function (k) { if (a[k] !== b[k]) p.ts[f + '|' + k] = now; }); });
    baseMaps[p.id] = cur;
  };
  var persist = function (p) { stampP(p); p.updatedAt = Date.now(); P(); save(); };
  var removeStored = function (id) { var d = P(); d.deleted = (d.deleted || []).filter(function (z) { return z.id !== id; }).concat([{ id: id, at: Date.now() }]); save(); };
  var saveLocal = function () { save(); };
  var WIPEK = 'planif-avant-effacement';
  var dropTombs = function (ids) { var d = P(); d.deleted = (d.deleted || []).filter(function (z) { return !ids[z.id]; }); };
  var wipeBak = function () { try { var o = JSON.parse(localStorage.getItem(WIPEK) || 'null'); return o && Array.isArray(o.programs) && o.programs.length ? o : null; } catch (e) { return null; } };

  // ---------- Racines ----------
  var STYLE = '<style>' + PLCSS + '</style>';
  var mainRoot = null, floatRoot = null, rootHandlers = [];
  var rootListen = function (type, fn) { rootHandlers.push([type, fn]); };
  var $id = function (id) { return (mainRoot && mainRoot.getElementById(id)) || (floatRoot && floatRoot.getElementById(id)) || null; };
  var activeIn = function () { var r = [mainRoot, floatRoot]; for (var i = 0; i < r.length; i++) { if (r[i] && r[i].activeElement) return r[i].activeElement; } return null; };
  (function () {
    var host = document.createElement('div'); host.id = 'pl-float'; document.body.appendChild(host);
    floatRoot = host.attachShadow({ mode: 'open' });
    floatRoot.innerHTML = STYLE + '<div id="sheet"></div><div id="run"></div><div id="toast" class="toast" role="status" hidden></div><div id="timer" class="timer" role="timer" aria-live="polite" hidden></div>';
    var vars = document.createElement('style');
    vars.textContent = ':root{--pl-or:#FF9F43;--pl-bl:#5AA9FF;--pl-vi:#C792EA;--pl-sk:#B794F6;--pl-kp:#F28C6B;--pl-pl:#9BD45B;--pl-skon:#1A1033;--pl-te:#7FE0C9;--pl-ye:#E8D36A;--pl-pk:#F59BC0;--pl-gy:#9FB4C7;--pl-db:#3D7BD9;--pl-rd:#FF8A80}' +
      ':root[data-theme="light"]{--pl-or:#B55A00;--pl-bl:#1F5FC4;--pl-vi:#7A3FB0;--pl-sk:#6B44C2;--pl-kp:#B4482A;--pl-pl:#4A7420;--pl-skon:#FFFFFF;--pl-te:#12705C;--pl-ye:#7D6400;--pl-pk:#A82E66;--pl-gy:#4E6275;--pl-db:#1F4FA8;--pl-rd:#B3261E;--pl-okt:#1F6A3A;--pl-onok:#FFFFFF;--pl-onb:#FFFFFF}' +
      '@media (prefers-color-scheme:light){:root[data-theme="auto"]{--pl-or:#B55A00;--pl-bl:#1F5FC4;--pl-vi:#7A3FB0;--pl-sk:#6B44C2;--pl-kp:#B4482A;--pl-pl:#4A7420;--pl-skon:#FFFFFF;--pl-te:#12705C;--pl-ye:#7D6400;--pl-pk:#A82E66;--pl-gy:#4E6275;--pl-db:#1F4FA8;--pl-rd:#B3261E;--pl-okt:#1F6A3A;--pl-onok:#FFFFFF}}';
    document.head.appendChild(vars);
  })();
  // ---------- Toast ----------
  // ---------- Minuteur de repos ----------
  var tm = { end: 0, iv: null, ctx: null, label: '' };
  /* Durée de repos en secondes depuis un texte : « 2 min », « 90 s », « 90 s – 2 min », « 2-3 min », « 2 min 30 », « 1'30 ».
     Chaque borne garde sa propre unité ; une fourchette donne la moyenne. (Avant : « 90 s – 2 min » = (90 + 2) / 2 minutes = 46 min.) */
  var parseRest = function (t) {
    var s0 = String(t == null ? '' : t).toLowerCase().replace(/,/g, '.').trim(); if (!s0) return 120;
    var parts = s0.split(/\s*(?:[-–—\/]|\bà\b|\bto\b)\s*/).filter(function (q) { return /\d/.test(q); }); if (!parts.length) return 120;
    var unitOf = function (q) { return /(min|mn|['′])/.test(q) ? 'min' : /(\d\s*s\b|sec|")/.test(q) ? 's' : ''; };
    var lastU = ''; parts.forEach(function (q) { var u = unitOf(q); if (u) lastU = u; });
    var vals = parts.map(function (q) {
      var mm = q.match(/(\d+(?:\.\d+)?)\s*(?:min|mn|['′])\s*(\d+)?/); if (mm) return +mm[1] * 60 + (mm[2] ? +mm[2] : 0);
      var ss = q.match(/(\d+(?:\.\d+)?)\s*(?:s\b|sec|")/); if (ss) return +ss[1];
      var n = +(q.match(/\d+(?:\.\d+)?/) || [0])[0], u = lastU || (n > 10 ? 's' : 'min'); return u === 'min' ? n * 60 : n;
    });
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    return Math.max(5, Math.min(900, Math.round(avg)));
  };
  var beep = function () { if (tm.mute) return; try { if (!tm.ctx) return; [0, 0.25, 0.5].forEach(function (d) { var o = tm.ctx.createOscillator(), g = tm.ctx.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(tm.ctx.destination); o.start(tm.ctx.currentTime + d); o.stop(tm.ctx.currentTime + d + 0.15); }); } catch (e) {} try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} };
  var drawTimer = function () {
    var el = $id('timer'), runOn = !!(ui.run && ui.run.open); if (!el) return; if (!tm.end) { el.hidden = true; return; }
    var left = Math.round((tm.end - Date.now()) / 1000), a = Math.abs(left), txt = (left < 0 ? '+' : '') + Math.floor(a / 60) + ':' + pad(a % 60);
    var rt = $id('runt'); if (rt) { rt.textContent = txt; rt.className = 'runt' + (left <= 0 ? ' end' : ''); var rb = rt.closest ? rt.closest('.runrest') : null; if (rb && rb.classList) rb.classList.toggle('end', left <= 0); var rl = $id('runl'); if (rl) rl.textContent = left <= 0 ? 'Repos terminé : à toi !' : tm.label; }
    if (runOn) { el.hidden = true; if (left <= 0 && left > -5 && !tm.beeped) { tm.beeped = true; beep(); } return; }
    el.hidden = false;
    if (!el.firstChild) el.innerHTML = '<span class="t"></span><span class="small lbl" style="color:#3A434D"></span><button data-a="rest-add">+30 s</button><button data-a="rest-stop" aria-label="Arrêter le minuteur">Stop</button>';
    var te = el.querySelector('.t'); te.textContent = txt; te.className = 't' + (left <= 0 ? ' end' : '');
    el.querySelector('.lbl').textContent = left <= 0 ? 'Repos terminé' : tm.label;
    if (left <= 0 && left > -5 && !tm.beeped) { tm.beeped = true; beep(); }
  };
  var startTimer = function (txt) {
    var sec = parseRest(txt); tm.end = Date.now() + sec * 1000; tm.beeped = false; tm.label = 'Repos ' + txt;
    try { if (!tm.ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) tm.ctx = new AC(); } if (tm.ctx && tm.ctx.resume) tm.ctx.resume(); } catch (e) {}
    clearInterval(tm.iv); tm.iv = setInterval(drawTimer, 250); drawTimer();
  };
  var toastT = null;
  var toast = function (msg) { var t = $id('toast'); if (!t) return; t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600); };

  // ---------- Rendu : commun ----------
  var colorOf = function (p) { var c = p.color || KIND[p.kind].color; return PALV[String(c).toUpperCase()] || c; };
  var pillHtml = function (p, extra) { var c = colorOf(p); return '<span class="pill" style="color:color-mix(in srgb,' + c + ' 72%,var(--tx));background:' + tint(c, 0.14) + '"><span class="dot" style="background:' + c + '"></span>' + esc(extra || p.name || KIND[p.kind].label) + '</span>'; };
  var statusHtml0 = function () {
    var m = { sync: ['#7FE0C9', 'Synchronisé'], loading: ['#9AA4AE', 'Connexion…'], slow: ['#FFB357', 'Données pas encore joignables'], error: ['#FFB357', 'Synchro interrompue'], local: ['#9AA4AE', 'Enregistré sur cet appareil'] }[store.status] || ['#9AA4AE', ''];
    return '<span class="status"><span class="dot" style="background:' + m[0] + '"></span>' + m[1] + '</span>';
  };
  var VIEWS = [['semaine', 'Semaine', ICON.week], ['programmes', 'Programmes', ICON.progs], ['analyse', 'Analyse', ICON.chart]];
  var headerHtml = function () {
    var subs = VIEWS.map(function (v) { var on = ui.view === v[0] || (v[0] === 'programmes' && (ui.view === 'plan' || ui.view === 'skill')); return '<button class="' + (on ? 'on' : '') + '" data-a="view" data-v="' + v[0] + '" aria-pressed="' + on + '">' + v[1] + '</button>'; }).join('');
    var chips = state.programs.length ? '<div class="scrollx" role="group" aria-label="Programmes affichés">' + state.programs.map(function (p) { var on = !ui.hidden[p.id], c = colorOf(p); return '<button class="chip' + (on ? ' on' : '') + '" data-a="toggle" data-id="' + p.id + '" aria-pressed="' + on + '" style="' + (on ? 'border-color:' + c + ';background:' + tint(c, 0.14) : '') + '"><span class="dot" style="background:' + (on ? c : 'var(--mu)') + '"></span>' + esc(p.name || KIND[p.kind].label) + '</button>'; }).join('') + '</div>' : '';
    var showChips = chips && (ui.view === 'semaine' || ui.view === 'mois' || ui.view === 'analyse');
    /* Téléphone, vue Semaine : titre seul + « Ajouter » ; les programmes sont dans la page (bloc « programmes de la semaine ») */
    if (!wide()) { var sem = ui.view === 'semaine';
      return '<div class="phead row between" style="align-items:center"><h1>Plan</h1>' + (sem ? '<button class="btn sm ghost padd" data-a="add-menu" aria-expanded="' + !!ui.addMenu + '">' + ICON.plus + 'Ajouter</button>' : '<button class="btn sm ghost padd" data-a="today">' + ICON.clock + 'Aujourd’hui</button>') + '</div>' +
        '<nav class="subnav" aria-label="Vues du plan">' + subs + '</nav>' + (showChips && !sem ? chips : ''); }
    return '<div class="phead row between" style="align-items:flex-end"><div><div class="eyebrow">Muscu · course · activités</div><h1>Plan</h1></div><button class="btn sm primary" data-a="today">' + ICON.clock + 'Aujourd’hui</button></div>' +
      '<nav class="subnav" aria-label="Vues du plan">' + subs + '</nav>' + (showChips ? chips : '');
  };
  var headerHtml0 = function () {
    var W = wide();
    var h = '<header class="row between" style="align-items:flex-end;gap:10px 16px"><div class="col" style="gap:4px;min-width:0"><span class="eyebrow">Muscu · course · activités</span><h1>Planificateur d’entraînement</h1></div><div class="row">' + statusHtml() + '<button class="btn primary" data-a="today">' + ICON.clock + 'Aujourd’hui</button></div></header>';
    var tabs = W ? '<nav class="tabs" aria-label="Vues">' + VIEWS.map(function (v) { var on = ui.view === v[0] || (v[0] === 'programmes' && (ui.view === 'plan' || ui.view === 'skill')); return '<button class="tab' + (on ? ' on' : '') + '" data-a="view" data-v="' + v[0] + '" aria-pressed="' + on + '">' + v[1] + '</button>'; }).join('') + '</nav>' : '';
    var chips = state.programs.length ? '<div class="scrollx" role="group" aria-label="Programmes affichés">' + state.programs.map(function (p) { var on = !ui.hidden[p.id], c = colorOf(p); return '<button class="chip' + (on ? ' on' : '') + '" data-a="toggle" data-id="' + p.id + '" aria-pressed="' + on + '" style="' + (on ? 'border-color:' + c + ';background:' + tint(c, 0.14) : '') + '"><span class="dot" style="background:' + (on ? c : '#4A525C') + '"></span>' + esc(p.name || KIND[p.kind].label) + '</button>'; }).join('') + '</div>' : '';
    var showChips = chips && (ui.view === 'semaine' || ui.view === 'mois' || ui.view === 'analyse');
    if (!tabs && !showChips) return h + inboxHtml();
    h += inboxHtml();
    return h + '<div class="row between" style="gap:10px">' + tabs + (showChips ? '<div class="grow" style="min-width:0;max-width:100%">' + chips + '</div>' : '') + '</div>';
  };
  var inboxHtml = function () {
    return '';
    return state.inbox.map(function (m) {
      var upd = m.programs.some(function (q) { return q && q.id && progById(q.id); }); var names = m.programs.map(function (q) { return esc(q.name || 'Programme'); }).join(', '); var rem = (m.remove || []).map(progById).filter(Boolean); if (rem.length) { upd = true; names += (names ? ' · ' : '') + 'retirer : ' + rem.map(function (q) { return esc(q.name); }).join(', '); } if (!names) return '';
      return '<div class="alert" style="border-color:var(--ok);background:rgba(127,224,201,.08);color:var(--tx);flex-wrap:wrap;align-items:center"><span class="grow"><b>' + (upd ? 'Mise à jour préparée par Claude (ton suivi est conservé) :' : 'Préparé par Claude :') + '</b> ' + names + (m.note ? '<br><span class="small mu">' + esc(m.note) + '</span>' : '') + '</span><span class="row"><button class="btn sm primary" data-a="inbox-add" data-id="' + esc(m._id) + '">' + (upd ? 'Mettre à jour' : 'Ajouter') + '</button><button class="btn sm ghost" data-a="inbox-no" data-id="' + esc(m._id) + '">Ignorer</button></span></div>';
    }).join('');
  };
  var bnavHtml = function () {
    return '';
    return '<nav class="bnav" aria-label="Vues">' + VIEWS.map(function (v) { var on = ui.view === v[0] || (v[0] === 'programmes' && (ui.view === 'plan' || ui.view === 'skill')); return '<button class="' + (on ? 'on' : '') + '" data-a="view" data-v="' + v[0] + '" aria-pressed="' + on + '">' + v[2] + v[1] + '</button>'; }).join('') + '</nav>';
  };
  var emptyHtml = function () {
    return '<section class="card empty"><h2>Commence par créer un programme</h2><p class="t2">Choisis un type, pars d’un modèle (force, hypertrophie, reprise de course…), entre tes séances : toutes les semaines du cycle se calculent automatiquement.</p>' +
      '<div class="col" style="width:100%;max-width:560px">' + plioBtn() + Object.keys(KIND).map(function (k) { return '<button class="kindbtn" data-a="new" data-kind="' + k + '"><span class="dot" style="width:14px;height:14px;background:' + KIND[k].color + '"></span><span><b>' + KIND[k].label + '</b><span>' + KIND[k].desc + '</span></span></button>'; }).join('') + '</div>' +
      '<div class="hr" style="width:100%"></div><p class="t2">Pour faire des essais tout de suite :</p><button class="btn" data-a="example" style="white-space:normal;max-width:100%;height:auto;text-align:center;line-height:1.3;padding-top:10px;padding-bottom:10px">Charger un exemple complet (muscu, course, CrossFit, HSR)</button></section>';
  };

  // ---------- Vue Semaine ----------
  var adviceFor = function (x) {
    var rec = x.log; if (!rec || !rec.rpe || x.s.extra) return null;
    var d = rec.rpe - x.g.rpe, k = x.p.kind;
    if (k === 'muscu') {
      if (d >= 1) return { warn: true, text: 'Plus dur que prévu (RPE ' + rec.rpe + ' pour ' + fmtN(x.g.rpe) + '). Garde les mêmes charges la semaine prochaine' + (d >= 2 ? ', et note tes séries réelles pour recaler les 1RM concernés.' : '.'), adj: 0 };
      if (d <= -1) return { warn: false, text: 'Plus facile que prévu (RPE ' + rec.rpe + ' pour ' + fmtN(x.g.rpe) + '). Note tes séries réelles sur les mouvements principaux : l’outil proposera d’ajuster ton 1RM exercice par exercice.', adj: 0 };
      return { warn: false, text: 'Conforme au plan : la progression prévue est maintenue.', adj: 0 };
    }
    if (k === 'course') {
      if (rec.rpe >= x.g.rpe + 2) return { warn: true, text: 'Plus dur que prévu pour cette séance : garde la même durée la semaine prochaine et ralentis l’allure.', adj: 0 };
      return { warn: false, text: 'Séance validée : la progression prévue est maintenue.', adj: 0 };
    }
    if (d >= 2) return { warn: true, text: 'Effort bien plus élevé que prévu : n’augmente pas la charge à la prochaine séance.', adj: 0 };
    return { warn: false, text: 'Conforme à ce qui était prévu.', adj: 0 };
  };
  var cfCardsHtml = function (d) {
    return cfOn(d).map(function (c) { var ua = Math.round(num(c.dur, 60) * num(c.rpe, 7)); return '<button class="sess band" data-a="cf-open" data-id="' + esc(c.id) + '"><span class="bm"><span class="be ok">' + ICON.check + 'Faite · CrossFit</span><span class="bt">' + esc(c.name || 'Séance CrossFit') + '</span><span class="bs">' + fmtN(num(c.dur, 60)) + ' min · RPE ' + fmtN(num(c.rpe, 7)) + (c.est ? ' (estimé)' : '') + ' · ' + ua + ' UA</span></span><span class="bx" style="font-size:18px">›</span></button>'; }).join('');
  };
  var onCol = function (hex) { var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim()); if (!m) return '#14181C'; var n = parseInt(m[1], 16), f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(n >> 16) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255) > 0.32 ? '#14181C' : '#FFFFFF'; };
  var sessCardHtml = function (x, big) {
    var c = colorOf(x.p), on = ui.sel === x.key;
    var done = x.log && x.log.done, pgs = progressOf(x), enc = pgs && pgs.state === 'encours';
    if (pgs) done = pgs.state === 'finie';
    /* Liste du jour : mêmes codes que l'accueil. À faire = fond à la couleur du programme ; ouverte, en cours ou faite = couleurs habituelles. */
    if (big) {
      var hex = String(x.p.color || KIND[x.p.kind].color), todo = !done && !enc && iso(x.date) >= iso(T0), fill = todo && !on;
      var tp = String(x.g.title || '').split(' — '), ttl = tp.length > 1 && tp[1].trim() ? tp.slice(1).join(' — ') : x.g.title;
      var est = pgs && pgs.est ? pgs.est : x.g.dur, tn = Math.round(x.g.items.reduce(function (a, it) { return a + num(it.ton, 0); }, 0));
      var facts = [est ? '≈ ' + est + ' min' : '', isMuscuInst(x) && x.g.items.length ? x.g.items.length + ' exercice' + (x.g.items.length > 1 ? 's' : '') : '', tn ? fmtN(Math.round(tn / 100) / 10) + ' t' : ''].filter(Boolean).join(' · ');
      var lead = done ? ICON.check + 'Faite' + (x.log && x.log.rpe ? ' · RPE ' + x.log.rpe : '') : enc ? 'En cours · ' + pgs.done + '/' + pgs.tot : iso(x.date) === iso(T0) ? 'Aujourd’hui' : todo ? 'À venir' : 'Pas faite';
      return '<button class="sess band' + (fill ? ' fill' : '') + (on || enc ? ' edge' : '') + (on ? ' on' : '') + '" data-a="sel" data-key="' + esc(x.key) + '" data-day="' + dow(x.date) + '" aria-pressed="' + on + '" style="--c:' + (fill ? esc(hex) : c) + ';--on:' + onCol(hex) + '">' +
        '<span class="bm"><span class="be' + (done ? ' ok' : !fill && (on || enc) ? ' ec' : '') + '">' + lead + ' · ' + (x.g.skill ? skIcon(x.g.skill.icon, 14) : x.p.plio ? skIcon('plio', 14) : '') + esc(x.p.name || KIND[x.p.kind].label) + '</span><span class="bt">' + esc(ttl) + '</span><span class="bs">' + esc(facts || x.g.meta) + '</span>' +
        (facts && x.g.meta && !fill ? '<span class="bs">' + esc(x.g.meta) + '</span>' : '') + (x.moved ? '<span class="bs"' + (fill ? '' : ' style="color:var(--warn)"') + '>Déplacée (prévue ' + JOURSL[num(x.s.day, 0) | 0].toLowerCase() + ')</span>' : '') + '</span>' +
        '<span class="bx"' + (on ? ' style="transform:rotate(180deg)"' : '') + '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></button>';
    }
    return '<button class="sess' + (on ? ' on' : '') + '" data-a="sel" data-key="' + esc(x.key) + '" data-day="' + dow(x.date) + '" aria-pressed="' + on + '" style="' + (on ? 'border-color:' + c : '') + (big ? ';padding:14px' : '') + '">' + pillHtml(x.p) +
      '<span class="t"' + (big ? ' style="font-size:15px"' : '') + '>' + esc(x.g.title) + '</span><span class="m">' + esc(x.g.meta) + '</span>' + (x.moved ? '<span class="small" style="color:var(--warn)">Déplacée (prévue ' + JOURSL[num(x.s.day, 0) | 0].toLowerCase() + ')</span>' : '') +
      (done ? '<span class="done-tag">' + ICON.check + 'Faite' + (x.log.rpe ? ' · RPE ' + x.log.rpe : '') + '</span>' : enc ? '<span class="done-tag">En cours · ' + pgs.done + '/' + pgs.tot + '</span>' : '') + '</button>';
  };
  // Saisie de ce qui a été réellement fait (série de référence : la plus lourde)
  var rirOf = function (t) { var p = String(t || '').split(/[–-]/).map(function (v) { return Math.max(0, 10 - num(v)); }); if (!t) return ''; return p.length > 1 ? Math.min(p[0], p[1]) + '–' + Math.max(p[0], p[1]) : String(p[0]); };
  var cell = function (l, v, c) { return '<div class="pc"><span class="pl">' + l + '</span><span class="pv"' + (c ? ' style="color:' + c + '"' : '') + '>' + v + '</span></div>'; };
  // Échauffement progressif pour les mouvements principaux
  var warmHtml = function (it) {
    if (it.mode !== 'pct' || !it.main || !it.loadNum || it.loadNum < 30) return '';
    var w = it.loadNum, seen = {}, steps = [];
    [[0, 8], [0.4, 5], [0.6, 3], [0.8, 2]].forEach(function (z) { var l = z[0] ? Math.max(20, r25(w * z[0])) : 20; if (l >= w || seen[l]) return; seen[l] = 1; steps.push(fmtN(l) + '×' + z[1]); });
    if (String(it.load).indexOf('visé') === 0) steps.push(fmtN(r25(w * 0.9)) + '×1');
    return steps.length ? '<div class="small t2" style="margin-top:8px">Échauffement : ' + steps.join(' · ') + ' kg</div>' : '';
  };
  // Exercice déjà noté (séries saisies ou « pas fait ») : on replie échauffement et consignes
  var isDoneIt = function (x, it) { var r = ((x.log || {}).ex || {})[it.id]; return !!(r && (r.skipped || getSets(r).length)); };
  /* Exercices de même objectif : même schéma de mouvement, puis même groupe musculaire */
  var altFor = function (name) {
    var lb = libFind(name), pat = lb ? lb[4] : exPattern(name), grp = lb ? lb[3] : null, me = lb ? lb[0] : null, sc = [];
    LIB.forEach(function (l) { if (l[0] === me) return; var v = (pat && l[4] === pat ? 2 : 0) + (grp && l[3] === grp ? 1 : 0); if (v > 0) sc.push([v, l]); });
    sc.sort(function (a, b) { return b[0] - a[0]; });
    return sc.slice(0, 14).map(function (z) { return libName(z[1]); });
  };
  var swapWeeks = function (x, oid, all) {
    var out = [x.w]; if (!all || x.s.extra) return out;
    for (var w = x.w + 1; w <= progLen(x.p); w++) { var lg = (x.p.logs || {})[w + '|' + x.s.id]; if (lg && lg.ex && (lg.ex[oid] || lg.ex[oid + '~sw'])) continue; out.push(w); }
    return out;
  };
  var doSwap = function (x, it, name, all) {
    var p = x.p, oid = it.origId || it.id; p.overrides = p.overrides || {};
    swapWeeks(x, oid, all === true || (name == null && it.swapped)).forEach(function (w) {
      var k = w + '|' + x.s.id + '|' + oid, o = Object.assign({}, p.overrides[k] || {});
      if (name == null) { if (w !== x.w && !(o.swap && it.swapped && o.swap.name === it.name)) return; delete o.swap; delete p.overrides[w + '|' + x.s.id + '|' + oid + '~sw']; }
      else o.swap = { name: name, all: !!all };
      if (Object.keys(o).length) p.overrides[k] = o; else delete p.overrides[k];
    });
    persist(p);
  };
  var swapPanelHtml = function (x, it, ek, act) {
    var e0 = (x.s.exercises || []).filter(function (q) { return q.id === (it.origId || it.id); })[0], subs = (e0 && e0.subs || []).map(function (q) { return q.name; });
    var alts = subs.concat(altFor(it.origName || it.name).filter(function (n) { return subs.indexOf(n) < 0; })).filter(function (n) { return n !== it.name; });
    return '<div class="sub swp" style="margin-top:8px"><b class="small">Remplacer ' + esc(it.name) + ' par un exercice de même objectif</b>' +
      (alts.length ? '<div class="xchips">' + alts.map(function (n) { return '<button class="chip xchip" data-a="' + act + '" data-key="' + esc(ek) + '" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="row" style="flex-wrap:nowrap"><input class="in" data-swn="1" list="pl-lib3" autocomplete="off" placeholder="Ou un autre exercice…" style="flex:1;min-width:0"><button class="btn sm" data-a="' + act + '" data-key="' + esc(ek) + '" data-n="">Choisir</button></div>' +
      (x.s.extra || act !== 'sw-pick' ? '' : '<label class="row small" style="gap:8px;cursor:pointer"><input type="checkbox" data-swall="1"' + (ui.swapAll ? ' checked' : '') + ' style="width:20px;height:20px"> Aussi pour les semaines suivantes de cette séance</label>') +
      (subs.length ? '<span class="small mu">' + esc(subs.join(', ')) + ' : remplaçant prévu, charge calculée sur son 1RM.</span>' : '') +
      '<span class="small mu">Séries, reps, RPE et repos sont gardés ; la charge est à choisir. Les séries notées comptent pour le nouvel exercice, pas pour l’ancien.</span>' +
      '<div class="row"><button class="btn sm ghost" data-a="' + (act === 'sw-pick' ? 'sw-cancel' : 'run-swcancel') + '">Annuler</button></div>' + libDatalist('pl-lib3') + '</div>';
  };
  var swapBtnHtml = function (x, it, ek) {
    if (!isMuscuInst(x) || it.mode === 'libre' || isDoneIt(x, it)) return '';
    return '<button class="btn sm ghost" data-a="sw-open" data-key="' + esc(ek) + '" aria-label="Remplacer ' + esc(it.name) + '">⇄</button>';
  };
  /* Ajouter un exercice à une séance (prévue ou ajoutée) */
  var addExTo = function (x, name, raw) {
    /* Un nom tapé peut être reconnu sous son nom de bibliothèque (« Tractions » → « Traction pronation ») :
       on compare avec le nom tapé ET le nom reconnu, pour retrouver un exercice déjà là ou retiré plus tôt */
    var p = x.p, lb = libFind(name), nm = lb ? libName(lb) : name;
    var same = function (t) { var k = normTxt(t || ''); return !!k && (k === normTxt(nm) || k === normTxt(name) || (raw != null && k === normTxt(raw))); };
    var hit = x.g.items.filter(function (q) { return same(q.name); })[0];
    if (hit) return hit.id;
    if (x.s.extra) {
      var E = (p.extras || []).filter(function (z) { return z.id === x.s.id; })[0]; if (!E) return null;
      if (E.kind === 'plio') { var pf = plFind(name), zp = { id: 'xe' + uid(), ref: null, name: pf ? pf.n : name, lib: null, pl: plDef(name) }; if (x.g.items.some(function (q) { return normTxt(q.name) === normTxt(zp.name); })) return x.g.items.filter(function (q) { return normTxt(q.name) === normTxt(zp.name); })[0].id;
        p.extras = p.extras.map(function (q) { return q.id === E.id ? Object.assign({}, q, { exercises: (q.exercises || []).concat([zp]) }) : q; }); persist(p); return zp.id; }
      var own = null; (p.kind === 'muscu' ? (p.sessions || []) : []).forEach(function (s0) { (s0.exercises || []).forEach(function (e) { if (!own && same(e.name)) own = e; }); });
      var z = own ? { id: own.id, ref: own.id, name: own.name, lib: null } : { id: 'xe' + uid(), ref: null, name: nm, lib: lb ? lb[0] : null };
      p.extras = p.extras.map(function (q) { return q.id === E.id ? Object.assign({}, q, { exercises: (q.exercises || []).concat([z]) }) : q; });
      persist(p); return z.id;
    }
    p.overrides = p.overrides || {};
    /* Exercice retiré plus tôt de cette séance : on le remet (avec ce qui avait été noté) au lieu d'en créer un doublon
       qu'on masquerait aussitôt, ce qui donnait l'impression que le bouton « Ajouter » ne faisait rien */
    var gone = (x.g.removed || []).filter(function (q) { return same(q.name) || same(q.origName); })[0];
    if (gone) { unRmEx(x, gone.origId || gone.id); return gone.id; }
    var own2 = null; (p.kind === 'muscu' ? (p.sessions || []) : []).forEach(function (s0) { (s0.exercises || []).forEach(function (e) { if (!own2 && same(e.name)) own2 = e; }); });
    var k = x.w + '|' + x.s.id + '|+add', o = Object.assign({}, p.overrides[k] || {}), id = own2 ? own2.id : 'xa' + uid();
    o.adds = (o.adds || []).concat([own2 ? { id: id, ref: id, name: own2.name } : { id: id, name: nm }]); p.overrides[k] = o; persist(p); return id;
  };
  /* Retirer un exercice de la séance (lot 7 bis). Un exercice ajouté à la séance est simplement
     supprimé (comme avant) ; un exercice du plan est masqué pour cette séance uniquement. */
  var canRmEx = function (x, it) { return isMuscuInst(x) && !getSets(((x.log || {}).ex || {})[it.id]).length; };
  var rmEx = function (x, it) {
    if (it.added) { rmAddedEx(x, it); return; }
    var p = x.p, k = x.w + '|' + x.s.id + '|+rm'; p.overrides = p.overrides || {};
    var o = p.overrides[k] || {}, ids = (o.ids || []).slice(), id = it.origId || it.id; if (ids.indexOf(id) < 0) ids.push(id);
    p.overrides[k] = Object.assign({}, o, { ids: ids });
    var lg = (p.logs || {})[x.w + '|' + x.s.id]; if (lg && lg.ex && lg.ex[it.id] && lg.ex[it.id].skipped) { var em = Object.assign({}, lg.ex); delete em[it.id]; p.logs[x.w + '|' + x.s.id] = Object.assign({}, lg, { ex: em }); }
    persist(p);
  };
  var unRmEx = function (x, id) {
    var p = x.p, k = x.w + '|' + x.s.id + '|+rm', o = (p.overrides || {})[k]; if (!o) return;
    var ids = (o.ids || []).filter(function (z) { return z !== id; });
    if (ids.length) p.overrides[k] = Object.assign({}, o, { ids: ids }); else delete p.overrides[k];
    persist(p);
  };
  var removedHtml = function (x) {
    var rr = x.g.removed || []; if (!rr.length) return '';
    return '<div class="rmlist"><span class="small t2">Retiré' + (rr.length > 1 ? 's' : '') + ' de cette séance</span>' + rr.map(function (it) {
      return '<button class="btn sm ghost" data-a="ex-unrm" data-key="' + esc(x.key) + '" data-ex="' + esc(it.origId || it.id) + '" aria-label="Remettre ' + esc(it.name) + ' dans la séance">↺ ' + esc(it.name) + '</button>'; }).join('') + '</div>';
  };
  var rmAddedEx = function (x, it) {
    var p = x.p, k = x.w + '|' + x.s.id + '|+add', o = (p.overrides || {})[k]; if (!o) return;
    var l = (o.adds || []).filter(function (z) { return z.id !== it.id; });
    if (l.length) p.overrides[k] = Object.assign({}, o, { adds: l }); else delete p.overrides[k];
    delete p.overrides[x.w + '|' + x.s.id + '|' + it.id]; persist(p);
  };
  var addExHtml = function (x) {
    if (ui.addEx !== x.key) return '<button class="btn sm ghost" style="align-self:flex-start" data-a="ad-open" data-key="' + esc(x.key) + '">' + ICON.plus + 'Ajouter un exercice à cette séance</button>';
    var have = {}; x.g.items.forEach(function (q) { have[normTxt(q.name)] = 1; });
    var own = [], seen = {}; (x.p.kind === 'muscu' ? (x.p.sessions || []) : []).forEach(function (s0) { (s0.exercises || []).forEach(function (e) { var kk = normTxt(e.name); if (seen[kk] || have[kk]) return; seen[kk] = 1; own.push(e.name); }); });
    return '<div class="sub adx col" style="gap:8px"><b class="small">Ajouter un exercice à cette séance</b>' +
      '<div class="row" style="flex-wrap:nowrap"><input class="in" data-adn="1" list="pl-lib4" autocomplete="off" placeholder="ex. Face pull, gainage…" style="flex:1;min-width:0"><button class="btn sm primary" data-a="ad-do" data-key="' + esc(x.key) + '" data-n="">' + ICON.plus + 'Ajouter</button></div>' +
      (own.length ? '<span class="small mu">Ou un exercice de ton programme :</span><div class="xchips">' + own.slice(0, 12).map(function (n) { return '<button class="chip xchip" data-a="ad-do" data-key="' + esc(x.key) + '" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div>' : '') +
      '<span class="small mu">Il s’ajoute à la fin, en 3 × 10 (ou 3 × 30 s) : « Modifier » règle séries, reps et charge. Il ne concerne que cette séance.</span>' +
      '<div class="row"><button class="btn sm ghost" data-a="ad-cancel">Annuler</button></div>' + libDatalist('pl-lib4') + '</div>';
  };
  /* Note par exercice : réglage de machine, sensations… stockée avec la séance (overrides « …|note »)
     et rappelée la fois suivante */
  var noteKey = function (x, it) { return x.w + '|' + x.s.id + '|' + it.id + '|note'; };
  var noteOf = function (x, it) { var o = (x.p.overrides || {})[noteKey(x, it)]; return o && o.t ? o : null; };
  var saveNote = function (x, it, t) {
    var p = x.p, k = noteKey(x, it); t = String(t || '').trim(); p.overrides = p.overrides || {};
    if (t) p.overrides[k] = { t: t.slice(0, 400), n: it.name, d: iso(x.date) }; else delete p.overrides[k];
    persist(p);
  };
  var lastNote = function (name, before) {
    var best = null;
    state.programs.forEach(function (p) { Object.keys(p.overrides || {}).forEach(function (k) { if (!/\|note$/.test(k)) return; var o = p.overrides[k]; if (!o || !o.t || o.n !== name || !(o.d < before)) return; if (!best || o.d > best.d) best = o; }); });
    return best;
  };
  var noteHtml = function (x, it, ek) {
    var o = noteOf(x, it), prev = lastNote(it.name, iso(x.date)), ed = ui.noteEdit === ek, h = '';
    if (prev && !o) { var pd = parseISO(prev.d); h += '<div class="exnote prev small"><span>' + ICON.note + ' La dernière fois (' + pd.getDate() + ' ' + MOIS[pd.getMonth()] + ') :</span> ' + esc(prev.t) + '</div>'; }
    if (ed) return h + '<div class="sub col" style="gap:6px;margin-top:6px"><textarea class="in" id="nt-text" rows="2" maxlength="400" placeholder="Réglage de la machine, prise, sensations…">' + esc(o ? o.t : '') + '</textarea><div class="row"><button class="btn sm primary" data-a="nt-save" data-key="' + esc(ek) + '">Enregistrer</button>' + (o ? '<button class="btn sm ghost" data-a="nt-del" data-key="' + esc(ek) + '">Effacer</button>' : '') + '<button class="btn sm ghost" data-a="nt-cancel">Annuler</button></div></div>';
    if (o) h += '<div class="exnote small"><span>' + ICON.note + '</span> ' + esc(o.t) + ' <button class="btn sm ghost" data-a="nt-open" data-key="' + esc(ek) + '">Modifier</button></div>';
    return h;
  };
  /* Détail de séance compact : chaque exercice tient sur une ligne (nom, schéma, état) avec
     « Comme prévu » à portée ; un geste sur la ligne l'ouvre en entier (grille, séries, note).
     Un exercice en cours de modification, de remplacement ou de saisie reste ouvert. */
  var exOpenOf = function (x, it) { var ek = x.key + '|' + it.id; return !!((ui.exOpen || {})[ek] || ui.edit === ek || ui.swap === ek || ui.realEdit === ek || ui.noteEdit === ek); };
  var muscuItemLine = function (x, it) {
    var ek = x.key + '|' + it.id, raw = ((x.log || {}).ex || {})[it.id] || {}, ss = getSets(raw);
    var sch = it.mode === 'libre' || (it.plio && it.plio.dos === 'int') ? esc(it.scheme || '') : esc(it.sets) + ' × ' + esc(it.reps) + (it.unit === 's' ? ' s' : '') + (it.plio ? ' · ' + plInfo(it) : it.mode === 'reps' ? ' · PDC' : it.loadNum ? ' · ' + fmtN(it.loadNum) + ' kg' : '') + (it.rpeTxt ? ' · RPE ' + esc(it.rpeTxt) : '');
    /* Lot 9 : numéro, « 3 × 6 » + pastille de charge, rond à cocher à droite.
       Rond vide = « fait comme prévu » en un geste ; rond plein ou partiel = ouvre l'exercice pour corriger. */
    var nS = runNx(x, it), idx = x.g.items.indexOf(it) + 1, lgb = ['pct', 'kg', 'reps'].indexOf(it.mode) >= 0;
    sch = it.mode === 'libre' || (it.plio && it.plio.dos === 'int') ? esc(it.scheme || '') : esc(it.sets) + ' × ' + esc(it.reps) + (it.unit === 's' ? ' s' : '') + (it.side ? ' /côté' : '') + (it.loadNum && it.mode !== 'reps' ? '<span class="ldpill">' + fmtN(it.loadNum) + ' kg</span>' : it.plio ? '<span class="ldpill">' + esc(plInfo(it)) + '</span>' : it.mode === 'reps' ? '<span class="ldpill">PDC</span>' : '') + (it.rpeTxt ? '<span class="rpet">RPE ' + esc(it.rpeTxt) + '</span>' : '');
    var st = !lgb ? '' : raw.skipped ? '<button class="ckc skip" data-a="ex-tog" data-k="' + esc(ek) + '" aria-label="' + esc(it.name) + ' : pas fait. Ouvrir">✕</button>'
      : ss.length >= nS && raw.plan ? '<button class="ckc on" data-a="lg-unplan" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" aria-pressed="true" aria-label="' + esc(it.name) + ' : fait comme prévu. Toucher pour décocher">' + ICON.check + '</button>'
      : ss.length >= nS ? '<button class="ckc on" data-a="ex-tog" data-k="' + esc(ek) + '" aria-label="' + esc(it.name) + ' : ' + ss.length + ' séries notées. Ouvrir pour corriger">' + ICON.check + '</button>'
      : ss.length ? '<button class="ckc part" data-a="ex-tog" data-k="' + esc(ek) + '" aria-label="' + esc(it.name) + ' : ' + ss.length + ' séries sur ' + nS + '. Ouvrir">' + ss.length + '/' + nS + '</button>'
      : '<button class="ckc" data-a="lg-plan" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" aria-label="' + esc(it.name) + ' fait comme prévu"></button>';
    /* Réorganiser : la liste reste repliée (numéro, nom, schéma, charge), avec ↑ ↓ à droite */
    if (ui.reorder === x.key) { var nIt = x.g.items.length, mv = function (a, lab, dis) { return '<button class="btn sm ghost icon mvb" data-a="' + a + '" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" aria-label="' + lab + ' ' + esc(it.name) + '"' + (dis ? ' disabled' : '') + '>' + (a === 'mv-up' ? '↑' : '↓') + '</button>'; };
      return '<div class="ex exline reord' + ssCls(it) + '">' + (it.grp ? '' : '<span class="exnum" aria-hidden="true">' + idx + '</span>') + '<div class="exsum" style="cursor:default"><span class="n">' + ssTag(it) + skCode(it) + esc(it.name) + '</span><span class="small t2 exsch">' + sch + '</span></div>' +
        '<span class="row" style="gap:4px;flex:none">' + mv('mv-up', 'Monter', idx === 1) + mv('mv-down', 'Descendre', idx === nIt) + '</span></div>'; }
    var sw = canRmEx(x, it) && ui.reorder !== x.key ? '<button class="exswipe" data-a="ex-rm" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" tabindex="-1" aria-hidden="true">Retirer</button>' : '';
    return '<div class="ex exline' + ssCls(it) + (raw.skipped ? ' skipped' : '') + '"' + (sw ? ' data-sw="1"' : '') + '>' + (it.grp ? '' : '<span class="exnum" aria-hidden="true">' + idx + '</span>') + '<button class="exsum" data-a="ex-tog" data-k="' + esc(ek) + '" aria-expanded="false"><span class="n">' + ssTag(it) + skCode(it) + esc(it.name) + (it.edited && !x.s.extra ? ' <span class="tag">modifié</span>' : '') + (it.swapped ? ' <span class="tag">⇄</span>' : '') + '</span><span class="small t2 exsch">' + sch + '</span></button>' + st + sw + '</div>';
  };
  var muscuItemHtml = function (x, it) {
    if (!exOpenOf(x, it) || ui.reorder === x.key) return muscuItemLine(x, it);
    var c = colorOf(x.p), ek = x.key + '|' + it.id, editing = ui.edit === ek, ov = (x.p.overrides || {})[x.w + '|' + x.s.id + '|' + it.id];
    var h = '<div class="ex' + ssCls(it) + (((x.log || {}).ex || {})[it.id] && ((x.log || {}).ex || {})[it.id].skipped ? ' skipped' : '') + '"><div class="exh">' + ssTag(it) + (ui.reorder === x.key ? '<button class="btn sm ghost icon" data-a="mv-up" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" aria-label="Monter ' + esc(it.name) + '">↑</button><button class="btn sm ghost icon" data-a="mv-down" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" aria-label="Descendre ' + esc(it.name) + '">↓</button>' : '') + '<button class="exsum open" data-a="ex-tog" data-k="' + esc(ek) + '" aria-expanded="true"><span class="n">' + skCode(it) + esc(it.name) + '</span></button>' + (it.edited && !x.s.extra ? '<span class="tag">modifié</span>' : '') + (editing || ui.reorder === x.key ? '' : swapBtnHtml(x, it, ek) + '<button class="btn sm b-edit" data-a="ov-edit" data-key="' + esc(ek) + '" aria-label="Modifier ' + esc(it.name) + ' pour cette semaine">Modifier</button>') + '</div>';
    if (it.added && !isDoneIt(x, it) && !editing) h += '<div class="swtag small"><span>+ Ajouté à cette séance</span><button class="btn sm ghost" data-a="ad-rm" data-key="' + esc(ek) + '">Retirer</button></div>';
    if (it.swapped) h += '<div class="swtag small"><span>⇄ Remplace <b>' + esc(it.origName) + '</b></span>' + (isDoneIt(x, it) ? '' : '<button class="btn sm ghost" data-a="sw-undo" data-key="' + esc(ek) + '">Revenir à ' + esc(it.origName) + '</button>') + '</div>';
    if (ui.swap === ek) h += swapPanelHtml(x, it, ek, 'sw-pick');
    if (it.mode === 'libre') h += '<div class="small t2">' + esc(it.scheme) + (it.note ? ' · ' + esc(it.note) : '') + '</div>';
    else {
      var adjTxt = Math.abs(num(it.adjKg, 0)) >= 0.25 ? '<small style="color:var(--ok)">ajusté ' + (it.adjKg > 0 ? '+' : '') + fmtN(it.adjKg) + ' kg</small>' : '';
      var chg = it.plio ? '<small style="font-size:.55em">' + esc(PL_APP[it.plio.app] || '') + '</small>' : it.mode === 'reps' ? 'PDC' : (it.loadNum ? fmtN(it.loadNum) + '<small> kg</small>' + adjTxt : (String(it.load).indexOf('%') >= 0 ? esc(it.load) : '—'));
      if (it.mode === 'pct' && String(it.load).indexOf('visé') === 0) chg = fmtN(it.loadNum) + '<small> kg</small>';
      h += '<div class="pgrid">' + cell('Séries', esc(it.sets)) + (it.unit === 's' ? cell('Maintien', esc(it.reps) + '<small> s' + (it.side ? ' /côté' : '') + '</small>') : cell(it.side ? 'Reps /côté' : 'Reps', esc(it.reps))) + cell(it.mode === 'pct' && String(it.load).indexOf('visé') === 0 ? 'Charge visée' : 'Charge', chg, c) + cell('RPE', esc(it.rpeTxt || '—') + (it.rpeTxt ? '<small>' + rirOf(it.rpeTxt) + ' en réserve</small>' : '')) + '</div>' +
        (isDoneIt(x, it) ? '' : warmHtml(it)) + '<div class="exmeta">' + (it.chain ? '<span class="restbtn" style="cursor:default">Enchaîne avec ' + it.grp + (it.gi + 1) + ', sans repos</span>' : '<button class="restbtn" data-a="rest" data-r="' + esc(it.rest || '') + '" aria-label="Lancer le minuteur de repos">' + ICON.clock + 'Repos ' + esc(it.rest || '—') + (it.grp ? ' puis ' + it.grp + '1' : '') + '</button>') + (noteOf(x, it) || ui.noteEdit === x.key + '|' + it.id ? '' : '<button class="restbtn" data-a="nt-open" data-key="' + esc(x.key + '|' + it.id) + '" aria-label="Ajouter une note pour ' + esc(it.name) + '">' + ICON.note + ' Note</button>') + (it.info ? '<span class="prog">' + esc(it.info) + '</span>' : '') + '</div>' + (function () { if (isDoneIt(x, it)) return ''; var nt = it.mode === 'pct' ? (findEx(x.p, it.id) || {}).note : it.note; if (!nt) return ''; var a = String(it.info || '').toLowerCase(); var li = String(nt).split(/\s+·\s+/).filter(function (t) { t = t.trim(); return t && a.indexOf(t.toLowerCase().slice(0, 14)) < 0; }); return li.length ? '<ul class="cues" style="border-left-color:' + c + '">' + li.map(function (t) { return '<li>' + esc(t.trim()) + '</li>'; }).join('') + '</ul>' : ''; })();
    }
    if (editing) {
      var nf = function (id, l, v, ph) { return '<label class="field"><span>' + l + '</span><input class="in" id="' + id + '" type="text" inputmode="decimal" autocomplete="off" step="any" value="' + (v == null ? '' : esc(v)) + '" placeholder="' + esc(ph == null ? '' : ph) + '"></label>'; };
      /* Séance ajoutée à la main : on édite directement les valeurs (champs remplis, pas de « plan » à retrouver).
         Séance d'un programme : on change cette séance seulement, champ vide = valeur du plan. */
      var xs = !!x.s.extra, pv = function (k, cur) { return ov && ov[k] != null && ov[k] !== '' ? ov[k] : (xs ? cur : null); };
      var RESTS = ['30 s', '45 s', '60 s', '90 s', '2 min', '2 min 30', '3 min', '4 min', '5 min'], rcur = (ov && ov.rest) || '', rbase = it.rest || '2 min';
      var ropts = (xs ? [] : ['<option value=""' + (rcur ? '' : ' selected') + '>Comme le plan (' + esc(rbase) + ')</option>']).concat(RESTS.concat(RESTS.indexOf(rbase) < 0 && xs ? [rbase] : []).map(function (r) { var on = rcur ? rcur === r : xs && r === rbase; return '<option value="' + esc(r) + '"' + (on ? ' selected' : '') + '>' + esc(r) + '</option>'; })).join('');
      h += '<div class="sub" style="margin-top:8px"><b class="small">' + (xs ? 'Modifier l’exercice' : 'Changer pour cette séance uniquement') + '</b><div class="fgrid" style="grid-template-columns:repeat(4,minmax(0,1fr))">' + nf('ov-sets', 'Séries', pv('sets', it.sets), it.sets) + nf('ov-reps', it.unit === 's' ? 'Secondes' : 'Reps', pv('reps', it.reps), it.reps) + (it.mode === 'reps' || it.mode === 'libre' ? '' : nf('ov-kg', 'Charge kg', pv('kg', it.loadNum || null), it.loadNum)) + nf('ov-rpe', 'RPE', pv('rpe', it.rpePlan), it.rpePlan) + '</div>' +
        (it.chain ? '' : '<label class="field"><span>Repos entre les séries</span><select class="in" id="ov-rest">' + ropts + '</select></label>') +
        '<div class="row"><button class="btn sm primary" data-a="ov-save" data-key="' + esc(ek) + '">Enregistrer</button>' + (ov && !xs ? '<button class="btn sm ghost" data-a="ov-clear" data-key="' + esc(ek) + '">Revenir au plan</button>' : '') + '<button class="btn sm ghost" data-a="ov-cancel">Annuler</button></div>' +
        (xs ? '' : '<span class="small mu">Champ vide = valeur du plan. Pour changer toutes les semaines : Programmes → Modifier.</span>') + '</div>';
    }
    if (it.mode !== 'libre') h += noteHtml(x, it, ek);
    h += realHtml(x, it);
    if (canRmEx(x, it) && !editing && !it.added) h += '<div class="row" style="justify-content:flex-end;margin-top:6px"><button class="btn sm ghost danger-t" data-a="ex-rm" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '">Retirer de cette séance</button></div>';
    return h + '</div>';
  };
  var realHtml = function (x, it) {
    if (!isMuscuInst(x) || ['pct', 'kg', 'reps'].indexOf(it.mode) < 0) return '';
    var raw = ((x.log || {}).ex || {})[it.id] || {}, sets = getSets(raw), rk = x.key + '|' + it.id, has = sets.length > 0, isR = it.mode === 'reps';
    if (raw.skipped && ui.realEdit !== rk) return '<div class="realrow skip"><span>✕ Non réalisé</span><button class="btn sm ghost" data-a="unskip" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '">Annuler</button></div>';
    if (!has && ui.realEdit !== rk) return '<div class="realrow acts"><button class="btn sm b-ok" data-a="lg-plan" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '">' + ICON.check + 'Comme prévu</button><button class="btn sm b-log" data-a="real-edit" data-k="' + esc(rk) + '">Série par série</button><button class="btn sm b-skip" data-a="skip" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '">Pas fait</button></div>';
    if (has && ui.realEdit !== rk) {
      var uS = it.unit === 's' ? ' s' : '';
      var fs = function (z) { return (isR ? (z.reps != null ? z.reps : '?') + uS + (z.kg ? ' (+' + fmtN(num(z.kg)) + ' kg)' : '') : (num(z.kg, 0) ? fmtN(num(z.kg)) + ' kg × ' + (z.reps != null ? z.reps : '?') + uS : (z.reps != null ? z.reps : '?') + (uS || ' reps'))) + (z.rpe ? ' · RPE ' + fmtN(num(z.rpe)) : ''); };
      var same = sets.every(function (z) { return fs(z) === fs(sets[0]); });
      var sum = same ? sets.length + ' série' + (sets.length > 1 ? 's' : '') + ' : ' + fs(sets[0]) : sets.map(function (z, i) { return 'S' + (i + 1) + ' ' + fs(z); }).join(' · ');
      var out = '<div class="realrow done"><span>' + ICON.check + ' Fait : <b>' + esc(sum) + '</b></span><button class="btn sm b-log" data-a="real-edit" data-k="' + esc(rk) + '">Corriger</button></div>';
      return out + realResults(x, it, flat(raw));
    }
    var d = ui.realDraft || [];
    var rows = d.map(function (z, i) {
      var inp = function (f, ph) { return '<input class="in" type="text" inputmode="decimal" autocomplete="off" step="any" data-sd="' + i + '|' + f + '" value="' + (z[f] == null ? '' : esc(z[f])) + '" placeholder="' + esc(ph == null ? '' : ph) + '" aria-label="Série ' + (i + 1) + ' ' + f + '" style="min-height:42px;padding:0 6px;text-align:center">'; };
      var on = (ui.sdSel || 0) === i;
      return '<button class="snum' + (on ? ' on' : '') + '" data-a="sd-sel" data-i="' + i + '" aria-pressed="' + on + '" aria-label="Choisir la série ' + (i + 1) + '">S' + (i + 1) + '</button>' + inp('kg', isR ? '0' : it.loadNum) + inp('reps', it.repsPlan) + inp('rpe', it.rpePlan) + '<button class="btn sm ghost icon" data-a="set-del" data-i="' + i + '" aria-label="Retirer la série ' + (i + 1) + '" style="width:36px;min-height:36px">×</button>';
    }).join('');
    return '<div class="sub" style="margin-top:8px"><b class="small">Ce que j’ai fait, série par série</b><span class="small mu">Pré-rempli avec le prévu : change seulement ce qui diffère.</span><div class="sgrid"><span></span><span class="pl">' + (isR ? 'Lest kg' : 'Charge kg') + '</span><span class="pl">' + (it.unit === 's' ? 'Secondes' : 'Reps') + '</span><span class="pl">RPE</span><span></span>' + rows + '</div>' +
      (function () { var sel = Math.min(ui.sdSel || 0, Math.max(0, d.length - 1)), st = stepOf(findEx(x.p, it.id) || { name: it.name }, 2.5);
        return '<div class="col" style="gap:6px"><span class="small mu">' + (d.length > 1 ? 'S' + (sel + 1) + (sel < d.length - 1 ? ' et suivantes' : '') : 'Série') + ' (touche S1, S2… pour choisir)</span><div class="sdq">' +
          [['kg', -st, '−' + fmtN(st) + ' kg'], ['kg', st, '+' + fmtN(st) + ' kg'], (it.unit === 's' ? [['reps', -5, '−5 s'], ['reps', 5, '+5 s']] : [['reps', -1, '−1 rep'], ['reps', 1, '+1 rep']])].reduce(function (a, b) { return a.concat(Array.isArray(b[0]) ? b : [b]); }, []).map(function (q) { return '<button class="btn sm" data-a="sd-step" data-f="' + q[0] + '" data-d="' + q[1] + '">' + q[2] + '</button>'; }).join('') + '</div></div>'; })() +
      '<div class="row"><button class="btn sm ghost" data-a="set-add">' + ICON.plus + 'Série</button><span class="grow"></span><button class="btn sm ghost" data-a="real-close">Annuler</button><button class="btn sm primary" data-a="real-save" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '">Enregistrer</button></div></div>';
  };
  // séries réalisées : ancien format (une série) ou liste
  // 1RM estimé recalé sur le plan : faire le prévu au RPE prévu = 1RM inchangé
  var adjE1 = function (it, r) {
    var e = e1rm(r.kg, r.reps, r.rpe || it.rpePlan); if (!e) return null;
    var pe = it.loadNum && it.repsPlan && it.orm ? e1rm(it.loadNum, it.repsPlan, it.rpePlan) : null;
    return pe ? it.orm * e / pe : e;
  };
  var getSets = function (r) { if (!r) return []; if (Array.isArray(r.sets)) return r.sets; return (r.kg != null || r.reps != null) ? [{ kg: r.kg, reps: r.reps, rpe: r.rpe }] : []; };
  var flat = function (r) {
    var ss = getSets(r); if (!ss.length) return {};
    /* Série retenue : la plus lourde ; à charge égale, la plus dure (RPE le plus haut,
       puis le moins de reps). Le RPE prévu correspond à la dernière série, la plus dure :
       retenir la première, plus fraîche, ferait croire à un 1RM trop haut. Sans charge
       (poids du corps), on garde la série avec le plus de reps. */
    var best = null;
    ss.forEach(function (z) {
      if (!best) { best = z; return; }
      var kz = num(z.kg, 0), kb = num(best.kg, 0);
      if (kz > kb) best = z;
      else if (kz === kb) {
        if (kz > 0) { var rz = num(z.rpe, 0), rb = num(best.rpe, 0); if (rz > rb || (rz === rb && num(z.reps, 0) < num(best.reps, 0))) best = z; }
        else if (num(z.reps, 0) > num(best.reps, 0)) best = z;
      }
    });
    return { kg: best.kg, reps: best.reps, rpe: best.rpe, plan: r.plan, n: ss.length };
  };
  var realResults = function (x, it, r) {
    var h = '';
    if (r.plan) return '';
    var raw0 = ((x.log || {}).ex || {})[it.id] || {};
    var ign = '<button class="btn sm ghost" data-a="noadj" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '">' + (raw0.noAdj ? 'En tenir compte' : 'Ne pas en tenir compte') + '</button>';
    if (it.mode === 'pct' && it.main && r.kg && r.reps) {
      var exo = findEx(x.p, it.id), now = tmTrace(x.p, exo, x.w).f, nxt = tmTrace(x.p, exo, x.w + 1).f, o0 = num(exo.orm), hp = horsPlan(muscuSpec(x.p, x.w), x.s);
      if (raw0.noAdj) h += '<div class="lgres"><span>Séance ignorée pour l’ajustement.</span>' + ign + '</div>';
      else if (o0 && hp && !(num(r.rpe) >= 7)) h += '<div class="lgres"><span>Pour que cette séance recale ton 1RM, note le RPE de ta meilleure série (7 ou plus : en dessous, l’estimation n’est pas fiable).</span></div>';
      else if (o0) { var dp = (nxt / now - 1) * 100;
        h += '<div class="lgres"><span>' + (Math.abs(dp) < 0.3 ? (hp ? 'Comparée à ta semaine de travail la plus proche : ton 1RM de travail ne change pas.' : 'Conforme au plan : la suite ne change pas.') : '1RM de travail ' + kg(Math.round(o0 * now * 2) / 2) + ' → <b>' + kg(Math.round(o0 * nxt * 2) / 2) + '</b> (' + (dp > 0 ? '+' : '') + fmtN(dp) + ' %) : les charges des semaines suivantes s’ajustent.') + '</span>' + (Math.abs(dp) >= 0.3 ? ign : '') + '</div>'; }
    }
    if (it.mode === 'kg' && r.kg) {
      var exk = findEx(x.p, it.id);
      if (raw0.noAdj) h += '<div class="lgres"><span>Séance ignorée pour l’ajustement.</span>' + ign + '</div>';
      else if (it.loadNum == null || Math.abs(num(r.kg) - it.loadNum) >= 0.5) h += '<div class="lgres"><span>' + (it.loadNum ? 'Prévu ' + kg(it.loadNum) + ', fait ' + kg(num(r.kg)) : 'Fait ' + kg(num(r.kg))) + ' : la suite repart de ta charge réelle.</span>' + ign + '</div>';
    }
    var uw = it.unit === 's' ? ' s' : ' reps';
    if (it.testMax && r.reps) h += '<div class="lgres"><span>Test : <b>' + num(r.reps) + (it.unit === 's' ? ' s tenues' : ' reps unbroken') + '</b>.</span></div>';
    else if (it.mode === 'reps' && r.reps && it.repsPlan && num(r.reps) > it.repsPlan) h += '<div class="lgres"><span>' + num(r.reps) + uw + ' faites pour ' + it.repsPlan + uw + ' prévues</span><button class="btn sm" data-a="reps-set" data-key="' + esc(x.key) + '" data-ex="' + esc(it.id) + '" data-v="' + num(r.reps) + '">Repartir de ' + num(r.reps) + uw + '</button></div>';
    return h;
  };
  // Historique d'un exercice (par nom) dans un programme muscu
  var exHistory = function (p, name) {
    var out = [], L = progLen(p);
    for (var w = 1; w <= L; w++) sessList(p).concat(extrasIn(p, w)).forEach(function (s) {
      var lg = (p.logs || {})[w + '|' + s.id]; if (!lg || !lg.ex) return;
      (s.exercises || []).forEach(function (ex0) {
        var ex = s.extra ? (ex0.ref ? findEx(p, ex0.ref) : null) : ex0; if (!ex) return;
        if (ex.name !== name) return; var r = flat(lg.ex[ex.id]); if (r.kg == null && r.reps == null) return;
        var g = gen(p, s, w), it = g ? g.items.filter(function (z) { return z.id === ex.id; })[0] : null;
        var date = s.extra ? parseISO(s.date) : addDays(progStart(p), (w - 1) * 7 + effDay(p, s, w));
        out.push({ w: w, date: date, mode: ex.mode, plan: it ? it.load : '', planScheme: it ? it.scheme : '', planNum: it ? it.loadNum : null, kg: r.kg, reps: r.reps, rpe: r.rpe, e1: ex.mode === 'pct' ? (it ? adjE1(it, r) : e1rm(r.kg, r.reps, r.rpe || 8)) : null, ex: ex });
      });
      /* exercices remplacés (« ~sw ») et exercices libres des séances ajoutées */
      if ((p.overrides || {})[w + '|' + s.id + '|+add'] || Object.keys(lg.ex).some(function (k0) { return /~sw$/.test(k0) || /^xa/.test(k0) || (s.extra && !findEx(p, k0)); })) {
        var g2 = gen(p, s, w), d2 = s.extra ? parseISO(s.date) : addDays(progStart(p), (w - 1) * 7 + effDay(p, s, w));
        (g2 ? g2.items : []).forEach(function (it2) {
          if (it2.name !== name || !(it2.swapped || it2.added || (s.extra && !findEx(p, it2.id)))) return;
          if (it2.added && findEx(p, it2.id) && (s.exercises || []).some(function (e0) { return e0.id === it2.id; })) return;
          var r2 = flat(lg.ex[it2.id]); if (r2.kg == null && r2.reps == null) return;
          out.push({ w: w, date: d2, mode: it2.mode, plan: it2.load, planScheme: it2.scheme, planNum: it2.loadNum, kg: r2.kg, reps: r2.reps, rpe: r2.rpe, e1: null, ex: { id: it2.id, name: it2.name, mode: it2.mode } });
        });
      }
    });
    return out;
  };
  var moveHtml = function (x) {
    var cur = effDay(x.p, x.s, x.w), base = num(x.s.day, 0) | 0;
    if (ui.moveOpen !== x.key) return '<div class="row" style="gap:8px"><button class="btn sm ghost" data-a="move-open" data-key="' + esc(x.key) + '">' + ICON.week + 'Déplacer cette séance</button>' + (cur !== base ? '<span class="small" style="color:var(--warn)">Déplacée (prévue le ' + JOURSL[base].toLowerCase() + ')</span>' : '') + '</div>';
    return '<div class="col" style="gap:6px"><span class="small mu">Jour de cette séance (semaine ' + x.w + ' uniquement)' + (cur !== base ? ' · prévue initialement le ' + JOURSL[base].toLowerCase() : '') + '</span><div class="row" role="group" aria-label="Déplacer la séance" style="gap:4px;flex-wrap:nowrap">' +
      JOURS.map(function (j, i) { var on = i === cur; return '<button class="btn sm" data-a="move" data-key="' + esc(x.key) + '" data-day="' + i + '" aria-pressed="' + on + '" aria-label="Déplacer au ' + JOURSL[i].toLowerCase() + '" style="flex:1 1 0;min-width:0;padding:0;min-height:44px;' + (on ? 'background:var(--tx);color:var(--bg);border-color:var(--tx)' : (i === base ? 'border-color:var(--bd2)' : '')) + '">' + j.slice(0, 2) + '</button>'; }).join('') +
      '</div><span class="small mu">Pour changer le jour sur tout le cycle : Programmes → Modifier.</span></div>';
  };
  var copyHtml = function (x) {
    if (ui.copyOpen !== x.key) return '<div class="row" style="gap:8px"><button class="btn sm ghost" data-a="cp-open" data-key="' + esc(x.key) + '">⧉ Copier vers un autre jour</button></div>';
    var d0 = iso(x.date), base = iso(T0) > d0 ? iso(T0) : d0, tom = iso(addDays(parseISO(base), 1)), nw = iso(addDays(x.date, 7));
    return '<div class="col sub" style="gap:8px"><b class="small">Copier « ' + esc(String(x.g.title).split(' — ')[0]) + ' » vers…</b>' +
      '<div class="row" style="gap:6px"><button class="btn sm" data-a="cp-do" data-key="' + esc(x.key) + '" data-d="' + tom + '">' + (tom === iso(addDays(T0, 1)) ? 'Demain' : dLabel(parseISO(tom))) + '</button><button class="btn sm" data-a="cp-do" data-key="' + esc(x.key) + '" data-d="' + nw + '">Même jour, semaine suivante</button></div>' +
      '<div class="row" style="flex-wrap:nowrap"><input class="in" type="date" id="cp-date" value="' + tom + '" style="flex:1;min-width:0"><button class="btn sm primary" data-a="cp-do" data-key="' + esc(x.key) + '" data-d="">Copier</button></div>' +
      '<span class="small mu">La copie devient une séance « à réaliser » ce jour-là : même contenu, à lancer en mode séance le jour J. L’originale ne bouge pas.</span>' +
      '<div class="row"><button class="btn sm ghost" data-a="cp-cancel">Annuler</button></div></div>';
  };
  var copyInst = function (x, d) {
    var p = x.p, g = x.g, fd = parseISO(d); if (!fd) return null;
    var kind = isMuscuInst(x) ? 'muscu' : x.s.extra ? x.s.kind : (p.kind === 'course' ? 'course' : 'autre');
    var XE = { id: 'x' + uid(), extra: true, kind: kind, date: d, day: dow(fd), name: String(g.title || '').trim(), dur: num(g.dur, 0) || null, rpe: null, km: kind === 'course' ? (num(g.km, 0) || null) : null, note: x.s.extra ? (x.s.note || '') : '', exercises: [], todo: 1 };
    var ovNew = [];
    if (kind === 'muscu') g.items.forEach(function (it) {
      if (it.mode === 'libre') return;
      var isRef = !it.swapped && !!findEx(p, it.id), z = isRef ? { id: it.id, ref: it.id, name: it.name, lib: null } : { id: 'xe' + uid(), ref: null, name: it.name, lib: (libFind(it.name) || [])[0] || null };
      if (XE.exercises.some(function (q) { return q.id === z.id; })) return;
      XE.exercises.push(z);
      if (!isRef || it.edited) { var o = {}; if (typeof it.sets === 'number') o.sets = it.sets; if (isFinite(num(it.reps, NaN))) o.reps = num(it.reps); if (it.loadNum) o.kg = it.loadNum; if (it.rpePlan) o.rpe = it.rpePlan; if (Object.keys(o).length) ovNew.push([z.id, o]); }
    });
    p.extras = (p.extras || []).concat([XE]);
    var nw = extraW(p, XE);
    if (ovNew.length) { p.overrides = p.overrides || {}; ovNew.forEach(function (q) { p.overrides[nw + '|' + XE.id + '|' + q[0]] = q[1]; }); }
    persist(p);
    return p.id + '|' + nw + '|' + XE.id;
  };
  /* Séances « à réaliser » dont la date est passée sans qu'elles soient faites */
  var overdueList = function (days) {
    var lim = iso(addDays(T0, -(days || 14))), td = iso(T0), out = [];
    state.programs.forEach(function (p) { (p.extras || []).forEach(function (e) {
      if (!e || !e.todo || !(e.date < td) || e.date < lim) return; var w = extraW(p, e), lg = (p.logs || {})[w + '|' + e.id];
      if (lg && lg.done) return; out.push({ key: p.id + '|' + w + '|' + e.id, date: e.date, title: e.name || 'Séance', color: colorOf(p) }); }); });
    return out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  };
  var moveExtra = function (key, d) {
    var x = findInst(key), fd = parseISO(d); if (!x || !x.s.extra || !fd) return null;
    var p = x.p, ow = x.w, E = (p.extras || []).filter(function (z) { return z.id === x.s.id; })[0]; if (!E) return null;
    var E2 = Object.assign({}, E, { date: d, day: dow(fd) }), nw = extraW(p, E2);
    p.extras = p.extras.map(function (z) { return z.id === E.id ? E2 : z; });
    if (nw !== ow) {
      var pre = ow + '|' + E.id;
      if (p.logs && p.logs[pre]) { p.logs[nw + '|' + E.id] = p.logs[pre]; delete p.logs[pre]; }
      Object.keys(p.overrides || {}).forEach(function (k) { if (k.indexOf(pre + '|') === 0) { p.overrides[nw + '|' + E.id + k.slice(pre.length)] = p.overrides[k]; delete p.overrides[k]; } });
      if (p.orders && p.orders[pre]) { p.orders[nw + '|' + E.id] = p.orders[pre]; delete p.orders[pre]; }
    }
    persist(p); return p.id + '|' + nw + '|' + E.id;
  };
  var dropExtra = function (key) {
    var x = findInst(key); if (!x || !x.s.extra) return;
    var p = x.p, id = x.s.id; p.extras = (p.extras || []).filter(function (z) { return z.id !== id; });
    if (p.logs) delete p.logs[x.w + '|' + id];
    Object.keys(p.overrides || {}).forEach(function (k) { if (k.indexOf(x.w + '|' + id + '|') === 0) delete p.overrides[k]; });
    persist(p);
  };
  var extraBarHtml = function (x) {
    var conf = ui.confirm === 'xdel:' + x.key;
    if (x.s.todo && !(x.log && x.log.done)) return '<div class="xbar"><span class="small t2">' + (iso(x.date) < iso(T0) ? '<b style="color:var(--warn)">Prévue le ' + esc(dLabel(x.date)) + ', pas encore faite.</b> Reporte-la à aujourd’hui ou supprime-la.' : 'Séance à réaliser, préparée à l’avance : lance-la le jour J (mode séance) ou note-la comme une séance prévue.') + '</span>' +
      (iso(x.date) < iso(T0) && !conf ? '<span class="row"><button class="btn sm primary" data-a="x-today" data-key="' + esc(x.key) + '">Reporter à aujourd’hui</button></span>' : '') +
      (conf ? '<span class="row"><b class="small">Supprimer cette séance ?</b><button class="btn sm b-skip" data-a="x-del-yes" data-key="' + esc(x.key) + '">Supprimer</button><button class="btn sm ghost" data-a="del-no">Annuler</button></span>'
        : '<span class="row"><button class="btn sm b-edit" data-a="x-edit" data-key="' + esc(x.key) + '">Modifier</button><button class="btn sm b-skip" data-a="x-del" data-key="' + esc(x.key) + '">Supprimer</button></span>') + '</div>';
    return '<div class="xbar"><span class="small t2">Séance ajoutée à la main : elle compte dans la charge de la semaine' + (x.s.kind === 'autre' ? '' : x.s.kind === 'course' ? ' et le volume de course' : ', le tonnage et l’ajustement des charges (exercices de ton programme)') + '.</span>' +
      (conf ? '<span class="row"><b class="small">Supprimer cette séance et ses saisies ?</b><button class="btn sm b-skip" data-a="x-del-yes" data-key="' + esc(x.key) + '">Supprimer</button><button class="btn sm ghost" data-a="del-no">Annuler</button></span>'
        : '<span class="row"><button class="btn sm b-edit" data-a="x-edit" data-key="' + esc(x.key) + '">Modifier</button><button class="btn sm b-skip" data-a="x-del" data-key="' + esc(x.key) + '">Supprimer</button></span>') + '</div>';
  };
  var xfPrograms = function (kind, date) {
    var d = parseISO(date) || T0; if (kind === 'autre') kind = 'fixe';
    return state.programs.slice().sort(function (a, b) { var sa = (a.kind === kind ? 2 : 0) + (weekOf(a, d) ? 1 : 0), sb = (b.kind === kind ? 2 : 0) + (weekOf(b, d) ? 1 : 0); return sb - sa; });
  };
  /* Séances hors programme : rangées dans un programme technique « Hors programme » (activité fixe sans séance récurrente),
     créé à la première séance ajoutée sans programme. Il n'apparaît pas dans la liste des programmes. */
  var horsProg = function (create) {
    var h = state.programs.filter(function (q) { return q.hors; })[0]; if (h || !create) return h || null;
    h = { id: uid(), kind: 'fixe', hors: 1, name: 'Hors programme', start: iso(mondayOf(T0)), color: '#9FB4C7', weeks: 1, fixed: [], logs: {}, overrides: {}, createdAt: Date.now() };
    state.programs.push(h); persist(h); return h;
  };
  /* Programme proposé par défaut : un programme du même type, sinon « hors programme » */
  var xfDef = function (kind, date) { var k = kind === 'autre' ? 'fixe' : kind, m = xfPrograms(kind, date).filter(function (q) { return q.kind === k && !q.hors; })[0]; return m ? m.id : '__hors'; };
  var xfTodo = function (f) { return f.todo != null ? !!f.todo : String(f.date) > iso(T0); };
  var extraFormHtml = function () {
    var f = ui.xf, progs = xfPrograms(f.kind, f.date).filter(function (q) { return !q.hors; });
    if (f.pid !== '__hors' && (!progById(f.pid) || progById(f.pid).hors)) f.pid = xfDef(f.kind, f.date);
    var p = f.pid === '__hors' ? null : progById(f.pid), isM = f.kind === 'muscu';
    var seg = [['muscu', 'Muscu'], ['course', 'Course'], ['autre', 'Autre']].map(function (k) { var on = f.kind === k[0]; return '<button class="btn sm" data-a="xf-kind" data-k="' + k[0] + '" aria-pressed="' + on + '" style="flex:1;min-height:42px;' + (on ? 'background:var(--tx);color:var(--bg);border-color:var(--tx)' : '') + '">' + k[1] + '</button>'; }).join('');
    var popt = progs.map(function (q) { return '<option value="' + esc(q.id) + '"' + (q.id === f.pid ? ' selected' : '') + '>' + esc((q.name || '').trim() && (q.name || '').trim().toLowerCase() !== KIND[q.kind].label.toLowerCase() ? (q.name || '').trim() + ' · ' + KIND[q.kind].label : KIND[q.kind].label) + '</option>'; }).join('') +
      '<option value="__hors"' + (f.pid === '__hors' ? ' selected' : '') + '>Aucun · hors programme</option>';
    var RPEC = ['#3E7F73', '#4E9A7F', '#62AD84', '#86B86F', '#B5BE5E', '#D9B44F', '#E79A45', '#EC7D43', '#E8603F', '#C83A31'], rv = num(f.rpe, 0) | 0;
    var rpe = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { var on = rv === n, fill = rv && n <= rv; return '<button data-a="xf-rpe" data-n="' + n + '" aria-pressed="' + on + '" aria-label="RPE ' + n + '" class="' + (on ? 'on' : '') + '" style="background:' + (fill ? RPEC[n - 1] : tint(RPEC[n - 1], 0.22)) + '"><span>' + n + '</span></button>'; }).join('');
    var exh = '';
    if (isM) {
      var seen = {}, own = [];
      (p && p.kind === 'muscu' ? (p.sessions || []) : []).forEach(function (s) { (s.exercises || []).forEach(function (e) { if (seen[e.name]) return; seen[e.name] = 1; own.push(e); }); });
      var chips = own.map(function (e) { var on = f.ex.some(function (z) { return z.ref === e.id; }); return '<button class="chip xchip" data-a="xf-ex" data-ref="' + esc(e.id) + '" aria-pressed="' + on + '" style="' + (on ? 'border-color:' + colorOf(p) + ';color:var(--tx);background:' + tint(colorOf(p), 0.16) : '') + '">' + (on ? ICON.check : '') + esc(e.name) + '</button>'; }).join('');
      var free = f.ex.map(function (z, i) { return z.ref ? '' : '<span class="chip xchip" style="color:var(--tx)">' + esc(z.name) + '<button class="xrm" data-a="xf-rm" data-i="' + i + '" aria-label="Retirer ' + esc(z.name) + '">×</button></span>'; }).join('');
      exh = '<div class="col" style="gap:8px"><b class="small">' + (xfTodo(f) ? 'Exercices prévus' : 'Exercices réalisés') + '</b>' + (!p ? '<span class="small mu">Séance hors programme : choisis ou tape tes exercices, ils comptent dans tes records et tes courbes.</span>' : '') + (own.length ? '<span class="small mu">Touche ceux de ton programme : ils comptent dans l’ajustement des 1RM et des charges.</span><div class="xchips">' + chips + '</div>' : '') +
        (free ? '<div class="xchips">' + free + '</div>' : '') +
        '<div class="row" style="flex-wrap:nowrap"><input class="in" data-xf="newEx" list="pl-lib2" autocomplete="off" placeholder="Autre exercice (ex. Hip thrust)" value="' + esc(f.newEx || '') + '" style="flex:1;min-width:0"><button class="btn sm" data-a="xf-add">' + ICON.plus + 'Ajouter</button></div>' +
        '<span class="small mu">' + (xfTodo(f) ? 'Le jour J, lance-la en mode séance : séries, reps et charges s’ajustent exercice par exercice (bouton Modifier).' : 'Après l’enregistrement, note tes séries (charge, reps, RPE) sous chaque exercice, comme pour une séance prévue.') + '</span></div>';
    }
    var todo = xfTodo(f);
    return libDatalist('pl-lib2') + '<div class="card col" id="xform" style="gap:12px"><div class="row between"><h2>' + (f.id ? 'Modifier la séance' : 'Ajouter une séance') + '</h2><button class="btn sm ghost icon" data-a="xf-cancel" aria-label="Fermer">×</button></div>' +
      '<div class="row" role="group" aria-label="Statut de la séance" style="flex-wrap:nowrap"><button class="btn sm" style="flex:1' + (!todo ? ';background:var(--tx);color:var(--bg);border-color:var(--tx)' : '') + '" data-a="xf-todo" data-v="0" aria-pressed="' + !todo + '">Déjà faite</button><button class="btn sm" style="flex:1' + (todo ? ';background:var(--tx);color:var(--bg);border-color:var(--tx)' : '') + '" data-a="xf-todo" data-v="1" aria-pressed="' + todo + '">À réaliser</button></div>' +
      '<div class="row" role="group" aria-label="Type de séance" style="flex-wrap:nowrap">' + seg + '</div>' +
      '<div class="fgrid w2"><label class="field"><span>Date</span><input class="in" type="date" data-xf="date" value="' + esc(f.date) + '"></label><label class="field"><span>Programme</span><select class="in" data-xf="pid">' + popt + '</select></label></div>' +
      '<label class="field"><span>Nom</span><input class="in" data-xf="name" value="' + esc(f.name || '') + '" placeholder="' + (isM ? 'ex. Muscu haut du corps' : (f.kind === 'course' ? 'ex. Footing en forêt' : 'ex. Vélo, natation, mobilité')) + '"></label>' +
      '<div class="fgrid w2"><label class="field"><span>Durée (min)</span><input class="in" type="number" inputmode="numeric" data-xf="dur" value="' + esc(f.dur == null ? '' : f.dur) + '" placeholder="' + (isM ? '60' : '30') + '"></label>' + (f.kind !== 'course' ? '' : '<label class="field"><span>Distance (km, facultatif)</span><input class="in" type="text" inputmode="decimal" autocomplete="off" step="any" data-xf="km" value="' + esc(f.km == null ? '' : f.km) + '"></label>') + '</div>' +
      (todo ? '<span class="small mu">Elle apparaîtra ce jour-là comme une séance prévue : tu pourras la lancer en mode séance et ajuster séries et charges exercice par exercice.</span>' : '<div class="col" style="gap:6px"><div class="row between"><span class="small mu">RPE de la séance</span><b class="small">' + (rv ? 'RPE ' + rv : 'Touche l’échelle') + '</b></div><div class="rpe" role="group" aria-label="RPE de la séance">' + rpe + '</div></div>') +
      exh +
      '<label class="field"><span>Note</span><textarea class="in" data-xf="note" rows="2">' + esc(f.note || '') + '</textarea></label>' +
      '<div class="row"><button class="btn primary" data-a="xf-save">' + (f.id ? 'Enregistrer' : todo ? 'Planifier la séance' : 'Ajouter la séance') + '</button><button class="btn ghost" data-a="xf-cancel">Annuler</button></div></div>';
  };
  // Fatigue croisée : un CrossFit la veille ou le jour même sur les mêmes familles de mouvements
  var crossAlert = function (x) {
    if (!isMuscuInst(x) || (x.log && x.log.done)) return '';
    var pats = {}, names = {};
    x.g.items.forEach(function (it) { var pt = exPattern(it.name); if (pt && (it.mode === 'pct' || it.mode === 'kg' || it.mode === 'reps')) { pats[pt] = 1; (names[pt] = names[pt] || []).push(it.name); } });
    var hits = [];
    [[-1, 'Hier'], [0, 'Aujourd’hui']].forEach(function (dd) {
      cfOn(addDays(x.date, dd[0])).forEach(function (c) {
        var ov = Object.keys(c.pats || {}).filter(function (pt) { return pats[pt] && c.pats[pt] >= 3; });
        if (ov.length) hits.push(dd[1] + ' au CrossFit' + (c.name ? ' (' + c.name + ')' : '') + ' : ' + ov.map(function (pt) { return PAT_L[pt]; }).join(', ') + '. Aujourd’hui : ' + ov.map(function (pt) { return names[pt].join(', '); }).join(', '));
      });
    });
    if (!hits.length) return '';
    return '<div class="advice warn">' + esc(hits.join(' · ')) + '. Ces muscles ont déjà travaillé : garde le RPE prévu, pas de record aujourd’hui, et note un RPE honnête (l’ajustement en tiendra compte).</div>';
  };
  /* ---------- Course à pied : mesures de la sortie (log.dur, km, fcm, fcx, dplus) ----------
     Durée (min) et distance (km) donnent l'allure ; FC moyenne et max en bpm ; dénivelé positif en m.
     Tout est facultatif ; noter une mesure marque la séance comme faite (comme le RPE). */
  var RUNF = { dur: [1, 1440, 'Durée', 'min'], km: [0.1, 500, 'Distance', 'km'], fcm: [30, 230, 'FC moyenne', 'bpm'], fcx: [30, 240, 'FC max', 'bpm'], dplus: [0, 20000, 'Dénivelé +', 'm'] };
  var isRunInst = function (x) { return !!x && (x.s.extra ? x.s.kind : x.p.kind) === 'course'; };
  var runMeas = function (x) { var lg = x.log || {}, km = num(lg.km, 0) || (x.s.extra && x.log && x.log.done ? num(x.s.km, 0) : 0), dur = num(lg.dur, 0) || (x.s.extra && x.log && x.log.done ? num(x.s.dur, 0) : 0);
    return { dur: dur || null, km: km || null, fcm: num(lg.fcm, 0) || null, fcx: num(lg.fcx, 0) || null, dplus: lg.dplus != null && lg.dplus !== '' ? num(lg.dplus, 0) : null, pace: km && dur ? dur / km : null }; };
  var runMeasHtml = function (x) {
    if (!isRunInst(x)) return '';
    var lg = x.log || {}, m = runMeas(x), ph = { dur: Math.round(num(x.g.dur, 0)) || '', km: x.s.extra ? (num(x.s.km, 0) || '') : '', fcm: '', fcx: '', dplus: '' };
    var f = function (k, mode) { var d = RUNF[k], v = lg[k] != null ? lg[k] : '';
      return '<label class="field"><span>' + d[2] + ' (' + d[3] + ')</span><input class="in" type="text" inputmode="' + mode + '" data-rlg="' + esc(x.key) + '|' + k + '" value="' + esc(v === '' ? '' : String(v).replace('.', ',')) + '" placeholder="' + esc(String(ph[k]).replace('.', ',')) + '" aria-label="' + d[2] + ' en ' + d[3] + '"></label>'; };
    return '<div class="col" style="gap:8px"><div class="row between"><span class="small mu">Mesures de la sortie</span>' + (m.pace ? '<b class="small">Allure ' + fmtPace(m.pace) + '</b>' : '') + '</div>' +
      '<div class="fgrid w2">' + f('dur', 'numeric') + f('km', 'decimal') + f('fcm', 'numeric') + f('fcx', 'numeric') + '</div><div class="fgrid w2">' + f('dplus', 'numeric') + '</div>' +
      '<span class="small mu">Les courbes sont dans Progrès › Explorer › Course à pied.</span></div>';
  };
  /* Toutes les sorties notées, pour les courbes (index.html) */
  var runLogList = function () {
    var out = [];
    visible().forEach(function (p) { Object.keys(p.logs || {}).forEach(function (k) {
      var x = findInst(p.id + '|' + k); if (!x || !isRunInst(x) || !(x.log && x.log.done)) return;
      var m = runMeas(x); out.push({ key: x.key, date: iso(x.date), title: String(x.g.title || '').split(' — ')[0], prog: p.name, color: colorOf(p), dur: m.dur, km: m.km, pace: m.pace, fcm: m.fcm, fcx: m.fcx, dplus: m.dplus, rpe: num(x.log.rpe, 0) || null });
    }); });
    /* Courses officielles notées : comptent comme des sorties (graphiques, volume, charge) */
    events().forEach(function (ev) { var r = evRes(ev); if (ev.type !== 'run' || !r || !(r.secs > 0)) return; var km = num(r.km, 0) || num(ev.km, 0) || null;
      out.push({ key: 'ev|' + ev.id, date: ev.date, title: ev.name || 'Course', prog: 'Compétition', color: '#E0B000', race: true, dur: Math.round(r.secs / 60), km: km, pace: km ? r.secs / 60 / km : null, fcm: num(r.fc, 0) || null, fcx: null, dplus: null, rpe: num(r.rpe, 0) || null }); });
    return out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  };
  /* Charge d'une course officielle notée (durée × RPE) */
  var evUA = function (ev) { var r = evRes(ev); if (!r || ev.type !== 'run' || !(r.secs > 0)) return 0; return Math.round(r.secs / 60 * (num(r.rpe, 0) || 9)); };
  var painHtml = function (x) {
    var pa = painApi(); if (!pa || !pa.zones) return '';
    var zs = pa.zones() || []; if (!zs.length) return '';
    var d = iso(x.date);
    return '<div class="col" style="gap:8px">' + zs.map(function (z) {
      var cur = pa.get(d, z.id, 'seance');
      return '<div class="col" style="gap:6px"><div class="row between"><span class="small mu">Douleur ' + esc(z.l.toLowerCase()) + ' pendant ou après</span><b class="small">' + (cur == null ? '—' : cur + '/10') + '</b></div><div class="pains" role="group" aria-label="Douleur ' + esc(z.l) + ' de 0 à 10">' +
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { var on = cur === n; return '<button data-a="pain" data-z="' + esc(z.id) + '" data-d="' + d + '" data-n="' + n + '" aria-pressed="' + on + '" class="' + (on ? 'on' : '') + '" style="--h:' + Math.round(140 - n * 14) + '">' + n + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
  };
  // Noter une séance prévue plus tard qu'aujourd'hui : demandé une fois par séance
  var futureOk = function (key) {
    var x = findInst(key); if (!x || x.date <= T0 || (x.log && x.log.done)) return true;
    ui.futOk = ui.futOk || {}; if (ui.futOk[key]) return true;
    if (!window.confirm('Cette séance est prévue le ' + dLabel(x.date).toLowerCase() + ', plus tard qu’aujourd’hui. La noter quand même ?')) return false;
    ui.futOk[key] = 1; return true;
  };
  // Bilan d'une séance terminée : volume, comparaison avec la même séance la semaine d'avant, 1RM qui ont bougé
  var sessTon = function (x) {
    var lg = x.log || {}, ton = 0, nsets = 0, nex = 0, skip = 0, mu = isMuscuInst(x);
    if (!mu) return null;
    x.g.items.forEach(function (it) { var r = (lg.ex || {})[it.id]; if (r && r.skipped) { skip++; return; } var ss = getSets(r); if (!ss.length) return; nex++; nsets += ss.length; if (it.unit !== 's') ss.forEach(function (z) { ton += num(z.kg, 0) * num(z.reps, 0); }); });
    return { ton: ton, sets: nsets, ex: nex, skip: skip, total: x.g.items.length };
  };
  var fxTwinHtml = function (x) {
    if (x.s.extra || x.p.kind !== 'fixe' || (x.s.exercises || []).length) return '';
    var tw = fxTwin(x.p, x.s), jl = function (f) { return JOURSL[num(f.day, 0) | 0].toLowerCase(); };
    if (tw) return '<div class="advice">Cette séance est encore en texte libre : pas de séries à noter ni de mode séance. La séance « ' + esc(tw.name) + ' » du ' + jl(tw) + ' a, elle, des exercices structurés.' +
      '<button class="btn sm primary" style="margin-top:8px" data-a="fx-twin" data-key="' + esc(x.key) + '">Reprendre ses exercices (toutes les semaines)</button></div>';
    return String(x.s.detail || '').trim() ? '<div class="advice">Séance en texte libre : pour noter séries, reps, charge et RPE (et lancer le mode séance), convertis-la en exercices dans Programmes › Modifier.<button class="btn sm ghost" style="margin-top:8px" data-a="edit" data-id="' + esc(x.p.id) + '">Modifier le programme</button></div>' : '';
  };
  var summaryHtml = function (x, under) {
    var lg = x.log || {}; if (!lg.done || !isMuscuInst(x)) return '';
    var t = sessTon(x); if (!t) return '';
    var prev = null;
    if (!x.s.extra && x.w > 1) { var pk = x.p.id + '|' + (x.w - 1) + '|' + x.s.id, px = findInst(pk); if (px && px.log && px.log.done) prev = sessTon(px); }
    var moved = [];
    x.g.items.forEach(function (it) { if (it.mode !== 'pct' || !it.main) return; var ex = findEx(x.p, it.id); if (!ex || !num(ex.orm, 0)) return; var a = tmTrace(x.p, ex, x.w).f, b2 = tmTrace(x.p, ex, x.w + 1).f; if (Math.abs(b2 / a - 1) >= 0.003) moved.push(it.name + ' ' + kg(Math.round(num(ex.orm) * a * 2) / 2) + ' → ' + kg(Math.round(num(ex.orm) * b2 * 2) / 2)); });
    var dv = prev && prev.ton > 0 ? Math.round((t.ton / prev.ton - 1) * 100) : null;
    var cells = [['Exercices', t.ex + '/' + t.total], ['Séries', String(t.sets)], ['Volume', t.ton ? fmtN(Math.round(t.ton / 10) / 100) + ' t' : '—'], ['RPE', lg.rpe ? String(lg.rpe) : '—']];
    return '<div class="sumcard"><div class="row between"><b>' + (under ? 'Détail' : 'Séance terminée') + '</b>' + (dv != null ? '<span class="small" style="font-weight:700;color:' + (dv >= 0 ? 'var(--pl-okt,var(--ok))' : 'var(--warn)') + '">' + (dv >= 0 ? '+' : '') + dv + ' % de volume vs semaine ' + (x.w - 1) + '</span>' : '') + '</div>' +
      '<div class="sumgrid">' + cells.map(function (c) { return '<div><span class="l">' + c[0] + '</span><span class="v">' + esc(c[1]) + '</span></div>'; }).join('') + '</div>' +
      (moved.length ? '<span class="small" style="color:var(--t2)">1RM de travail : ' + esc(moved.join(' · ')) + '</span>' : '') +
      (t.skip ? '<span class="small mu">' + t.skip + ' exercice' + (t.skip > 1 ? 's' : '') + ' non fait' + (t.skip > 1 ? 's' : '') + '.</span>' : '') +
      (t.ex + t.skip < t.total ? '<span class="small mu">' + (t.total - t.ex - t.skip) + ' exercice(s) sans séries notées : ils ne comptent ni dans le volume ni dans l’ajustement des charges.</span>' : '') + '</div>';
  };
  // ---------- Mode séance : plein écran, exercice par exercice ----------
  /* Aucune donnée nouvelle : chaque série validée est écrite dans le suivi de la séance,
     exactement comme la saisie « Série par série ». Seul l'avancement de l'écran
     (exercice affiché, début, repos en cours) est gardé à part pour reprendre. */
  var RUNK = 'planif-run', RUNC = ['#3E7F73', '#4E9A7F', '#62AD84', '#86B86F', '#B5BE5E', '#D9B44F', '#E79A45', '#EC7D43', '#E8603F', '#C83A31'];
  try { tm.mute = localStorage.getItem('planif-mute') === '1'; } catch (e) {}
  var runSave = function () { try { if (ui.run) localStorage.setItem(RUNK, JSON.stringify({ key: ui.run.key, exI: ui.run.exI, t0: ui.run.t0, open: !!ui.run.open, end: !!ui.run.end, add: !!ui.run.add, rest: tm.end || 0, restLbl: tm.label || '' })); else localStorage.removeItem(RUNK); } catch (e) {} };
  var wl = null;
  var wakeOn = function () { try { if (navigator.wakeLock && !wl && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then(function (l) { wl = l; l.addEventListener('release', function () { wl = null; }); }).catch(function () {}); } catch (e) {} };
  var wakeOff = function () { try { if (wl) wl.release(); } catch (e) {} wl = null; };
  /* ---------- Minuteur de maintien (isométrie, gainage) ----------
     5 s pour se mettre en place, décompte du temps prévu, bips sur les 3 dernières secondes, bip long et vibration
     à la fin. « Par côté » : 5 s pour changer de côté puis le côté 2. Le temps tenu est reporté dans la série :
     il reste à valider avec « Série faite ». Tout est calculé à partir de l'heure : un écran mis en veille
     ne fausse pas le décompte. */
  var HOLD_PREP = 5, HOLD_SW = 5, hd = { iv: null };
  var holdBeep = function (n, long) { if (tm.mute || !tm.ctx) return; try { for (var i = 0; i < n; i++) { var o = tm.ctx.createOscillator(), g = tm.ctx.createGain(), t0 = tm.ctx.currentTime + i * 0.22; o.frequency.value = long ? 660 : 990; g.gain.value = 0.15; o.connect(g); g.connect(tm.ctx.destination); o.start(t0); o.stop(t0 + (long ? 0.45 : 0.12)); } } catch (e) {} };
  var holdVib = function (pat) { try { if (navigator.vibrate) navigator.vibrate(pat); } catch (e) {} };
  var holdOff = function () { clearInterval(hd.iv); hd.iv = null; ui.hold = null; };
  var holdLeft = function (H, now) { var el = ((now || Date.now()) - H.t) / 1000; return (H.ph === 'prep' ? HOLD_PREP : H.ph === 'sw' ? HOLD_SW : H.tgt) - el; };
  var holdEnd = function (got) {
    var H = ui.hold; if (!H) return; clearInterval(hd.iv); hd.iv = null;
    H.ph = 'end'; H.got = Math.max(1, Math.round(got));
    var d = ui.run && ui.run.d; if (d && d.ex === H.ex) d.reps = H.got;
    holdBeep(1, true); holdVib([250, 100, 250]); drawRun();
  };
  /* Intervalles (pliométrie, corde) : 5 s de mise en place, puis travail / repos × tours, bips et vibrations.
     Le minuteur continue quand on note un tour (« Série faite ») : on note pendant le repos. */
  var ivTick = function () {
    var H = ui.hold; if (!H || H.ph === 'end') { clearInterval(hd.iv); hd.iv = null; return; }
    if (!ui.run || !ui.run.open || ui.run.key !== H.k) { holdOff(); return; }
    var now = Date.now(), chg = false;
    for (var g = 0; g < 80; g++) {
      var len = H.ph === 'prep' ? HOLD_PREP : H.ph === 'work' ? H.work : H.rest; if ((now - H.t) / 1000 < len) break;
      H.t += len * 1000; H.lb = null; chg = true;
      if (H.ph === 'work') { if (H.r >= H.rounds) { H.ph = 'end'; clearInterval(hd.iv); hd.iv = null; holdBeep(1, true); holdVib([250, 100, 250]); drawRun(); return; } H.ph = 'rest'; holdBeep(2); holdVib([120, 80, 120]); }
      else { if (H.ph === 'rest') H.r++; H.ph = 'work'; holdBeep(1); holdVib(80); }
    }
    if (chg) { drawRun(); return; }
    var len2 = H.ph === 'prep' ? HOLD_PREP : H.ph === 'work' ? H.work : H.rest, lf = len2 - (now - H.t) / 1000, sec = Math.max(0, Math.ceil(lf));
    if (sec >= 1 && sec <= 3 && H.lb !== sec) { H.lb = sec; holdBeep(1); }
    var te = $id('holdt'); if (te) te.textContent = sec; var pb = $id('holdp'); if (pb) pb.style.width = Math.max(0, Math.min(100, (1 - lf / len2) * 100)) + '%';
  };
  var ivHtml = function (x, it) {
    var P0 = it.plio, R = Math.max(1, parseInt(it.sets, 10) || 1), W = num(P0.workNow, 0) || num(P0.work, 30), Rs = num(P0.rest, 30), co = P0.cat === 'co';
    var H = ui.hold && ui.hold.ivl && ui.hold.k === x.key && ui.hold.ex === it.id ? ui.hold : null;
    if (!H) return '<div class="hold"><button class="btn primary holdgo" data-a="hold-go">' + ICON.clock + 'Intervalles · ' + R + ' × ' + W + ' s / ' + Rs + ' s</button><span class="small mu">5 s pour te mettre en place, bip au début et à la fin de chaque tour. Pendant le repos, note ' + (co ? 'tes sauts réussis et tes ratés' : 'tes contacts') + ' avec « Série faite » : le minuteur continue.</span></div>';
    if (H.ph === 'end') return '<div class="hold hdone" role="status"><b>' + ICON.check + ' Intervalles terminés · ' + H.rounds + ' tours</b><span class="small t2">Note les tours qui manquent ci-dessous.</span><button class="btn sm ghost" data-a="hold-go">Relancer</button></div>';
    var len = H.ph === 'prep' ? HOLD_PREP : H.ph === 'work' ? H.work : H.rest, lf = len - (Date.now() - H.t) / 1000, sec = Math.max(0, Math.ceil(lf));
    var lab = H.ph === 'prep' ? 'Mets-toi en place' : H.ph === 'work' ? 'Travail · tour ' + H.r + ' sur ' + H.rounds : 'Repos · ensuite tour ' + (H.r + 1) + ' sur ' + H.rounds;
    var dots = '<div class="ivdots" aria-hidden="true">' + Array.apply(null, Array(H.rounds)).map(function (_, i) { return '<i class="' + (i + 1 < H.r || (i + 1 === H.r && H.ph === 'rest') ? 'd' : i + 1 === H.r ? 'c' : '') + '"></i>'; }).join('') + '</div>';
    return '<div class="hold hlive ph-' + (H.ph === 'work' ? 'hold' : H.ph === 'rest' ? 'sw' : 'prep') + '" id="holdbox" role="timer" aria-live="off"><span class="holdl">' + lab + '</span><b class="holdt" id="holdt">' + sec + '</b><div class="holdbar"><i id="holdp" style="width:' + Math.max(0, Math.min(100, (1 - lf / len) * 100)) + '%"></i></div>' + dots +
      '<button class="btn" data-a="hold-stop">Arrêter les intervalles</button></div>';
  };
  var holdTick = function () {
    if (ui.hold && ui.hold.ivl) return ivTick();
    var H = ui.hold; if (!H || H.ph === 'end') { clearInterval(hd.iv); hd.iv = null; return; }
    if (!ui.run || !ui.run.open || ui.run.key !== H.k) { holdOff(); return; }
    var now = Date.now(), chg = false;
    for (var g = 0; g < 6; g++) {
      if (holdLeft(H, now) > 0) break;
      if (H.ph === 'prep') { H.t += HOLD_PREP * 1000; H.ph = 'hold'; }
      else if (H.ph === 'sw') { H.t += HOLD_SW * 1000; H.ph = 'hold'; }
      else if (H.side && H.no === 1) { H.t += H.tgt * 1000; H.ph = 'sw'; H.no = 2; holdBeep(2); holdVib([120, 80, 120]); }
      else { holdEnd(H.tgt); return; }
      H.lb = null; chg = true;
      if (H.ph === 'hold') { holdBeep(1); holdVib(80); }
    }
    if (chg) { drawRun(); return; }
    var lf = holdLeft(H, now), sec = Math.max(0, Math.ceil(lf));
    if (sec >= 1 && sec <= 3 && H.lb !== sec && H.ph !== 'sw') { H.lb = sec; holdBeep(1); }
    var te = $id('holdt'); if (te) te.textContent = sec;
    var pb = $id('holdp'); if (pb) { var tot = H.ph === 'prep' ? HOLD_PREP : H.ph === 'sw' ? HOLD_SW : H.tgt; pb.style.width = Math.max(0, Math.min(100, (1 - lf / tot) * 100)) + '%'; }
  };
  var holdHtml = function (x, it, d) {
    if (it.plio && it.plio.dos === 'int') return ivHtml(x, it);
    var H = ui.hold && ui.hold.k === x.key && ui.hold.ex === it.id ? ui.hold : null, tgt = Math.max(1, Math.round(num(d.reps, 0) || num(it.repsPlan, 0) || 30));
    if (!H) return '<div class="hold"><button class="btn primary holdgo" data-a="hold-go">' + ICON.clock + 'Minuteur · ' + tgt + ' s' + (it.side ? ' par côté' : '') + '</button><span class="small mu">5 s pour te mettre en place, bips sur les 3 dernières secondes, vibration à la fin.</span></div>';
    if (H.ph === 'end') return '<div class="hold hdone" role="status"><b>' + ICON.check + ' Maintien terminé · ' + H.got + ' s' + (H.side ? ' par côté' : '') + '</b><span class="small t2">Le temps est reporté ci-dessous : ajoute ton RPE puis « Série faite ».</span><button class="btn sm ghost" data-a="hold-go">Relancer</button></div>';
    var lf = holdLeft(H), sec = Math.max(0, Math.ceil(lf)), tot = H.ph === 'prep' ? HOLD_PREP : H.ph === 'sw' ? HOLD_SW : H.tgt;
    var lab = H.ph === 'prep' ? 'Mets-toi en place' : H.ph === 'sw' ? 'Change de côté' : 'Tiens' + (H.side ? ' · côté ' + H.no : '') + ' · ' + H.tgt + ' s';
    return '<div class="hold hlive ph-' + H.ph + '" id="holdbox" role="timer" aria-live="off"><span class="holdl">' + lab + '</span><b class="holdt" id="holdt">' + sec + '</b><div class="holdbar"><i id="holdp" style="width:' + Math.max(0, Math.min(100, (1 - lf / tot) * 100)) + '%"></i></div>' +
      '<button class="btn" data-a="hold-stop">' + (H.ph === 'hold' ? 'Arrêter · noter le temps tenu' : 'Annuler') + '</button></div>';
  };
  var runLock = function (on) { try { document.documentElement.style.overflow = on ? 'hidden' : ''; document.body.style.overflow = on ? 'hidden' : ''; } catch (e) {} };
  var runOpenEnd = function (x) { return !!(x && x.s && x.s.extra && x.s.free); };
  var runUnit = function (it) { return it.unit === 's' ? 's' : ''; };
  var runN = function (it) { return Math.max(1, parseInt(it.sets, 10) || 1); };
  var runLoggable = function (x, it) { return isMuscuInst(x) && ['pct', 'kg', 'reps'].indexOf(it.mode) >= 0; };
  var runRaw = function (x, it) { return ((x.log || {}).ex || {})[it.id] || null; };
  /* Séries prévues retirées pendant la séance (log.less[exercice]) : rangées à part des séries faites,
     pour ne jamais créer de fausse performance (ni 0 rep) dans le suivi ni dans l'ajustement des charges */
  var runLessOf = function (x, it) { return (((x.log || {}).less || {})[it.id] | 0); };
  var runNx = function (x, it) { return Math.max(1, runN(it) - runLessOf(x, it)); };
  var runSetLess = function (x, it, v) {
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, lg = Object.assign({}, p.logs[k] || {}), ls = Object.assign({}, lg.less || {});
    if (v > 0) ls[it.id] = v; else delete ls[it.id];
    if (Object.keys(ls).length) lg.less = ls; else delete lg.less;
    p.logs[k] = lg; persist(p);
  };
  /* ---------- Lot 9 : durée estimée et avancement d'une séance ----------
     Durée estimée d'un exercice = mise en place 45 s + par série (travail + repos).
     Travail : 4 s par répétition (20 s minimum), ou la durée en secondes pour un gainage.
     Repos lu dans le plan (« 2 min », « 2–3 min » = 2 min 30, « 90 s », « 1 min 30 ») ; 15 s
     entre deux exercices enchaînés d'un superset. C'est un ordre de grandeur, pas un chrono. */
  var restSec = function (r) { return /\d/.test(String(r || '')) ? Math.min(600, parseRest(r)) : 90; };
  var estEx = function (x, it, left) {
    if (!runLoggable(x, it)) { var mm = String(it.scheme || '').match(/(\d+)\s*min/); return left === 0 ? 0 : mm ? +mm[1] * 60 : 240; }
    var n = left != null ? left : runN(it); if (n <= 0) return 0;
    var rp = parseInt(it.reps, 10) || 8, work = runUnit(it) === 's' ? rp : Math.max(20, rp * 4), rest = it.chain ? 15 : restSec(it.rest);
    return (left == null || left === runN(it) ? 45 : 0) + n * (work + rest);
  };
  var leftOf = function (x, it) { if (!runLoggable(x, it)) return null; var r = runRaw(x, it); if (r && r.skipped) return 0; return Math.max(0, runNx(x, it) - getSets(r).length); };
  var estMin = function (sec) { return sec <= 0 ? 0 : Math.max(5, Math.round(sec / 300) * 5); };
  var estSess = function (x, remaining) { return x.g.items.reduce(function (a, it) { return a + estEx(x, it, remaining ? leftOf(x, it) : null); }, 0); };
  var RPE_L = ['', 'Très facile', 'Très facile', 'Facile', 'Modéré', 'Modéré', 'Dur', 'Dur', 'Très dur', 'Très dur', 'Maximal'];
  /* État d'une séance du Plan : à venir, en cours, terminée.
     Terminée = « Terminer » en mode séance ou « Marquer comme faite » (log.fin), tous les exercices
     faits hors mode séance, ou un jour passé déjà noté. En cours = mode séance ouvert dessus, ou au
     moins une série notée. Les exercices « Pas fait » sortent du total. */
  var progressOf = function (x) {
    if (!x || !isMuscuInst(x)) return null;
    var lg = x.log || {}, tot = 0, dn = 0, part = 0, oe = runOpenEnd(x);
    /* Séance libre : pas de nombre de séries prévu, un exercice est fait dès sa première série */
    x.g.items.forEach(function (it) { if (!runLoggable(x, it)) return; var r = runRaw(x, it); if (r && r.skipped) return; tot++; var k = getSets(r).length; if (k >= (oe ? 1 : runNx(x, it))) dn++; else if (k) part++; });
    var here = !!(ui.run && ui.run.key === x.key && ui.run.open), past = iso(x.date) < iso(T0), anySet = dn + part > 0;
    /* log.reopen : « Séance faite » décoché à la main → reste en cours même si tout est noté */
    var fin = !!lg.fin || (!lg.reopen && !!lg.done && (past || !anySet || (tot > 0 && dn === tot && !here)));
    var st = fin ? 'finie' : here || anySet ? 'encours' : 'avenir';
    return { state: st, tot: tot, done: dn, part: part, pct: tot ? Math.round((dn + (fin ? 0 : part * 0.5)) / tot * 100) : (fin ? 100 : 0),
      t0: ui.run && ui.run.key === x.key && (here || anySet) ? num(ui.run.t0, 0) || null : null, dur: num(lg.dur, 0) || null, fin: num(lg.fin, 0) || null, rpe: num(lg.rpe, 0) || null,
      est: estMin(estSess(x, false)), left: estMin(estSess(x, true)) };
  };
  var isFin = function (x) { var g = progressOf(x); return g ? g.state === 'finie' : !!(x.log && x.log.done); };
  var hm = function (t) { var d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
  var elapsedTxt = function (t0) { var m = Math.max(0, Math.floor((Date.now() - t0) / 60000)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
  var ringSvg = function (pct, sz) { var r = sz / 2 - 5, cc = 2 * Math.PI * r, v = Math.max(0, Math.min(100, pct));
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + sz + ' ' + sz + '" aria-hidden="true"><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" fill="none" stroke="var(--bd)" stroke-width="6"/><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" fill="none" stroke="var(--ok)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (cc * v / 100).toFixed(1) + ' ' + cc.toFixed(1) + '" transform="rotate(-90 ' + sz / 2 + ' ' + sz / 2 + ')"/><text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="Barlow Condensed,Barlow,sans-serif" font-weight="700" font-size="' + Math.round(sz * .27) + '" fill="var(--tx)">' + v + '%</text></svg>'; };
  /* Remettre une séance à zéro : efface ce qui a été noté pour cette séance (séries, « pas fait »,
     fin, durée, RPE), garde la note, l'ordre, les remplacements et les exercices retirés ou ajoutés.
     Deux appuis (comme pour supprimer). */
  var resetHtml = function (x, g) {
    if (!g || g.state === 'avenir') return '';
    var cf = ui.confirm === 'reset|' + x.key;
    return '<div class="row" style="justify-content:flex-end;gap:6px">' + (cf ? '<span class="small t2" style="flex:1 1 160px">Effacer les séries notées de cette séance ?</span><button class="btn sm danger" data-a="reset-yes" data-key="' + esc(x.key) + '">Remettre à zéro</button><button class="btn sm ghost" data-a="del-no">Annuler</button>'
      : '<button class="btn sm ghost" data-a="reset" data-key="' + esc(x.key) + '">Remettre à zéro</button>') + '</div>';
  };
  var resetInst = function (x) {
    var p = x.p, k = x.w + '|' + x.s.id, lg = (p.logs || {})[k];
    if (lg) { if (lg.note) p.logs[k] = { note: lg.note }; else delete p.logs[k]; }
    if (ui.run && ui.run.key === x.key) { ui.run = null; tm.end = 0; clearInterval(tm.iv); try { localStorage.removeItem(RUNK); } catch (e) {} runLock(false); wakeOff(); drawRun(); drawTimer(); }
    persist(p);
  };
  var progressHtml = function (x) {
    var g = progressOf(x); if (!g) return '';
    if (g.state === 'avenir') return g.est ? '<div class="pgline small t2">' + ICON.clock + 'Durée estimée d’après les séries : <b>≈ ' + g.est + ' min</b> · ' + g.tot + ' exercice' + (g.tot > 1 ? 's' : '') + '</div>' : '';
    if (g.state === 'encours') return '<div class="pgcard"><div class="row between"><span class="eyebrow-s">Séance en cours</span>' + (g.left ? '<span class="small t2">reste ≈ ' + g.left + ' min</span>' : '') + '</div>' +
      '<div class="pgstats"><div>' + (g.t0 ? '<span class="v" data-elapsed="' + g.t0 + '">' + elapsedTxt(g.t0) + '</span><span class="l">Temps écoulé</span>' : '<span class="v">≈ ' + g.est + ' min</span><span class="l">Durée estimée</span>') + '</div><div><span class="v">' + g.done + ' / ' + g.tot + '</span><span class="l">Exercices</span></div><div><span class="v">' + g.pct + ' %</span><span class="l">Fait</span></div></div>' +
      '<div class="pgbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + g.pct + '" aria-label="Avancement de la séance"><i style="width:' + g.pct + '%"></i></div>' + resetHtml(x, g) + '</div>';
    /* Durée modifiable : utile si la séance est restée ouverte en fond après la fin réelle */
    var de = ui.durEd === x.key, long = g.dur && g.dur > Math.max(120, 1.6 * (g.est || 0));
    var durEd = de ? '<div class="dured"><label class="field"><span>Durée réelle de la séance (min)</span><input class="in" type="text" inputmode="numeric" autocomplete="off" data-rlg="' + esc(x.key) + '|dur" value="' + (g.dur || '') + '" placeholder="' + (g.est ? 'ex. ' + g.est : 'ex. 75') + '"></label>' +
      '<button class="btn sm primary" data-a="dur-ok">OK</button></div><span class="small t2">' + (g.est ? 'Durée estimée d’après les séries : ≈ ' + g.est + ' min. ' : '') + 'La charge de la séance (durée × RPE) est recalculée.</span>' : '';
    return '<div class="pgcard fin"><span class="eyebrow-s">Séance terminée</span><div class="pgstats">' +
      '<div><span class="l">Durée</span><span class="v">' + (g.dur ? g.dur + ' min' : '—') + '</span>' + (g.fin ? '<span class="l">terminée à ' + hm(g.fin) + '</span>' : '') + (de ? '' : '<button class="durbtn" data-a="dur-ed" data-key="' + esc(x.key) + '" aria-label="Modifier la durée de la séance">' + ICON.pen + 'Modifier</button>') + '</div>' +
      '<div class="ring" role="img" aria-label="' + g.pct + ' % des exercices faits">' + ringSvg(g.pct, 76) + '<span class="l">' + g.done + ' sur ' + g.tot + ' exercice' + (g.tot > 1 ? 's' : '') + '</span></div>' +
      '<div><span class="l">Effort</span><span class="v">' + (g.rpe ? g.rpe + '/10' : '—') + '</span>' + (g.rpe ? '<span class="l">' + RPE_L[g.rpe] + '</span>' : '') + '</div></div>' +
      (!de && (long || !g.dur) ? '<div class="advice">' + (g.dur ? 'Ça paraît long pour cette séance (≈ ' + (g.est || '?') + ' min estimées) : l’app est peut-être restée ouverte après la fin. ' : 'Durée non enregistrée. ') + '<button class="durlink" data-a="dur-ed" data-key="' + esc(x.key) + '">Corriger la durée</button></div>' : '') + durEd + resetHtml(x, g) + '</div>';
  };
  var runState = function (x, it) {
    if (!runLoggable(x, it)) return 'info';
    var r = runRaw(x, it); if (r && r.skipped) return 'skip';
    var n = getSets(r).length; if (runOpenEnd(x)) return n ? 'done' : 'todo'; return n >= runNx(x, it) ? 'done' : n ? 'part' : 'todo';
  };
  var runNext = function (x, from) {
    var its = x.g.items, j, st;
    for (j = from + 1; j < its.length; j++) { st = runState(x, its[j]); if (st === 'todo' || st === 'part' || st === 'info') return j; }
    for (j = 0; j <= from && j < its.length; j++) { st = runState(x, its[j]); if (st === 'todo' || st === 'part') return j; }
    return -1;
  };
  /* Superset : après une série, exercice suivant du groupe qui a encore des séries à faire.
     Plus loin dans le groupe → sans repos ; retour au début du groupe → repos (celui du dernier). */
  var ssStep = function (x, i) {
    var its = x.g.items, it = its[i]; if (!it || !it.grp) return null;
    var idx = []; its.forEach(function (z, k) { if (z.grp === it.grp) idx.push(k); });
    var left = function (k) { var r = runRaw(x, its[k]); return !(r && r.skipped) && getSets(r).length < runNx(x, its[k]); };
    var after = idx.filter(function (k) { return k > i && left(k); }), before = idx.filter(function (k) { return k <= i && left(k); });
    if (after.length) return { j: after[0], rest: false };
    if (before.length) return { j: before[0], rest: true };
    return null;
  };
  var runFirst = function (x) { var its = x.g.items; for (var j = 0; j < its.length; j++) { var st = runState(x, its[j]); if (st === 'todo' || st === 'part') return j; } return -1; };
  var runDraft = function (x, it) {
    var ss = getSets(runRaw(x, it)), ed = ui.run.sed && ui.run.sed.ex === it.id && ss[ui.run.sed.j] ? ui.run.sed.j : -1, i = ed >= 0 ? ed : ss.length, d = ui.run.d;
    if (ed >= 0 && (!d || d.ex !== it.id || d.i !== i)) { var z0 = ss[ed]; d = ui.run.d = { ex: it.id, i: i, kg: z0.kg != null ? z0.kg : null, reps: z0.reps, rpe: z0.rpe || null }; return d; }
    if (!d || d.ex !== it.id || d.i !== i) {
      var last = ss[i - 1];
      d = ui.run.d = { ex: it.id, i: i, kg: last && last.kg != null ? last.kg : (it.mode === 'reps' ? null : it.loadNum), reps: last && (runOpenEnd(x) || it.repsPlan == null) ? last.reps : it.repsPlan, rpe: last && runOpenEnd(x) && last.rpe ? last.rpe : (it.rpePlan || null) };
    }
    return d;
  };
  var runFs = function (z, isR, un) {
    var kgv = num(z.kg, 0), r = (z.reps != null ? z.reps : '?') + (un === 's' ? ' s' : ''), rr = un === 's' ? r : r + ' reps';
    return (kgv ? (isR ? '+' : '') + fmtN(kgv) + ' kg × ' + r : rr) + (z.rpe ? ' · RPE ' + fmtN(num(z.rpe)) : ''); };
  var runLast = function (x, it) {
    var lim = iso(x.date), best = null;
    state.programs.forEach(function (p) {
      if (p.kind !== 'muscu' && !(p.extras || []).some(function (e) { return e.kind === 'muscu'; })) return;
      exHistory(p, it.name).forEach(function (h) { var d = iso(h.date); if (d >= lim) return; if (!best || d > best.d) best = { d: d, h: h }; });
    });
    return best;
  };
  var runPush = function (x, it, z) {
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, lg = Object.assign({}, p.logs[k] || {}), exs = Object.assign({}, lg.ex || {}), cur = exs[it.id] || {}, ss = getSets(cur).slice();
    if (z) ss.push(z); else ss.pop();
    var nx = { sets: ss }; if (cur.noAdj) nx.noAdj = cur.noAdj; if (!z && cur.plan) nx.plan = 1;
    if (ss.length) exs[it.id] = nx; else delete exs[it.id];
    lg.ex = exs; if (Object.keys(exs).length) lg.done = true;
    p.logs[k] = lg; persist(p);
  };
  /* Remplace (z) ou supprime (z = null) la série j d'un exercice */
  var runSetAt = function (x, it, j, z) {
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, lg = Object.assign({}, p.logs[k] || {}), exs = Object.assign({}, lg.ex || {}), cur = exs[it.id] || {}, ss = getSets(cur).slice();
    if (!(j >= 0 && j < ss.length)) return;
    if (z) ss[j] = z; else ss.splice(j, 1);
    var nx = { sets: ss }; if (cur.noAdj) nx.noAdj = cur.noAdj;
    if (ss.length) exs[it.id] = nx; else delete exs[it.id];
    lg.ex = exs; p.logs[k] = lg; persist(p);
  };
  var runSkip = function (x, it, on) {
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, lg = Object.assign({}, p.logs[k] || {}), em = Object.assign({}, lg.ex || {});
    if (on) em[it.id] = { skipped: true }; else delete em[it.id];
    lg.ex = em; p.logs[k] = lg; persist(p);
  };
  var runScale = function (act, val) {
    var rv = num(val, 0);
    return '<div class="rpe" role="group" aria-label="RPE de 1 à 10">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { var on = rv === n, fill = rv && n <= rv; return '<button data-a="' + act + '" data-n="' + n + '" aria-pressed="' + on + '" aria-label="RPE ' + n + '" class="' + (on ? 'on' : '') + '" style="background:' + (fill ? RUNC[n - 1] : tint(RUNC[n - 1], 0.22)) + '"><span>' + n + '</span></button>'; }).join('') + '</div><div class="rpe-ends small mu"><span>Très facile</span><span>Maximal</span></div>';
  };
  var runExHtml = function (x, it, c) {
    var h = '<h2 class="runname">' + ssTag(it) + skCode(it) + esc(it.name) + '</h2>';
    if (it.grp) { var mates = x.g.items.filter(function (z) { return z.grp === it.grp && z !== it; }).map(function (z) { return z.grp + z.gi + ' ' + z.name; });
      h += '<p class="small t2" style="margin:-6px 0 0">Superset avec ' + esc(mates.join(', ')) + ' · ' + (it.chain ? 'enchaîne sans repos' : 'repos ' + esc(it.rest || '2 min') + ' après cette série') + '</p>'; }
    if (!runLoggable(x, it)) return h + '<p class="t2">' + esc(it.scheme || '') + (it.load ? ' · ' + esc(it.load) : '') + '</p>' + (it.note ? '<p class="small mu">' + esc(it.note) + '</p>' : '') +
      '<div class="runfoot"><button class="btn primary runmain" data-a="run-next">' + ICON.check + 'C’est fait · suivant</button></div>';
    var ss = getSets(runRaw(x, it)), n = runNx(x, it), isR = it.mode === 'reps', st = runState(x, it), more = ui.run.more === it.id, oe = runOpenEnd(x), un = runUnit(it), lk = (libFind(it.name) || [])[2] || '';
    var rtx = (it.reps != null ? it.reps : '?') + (un === 's' ? ' s' : it.plio ? ' contacts' : isR || !it.loadNum ? ' reps' : '') + (it.side ? ' par côté' : ''), tgt = !isR && it.loadNum ? fmtN(it.loadNum) + ' kg × ' + rtx : rtx;
    if (oe) h += '<div class="runsub"><span class="runset">Série ' + (ss.length + 1) + '</span><span class="t2">' + (ss.length ? 'Ajoute autant de séries que tu veux, puis « Exercice terminé ».' : 'Note chaque série quand tu la finis : autant que tu veux.') + ' Repos ' + esc(it.rest || '2 min') + '.</span></div>';
    else h += '<div class="runsub"><span class="runset">' + (ui.run.sed && ui.run.sed.ex === it.id && ss[ui.run.sed.j] ? 'Modification · série ' + (ui.run.sed.j + 1) : st === 'skip' ? 'Non fait' : st === 'done' && !more ? n + '/' + n + ' séries faites' : 'Série ' + (ss.length + 1) + ' / ' + Math.max(n, ss.length + 1)) + '</span>' +
      '<span class="t2">' + (it.test ? esc(it.note || 'Test : 1 essai') + '</span><span class="t2">' : '') + 'Prévu : <b>' + (it.plio && it.plio.dos === 'int' ? esc(it.scheme) : it.test ? '1 essai' + (un === 's' && it.repsPlan ? ' · plafond ' + it.repsPlan + ' s' : '') : (runLessOf(x, it) ? n : esc(it.sets)) + ' × ' + esc(tgt)) + '</b>' + (it.rpeTxt ? ' · RPE ' + esc(it.rpeTxt) : '') + ' · repos ' + esc(it.rest || '—') + '</span>' + (it.dblMsg ? '<span class="small dblm">' + esc(it.dblMsg) + '</span>' : '') + '</div>';
    var lt = runLast(x, it);
    if (lt) {
      var ld = parseISO(lt.d), lkg = num(lt.h.kg, 0), dk = !isR && it.loadNum && lkg ? Math.round((it.loadNum - lkg) * 100) / 100 : null;
      /* Écart entre la charge prévue aujourd'hui et la meilleure série de la dernière fois */
      var dtx = dk == null ? '' : dk === 0 ? 'même charge qu’aujourd’hui' : 'aujourd’hui ' + (dk > 0 ? '+' : '−') + fmtN(Math.abs(dk)) + ' kg';
      h += '<div class="runlast"><span class="small mu">La dernière fois · ' + ld.getDate() + ' ' + MOIS[ld.getMonth()] + ' · meilleure série</span><b>' + esc(runFs(lt.h, isR, un)) + (dtx ? '<span class="small" style="font-weight:600;color:' + (dk > 0 ? 'var(--ok)' : 'var(--mu)') + '"> · ' + dtx + '</span>' : '') + '</b></div>';
    }
    var pn = lastNote(it.name, iso(x.date)), cn = noteOf(x, it);
    if (pn) { var pnd = parseISO(pn.d); h += '<div class="exnote prev"><span>' + ICON.note + ' Note du ' + pnd.getDate() + ' ' + MOIS[pnd.getMonth()] + ' :</span> ' + esc(pn.t) + '</div>'; }
    h += setListHtml(x, it, ss, n, st, more, oe);
    if (ui.run.swap === it.id && !ss.length) return h + swapPanelHtml(x, it, x.key + '|' + it.id, 'run-swpick');
    if (it.swapped && !ss.length) h += '<div class="swtag small"><span>⇄ Remplace <b>' + esc(it.origName) + '</b></span><button class="btn sm ghost" data-a="run-swundo">Revenir</button></div>';
    if (st === 'skip') return h + '<div class="runfoot"><button class="btn" data-a="run-unskip">Je le fais finalement</button><button class="btn primary runmain" data-a="run-next">Exercice suivant ›</button></div>';
    var sedJ = ui.run.sed && ui.run.sed.ex === it.id && ss[ui.run.sed.j] ? ui.run.sed.j : -1;
    if (st === 'done' && !more && !oe && sedJ < 0) return h + '<div class="runfoot"><button class="btn" data-a="run-more">' + ICON.plus + 'Ajouter une série</button><button class="btn primary runmain" data-a="run-next">Exercice suivant ›</button></div>';
    if (sedJ >= 0) h += '<div class="sedbar"><b>Modifier la série ' + (sedJ + 1) + '</b><span class="small t2">Change la charge, les reps ou le RPE, puis enregistre.</span></div>';
    var d = runDraft(x, it), stp = stepOf(findEx(x.p, it.id) || { name: it.name }, 2.5), rv = num(d.rpe, 0);
    var kgLab = isR ? 'Lest kg · facultatif' : lk === 'db' ? 'Kg par haltère' : 'Charge kg', kgPh = isR || lk === 'db' || lk === 'gym' ? 'PDC' : '0';
    var stepper = function (f, lab, dv, val) { return '<div class="runf"><span class="pl">' + lab + '</span><div class="runst"><button class="btn icon" data-a="run-step" data-f="' + f + '" data-d="' + (-dv) + '" aria-label="' + lab + ' moins ' + fmtN(dv) + '">−</button><input class="in runin" type="text" inputmode="decimal" autocomplete="off" step="any" data-rf="' + f + '" value="' + (val == null || (f === 'kg' && !num(val, 0)) ? '' : esc(val)) + '" placeholder="' + (f === 'kg' ? kgPh : '0') + '" aria-label="' + lab + '"><button class="btn icon" data-a="run-step" data-f="' + f + '" data-d="' + dv + '" aria-label="' + lab + ' plus ' + fmtN(dv) + '">+</button></div></div>'; };
    if (!ss.length) h += warmHtml(it);
    h += plQuickHtml(x, it);
    if ((un === 's' || (it.plio && it.plio.dos === 'int')) && sedJ < 0) h += holdHtml(x, it, d);
    h += '<div class="runfields">' + (it.test || it.plio ? '' : stepper('kg', kgLab, stp, d.kg)) + stepper('reps', it.lab || (it.plio ? 'Contacts' + (it.side ? ' par jambe' : '') : un === 's' ? 'Durée (s)' : 'Reps'), un === 's' ? 5 : 1, d.reps) + (it.plio && it.plio.cat === 'co' ? stepper('miss', 'Ratés', 1, d.miss) : '') + '</div>' + (kgPh === 'PDC' && !num(d.kg, 0) && !it.test && !it.plio ? '<span class="small mu" style="margin-top:-8px">Case vide = au poids du corps, sans charge.</span>' : '');
    h += '<div class="col" style="gap:6px"><div class="row between"><span class="small mu">RPE de la série' + (it.rpePlan ? ' · prévu ' + fmtN(it.rpePlan) : '') + '</span><b class="small">' + (rv ? 'RPE ' + fmtN(rv) + ' · ' + fmtN(Math.max(0, 10 - rv)) + ' en réserve' : '') + '</b></div>' + runScale('run-rpe', rv) + '</div>';
    h += '<label class="field"><span>Note pour cet exercice (réglage, sensations…)</span><textarea class="in" data-rf="note" rows="1" maxlength="400" placeholder="ex. siège cran 4, prise large" style="min-height:44px">' + esc(cn ? cn.t : '') + '</textarea></label>';
    var nt = it.mode === 'pct' ? (findEx(x.p, it.id) || {}).note : it.note;
    var li = String(nt || '').split(/\s+·\s+/).filter(function (t) { return t.trim(); });
    if (li.length) h += '<details class="runcue"><summary>Consignes ▾</summary><ul class="cues" style="border-left-color:' + c + '">' + li.map(function (t) { return '<li>' + esc(t.trim()) + '</li>'; }).join('') + '</ul></details>';
    if (sedJ >= 0) return h + '<div class="runfoot"><button class="btn primary runmain" data-a="run-set">' + ICON.check + 'Enregistrer la série ' + (sedJ + 1) + '</button><div class="row between"><button class="btn sm ghost" data-a="run-sedx">Annuler</button><button class="btn sm ghost danger" data-a="run-setdel">Supprimer cette série</button></div></div>';
    h += '<div class="runfoot"><button class="btn primary runmain" data-a="run-set">' + ICON.check + 'Série faite</button><div class="row between">' +
      (ss.length ? '<span></span>' : oe ? '<button class="btn sm ghost" data-a="run-rmex">Retirer l’exercice</button>' : '<span class="row" style="gap:6px"><button class="btn sm ghost" data-a="run-skip">Pas fait</button><button class="btn sm ghost" data-a="run-rm">Retirer</button><button class="btn sm ghost" data-a="run-swap" aria-label="Remplacer cet exercice">⇄ Remplacer</button></span>') + '<button class="btn sm' + (oe && ss.length ? '' : ' ghost') + '" data-a="run-next">' + (oe ? 'Exercice terminé ›' : 'Exercice suivant ›') + '</button></div></div>';
    return h;
  };
  /* Lot 9 : une ligne par série. Faites : coche, reps et charge réelles, écart à la cible.
     En cours : surlignée. À venir : valeurs prévues en pâle. Au-delà du prévu : « Extra ». */
  var tgtOf = function (it) { var t = String(it.repsPlan != null ? it.repsPlan : it.reps || ''), m = t.match(/(\d+)\s*(?:[-–à]\s*(\d+))?/); return m ? { lo: +m[1], hi: m[2] ? +m[2] : +m[1] } : null; };
  var dTag = function (v, unit) { var r = Math.round(v * 100) / 100; return r ? '<span class="sdelta ' + (r > 0 ? 'up' : 'dn') + '">' + (r > 0 ? '+' : '−') + fmtN(Math.abs(r)) + (unit || '') + '</span>' : ''; };
  var setListHtml = function (x, it, ss, n, st, more, oe) {
    if (!ss.length && oe) return '';
    var isR = it.mode === 'reps', un = runUnit(it), tg = tgtOf(it), pk = !isR ? num(it.loadNum, 0) : 0;
    var editing = !!(ui.run && ui.run.sed && ui.run.sed.ex === it.id);
    var rows = Math.max(oe ? ss.length + 1 : n, ss.length + (more ? 1 : 0)), curJ = editing || st === 'skip' ? -1 : (st === 'done' && !more && !oe ? -1 : ss.length), h = '';
    for (var j = 0; j < rows; j++) {
      var z = ss[j], ex = j >= n && !oe, cls = z ? 'done' : j === curJ ? 'cur' : 'todo';
      var rep0 = z ? z.reps : (tg ? (tg.lo === tg.hi ? tg.lo : tg.lo + '–' + tg.hi) : it.reps), kg0 = z ? num(z.kg, 0) : pk;
      var rd = z && tg && z.reps != null ? (num(z.reps) > tg.hi ? num(z.reps) - tg.hi : num(z.reps) < tg.lo ? num(z.reps) - tg.lo : 0) : 0;
      var kd = z && pk && num(z.kg, 0) ? num(z.kg) - pk : 0;
      var edj = ui.run && ui.run.sed && ui.run.sed.ex === it.id && ui.run.sed.j === j;
      var inner = '<span class="sn">' + (j + 1) + '</span><span class="sr"><b>' + (it.plio ? (z && z.reps != null ? esc(z.reps + (it.plio.cat === 'co' ? ' sauts' : ' contacts') + (it.side ? ' /jambe' : '')) : it.plio.dos === 'int' ? 'Tour ' + (j + 1) : esc(rep0 != null ? rep0 : '?') + ' contacts' + (it.side ? ' /jambe' : '')) : it.test ? (z && z.reps != null ? esc((it.pre || '') + z.reps + (un === 's' ? ' s' : it.sfx || '')) : '1 essai') : esc(rep0 != null ? rep0 : '?') + (un === 's' ? ' s' : ' reps')) + '</b>' + (z ? dTag(rd, un === 's' ? ' s' : '') : '') + (ex ? '<span class="sx">Extra</span>' : '') + (j === curJ ? '<span class="sx cur">en cours</span>' : '') + '</span>' +
        '<span class="sk">' + (it.test || it.plio ? (it.plio && z && z.miss ? z.miss + ' raté' + (z.miss > 1 ? 's' : '') : '') : kg0 ? fmtN(kg0) + ' kg' + (z ? dTag(kd, ' kg') : '') : isR ? 'PDC' : '—') + (z && z.rpe ? '<small> · RPE ' + fmtN(num(z.rpe)) + '</small>' : '') + '</span>' +
        '<span class="sc" aria-hidden="true">' + (z ? (edj ? ICON.pen : ICON.check) : '') + '</span>';
      h += z ? '<li class="srow done' + (edj ? ' edit' : '') + '"><button class="srowb" data-a="run-sed" data-j="' + j + '" aria-label="Modifier la série ' + (j + 1) + '"' + (edj ? ' aria-pressed="true"' : '') + '>' + inner + '</button></li>' : '<li class="srow ' + cls + '">' + inner + '</li>';
    }
    var lessN = runLessOf(x, it), canLess = !oe && !editing && st !== 'skip' && n > Math.max(1, ss.length);
    var foot = (ss.length ? '<button class="btn sm ghost" data-a="run-undo">Annuler la dernière</button>' : '') +
      (canLess ? '<button class="btn sm ghost" data-a="run-less">Retirer une série prévue</button>' : '') +
      (lessN && !oe && !editing ? '<button class="btn sm ghost" data-a="run-lessundo">Remettre ' + (lessN > 1 ? 'une série retirée' : 'la série retirée') + '</button>' : '') +
      (st === 'done' && !more && !oe ? '<button class="btn sm ghost" data-a="run-more">' + ICON.plus + 'Ajouter une série</button>' : '');
    return '<div class="setlist"><div class="row between"><b class="small">Séries</b><span class="small mu">' + (ss.length ? 'touche une série faite pour la modifier · ' : '') + ss.length + ' / ' + (oe ? ss.length + ' +' : n) + '</span></div><ol aria-label="Séries de ' + esc(it.name) + '">' + h + '</ol>' + (lessN && !oe ? '<p class="small mu" style="margin:6px 0 0">' + runN(it) + ' prévues · ' + lessN + ' retirée' + (lessN > 1 ? 's' : '') + ' pour cette séance</p>' : '') + (foot ? '<div class="row" style="gap:6px;flex-wrap:wrap">' + foot + '</div>' : '') + '</div>';
  };
  /* Débriefing : ce que cette séance change pour la suite. On génère la prochaine séance de travail
     où chaque exercice revient, avec puis sans le suivi de cette séance : la différence est l'effet
     de ce que tu viens de faire (charge, reps, RPE). Les 1RM de travail valent pour tout le cycle. */
  var debriefOf = function (x) {
    if (!isMuscuInst(x) || x.s.free) return [];
    var p = x.p, k = x.w + '|' + x.s.id, logs = Object.assign({}, p.logs || {}); delete logs[k];
    var pNo = Object.assign({}, p, { logs: logs }), L = progLen(p), out = [];
    x.g.items.forEach(function (it) {
      var raw = runRaw(x, it), ss = getSets(raw); if (!ss.length || (raw && raw.skipped)) return;
      var id = it.origId || it.id, tpl = findEx(p, id); if (!tpl) return;
      var sess = (p.kind === 'muscu' ? (p.sessions || []) : (p.fixed || [])).filter(function (s0) { return (s0.exercises || []).some(function (e) { return e.id === id; }); })[0]; if (!sess) return;
      var nx = null, w2;
      for (w2 = x.w + 1; w2 <= L && !nx; w2++) { var sp = p.kind === 'muscu' ? muscuSpec(p, w2) : {}; if (p.kind === 'muscu' && (!sp || sp.deload)) continue; var g1 = gen(p, sess, w2), a = g1.items.filter(function (z) { return (z.origId || z.id) === id; })[0]; if (a) nx = { w: w2, it: a, sp: sp, no: gen(pNo, sess, w2).items.filter(function (z) { return (z.origId || z.id) === id; })[0] }; }
      var best = ss.reduce(function (bb, z) { var e = it.unit === 's' ? num(z.kg, 0) * 1000 + num(z.reps, 0) : e1rm(num(z.kg, 0), num(z.reps, 0), z.rpe); return !bb || e > bb.e ? { z: z, e: e } : bb; }, null).z;
      var o = { name: it.name, best: best, plan: it, raw: raw, nx: nx, tm: null };
      if (tpl.mode === 'pct' && num(tpl.orm, 0) > 0) { var a0 = tmTrace(p, tpl, x.w).f, a1 = tmTrace(p, tpl, x.w + 1).f; o.tm = { from: num(tpl.orm) * a0, to: num(tpl.orm) * a1 }; }
      out.push(o);
    });
    return out;
  };
  var debriefHtml = function (x) {
    var rows = debriefOf(x); if (!rows.length) return '';
    var h = '<div class="debrief"><b>Ce que cette séance change pour la suite</b><ul>';
    rows.forEach(function (o) {
      var z = o.best, did = (z.kg ? fmtN(num(z.kg)) + ' kg × ' : '') + z.reps + (runUnit(o.plan) === 's' ? ' s' : '') + (z.rpe ? ' @ RPE ' + fmtN(num(z.rpe)) : '');
      var pl = o.plan.loadNum && o.plan.mode !== 'reps' ? fmtN(o.plan.loadNum) + ' kg × ' + o.plan.repsPlan + (o.plan.rpePlan ? ' @ ' + fmtN(o.plan.rpePlan) : '') : '';
      var line = '', cls = 'eq';
      if (o.nx && o.nx.it.dbl) { var pd = o.nx.it; line = 'Prochaine fois (S' + o.nx.w + ') : <b>' + esc(pd.sets + ' × ' + pd.reps + (pd.loadNum ? ' @ ' + fmtN(pd.loadNum) + ' kg' : '')) + '</b>'; var d0 = o.nx.no && o.nx.no.loadNum != null && pd.loadNum != null ? Math.round((pd.loadNum - o.nx.no.loadNum) * 100) / 100 : 0; if (d0) { cls = d0 > 0 ? 'up' : 'dn'; line += ' <span class="sdelta ' + cls + '">' + (d0 > 0 ? '+' : '−') + fmtN(Math.abs(d0)) + ' kg</span>'; } line += ' <span class="small t2">· ' + esc(pd.dblMsg) + '</span>'; }
      else if (o.nx && o.nx.it.plan) { var pa = o.nx.it; line = 'S' + o.nx.w + ' : <b>' + esc(pa.sets + ' × ' + pa.reps + (pa.loadNum ? ' @ ' + fmtN(pa.loadNum) + ' kg' : '') + (pa.rpePlan ? ' · RPE ' + fmtN(pa.rpePlan) : '')) + '</b> <span class="small t2">· progression planifiée' + (pa.info ? ', ' + esc(pa.info.toLowerCase()) : '') + '</span>'; }
      else if (o.raw.plan) line = 'Noté « comme prévu » : pas d’ajustement.';
      else if (!o.nx) line = 'Plus de séance avec cet exercice dans ce programme.';
      else {
        var a = o.nx.it, b0 = o.nx.no, la = a.loadNum, lb = b0 ? b0.loadNum : la, dl = la != null && lb != null ? Math.round((la - lb) * 100) / 100 : 0;
        var sch = a.sets + ' × ' + a.reps + (la && a.mode !== 'reps' ? ' @ ' + fmtN(la) + ' kg' : '');
        line = 'S' + o.nx.w + (o.nx.sp && o.nx.sp.ph ? ' (' + esc(o.nx.sp.ph) + ')' : '') + ' : <b>' + esc(sch) + '</b>';
        if (dl) { cls = dl > 0 ? 'up' : 'dn'; line += ' <span class="sdelta ' + cls + '">' + (dl > 0 ? '+' : '−') + fmtN(Math.abs(dl)) + ' kg grâce à cette séance</span>'; }
        else line += ' <span class="small t2">· inchangé</span>';
        if (a.mode === 'reps') line += ' <span class="small t2">· progression en reps, sans ajustement de charge</span>';
      }
      var tm = o.tm && Math.abs(o.tm.to - o.tm.from) >= 0.25 ? '<span class="small t2">1RM de travail ' + fmtN(Math.round(o.tm.from * 2) / 2) + ' → <b>' + fmtN(Math.round(o.tm.to * 2) / 2) + ' kg</b> : toutes les charges du cycle suivent.</span>' : '';
      h += '<li class="' + cls + '"><span class="n">' + esc(o.name) + '</span><span class="small t2">Fait : ' + esc(did) + (pl ? ' · prévu ' + esc(pl) : '') + '</span><span class="small">' + line + '</span>' + tm + '</li>';
    });
    return h + '</ul><span class="small mu">Les charges se recalent sur ce que tu fais (charge, reps et RPE), à ±5 % maximum par séance.</span></div>';
  };
  var runOrderHtml = function (x) {
    var its = x.g.items, n = its.length;
    var sm = !!ui.run.ssMode;
    var h = '<h2 class="runname">Ordre des exercices</h2><p class="small t2" style="margin:-6px 0 0">Pour cette séance seulement. Les séries déjà notées sont gardées.</p>' +
      '<label class="swrow"><span>Créer ou défaire un superset</span><button class="sw' + (sm ? ' on' : '') + '" role="switch" aria-checked="' + sm + '" data-a="run-ssmode" aria-label="Afficher les boutons de superset"><i></i></button></label><ol class="ordlist">';
    its.forEach(function (it, j) {
      var lk = j < n - 1 && runLoggable(x, it) && runLoggable(x, its[j + 1]) && !it.testMax && !its[j + 1].testMax;
      h += '<li class="ordrow' + (j === ui.run.exI ? ' cur' : '') + '"><span class="exnum" aria-hidden="true">' + (it.grp ? it.grp + it.gi : j + 1) + '</span><span class="n">' + esc(it.name) + (j === ui.run.exI ? '<span class="small t2"> · en cours</span>' : '') + '</span>' +
        '<button class="btn sm ghost icon mvb" data-a="run-mv" data-ex="' + esc(it.id) + '" data-d="-1" aria-label="Monter ' + esc(it.name) + '"' + (j ? '' : ' disabled') + '>↑</button><button class="btn sm ghost icon mvb" data-a="run-mv" data-ex="' + esc(it.id) + '" data-d="1" aria-label="Descendre ' + esc(it.name) + '"' + (j < n - 1 ? '' : ' disabled') + '>↓</button></li>';
      if (lk && sm) h += '<li class="sslink"><button class="btn sm ' + (it.ssNext ? 'b-ok' : 'ghost') + '" data-a="run-ss" data-ex="' + esc(it.id) + '" aria-pressed="' + !!it.ssNext + '">' + (it.ssNext ? 'En superset · séparer' : '+ Superset avec le suivant') + '</button></li>';
    });
    return h + '</ol><div class="runfoot"><button class="btn primary runmain" data-a="run-ord">' + ICON.check + 'Terminé</button></div>';
  };
  var runEndHtml = function (x) {
    var lg = x.log || {}, mins = Math.round((Date.now() - num(ui.run.t0, Date.now())) / 60000), rv = num(lg.rpe, 0);
    var h = '<h2 class="runname">Bravo, c’est fini</h2>' + (mins > 0 && mins < 300 ? '<p class="t2">' + mins + ' min depuis le début' + (mins >= 5 ? ' : durée enregistrée pour la charge de la séance' : '') + '.</p>' : '');
    if (x.s.free) h += '<label class="field"><span>Nom de la séance</span><input class="in" data-rf="name" maxlength="60" value="' + esc(ui.run.name != null ? ui.run.name : (x.s.name || '')) + '" placeholder="Séance libre"></label>';
    h += '<div class="col" style="gap:6px"><div class="row between"><span class="small mu">RPE de la séance (effort global)' + (x.g.rpe ? ' · prévu ' + fmtN(x.g.rpe) : '') + '</span><b class="small">' + (rv ? 'RPE ' + rv : 'Touche l’échelle') + '</b></div>' + runScale('run-srpe', rv) + '</div>';
    h += summaryHtml(x) + debriefHtml(x);
    return h + '<div class="runfoot"><button class="btn primary runmain" data-a="run-finish">' + ICON.check + 'Terminer</button><div class="row" style="gap:6px;flex-wrap:wrap;justify-content:center">' + '<button class="btn sm ghost" data-a="run-add">' + ICON.plus + 'Ajouter un exercice</button>' + '<button class="btn sm ghost" data-a="run-back">Revenir aux exercices</button></div></div>';
  };
  var runRestHtml = function () {
    if (!tm.end) return '';
    return '<div class="runrest"><div class="col" style="gap:0"><span class="small" id="runl">' + esc(tm.label) + '</span><span class="runt" id="runt"></span></div><button class="btn sm" data-a="run-rest" data-d="-15" aria-label="Retirer 15 secondes">−15 s</button><button class="btn sm" data-a="run-rest" data-d="15" aria-label="Ajouter 15 secondes">+15 s</button><button class="btn sm primary" data-a="run-rest" data-d="0">Passer</button></div>';
  };
  var drawRun = function () {
    var el = $id('run'); if (!el) return;
    if (!ui.run || !ui.run.open) { if (el.innerHTML) el.innerHTML = ''; return; }
    var x = findInst(ui.run.key);
    if (!x) { ui.run = null; runSave(); el.innerHTML = ''; runLock(false); wakeOff(); return; }
    var its = x.g.items, c = colorOf(x.p);
    if (!(ui.run.exI >= 0 && ui.run.exI < its.length)) ui.run.exI = 0;
    var ae = el.querySelector('.runbody'), sc = ae ? ae.scrollTop : 0, same = ui.run.lastEx === ui.run.exI && ui.run.lastEnd === !!ui.run.end && !ui.run.add;
    var head = '<div class="runhead"><button class="btn sm" data-a="run-close" aria-label="Quitter le mode séance (tes séries sont gardées)">✕ Quitter</button><div class="col" style="gap:0;align-items:center;min-width:0;flex:1"><b class="runtt">' + esc(String(x.g.title).split(' — ')[0]) + '</b><span class="small mu">' + (ui.run.end ? 'Bilan' : ui.run.add || !its.length ? 'Ajout d’un exercice' : 'Exercice ' + (ui.run.exI + 1) + ' / ' + its.length) + '</span></div>' + (its.length > 1 ? '<button class="btn sm icon" data-a="run-ord" aria-pressed="' + !!ui.run.ord + '" aria-label="Ordre des exercices">⇅</button>' : '') + '<button class="btn sm icon" data-a="run-mute" aria-pressed="' + !!tm.mute + '" aria-label="' + (tm.mute ? 'Activer le bip de fin de repos' : 'Couper le bip de fin de repos') + '">' + (tm.mute ? ICON.belloff : ICON.bell) + '</button></div>';
    var dots = '<div class="rundots" aria-label="Exercices">' + its.map(function (it, j) { var st = runState(x, it), on = !ui.run.end && !ui.run.add && j === ui.run.exI; return '<button class="rd ' + st + (on ? ' on' : '') + '" data-a="run-go" data-i="' + j + '" aria-label="' + esc(it.name) + '"' + (on ? ' aria-current="step"' : '') + '>' + (st === 'done' ? '✓' : st === 'skip' ? '–' : (j + 1)) + '</button>'; }).join('') + (isMuscuInst(x) ? '<button class="rd' + (ui.run.add && !ui.run.end ? ' on' : '') + '" data-a="run-add" aria-label="Ajouter un exercice">+</button>' : '') + '</div>';
    el.innerHTML = '<div class="run" role="dialog" aria-modal="true" aria-label="Mode séance">' + head + dots + runRestHtml() + '<div class="runbody">' + (ui.run.quit ? runQuitHtml(x) : ui.run.ord && its.length ? runOrderHtml(x) : ui.run.end ? runEndHtml(x) : ui.run.add || !its.length ? runAddHtml(x) : runExHtml(x, its[ui.run.exI], c)) + '</div></div>';
    var nb = el.querySelector('.runbody'); if (nb && same) nb.scrollTop = sc;
    ui.run.lastEx = ui.run.exI; ui.run.lastEnd = !!ui.run.end;
    var cur = el.querySelector('.rd.on'); if (cur && cur.scrollIntoView) try { cur.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
    drawTimer();
  };
  var runOwn = function (x) {
    var have = {}, own = [], seen = {};
    x.g.items.forEach(function (it) { have[normTxt(it.name)] = 1; });
    (x.p.kind === 'muscu' && !(x.s.extra && x.s.kind === 'plio') ? (x.p.sessions || []) : []).forEach(function (s0) { (s0.exercises || []).forEach(function (e) { var k = normTxt(e.name); if (seen[k] || have[k]) return; seen[k] = 1; own.push(e); }); });
    return own;
  };
  var runAddHtml = function (x) {
    if (x.s.extra && x.s.kind === 'plio') return plAddHtml(x);
    var own = runOwn(x), n = x.g.items.length;
    var h = '<h2 class="runname">' + (n ? 'Exercice suivant' : 'Premier exercice') + '</h2>';
    h += '<div class="col" style="gap:6px"><span class="small mu">Choisis dans la bibliothèque (plus de 150 exercices, poids du corps compris) ou tape un nom libre.</span><div class="row" style="flex-wrap:nowrap"><input class="in" data-rf="newEx" list="run-lib" autocomplete="off" enterkeyhint="done" placeholder="ex. Hip thrust" aria-label="Nom de l’exercice" value="' + esc(ui.run.newEx || '') + '" style="flex:1;min-width:0;min-height:52px;font-size:18px"><button class="btn primary" data-a="run-addname" style="min-height:52px">' + ICON.plus + 'Ajouter</button></div></div>';
    if (n) h += '<div class="row between"><button class="btn sm ghost" data-a="run-back">‹ Revenir aux exercices</button><button class="btn primary" data-a="run-endnow">' + ICON.check + 'Terminer la séance</button></div>';
    if (own.length) h += '<div class="col" style="gap:6px"><span class="small mu">Ceux de ton programme comptent pour tes 1RM et tes charges.</span><div class="xchips">' + own.map(function (e) { return '<button class="chip xchip" data-a="run-addref" data-ref="' + esc(e.id) + '">' + esc(e.name) + '</button>'; }).join('') + '</div></div>';
    if (!n) h += '<span class="small mu">Ajoute ton premier exercice, puis note tes séries au fur et à mesure. Tout s’enregistre comme une séance faite aujourd’hui.</span>';
    return libDatalist('run-lib') + h;
  };
  var plAddHtml = function (x) {
    var n = x.g.items.length, have = {}; x.g.items.forEach(function (it) { have[normTxt(it.name)] = 1; });
    var h = '<h2 class="runname">' + (n ? 'Exercice suivant' : 'Premier exercice') + '</h2>';
    h += '<div class="col" style="gap:6px"><span class="small mu">Bibliothèque de pliométrie (corde, extensive, intensive) ou nom libre.</span><div class="row" style="flex-wrap:nowrap"><input class="in" data-rf="newEx" list="run-pl" autocomplete="off" enterkeyhint="done" placeholder="ex. Pogo jumps" aria-label="Nom de l’exercice" value="' + esc(ui.run.newEx || '') + '" style="flex:1;min-width:0;min-height:52px;font-size:18px"><button class="btn primary" data-a="run-addname" style="min-height:52px">' + ICON.plus + 'Ajouter</button></div></div>';
    ['co', 'ex', 'in'].forEach(function (c) { var l = PL_LIB.filter(function (r) { return r[1] === c && !have[normTxt(r[0].split('|')[0])]; }); if (!l.length) return;
      h += '<div class="col" style="gap:6px"><span class="pltag pl-' + c + '" style="align-self:flex-start">' + PL_CAT[c] + '</span><div class="xchips">' + l.map(function (r) { var nm = r[0].split('|')[0]; return '<button class="chip xchip" data-a="run-addpl" data-n="' + esc(nm) + '">' + esc(nm) + '</button>'; }).join('') + '</div></div>'; });
    if (n) h += '<div class="row between"><button class="btn sm ghost" data-a="run-back">‹ Revenir aux exercices</button><button class="btn primary" data-a="run-endnow">' + ICON.check + 'Terminer la séance</button></div>';
    else h += '<span class="small mu">Ajoute tes exercices un par un et note tes contacts série par série. Tout s’enregistre comme une séance faite aujourd’hui (charge, contacts au sol).</span>';
    return '<datalist id="run-pl">' + PL_LIB.map(function (r) { return '<option value="' + esc(r[0].split('|')[0]) + '">' + PL_CAT[r[1]] + '</option>'; }).join('') + '</datalist>' + h;
  };
  /* Réglage rapide catégorie / appuis d'un exercice de séance plio libre */
  var plQuickHtml = function (x, it) {
    if (!(x.s.extra && x.s.kind === 'plio' && it.plio)) return '';
    var seg = function (k, m) { return '<div class="plq" role="group">' + Object.keys(m).map(function (v) { var on = it.plio[k] === v; return '<button class="' + (on ? 'on' : '') + '" data-a="run-plset" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + on + '">' + m[v] + '</button>'; }).join('') + '</div>'; };
    return '<div class="col" style="gap:6px">' + seg('cat', PL_CAT) + seg('app', PL_APP) + '</div>';
  };
  var runExtra = function (x) { return (x.p.extras || []).filter(function (z) { return z.id === x.s.id; })[0] || null; };
  var runSetExtra = function (x, patch) {
    var E = runExtra(x); if (!E) return;
    x.p.extras = x.p.extras.map(function (z) { return z.id === E.id ? Object.assign({}, z, patch) : z; }); persist(x.p);
  };
  var runAddEx = function (x, xe, raw) {
    var nid = addExTo(x, xe.name, raw); if (!nid) return -1;
    var x2 = findInst(ui.run.key), j = -1; if (x2) x2.g.items.forEach(function (it, i) { if (it.id === nid) j = i; });
    return j;
  };
  var runHasSets = function (x) { return x.g.items.some(function (it) { return getSets(runRaw(x, it)).length > 0; }); };
  var runDropEmpty = function (x) {
    if (!x || !x.s.extra || !x.s.free || runHasSets(x)) return false;
    var P0 = x.p; P0.extras = (P0.extras || []).filter(function (z) { return z.id !== x.s.id; }); if (P0.logs) delete P0.logs[x.w + '|' + x.s.id]; persist(P0);
    if (ui.sel === x.key) ui.sel = null; return true;
  };
  var runFree = function () {
    editBegin();
    var d = iso(T0), fd = parseISO(d), ps = xfPrograms('muscu', d), P0 = ps.filter(function (q) { return q.kind === 'muscu' && !q.hors; })[0] || horsProg(true);
    if (ui.run && !ui.run.open) { var old = findInst(ui.run.key); if (old) runDropEmpty(old); }
    var XE = { id: 'x' + uid(), extra: true, kind: 'muscu', date: d, day: dow(fd), name: 'Séance libre', dur: null, rpe: null, km: null, note: '', exercises: [], free: 1 };
    P0.extras = (P0.extras || []).concat([XE]); persist(P0);
    var key = P0.id + '|' + extraW(P0, XE) + '|' + XE.id;
    ui.view = 'semaine'; ui.weekStart = iso(mondayOf(fd)); ui.day = dow(fd); ui.sel = key; ui.xf = null; ui.edit = null; if (ui.hidden[P0.id]) ui.hidden[P0.id] = false;
    ui.run = { key: key, t0: Date.now(), exI: 0, end: false, add: true, open: true };
    runLock(true); wakeOn(); runSave(); drawRun(); render();
  };
  /* Séance de pliométrie libre, hors programme : rattachée au programme de pliométrie s'il y en a un, sinon au premier programme */
  var runFreePlio = function () {
    editBegin();
    var d = iso(T0), fd = parseISO(d), P0 = state.programs.filter(function (q) { return q.plio; })[0] || xfPrograms('fixe', d).filter(function (q) { return q.kind === 'fixe' && !q.hors; })[0] || horsProg(true);
    if (ui.run && !ui.run.open) { var old = findInst(ui.run.key); if (old) runDropEmpty(old); }
    var XE = { id: 'x' + uid(), extra: true, kind: 'plio', date: d, day: dow(fd), name: 'Pliométrie libre', dur: null, rpe: null, km: null, note: '', exercises: [], free: 1 };
    P0.extras = (P0.extras || []).concat([XE]); persist(P0);
    var key = P0.id + '|' + extraW(P0, XE) + '|' + XE.id;
    ui.view = 'semaine'; ui.weekStart = iso(mondayOf(fd)); ui.day = dow(fd); ui.sel = key; ui.xf = null; ui.edit = null; if (ui.hidden[P0.id]) ui.hidden[P0.id] = false;
    ui.run = { key: key, t0: Date.now(), exI: 0, end: false, add: true, open: true };
    runLock(true); wakeOn(); runSave(); drawRun(); render();
  };
  var runOpen = function (key) {
    var x = findInst(key); if (!x || !isMuscuInst(x)) return;
    if (!ui.run || ui.run.key !== key) { var f = runFirst(x), nx0 = !x.g.items.length && !!x.s.extra; ui.run = { key: key, t0: Date.now(), exI: f < 0 ? 0 : f, end: f < 0 && !nx0, add: nx0 }; }
    ui.run.open = true; ui.run.d = null; ui.run.more = null;
    runLock(true); wakeOn(); runSave(); drawRun();
  };
  /* Annuler une séance lancée par erreur : les séries notées sont effacées. Une séance libre disparaît,
     une séance prévue redevient « à faire » (sa note éventuelle est gardée). */
  var runCancelInst = function (x) {
    if (!x) return;
    if (x.s.extra && x.s.free) { var P0 = x.p; P0.extras = (P0.extras || []).filter(function (z) { return z.id !== x.s.id; }); if (P0.logs) delete P0.logs[x.w + '|' + x.s.id]; persist(P0); if (ui.sel === x.key) ui.sel = null; }
    else { var lg0 = (x.p.logs || {})[x.w + '|' + x.s.id]; if (lg0) { if (lg0.note) x.p.logs[x.w + '|' + x.s.id] = { note: lg0.note }; else delete x.p.logs[x.w + '|' + x.s.id]; } persist(x.p); }
    if (ui.run && ui.run.key === x.key) { holdOff(); ui.run = null; tm.end = 0; clearInterval(tm.iv); try { localStorage.removeItem(RUNK); } catch (e) {} runSave(); runLock(false); wakeOff(); drawRun(); drawTimer(); }
  };
  /* Menu « Quitter » quand des séries ont été notées : reprendre plus tard, terminer, ou annuler la séance */
  var runQuitHtml = function (x) {
    if (ui.run.quit === 'confirm') return '<div class="col" style="gap:10px;padding:8px 2px"><h3 style="margin:0">Annuler la séance ?</h3><p class="mu" style="margin:0">' +
      (x.s.extra && x.s.free ? 'La séance et les séries notées seront supprimées.' : 'Les séries notées seront effacées et la séance redeviendra « à faire ».') + '</p>' +
      '<button class="btn qbtn danger" data-a="run-cancel-yes">Oui, annuler la séance</button><button class="btn qbtn ghost" data-a="run-quit">Non, revenir</button></div>';
    return '<div class="col" style="gap:10px;padding:8px 2px"><h3 style="margin:0">Quitter la séance</h3>' +
      '<button class="btn qbtn primary" data-a="run-later">Reprendre plus tard<span class="small" style="display:block;font-weight:500;opacity:.85">tes séries sont gardées, la séance reste en cours</span></button>' +
      '<button class="btn qbtn" data-a="run-finish">Terminer maintenant<span class="small mu" style="display:block;font-weight:500">enregistre ce qui est fait</span></button>' +
      '<button class="btn qbtn danger" data-a="run-cancel">Annuler la séance<span class="small" style="display:block;font-weight:500;opacity:.85">lancée par erreur : efface les séries notées</span></button>' +
      '<button class="btn qbtn ghost" data-a="run-quit-back">Continuer la séance</button></div>';
  };
  var runClose = function (finish) {
    if (!ui.run) return;
    holdOff();
    if (finish) { ui.run = null; tm.end = 0; clearInterval(tm.iv); } else ui.run.open = false;
    runSave(); runLock(false); wakeOff(); drawRun(); drawTimer(); render();
  };
  var runAct = function (a, b) {
    if (a === 'run-free') { runFree(); return; }
    if (a === 'run-open') { var k0 = b.getAttribute('data-key'); if (!futureOk(k0)) return; runOpen(k0); render(); return; }
    if (!ui.run) return;
    var x = findInst(ui.run.key); if (!x) { runClose(true); return; }
    var it = ui.run.end ? null : x.g.items[ui.run.exI];
    var go = function (j) { holdOff(); ui.run.add = false; if (j < 0) { if (x.s.extra) ui.run.add = true; else ui.run.end = true; } else { ui.run.exI = j; ui.run.end = false; } ui.run.d = null; ui.run.more = null; };
    switch (a) {
      case 'run-close': if (runDropEmpty(x)) { runClose(true); toast('Séance vide : rien n’a été enregistré'); return; }
        if (x && !runHasSets(x)) { runClose(true); toast('Rien n’a été noté : la séance reste à faire'); return; } ui.run.quit = true; break;
      case 'run-quit': ui.run.quit = true; break;
      case 'run-quit-back': ui.run.quit = null; break;
      case 'run-later': ui.run.quit = null; runClose(false); toast('Séance en pause : reprends-la depuis l’accueil ou le plan'); return;
      case 'run-cancel': ui.run.quit = 'confirm'; break;
      case 'run-cancel-yes': runCancelInst(x); toast('Séance annulée'); render(); return;
      case 'run-finish':
        ui.run.quit = null;
        if (runDropEmpty(x)) { runClose(true); toast('Séance vide : rien n’a été enregistré'); return; }
        var mn = Math.round((Date.now() - num(ui.run.t0, Date.now())) / 60000);
        if (x.s.free) { var nm = String(ui.run.name != null ? ui.run.name : (x.s.name || '')).trim() || 'Séance libre', pt = { name: nm }; if (!num(x.s.dur, 0) && mn >= 5 && mn < 300) pt.dur = mn; runSetExtra(x, pt); if (runHasSets(x)) setLog(ui.run.key, { done: true, fin: Date.now(), reopen: null }); }
        else if (runHasSets(x) && mn >= 5 && mn < 300 && !num((x.log || {}).dur, 0)) setLog(ui.run.key, { done: true, dur: mn, fin: Date.now(), reopen: null });
        else if (runHasSets(x)) setLog(ui.run.key, { done: true, fin: (x.log || {}).fin || Date.now(), reopen: null });
        runClose(true); toast('Séance enregistrée'); return;
      case 'run-mute': tm.mute = !tm.mute; try { localStorage.setItem('planif-mute', tm.mute ? '1' : '0'); } catch (e) {} break;
      case 'run-go': go(num(b.getAttribute('data-i')) | 0); break;
      case 'run-back': ui.run.end = false; ui.run.add = false; if (!x.g.items.length) ui.run.add = true; break;
      case 'run-add': ui.run.add = true; ui.run.end = false; ui.run.newEx = ''; break;
      case 'run-endnow': ui.run.add = false; ui.run.end = true; tm.end = 0; clearInterval(tm.iv); break;
      case 'run-addref': var rf = b.getAttribute('data-ref'), re1 = findEx(x.p, rf); if (re1) { var ja = runAddEx(x, { id: rf, ref: rf, name: re1.name, lib: null }); if (ja >= 0) go(ja); else toast('Impossible d’ajouter « ' + re1.name + ' » à cette séance'); } break;
      case 'run-addpl': var ja2 = runAddEx(x, { name: b.getAttribute('data-n') }); if (ja2 >= 0) go(ja2); break;
      case 'run-plset': if (it && x.s.extra) { var E3 = runExtra(x), kk3 = b.getAttribute('data-k'), vv3 = b.getAttribute('data-v'); if (E3) runSetExtra(x, { exercises: (E3.exercises || []).map(function (z) { if (z.id !== it.id) return z; var q = Object.assign({}, z); q.pl = Object.assign(plDef(z.name), z.pl || {}); q.pl[kk3] = vv3; return q; }) }); } break;
      case 'run-addname':
        var inp = b.parentNode && b.parentNode.querySelector('[data-rf="newEx"]'), nn = String((inp && inp.value) || ui.run.newEx || '').trim();
        if (!nn) { toast('Tape le nom de l’exercice'); return; }
        var own1 = runOwn(x).filter(function (e) { return normTxt(e.name) === normTxt(nn); })[0], lbx = libFind(nn), jb;
        if (own1) jb = runAddEx(x, { id: own1.id, ref: own1.id, name: own1.name, lib: null });
        else { var dup = x.g.items.filter(function (it) { return normTxt(it.name) === normTxt(lbx ? libName(lbx) : nn) || normTxt(it.name) === normTxt(nn); })[0]; jb = dup ? x.g.items.indexOf(dup) : runAddEx(x, { id: 'xe' + uid(), ref: null, name: lbx ? libName(lbx) : nn, lib: lbx ? lbx[0] : null }, nn); }
        if (jb >= 0) {
          /* Exercice déjà dans la séance : on l'ouvre et, s'il est fini, on propose tout de suite une série de plus */
          ui.run.newEx = ''; go(jb);
          if (dup) { var xd = findInst(ui.run.key), itd = xd && xd.g.items[jb]; if (itd && runState(xd, itd) === 'done') { ui.run.more = itd.id; ui.run.d = null; } toast('« ' + itd.name + ' » est déjà dans la séance' + (itd && runState(xd, itd) === 'done' ? ' : ajoute une série' : '')); }
        } else toast('Impossible d’ajouter « ' + nn + ' » à cette séance'); break;
      case 'run-next': go(runNext(x, ui.run.exI)); break;
      case 'run-step': if (it) { var d = runDraft(x, it), f = b.getAttribute('data-f'); d[f] = Math.max(0, Math.round((num(d[f], 0) + num(b.getAttribute('data-d'))) * 100) / 100); } break;
      case 'run-rpe': if (it) { var d1 = runDraft(x, it), n = num(b.getAttribute('data-n')); d1.rpe = num(d1.rpe, 0) === n ? null : n; } break;
      case 'hold-go': if (it) { var dh = runDraft(x, it);
          try { if (!tm.ctx) { var ACh = window.AudioContext || window.webkitAudioContext; if (ACh) tm.ctx = new ACh(); } if (tm.ctx && tm.ctx.resume) tm.ctx.resume(); } catch (e) {}
          if (it.plio && it.plio.dos === 'int') ui.hold = { k: x.key, ex: it.id, ivl: true, rounds: Math.max(1, parseInt(it.sets, 10) || 1), work: num(it.plio.workNow, 0) || num(it.plio.work, 30), rest: num(it.plio.rest, 30), r: 1, ph: 'prep', t: Date.now(), lb: null }; else
          ui.hold = { k: x.key, ex: it.id, tgt: Math.max(1, Math.round(num(dh.reps, 0) || num(it.repsPlan, 0) || 30)), side: !!it.side, no: 1, ph: 'prep', t: Date.now(), lb: null };
          tm.end = 0; clearInterval(tm.iv); drawTimer(); clearInterval(hd.iv); hd.iv = setInterval(holdTick, 200); wakeOn();
          /* le décompte bien en vue, au-dessus du bouton « Série faite » */
          setTimeout(function () { var hb = $id('holdbox'); try { if (hb && hb.scrollIntoView) hb.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 30); } break;
      case 'hold-stop': var Hs = ui.hold; if (Hs && Hs.ivl) { holdOff(); break; } if (Hs) { if (Hs.ph === 'hold') { var el3 = Math.min(Hs.tgt, Math.floor((Date.now() - Hs.t) / 1000)); if (el3 >= 1) { holdEnd(el3); return; } } if (Hs.ph === 'sw') { holdEnd(Hs.tgt); return; } } holdOff(); break;
      case 'run-set':
        var ivOn = !!(ui.hold && ui.hold.ivl && ui.hold.ph !== 'end' && ui.hold.k === x.key && it && ui.hold.ex === it.id); if (!ivOn) holdOff();
        if (!it || !runLoggable(x, it)) break;
        var d2 = runDraft(x, it), z = {};
        ['kg', 'reps', 'rpe', 'miss'].forEach(function (f2) { if (d2[f2] !== '' && d2[f2] != null && isFinite(num(d2[f2], NaN))) z[f2] = num(d2[f2]); });
        if (!(it.plio && it.plio.cat === 'co')) delete z.miss;
        if (z.reps == null) { toast('Indique le nombre de reps'); return; }
        if (it.mode === 'reps' && !z.kg) delete z.kg;
        if (ui.run.sed && ui.run.sed.ex === it.id) { var sj = ui.run.sed.j; runSetAt(x, it, sj, z); ui.run.sed = null; ui.run.d = null; toast('Série ' + (sj + 1) + ' modifiée'); break; }
        var wasMore = ui.run.more === it.id;
        runPush(x, it, z); x = findInst(ui.run.key); ui.run.d = null; ui.run.more = null;
        if (ivOn) { toast('Tour noté · le minuteur continue'); break; }
        var ssn = wasMore || runOpenEnd(x) ? null : ssStep(x, ui.run.exI);
        if (ssn) { var nx = x.g.items[ssn.j];
          if (ssn.rest) { startTimer(it.rest || '2 min'); tm.label = 'Repos · ensuite ' + nx.grp + nx.gi + ' ' + nx.name; }
          else { tm.end = 0; clearInterval(tm.iv); toast('Enchaîne : ' + nx.grp + nx.gi + ' ' + nx.name); }
          go(ssn.j); break; }
        if (wasMore || runOpenEnd(x) || getSets(runRaw(x, it)).length < runNx(x, it)) startTimer(it.rest || '2 min');
        else { var nj = runNext(x, ui.run.exI); if (nj < 0) { if (x.s.extra) startTimer(it.rest || '2 min'); else { tm.end = 0; clearInterval(tm.iv); } go(-1); } else { startTimer(it.rest || '2 min'); tm.label = 'Repos · ensuite ' + x.g.items[nj].name; go(nj); } }
        break;
      case 'run-undo': if (it) { runPush(x, it, null); ui.run.d = null; ui.run.sed = null; } break;
      case 'run-less': if (it) { var nl = runNx(x, it), dl = getSets(runRaw(x, it)).length; if (runOpenEnd(x) || nl <= Math.max(1, dl)) break;
          runSetLess(x, it, runLessOf(x, it) + 1); ui.run.d = null; ui.run.more = null; toast(dl >= nl - 1 ? 'Série retirée · exercice terminé' : 'Série prévue retirée'); } break;
      case 'run-lessundo': if (it && runLessOf(x, it) > 0) { runSetLess(x, it, runLessOf(x, it) - 1); ui.run.d = null; toast('Série remise'); } break;
      case 'run-sed': if (it) { var jj = num(b.getAttribute('data-j'), -1); ui.run.sed = ui.run.sed && ui.run.sed.ex === it.id && ui.run.sed.j === jj ? null : { ex: it.id, j: jj }; ui.run.d = null; ui.run.more = null; } break;
      case 'run-sedx': ui.run.sed = null; ui.run.d = null; break;
      case 'run-setdel': if (it && ui.run.sed && ui.run.sed.ex === it.id) { var dj = ui.run.sed.j; runSetAt(x, it, dj, null); ui.run.sed = null; ui.run.d = null; toast('Série ' + (dj + 1) + ' supprimée'); } break;
      /* Ordre et supersets pendant la séance */
      case 'run-ord': ui.run.ord = !ui.run.ord; ui.run.sed = null; break;
      case 'run-ssmode': ui.run.ssMode = !ui.run.ssMode; break;
      case 'run-mv': var cur0 = x.g.items[ui.run.exI], ids0 = x.g.items.map(function (e) { return e.id; }), ia = ids0.indexOf(b.getAttribute('data-ex')), ib = ia + num(b.getAttribute('data-d'), 0);
        if (ia >= 0 && ib >= 0 && ib < ids0.length) { var t0 = ids0[ia]; ids0[ia] = ids0[ib]; ids0[ib] = t0; x.p.orders = x.p.orders || {}; x.p.orders[x.w + '|' + x.s.id] = ids0; persist(x.p); x = findInst(ui.run.key);
          if (cur0) { var ni = x.g.items.map(function (e) { return e.id; }).indexOf(cur0.id); if (ni >= 0) ui.run.exI = ni; } }
        break;
      case 'run-ss': var sid = b.getAttribute('data-ex'), itA = x.g.items.filter(function (e) { return e.id === sid; })[0];
        if (itA) { var oid = itA.origId || itA.id, kss = x.w + '|' + x.s.id + '|+ss'; x.p.overrides = x.p.overrides || {}; var so = Object.assign({ on: [], off: [] }, x.p.overrides[kss] || {}), linked = !!itA.ssNext;
          so.on = (so.on || []).filter(function (q) { return q !== oid; }); so.off = (so.off || []).filter(function (q) { return q !== oid; });
          if (linked) { var tpl = findEx(x.p, oid); if (tpl && num(tpl.ss, 0) > 0) so.off.push(oid); } else so.on.push(oid);
          if (so.on.length || so.off.length) x.p.overrides[kss] = so; else delete x.p.overrides[kss];
          persist(x.p); toast(linked ? 'Superset défait' : 'Superset : pas de repos entre les deux'); }
        break;
      case 'run-rm': if (it && canRmEx(x, it)) { var nm0 = it.name; rmEx(x, it); x = findInst(ui.run.key); var nl2 = x ? x.g.items.length : 0; ui.run.d = null; tm.end = 0; clearInterval(tm.iv);
          if (!nl2) { ui.run.end = true; ui.run.exI = 0; } else ui.run.exI = Math.min(ui.run.exI, nl2 - 1); toast(nm0 + ' retiré de la séance · « Remettre » dans le détail'); } break;
      case 'run-skip': if (it && !getSets(runRaw(x, it)).length) { runSkip(x, it, true); x = findInst(ui.run.key); } go(runNext(x, ui.run.exI)); break;
      case 'run-unskip': if (it) runSkip(x, it, false); ui.run.d = null; break;
      case 'run-rmex': if (it && runOpenEnd(x) && !getSets(runRaw(x, it)).length) { var E1 = runExtra(x); if (E1) { runSetExtra(x, { exercises: (E1.exercises || []).filter(function (z) { return z.id !== it.id; }) }); x = findInst(ui.run.key); var nl = x ? x.g.items.length : 0; if (!nl) { ui.run.add = true; ui.run.exI = 0; } else ui.run.exI = Math.min(ui.run.exI, nl - 1); ui.run.d = null; } } break;
      case 'run-swap': if (it) ui.run.swap = it.id; break;
      case 'run-swcancel': ui.run.swap = null; break;
      case 'run-swpick': case 'run-swundo':
        if (it) {
          if (a === 'run-swundo') doSwap(x, it, null);
          else { var cont2 = b.closest('.swp'), sn2 = b.getAttribute('data-n') || String(((cont2 && cont2.querySelector('[data-swn]')) || {}).value || '').trim(), lb2 = libFind(sn2);
            if (!sn2) { toast('Choisis ou tape un exercice'); return; } doSwap(x, it, lb2 ? libName(lb2) : sn2, false); }
        }
        ui.run.swap = null; ui.run.d = null; break;
      case 'run-more': if (it) { ui.run.more = it.id; ui.run.d = null; } break;
      case 'run-rest': var dd = num(b.getAttribute('data-d')); if (!dd) { tm.end = 0; clearInterval(tm.iv); } else if (tm.end) { tm.end = Math.max(Date.now() + 1000, tm.end + dd * 1000); tm.beeped = false; } break;
      case 'run-srpe': var sn = num(b.getAttribute('data-n')); setLog(ui.run.key, { done: true, rpe: (x.log && x.log.rpe === sn) ? null : sn }); break;
    }
    runSave(); drawRun(); render();
  };
  var runBtnHtml = function (x) {
    if (!isMuscuInst(x)) return '';
    var act = !!(ui.run && ui.run.key === x.key), f = runFirst(x), empty = !!x.s.extra && !x.g.items.length;
    if (!empty && !x.g.items.some(function (it) { return runLoggable(x, it); })) return '';
    if (f < 0 && !act && !empty) return '';
    var started = act || x.g.items.some(function (it) { var st = runState(x, it); return st === 'done' || st === 'part' || st === 'skip'; });
    return '<button class="btn primary runbtn" data-a="run-open" data-key="' + esc(x.key) + '">' + ICON.play + ' ' + (started ? 'Reprendre la séance' : 'Démarrer la séance') + '</button>';
  };
  var detailHtml = function (x) {
    if (!x) return '<div class="card col"><h2>Détail de la séance</h2><p class="mu">Touche une séance pour voir les exercices, séries et charges, puis note ton RPE quand elle est faite.</p></div>';
    var c = colorOf(x.p), log = x.log || {}, adv = adviceFor(x);
    var items = x.g.items.map(function (it) {
      if (isMuscuInst(x)) return muscuItemHtml(x, it);
      var ek = x.key + '|' + it.id, editing = ui.edit === ek;
      var ov = (x.p.overrides || {})[x.w + '|' + x.s.id + '|' + it.id];
      return '<div class="it"><span class="n">' + esc(it.name) + (it.edited && !x.s.extra ? ' <span class="small" style="color:var(--warn)">· modifié</span>' : '') + '</span><span class="s">' + esc(it.scheme) + '</span><span class="no">' + esc(it.note) + '</span><span class="lo" style="color:' + c + '">' + esc(it.load) + '</span>' + realHtml(x, it) +
        (editing ? '<div class="ed"><input class="in" id="ov-scheme" placeholder="Schéma (ex. 4×6)" value="' + esc(ov && ov.scheme || '') + '" aria-label="Schéma pour cette semaine"><input class="in" id="ov-load" placeholder="Charge (ex. 82,5 kg)" value="' + esc(ov && ov.load || '') + '" aria-label="Charge pour cette semaine"><button class="btn sm primary" data-a="ov-save" data-key="' + esc(ek) + '">OK</button>' + (ov ? '<button class="btn sm ghost" data-a="ov-clear" data-key="' + esc(ek) + '">Rétablir</button>' : '') + '<button class="btn sm ghost" data-a="ov-cancel">Annuler</button></div>'
          : x.s.extra ? '' : '<div style="grid-column:1/-1"><button class="btn sm b-edit" style="margin-top:6px" data-a="ov-edit" data-key="' + esc(ek) + '">Modifier pour cette semaine</button></div>') + '</div>';
    }).join('');
    if (isMuscuInst(x)) items += removedHtml(x) + addExHtml(x);
    var RPEC = ['#3E7F73', '#4E9A7F', '#62AD84', '#86B86F', '#B5BE5E', '#D9B44F', '#E79A45', '#EC7D43', '#E8603F', '#C83A31'];
    var plan = Math.round(x.g.rpe);
    var rpe = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { var on = log.rpe === n, fill = log.rpe && n <= log.rpe; return '<button data-a="rpe" data-key="' + esc(x.key) + '" data-n="' + n + '" aria-pressed="' + on + '" aria-label="RPE ' + n + '" class="' + (on ? 'on' : '') + (n === plan ? ' plan' : '') + '" style="background:' + (fill ? RPEC[n - 1] : tint(RPEC[n - 1], 0.22)) + '"><span>' + n + '</span></button>'; }).join('');
    var rpeLab = log.rpe ? 'RPE ' + log.rpe + ' · ' + Math.max(0, 10 - log.rpe) + ' en réserve' : 'Touche l’échelle';
    var tparts = String(x.g.title).split(' — '), ttl = x.p.kind === 'muscu' && tparts.length > 1 && tparts[1].trim() ? tparts.slice(1).join(' — ') : x.g.title;
    var g0 = progressOf(x), st0 = g0 ? g0.state : (log.done ? 'finie' : 'avenir'), mu0 = isMuscuInst(x);
    var est0 = g0 && g0.est ? g0.est : x.g.dur, tn0 = Math.round(x.g.items.reduce(function (a, it) { return a + num(it.ton, 0); }, 0));
    var tile = function (v, l) { return '<div><b>' + v + '</b><span>' + l + '</span></div>'; };
    var tiles = st0 === 'avenir' ? '<div class="dtiles">' + tile((mu0 ? '≈ ' : '') + est0 + ' min', 'durée') + (mu0 && x.g.items.length ? tile(x.g.items.length, 'exercice' + (x.g.items.length > 1 ? 's' : '')) : tile('RPE ' + fmtN(x.g.rpe), 'visé')) + (tn0 ? tile(fmtN(Math.round(tn0 / 100) / 10) + ' t', 'tonnage prévu') : tile(x.g.ua + ' UA', 'charge prévue')) + '</div>' : '';
    var moreOn = ui.more === x.key || ui.moveOpen === x.key || ui.copyOpen === x.key;
    var dots3 = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>', chevUp = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
    var canCx = !x.s.extra && st0 !== 'finie' && !(log && log.done);
    if (ui.cancelAsk === x.key && canCx) {
      var len = progLen(x.p), last = x.w >= len, already = !!(x.p.pauses || {})[x.w], endD = progEnd(x.p), endN = addDays(endD, 7), nMon = addDays(progStart(x.p), x.w * 7);
      var dm = function (d) { return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }); };
      moreOn = false;
      var cx = '<div class="cxd" role="group" aria-label="Supprimer la séance"><b>Supprimer cette séance du ' + esc(dLabel(x.date).toLowerCase()) + ' ?</b>' +
        '<span class="small t2">Elle disparaît de la semaine, de la charge et des chiffres. Tu pourras la rétablir.</span>' +
        '<button class="cxo" data-a="cancel-keep" data-key="' + esc(x.key) + '"><b>Garder la suite comme prévu</b><span>La progression continue normalement la semaine prochaine.</span></button>' +
        (last ? '' : already ? '<p class="small t2" style="margin:0">La suite de « ' + esc(x.p.name || KIND[x.p.kind].label) + ' » est déjà décalée d’une semaine à partir d’ici (autre séance supprimée cette semaine).</p>'
          : '<button class="cxo" data-a="cancel-shift" data-key="' + esc(x.key) + '"><b>Décaler la suite d’une semaine</b><span>Dès la semaine du ' + dm(nMon) + ', chaque séance de « ' + esc(x.p.name || KIND[x.p.kind].label) + ' » reprend le contenu prévu une semaine plus tôt : tu reprends là où tu en étais. Fin du programme le ' + dm(endN) + ' au lieu du ' + dm(endD) + '.</span></button>') +
        '<div class="row" style="gap:8px"><button class="btn sm ghost" data-a="move-open" data-key="' + esc(x.key) + '">Plutôt la déplacer</button><button class="btn sm ghost" data-a="cancel-no">Annuler</button></div></div>';
    }
    var more = moreOn ? '<div class="acts2 morep">' + (x.s.extra ? extraBarHtml(x) : moveHtml(x)) + copyHtml(x) + (canCx ? '<button class="btn sm b-skip" style="align-self:flex-start" data-a="cancel-ask" data-key="' + esc(x.key) + '">' + ICON.trash + 'Supprimer cette séance</button>' : '') + (mu0 && ui.reorder !== x.key ? '<div class="row" style="gap:8px"><button class="btn sm ghost" data-a="reorder" data-key="' + esc(x.key) + '">Réorganiser les exercices</button><button class="btn sm ghost" data-a="ex-all" data-key="' + esc(x.key) + '">' + (x.g.items.every(function (it) { return (ui.exOpen || {})[x.key + '|' + it.id]; }) ? 'Tout replier' : 'Tout ouvrir') + '</button></div>' : '') + '</div>' : '';
    return '<div class="card col dsel" id="psel" style="gap:12px;--c:' + c + '">' +
      '<div class="dhd"><div class="grow" style="min-width:0"><span class="be ec">' + esc(x.p.name || KIND[x.p.kind].label) + (x.s.extra ? '' : ' · S' + x.w + '/' + progLen(x.p)) + '</span><h2 class="dtt">' + esc(ttl) + '</h2><span class="mu" style="display:block;font-size:13.5px;margin-top:2px">' + esc(dLabel(x.date)) + ' · ' + esc(x.g.meta) + (st0 === 'avenir' && tn0 ? ' · ' + x.g.ua + ' UA' : '') + '</span></div>' +
      '<button class="btn icon bare" data-a="more" data-key="' + esc(x.key) + '" aria-expanded="' + moreOn + '" aria-label="Autres actions : déplacer, copier, réorganiser">' + dots3 + '</button>' + (wide() ? '' : '<button class="btn icon bare" data-a="sel" data-key="' + esc(x.key) + '" data-day="' + dow(x.date) + '" aria-label="Refermer la séance">' + chevUp + '</button>') + '</div>' + (typeof cx === 'string' ? cx : '') + more + tiles +
      fxTwinHtml(x) + (st0 === 'avenir' ? '' : progressHtml(x)) + (st0 === 'finie' ? summaryHtml(x, true) + debriefHtml(x) : '') + runBtnHtml(x) + skBoxHtml(x) + plBoxHtml(x) + crossAlert(x) + (mu0 ? '<div class="row between" style="margin-top:4px"><b class="small">' + (x.s.extra ? 'Exercices · note tes séries réelles' : 'Exercices') + '</b>' + (ui.reorder === x.key ? '<span class="row">' + ((x.p.orders || {})[x.w + '|' + x.s.id] ? (x.s.extra ? '' : '<button class="btn sm ghost" data-a="ord-all" data-key="' + esc(x.key) + '">Garder cet ordre pour tout le cycle</button>') + '<button class="btn sm ghost" data-a="ord-reset" data-key="' + esc(x.key) + '">' + (x.s.extra ? 'Ordre d’origine' : 'Ordre du plan') + '</button>' : '') + '<button class="btn sm primary" data-a="reorder" data-key="">Terminé</button></span>' : (g0 && g0.tot ? '<span class="small mu">' + g0.done + ' / ' + g0.tot + ' fait' + (g0.tot > 1 ? 's' : '') + '</span>' : '')) + '</div>' : '') + '<div class="items">' + items + '</div>' +
      '<div class="col" style="border-top:1px solid var(--bd);padding-top:12px;gap:10px">' +
      '<button class="btn" data-a="done" data-key="' + esc(x.key) + '" aria-pressed="' + isFin(x) + '" style="min-height:48px;' + (isFin(x) ? 'border-color:var(--ok);color:var(--pl-onok,#0F1215);background:var(--ok)' : 'border-color:rgba(127,224,201,.6);color:var(--ok);background:rgba(127,224,201,.10)') + '">' + ICON.check + (isFin(x) ? 'Séance faite' : 'Marquer comme faite') + '</button>' +
      '<div class="col" style="gap:6px"><div class="row between"><span class="small mu">' + (x.s.extra ? 'RPE ressenti' : 'RPE ressenti · repère blanc = prévu (' + fmtN(x.g.rpe) + ')') + '</span><b class="small">' + rpeLab + '</b></div><div class="rpe" role="group" aria-label="RPE ressenti, de 1 à 10">' + rpe + '</div><div class="rpe-ends small mu"><span>Très facile</span><span>Maximal</span></div></div>' +
      runMeasHtml(x) + painHtml(x) +
      '<label class="field"><span>' + (isRunInst(x) ? 'Note (sensations, parcours, météo…)' : 'Note (sensations, douleur, charges réelles…)') + '</span><textarea class="in" data-note="' + esc(x.key) + '" rows="2">' + esc(log.note || '') + '</textarea></label>' +
      (adv ? '<div class="advice' + (adv.warn ? ' warn' : '') + '">' + esc(adv.text) + (adv.adj ? '<div style="margin-top:8px"><button class="btn sm" data-a="adj" data-key="' + esc(x.key) + '" data-d="' + adv.adj + '">' + (adv.adj > 0 ? 'Monter la référence de 2,5 kg' : 'Baisser la référence de 2,5 kg') + '</button></div>' : '') + '</div>' : '') +
      '</div></div>';
  };
  var findInst = function (key) {
    if (!key) return null;
    var parts = key.split('|'), p = progById(parts[0]); if (!p) return null;
    var w = num(parts[1]) | 0, s = null; sessList(p).forEach(function (z) { if (z.id === parts[2]) s = z; });
    var xe = (p.extras || []).filter(function (z) { return z.id === parts[2]; })[0];
    if (xe) { var xw = extraW(p, xe), xg = gen(p, xe, xw); if (!xg) return null; return { p: p, s: xe, w: xw, g: xg, key: p.id + '|' + xw + '|' + xe.id, date: parseISO(xe.date), moved: false, log: (p.logs || {})[xw + '|' + xe.id] || null }; }
    if (!s || w < 1 || w > progLen(p)) return null;
    var date = addDays(progStart(p), (w - 1) * 7 + effDay(p, s, w));
    var g = gen(p, s, w); if (!g) return null;
    return { p: p, s: s, w: w, g: g, key: key, date: date, moved: effDay(p, s, w) !== (num(s.day, 0) | 0), log: (p.logs || {})[w + '|' + s.id] || null };
  };
  var startsThisWeek = function (mon) { return visible().some(function (p) { return weekOf(p, mon) === 1; }); };
  var weekAlerts = function (mon, st) {
    var out = [], prev = weekStats(addDays(mon, -7));
    if (prev.ua > 0 && st.ua > 0 && !startsThisWeek(mon)) {
      var v = (st.ua - prev.ua) / prev.ua * 100;
      if (v > 15) out.push(prev.light ? { warn: false, text: 'Reprise après une semaine allégée : charge interne +' + Math.round(v) + ' %. C’est attendu, surveille les sensations (tendons) dans les 24 h.' } : { warn: true, text: 'Charge interne +' + Math.round(v) + ' % par rapport à la semaine précédente : au-dessus du repère de 15 %.' });
    }
    visible().forEach(function (p) {
      var w = weekOf(p, mon); if (!w) return;
      if (p.kind === 'muscu') { var sp = muscuSpec(p, w); if (sp && sp.deload) out.push({ warn: false, text: (p.name || 'Muscu') + ' : semaine de décharge, technique propre et pas de record.' }); if (sp && sp.test) out.push({ warn: false, text: (p.name || 'Muscu') + ' : semaine test 1RM, arrive reposé et allège les autres activités.' }); }
      if (p.kind === 'course' && w > 1) {
        var cur = 0, pv = 0; (p.runs || []).forEach(function (rs) { cur += genRun(p, rs, w).runMin; pv += genRun(p, rs, w - 1).runMin; });
        extrasIn(p, w).forEach(function (e) { if (e.kind === 'course') cur += num(e.dur, 0); }); extrasIn(p, w - 1).forEach(function (e) { if (e.kind === 'course') pv += num(e.dur, 0); });
        var cap = num(p.capPct, 15);
        if (pv > 0 && !runIsDeload(p, gwOf(p, w - 1)) && (cur - pv) / pv * 100 > cap + 0.5) out.push({ warn: true, text: (p.name || 'Course') + ' : volume de course +' + Math.round((cur - pv) / pv * 100) + ' % (garde-fou fixé à ' + cap + ' %). Réduis la progression ou la durée de départ.' });
        if (runIsDeload(p, gwOf(p, w))) out.push({ warn: false, text: (p.name || 'Course') + ' : semaine allégée (−' + num(p.deloadPct, 25) + ' %).' });
      }
    });
    for (var i = 0; i < 7; i++) instancesOn(addDays(mon, i)).forEach(function (x) { if (x.log && x.log.rpe && x.log.rpe - x.g.rpe >= 2) out.push({ warn: true, text: JOURSL[i] + ' : ' + x.g.title + ' notée RPE ' + x.log.rpe + ' pour ' + fmtN(x.g.rpe) + ' prévu. Allège la prochaine séance du même type.' }); });
    return out;
  };
  var weekHtml = function () {
    var W = wide(), mon = parseISO(ui.weekStart), sun = addDays(mon, 6);
    var st = weekStats(mon), prev = weekStats(addDays(mon, -7));
    var range = mon.getDate() + (mon.getMonth() !== sun.getMonth() ? ' ' + MOIS[mon.getMonth()] : '') + ' – ' + sun.getDate() + ' ' + MOIS[sun.getMonth()] + ' ' + sun.getFullYear();
    var progLabels = visible().map(function (p) { var w = weekOf(p, mon); if (!w) return ''; var ex = p.kind === 'muscu' ? (function () { var sp = muscuSpec(p, w); return sp ? ' · ' + sp.ph : ''; })() : ''; return pillHtml(p, (p.name || KIND[p.kind].label) + ' S' + w + '/' + progLen(p) + ex); }).filter(Boolean).join('');
    var days = [];
    for (var i = 0; i < 7; i++) days.push({ d: addDays(mon, i), list: instancesOn(addDays(mon, i)) });
    var all = []; days.forEach(function (x) { all = all.concat(x.list); });
    if (!all.some(function (x) { return x.key === ui.sel; })) {
      var pick = W ? (days[ui.day] && days[ui.day].list[0] ? days[ui.day].list[0] : all[0]) : null;   /* téléphone : rien d'ouvert d'office, la séance du jour reste en couleur */
      ui.sel = pick ? pick.key : null;
    }
    var sel = findInst(ui.sel);
    var v = prev.ua > 0 && !startsThisWeek(mon) ? (st.ua - prev.ua) / prev.ua * 100 : null;
    /* Semaine à venir : on montre le prévu. Semaine en cours ou passée : le fait en grand,
       le prévu en dessous, pour ne jamais confondre les deux. */
    var fut = mon > T0, fin = sun < T0, pc = function (a, b) { return Math.round((a - b) / b * 100); };
    var vd = fin && prev.uaDone > 0 && !startsThisWeek(mon) ? pc(st.uaDone, prev.uaDone) : null;
    var hot = v != null && v > 15 && !prev.light;
    /* Chiffres de la semaine sur une ligne (le détail en tuiles est sur l'accueil) */
    var kq = function (v, sub, col, lab, a, b) { return '<div class="kq" role="group" aria-label="' + lab + '"><span class="v"' + (col ? ' style="color:' + col + '"' : '') + '>' + v + '</span><span class="small mu">' + sub + '</span><i><i style="width:' + (!fut && b > 0 ? Math.min(100, Math.round(a / b * 100)) : 0) + '%;background:' + (col || 'var(--tx)') + '"></i></i></div>'; };
    var kNote = fut ? (v != null ? 'Charge prévue : ' + (v >= 0 ? '+' : '') + Math.round(v) + ' % vs semaine préc.' : (startsThisWeek(mon) ? 'Début de programme' : ''))
      : (vd != null ? 'Charge faite : ' + (vd >= 0 ? '+' : '') + vd + ' % vs semaine préc.' : (hot ? 'Charge prévue : +' + Math.round(v) + ' % vs semaine préc.' : ''));
    var kpis = '<div class="kline">' +
      kq(fut ? st.total : st.done + ' / ' + st.total, fut ? (st.total > 1 ? 'séances prévues' : 'séance prévue') : 'du plan', 'var(--ok)', 'Séances', st.done, st.total) +
      kq(thou(fut ? st.ua : st.uaDone), fut ? 'UA prévues' : '/ ' + thou(st.ua) + ' UA', '', 'Charge', st.uaDone, st.ua) +
      kq(fmtN((fut ? st.ton : st.tonDone) / 1000) + ' t', fut ? 'prévues' : '/ ' + fmtN(st.ton / 1000) + ' t', kc('#FF9F43'), 'Tonnage', st.tonDone, st.ton) +
      kq((fut ? st.runMin : st.runDone) + ' min', fut ? 'course prévue' : '/ ' + st.runMin + ' min', kc('#7FE0C9'), 'Course', st.runDone, st.runMin) + '</div>' +
      (kNote ? '<div class="small" style="margin-top:-6px;text-align:center;' + (hot ? 'color:var(--warn);font-weight:600' : 'color:var(--mu)') + '">' + kNote + '</div>' : '');
    var alerts = weekAlerts(mon, st).map(function (a) { return '<div class="alert' + (a.warn ? ' warn' : '') + '">' + (a.warn ? ICON.warn : ICON.info) + '<span>' + esc(a.text) + '</span></div>'; }).join('');
    var main;
    if (W) {
      main = '<div class="wgrid">' + days.map(function (x, i) { var isT = iso(x.d) === iso(T0); return '<div class="dcol' + (isT ? ' today' : '') + '"><div class="dhead"><span class="dname">' + JOURS[i] + '</span><span class="dnum' + (isT ? ' today' : '') + '">' + x.d.getDate() + '</span></div>' + (x.list.length ? x.list.map(function (s) { return sessCardHtml(s, false); }).join('') : '<div class="rest">Repos</div>') + cxRows(x.d) + '</div>'; }).join('') + '</div>';
    } else {
      /* Téléphone : la semaine en liste. Les 7 jours et les chiffres sont sur l'accueil ; ici, les programmes de la semaine puis toutes les séances, jour par jour. */
      var curW = iso(mon) === iso(mondayOf(T0)), tt0 = function (t) { var q = String(t || '').split(' — '); return q.length > 1 && q[1].trim() ? q.slice(1).join(' — ') : String(t || ''); };
      var chev = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      var allW = []; for (var j2 = 0; j2 < 7; j2++) allW = allW.concat(instancesOn(addDays(mon, j2), true));
      var progs = state.programs.map(function (p) { var w = weekOf(p, mon); if (!w) return ''; var c = colorOf(p), off = !!ui.hidden[p.id], n = progLen(p), info = '';
        if (p.kind === 'muscu') { var sp = muscuSpec(p, w); if (sp) info = sp.ph + (sp.s && sp.r ? ' · ' + sp.s + '×' + sp.r + (sp.p ? ' @ ' + fmtN(sp.p) + ' %' : '') : ''); }
        else { var xi = allW.filter(function (z) { return z.p.id === p.id; })[0]; if (xi) { var pi = xi.g.items.filter(function (it) { return it.plan; })[0]; info = pi ? 'palier ' + String(pi.scheme).replace('×', ' × ') : (xi.g.short || xi.g.title); if (xi.g.light) info += ' · semaine allégée'; } }
        return '<button class="pgl' + (off ? ' off' : '') + '" data-a="toggle" data-id="' + p.id + '" aria-pressed="' + !off + '" aria-label="' + esc(p.name || KIND[p.kind].label) + ', semaine ' + w + ' sur ' + n + (off ? ', masqué' : '') + '. Afficher ou masquer"><span class="dot" style="background:' + (off ? 'var(--mu)' : c) + '"></span><span class="grow" style="min-width:0"><span class="pgt"><b>' + esc(p.name || KIND[p.kind].label) + '</b>' + (off ? ' · masqué' : info ? ' · ' + esc(info) : '') + '</span><i><i style="width:' + Math.round(w / n * 100) + '%;background:' + (off ? 'var(--mu)' : c) + '"></i></i></span><span class="small mu">S' + w + '/' + n + '</span></button>'; }).filter(Boolean).join('');
      var rowHtml = function (x) {
        if (ui.sel === x.key) return detailHtml(x);
        var c = colorOf(x.p), pgs = progressOf(x), done = pgs ? pgs.state === 'finie' : !!(x.log && x.log.done), enc = !!pgs && pgs.state === 'encours', isT = iso(x.date) === iso(T0), mu = isMuscuInst(x), tt = function (t) { return x.p.kind === 'muscu' ? tt0(t) : String(t || ''); };
        var est = pgs && pgs.est ? pgs.est : x.g.dur, tn = Math.round(x.g.items.reduce(function (a, it) { return a + num(it.ton, 0); }, 0)), k = esc(x.key), dd = ' data-day="' + dow(x.date) + '"';
        var facts = [est ? (mu ? '≈ ' : '') + est + ' min' : '', mu && x.g.items.length ? x.g.items.length + ' exercice' + (x.g.items.length > 1 ? 's' : '') : '', tn ? fmtN(Math.round(tn / 100) / 10) + ' t' : ''].filter(Boolean).join(' · ');
        if (!mu) facts = x.g.meta || facts;
        var lead = esc(x.p.name || KIND[x.p.kind].label) + (x.s.extra ? '' : ' · S' + x.w + '/' + progLen(x.p)), mv = x.moved ? ' · déplacée' : '';
        if (enc) return '<div class="sess band edge" style="--c:' + c + '"><button class="bm" data-a="sel" data-key="' + k + '"' + dd + '><span class="be ec">En cours · ' + lead + '</span><span class="bt">' + esc(tt(x.g.title)) + '</span><span class="bs">' + pgs.done + ' exercice' + (pgs.done > 1 ? 's' : '') + ' sur ' + pgs.tot + (pgs.left ? ' · reste ≈ ' + pgs.left + ' min' : '') + '</span></button><button class="btn primary sm" style="flex:none" data-a="run-open" data-key="' + k + '">Reprendre</button></div>';
        if (isT && !done) { var hex = String(x.p.color || KIND[x.p.kind].color);
          return '<div class="sess band fill" style="--c:' + esc(hex) + ';--on:' + onCol(hex) + '"><button class="bm" data-a="sel" data-key="' + k + '"' + dd + ' aria-expanded="false" aria-label="' + esc(tt(x.g.title)) + ' : ouvrir la séance"><span class="be">' + lead + '</span><span class="bt">' + esc(tt(x.g.title)) + '</span><span class="bs">' + esc(facts || x.g.meta) + mv + '</span></button><button class="bx" data-a="sel" data-key="' + k + '"' + dd + ' aria-hidden="true" tabindex="-1">' + chev + '</button>' + (mu && runBtnHtml(x) ? '<button class="bgo" data-a="run-open" data-key="' + k + '" aria-label="Démarrer ' + esc(tt(x.g.title)) + '">' + ICON.play + '</button>' : '') + '</div>'; }
        var sd = sessTon(x), sub = done ? [pgs && pgs.dur ? pgs.dur + ' min' : (x.log && x.log.dur ? x.log.dur + ' min' : ''), sd && sd.ton ? fmtN(Math.round(sd.ton / 100) / 10) + ' t' : '', x.log && x.log.rpe ? 'RPE ' + x.log.rpe : ''].filter(Boolean).join(' · ') || lead : (facts || x.g.meta);
        return '<button class="arow" data-a="sel" data-key="' + k + '"' + dd + '><span class="dot" style="' + (done ? 'background:' + c : 'border:1.5px solid ' + c) + '"></span><span class="grow" style="min-width:0"><b>' + esc(tt(x.g.title)) + '</b><span class="small mu">' + esc(sub) + mv + '</span></span>' + (done ? '<span class="done-tag">' + ICON.check + 'Faite</span>' : iso(x.date) < iso(T0) ? '<span class="small mu" style="flex:none;width:auto">Pas faite</span>' : '') + '<span class="arr">›</span></button>';
      };
      var evsOn = function (d) { return events().filter(function (e) { return e.date === iso(d); }); };
      var agenda = days.map(function (x, i) { var isT = iso(x.d) === iso(T0), cfs = cfOn(x.d), evs = evsOn(x.d);
        return '<div class="dname' + (isT ? ' tod' : '') + '" id="pd-' + i + '">' + JOURS[i] + ' ' + x.d.getDate() + (isT ? '<span class="todb">Aujourd’hui</span>' : '') + (x.list.length || cfs.length || evs.length || cancelledOn(x.d, false).length ? '' : '<span class="rest0">· repos</span>') + '</div>' + evs.map(evCardHtml).join('') +
          (x.list.length || cfs.length ? cfs.map(function (c) { return '<button class="arow" data-a="cf-open" data-id="' + esc(c.id) + '"><span class="dot" style="background:' + CFP.color + '"></span><span class="grow" style="min-width:0"><b>CrossFit' + (c.name ? ' · ' + esc(c.name) : '') + '</b><span class="small mu">' + fmtN(num(c.dur, 60)) + ' min · RPE ' + fmtN(num(c.rpe, 7)) + (c.est ? ' (estimé)' : '') + '</span></span><span class="done-tag">' + ICON.check + 'Faite</span><span class="arr">›</span></button>'; }).join('') + x.list.map(rowHtml).join('') : '') + cxRows(x.d); }).join('');
      var sumLine = curW ? '' : '<p class="wksum small">' + (fut ? 'Prévu : ' + st.total + ' séance' + (st.total > 1 ? 's' : '') + ' · ' + thou(st.ua) + ' UA' + (st.ton ? ' · ' + fmtN(st.ton / 1000) + ' t' : '') + (st.runMin ? ' · ' + st.runMin + ' min de course' : '')
        : 'Fait : ' + st.done + ' / ' + st.total + ' séance' + (st.total > 1 ? 's' : '') + ' · ' + thou(st.uaDone) + ' / ' + thou(st.ua) + ' UA' + (st.ton ? ' · ' + fmtN(st.tonDone / 1000) + ' / ' + fmtN(st.ton / 1000) + ' t' : '') + (st.runMin ? ' · ' + st.runDone + ' / ' + st.runMin + ' min de course' : '')) + (kNote ? '<br><span' + (hot ? ' style="color:var(--warn);font-weight:600"' : '') + '>' + kNote + '</span>' : '') + '</p>';
      var addM = ui.addMenu ? '<div class="card col" style="gap:8px;border-radius:20px">' + (state.programs.length ? '<button class="btn" data-a="run-free">' + ICON.play + ' Démarrer une séance de muscu libre</button>' : '') + '<button class="btn" data-a="xf-new">' + ICON.plus + 'Ajouter une séance (faite ou à venir)</button><button class="btn" data-a="evf-new">' + ICON.trophy + 'Compétition ou course officielle</button></div>' : '';
      var upEv = events().filter(function (e) { return e.date >= iso(T0) && (e.date < iso(mon) || e.date > iso(addDays(mon, 6))); }).slice(0, 2);
      var upHtml = upEv.length && curW ? '<div class="card evnext">' + upEv.map(function (e) { var dd = dayDiff(parseISO(e.date), T0); return '<button class="evn" data-a="ev-go" data-id="' + esc(e.id) + '"><span class="evi">' + ICON.trophy + '</span><span class="grow" style="min-width:0"><b>' + esc(e.name || EV_T[e.type]) + '</b><span class="small mu">' + esc(dLabel(parseISO(e.date))) + ' · dans ' + dd + ' jours' + (e.main ? (e.applied ? ' · plan adapté' : ' · adaptations à valider') : '') + '</span></span><span class="arr">›</span></button>'; }).join('') + '</div>' : '';
      return '<section class="col" style="gap:10px" aria-label="Semaine">' +
        '<div class="wkhead"><button class="btn icon" data-a="wk" data-d="-1" aria-label="Semaine précédente">' + ICON.left + '</button><div class="col" style="gap:1px;align-items:center;text-align:center;min-width:0"><span class="bc" style="font-size:18px">Semaine du ' + mon.getDate() + ' ' + MOIS[mon.getMonth()] + '</span><span class="small mu">' + (curW ? 'cette semaine' : range) + '</span></div><button class="btn icon" data-a="wk" data-d="1" aria-label="Semaine suivante">' + ICON.right + '</button></div>' +
        (curW ? '' : '<button class="tlink" data-a="today">Revenir à cette semaine</button>') + sumLine + addM + (ui.xf ? extraFormHtml() : '') + evFormHtml() + upHtml +
        (progs ? '<div class="card pgs" role="group" aria-label="Programmes de la semaine">' + progs + '</div>' : '<p class="mu">Aucun programme actif cette semaine.</p>') + alerts + agenda + '</section>';
    }
    return '<section class="col" style="gap:12px" aria-label="Semaine">' +
      '<div class="wkhead"><button class="btn icon" data-a="wk" data-d="-1" aria-label="Semaine précédente">' + ICON.left + '</button><div class="col" style="gap:2px;align-items:center;text-align:center;min-width:0"><span class="bc" style="font-size:24px">Semaine du ' + mon.getDate() + ' ' + MOIS[mon.getMonth()] + '</span><span class="small mu">' + range + '</span></div><button class="btn icon" data-a="wk" data-d="1" aria-label="Semaine suivante">' + ICON.right + '</button></div>' +
      (progLabels ? '<div class="scrollx">' + progLabels + '</div>' : '<p class="mu">Aucun programme actif cette semaine.</p>') +
      kpis + alerts +
      '<div class="wk"><div class="wk-main">' + main + (state.programs.length ? '<button class="btn xadd" data-a="run-free">' + ICON.play + ' Démarrer une séance de muscu libre</button>' : '') + '<button class="btn xadd" data-a="xf-new">' + ICON.plus + 'Ajouter une séance (faite ou à venir)</button><button class="btn xadd" data-a="evf-new">' + ICON.trophy + 'Compétition ou course officielle</button>' + events().filter(function (e) { return e.date >= iso(mon) && e.date <= iso(addDays(mon, 6)); }).map(evCardHtml).join('') + '</div><div class="wk-side">' + (ui.evf ? evFormHtml() : ui.xf ? extraFormHtml() : detailHtml(sel)) + '</div></div></section>';
  };

  // ---------- Vue Mois ----------
  var monthHtml = function () {
    var W = wide(), m0 = parseISO(ui.month), last = new Date(m0.getFullYear(), m0.getMonth() + 1, 0);
    var cur = mondayOf(m0), cells = [], selDate = parseISO(ui.mDay);
    while (cur <= last || cells.length % 7 !== 0) {
      var list = instancesOn(cur), inM = cur.getMonth() === m0.getMonth(), isT = iso(cur) === iso(T0), on = selDate && iso(cur) === iso(selDate);
      var stripe = ''; visible().some(function (p) { if (p.kind !== 'muscu') return false; var w = weekOf(p, cur); if (!w) return false; var sp = muscuSpec(p, w); if (sp) stripe = sp.color; return !!sp; });
      cells.push('<button class="' + (inM ? '' : 'out ') + (isT ? 'today ' : '') + (on ? 'on' : '') + '" data-a="mday" data-d="' + iso(cur) + '" aria-pressed="' + !!on + '" aria-label="' + esc(dLabel(cur)) + ', ' + list.length + ' séance(s)">' + (stripe ? '<span class="stripe" style="background:' + stripe + '" aria-hidden="true"></span>' : '') + '<span class="num"' + (W ? '' : ' style="text-align:center"') + '>' + cur.getDate() + '</span>' +
        (W ? list.map(function (x) { var c = colorOf(x.p); return '<span class="chipm" style="color:' + c + ';background:' + tint(c, 0.14) + '">' + (x.log && x.log.done ? '✓ ' : '') + esc(x.g.short) + '</span>'; }).join('') : '<span class="dots" aria-hidden="true">' + list.map(function (x) { return '<span class="dot" style="background:' + colorOf(x.p) + (x.log && x.log.done ? '' : ';opacity:.85') + '"></span>'; }).join('') + '</span>') + '</button>');
      cur = addDays(cur, 1);
    }
    var dayList = selDate ? instancesOn(selDate) : [];
    var side = '<div class="card col"><h3>' + (selDate ? esc(dLabel(selDate)) : 'Choisis un jour') + '</h3>' + (selDate ? (dayList.length ? dayList.map(function (x) { return '<div class="col" style="gap:4px;padding:10px 0;border-top:1px solid var(--bd)">' + pillHtml(x.p) + '<span style="font-weight:600">' + esc(x.g.title) + '</span><span class="small mu">' + esc(x.g.meta) + '</span>' + (x.log && x.log.done ? '<span class="done-tag">' + ICON.check + 'Faite' + (x.log.rpe ? ' · RPE ' + x.log.rpe : '') + '</span>' : '') + '</div>'; }).join('') + '<button class="btn" data-a="open-day" data-d="' + iso(selDate) + '">Ouvrir ce jour dans la semaine</button>' : '<p class="mu">Repos.</p>') : '<p class="mu">Touche une date pour voir ses séances.</p>') + '</div>';
    var legend = {}; visible().forEach(function (p) { if (p.kind === 'muscu') (p.blocks || []).forEach(function (b) { var G = GOALS[b.goal] || GOALS.force; legend[G.label] = G.color; }); });
    var lg = Object.keys(legend).map(function (k) { return '<span><i style="background:' + legend[k] + '"></i>' + esc(k) + '</span>'; }).join('');
    return '<section class="wk" aria-label="Mois"><div class="wk-main card" style="gap:12px">' +
      '<div class="row between"><button class="btn icon" data-a="mo" data-d="-1" aria-label="Mois précédent">' + ICON.left + '</button><h2 style="text-transform:capitalize">' + MOISL[m0.getMonth()] + ' ' + m0.getFullYear() + '</h2><button class="btn icon" data-a="mo" data-d="1" aria-label="Mois suivant">' + ICON.right + '</button></div>' +
      '<div class="cal">' + JOURS.map(function (j) { return '<span class="h">' + j + '</span>'; }).join('') + cells.join('') + '</div>' +
      (lg ? '<div class="legend">' + lg + '<span><i style="background:#6B7680"></i>Décharge</span></div><p class="small mu">Le liseré en haut des jours indique le bloc de musculation en cours.</p>' : '') + '</div><div class="wk-side">' + side + '</div></section>';
  };

  // ---------- Vue Programmes ----------
  var blocksBar = function (p) {
    if (p.kind !== 'muscu') return '';
    var tot = progLen(p);
    return '<div class="blocks" aria-label="Blocs du cycle">' + (p.blocks || []).map(function (b) { var G = GOALS[b.goal] || GOALS.force; return '<span style="flex:' + Math.max(1, b.weeks | 0) + ';background:' + G.color + '" title="' + esc(G.label) + '">' + esc(G.sh) + ' ' + (b.weeks | 0) + 's</span>'; }).join('') + '</div><span class="small mu">' + tot + ' semaines · ' + (p.sessions || []).length + ' séance(s) / semaine</span>';
  };
  var progCard = function (p) {
    var s = progStart(p), e = progEnd(p), conf = ui.confirm === 'del:' + p.id;
    var done = 0, total = 0, xids = {}; (p.extras || []).forEach(function (e) { xids[e.id] = 1; }); Object.keys(p.logs || {}).forEach(function (k) { if (p.logs[k] && p.logs[k].done && !xids[k.split('|')[1]]) done++; });
    var n = sessList(p).length * progLen(p); total = n;
    var sub = p.kind === 'muscu' ? blocksBar(p) : '<span class="small mu">' + progLen(p) + ' semaines · ' + sessList(p).length + ' séance(s) / semaine' + (p.kind === 'course' && num(p.deloadEvery, 0) > 1 ? ' · allégée toutes les ' + (p.deloadEvery | 0) + ' sem.' : '') + '</span>';
    return '<div class="card col" style="gap:10px">' + pillHtml(p, p.plio ? 'Pliométrie' : isSkill(p) ? 'Skill' : KIND[p.kind].label) + '<h3>' + esc(p.name || 'Sans nom') + '</h3><span class="small t2">' + s.getDate() + ' ' + MOIS[s.getMonth()] + ' ' + s.getFullYear() + ' → ' + e.getDate() + ' ' + MOIS[e.getMonth()] + ' ' + e.getFullYear() + ' · ' + done + '/' + total + ' séances faites</span>' + sub +
      '<div class="row"><button class="btn sm primary" data-a="plan" data-id="' + p.id + '">Voir le plan</button><button class="btn sm" data-a="edit" data-id="' + p.id + '">Modifier</button><button class="btn sm ghost" data-a="dup" data-id="' + p.id + '">Dupliquer</button>' +
      (conf ? '<button class="btn sm danger" data-a="del-yes" data-id="' + p.id + '">Confirmer la suppression</button><button class="btn sm ghost" data-a="del-no">Annuler</button>' : '<button class="btn sm ghost" data-a="del" data-id="' + p.id + '" aria-label="Supprimer ' + esc(p.name) + '">' + ICON.trash + '</button>') + '</div></div>';
  };
  var programsHtml = function () {
    var head = '<div class="row between"><h2>Mes programmes</h2></div>';
    var nb = '<div class="card col"><h3>Nouveau programme</h3><div class="presets">' + plioBtn() + Object.keys(KIND).map(function (k) { return '<button class="kindbtn" data-a="new" data-kind="' + k + '"><span class="dot" style="width:14px;height:14px;background:' + KIND[k].color + '"></span><span><b>' + KIND[k].label + '</b><span>' + KIND[k].desc + '</span></span></button>'; }).join('') + '</div></div>';
    var realP = state.programs.filter(function (q) { return !q.hors; });
    var list = realP.length ? '<div class="plist">' + realP.map(progCard).join('') + '</div>' : '';
    var conf = ui.confirm === 'wipe', wbk = wipeBak();
    var data = '<div class="card col"><h3>Données</h3><p class="small mu">' + ((S.cloud && S.cloud.user) ? 'Tes programmes et ton suivi sont enregistrés dans ton compte et privés : ils sont les mêmes sur ton téléphone et ton ordinateur.' : 'Tes données sont enregistrées dans ce navigateur. Pense à copier une sauvegarde de temps en temps.') + '</p>' +
      '<div class="row"><button class="btn sm" data-a="export">Copier une sauvegarde</button><button class="btn sm" data-a="import-open">Importer une sauvegarde</button>' + (state.programs.length ? (conf ? '<button class="btn sm danger" data-a="wipe-yes">Tout effacer, confirmer</button><button class="btn sm ghost" data-a="del-no">Annuler</button>' : '<button class="btn sm danger" data-a="wipe">Tout effacer</button>') : '') + '</div>' +
      (wbk ? '<div class="row" style="align-items:center"><span class="small mu" style="flex:1 1 200px">' + wbk.programs.length + ' programme' + (wbk.programs.length > 1 ? 's' : '') + ' effacé' + (wbk.programs.length > 1 ? 's' : '') + ' le ' + new Date(wbk.at).toLocaleDateString('fr-FR') + ', copie gardée sur cet appareil.</span><button class="btn sm" data-a="wipe-undo">Récupérer</button></div>' : '') +
      (ui.importOpen ? '<label class="field"><span>Colle ici le texte de la sauvegarde</span><textarea class="in" id="imp" rows="4"></textarea></label><div class="row"><button class="btn sm primary" data-a="import">Importer</button><button class="btn sm ghost" data-a="import-close">Fermer</button></div>' : '') +
      (ui.exportText ? '<label class="field"><span>Copie ce texte et garde-le (la copie automatique n’a pas fonctionné)</span><textarea class="in" rows="4" readonly>' + esc(ui.exportText) + '</textarea></label>' : '') + '</div>';
    return '<section class="col" style="gap:14px" aria-label="Programmes">' + head + (realP.length ? list + skillsHtml() + nb : emptyHtml() + skillsHtml()) + data + '</section>';
  };

  // ---------- Vue Plan d'un programme ----------
  var barsHtml = function (vals, opts) {
    var max = Math.max.apply(null, vals.map(function (v) { return Math.max(v.v || 0, v.real || 0); }).concat([1])), anyVar = vals.some(function (v) { return v.var != null; });
    return '<div class="bars">' + vals.map(function (v, i) {
      var h = v.v ? Math.max(3, Math.round(v.v / max * 150)) : 0, hm = v.real ? Math.round(v.real / max * 150) : 0;
      var bar = '<span class="bar' + (v.ghost ? ' ghost' : '') + '" style="height:' + h + 'px">' + (v.segs ? v.segs.map(function (s) { return '<span style="display:block;width:100%;height:' + Math.max(1, Math.round(s.v / max * 150)) + 'px;background:' + s.c + '"></span>'; }).join('') : '<span style="display:block;width:100%;height:100%;background:' + v.c + '"></span>') + '</span>';
      if (v.real) bar = '<span class="barw" style="height:' + Math.max(h, hm + 3) + 'px">' + bar + '<span class="mark" style="bottom:' + Math.max(0, hm - 1) + 'px"></span></span>';
      return '<button class="' + (v.cur ? 'cur' : '') + '" data-a="' + opts.action + '" data-w="' + (i + 1) + '"' + (v.d ? ' data-d="' + v.d + '"' : '') + ' aria-label="' + esc(v.aria || '') + '"><span class="lab">' + esc(v.lab || '') + '</span>' + bar + '<span class="wn">' + esc(v.n) + '</span>' + (anyVar ? '<span class="var' + (v.hot ? ' hot' : '') + '">' + esc(v.var || '') + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  };
  var planHtml = function () {
    var p = progById(ui.planId); if (!p) { ui.view = 'programmes'; return programsHtml(); }
    var W = wide(), L = progLen(p), mon = parseISO(ui.weekStart), curW = weekOf(p, mon);
    var head = '<div class="row between"><div class="col" style="gap:6px">' + pillHtml(p, p.plio ? 'Pliométrie' : isSkill(p) ? 'Skill' : KIND[p.kind].label) + '<h2>' + esc(p.name) + '</h2><span class="small mu">' + L + ' semaines · début ' + dLabel(progStart(p)) + '</span></div><div class="row"><button class="btn sm ghost" data-a="view" data-v="programmes">Retour</button><button class="btn sm primary" data-a="edit" data-id="' + p.id + '">Modifier</button></div></div>';
    var chart = '', rows = [];
    for (var w = 1; w <= L; w++) {
      var mw = addDays(progStart(p), (w - 1) * 7), items = sessList(p).map(function (s) { return { s: s, g: gen(p, s, w), log: (p.logs || {})[w + '|' + s.id] }; }).filter(function (x) { return x.g; });
      rows.push({ w: w, mw: mw, items: items, spec: p.kind === 'muscu' ? muscuSpec(p, w) : null });
    }
    if (p.kind === 'muscu' || sessList(p).some(function (s) { return (s.exercises || []).length; })) {
      var names = []; sessList(p).forEach(function (s) { (s.exercises || []).forEach(function (e) { if ((e.mode === 'pct' || e.mode === 'kg' || e.mode === 'reps' || e.mode === 'plan' || e.mode === 'dbl') && names.indexOf(e.name) < 0) names.push(e.name); }); });
      if (!ui.planEx || names.indexOf(ui.planEx) < 0) ui.planEx = names[0] || null;
      if (ui.planEx) {
        var isReps = false, exObj = null; sessList(p).forEach(function (s) { (s.exercises || []).forEach(function (e) { if (e.name === ui.planEx) { if (e.mode === 'reps') isReps = true; if (!exObj || (e.mode === 'pct' && num(e.offset, 0) === 0)) exObj = e; } }); });
        var hist = exHistory(p, ui.planEx), realBy = {};
        hist.forEach(function (hh) { var rv = isReps ? num(hh.reps) : num(hh.kg); if (rv > 0) realBy[hh.w] = Math.max(realBy[hh.w] || 0, rv); });
        var vals = rows.map(function (r) { var v = null, lab = ''; r.items.forEach(function (x) { x.g.items.forEach(function (it) { if (v == null && it.name === ui.planEx && it.loadNum != null) { v = it.loadNum; lab = fmtN(v); } }); }); var rl = realBy[r.w] || 0; return { v: v || 0, real: rl, lab: (!W && !(r.w === curW || r.w === 1 || r.w === L || rl)) ? '' : (rl ? fmtN(rl) : lab), n: W ? 'S' + r.w : String(r.w), c: r.spec ? r.spec.color : '#6B7680', cur: r.w === curW, aria: 'Semaine ' + r.w + ' : prévu ' + lab + (rl ? ', réalisé ' + fmtN(rl) : '') }; });
        var e1s = hist.filter(function (hh) { return hh.e1; }), recent = e1s.filter(function (hh) { return dayDiff(T0, hh.date) <= 42; }), best = recent.reduce(function (a, hh) { return Math.max(a, hh.e1); }, 0);
        var refBox = '';
        if (exObj && exObj.mode === 'pct') {
          var ref = num(exObj.orm, 0);
          var trP = tmTrace(p, exObj, L + 1), tmP = ref * trP.f, dpP = (trP.f - 1) * 100;
          refBox = '<div class="lgres" style="margin:0"><span>1RM de référence <b>' + kg(ref) + '</b> · 1RM de travail <b>' + kg(Math.round(tmP * 2) / 2) + '</b>' + (Math.abs(dpP) > 0.3 ? ' (' + (dpP > 0 ? '+' : '') + fmtN(dpP) + ' %)' : '') + (trP.steps.length ? ' · ajusté sur ' + trP.steps.length + ' séance(s)' : ' · aucune séance notée pour l’instant') + '</span></div>';
        }
        var histHtml = hist.length ? '<div style="overflow-x:auto"><table class="tb"><thead><tr><th>Sem.</th><th>Prévu</th><th>Réalisé</th>' + (exObj && exObj.mode === 'pct' ? '<th style="text-align:right">1RM estimé</th>' : '') + '</tr></thead><tbody>' + hist.slice().reverse().map(function (hh) {
          var real = (hh.mode === 'reps' ? '' : (hh.kg != null ? kg(num(hh.kg)) + ' × ' : '')) + (hh.reps != null ? hh.reps + (hh.mode === 'reps' ? ' reps' + (hh.kg ? ' (+' + kg(num(hh.kg)) + ')' : '') : '') : '') + (hh.rpe ? ' @ ' + hh.rpe : '');
          var cmp = hh.planNum && hh.kg && hh.mode !== 'reps' ? num(hh.kg) - hh.planNum : 0;
          return '<tr><td class="bc" style="font-size:15px;white-space:nowrap">S' + hh.w + '<div class="small mu" style="font-family:inherit">' + hh.date.getDate() + ' ' + MOIS[hh.date.getMonth()] + '</div></td><td class="t2">' + esc(hh.planScheme) + ' ' + esc(hh.plan) + '</td><td><b>' + esc(real) + '</b>' + (cmp ? '<div class="small" style="color:' + (cmp > 0 ? 'var(--ok)' : 'var(--warn)') + '">' + (cmp > 0 ? '+' : '') + kg(cmp) + ' vs prévu</div>' : '') + '</td>' + (exObj && exObj.mode === 'pct' ? '<td style="text-align:right;font-weight:600">' + (hh.e1 ? kg(r25(hh.e1)) : '—') + '</td>' : '') + '</tr>';
        }).join('') + '</tbody></table></div>' : '<p class="small mu">Aucune charge saisie. Dans la vue Semaine, ouvre une séance et remplis « Réalisé » sous l’exercice.</p>';
        chart = '<div class="card col" style="gap:12px"><div class="scrollx" role="group" aria-label="Exercice">' + names.map(function (n) { var on = n === ui.planEx; return '<button class="chip' + (on ? ' on' : '') + '" data-a="planex" data-n="' + esc(n) + '" aria-pressed="' + on + '" style="' + (on ? 'border-color:#FF9F43;background:rgba(255,159,67,.14)' : '') + '">' + esc(n) + '</button>'; }).join('') + '</div><h3>' + esc(ui.planEx) + ' · ' + (isReps ? 'répétitions' : 'charge') + ' par semaine</h3>' + refBox + barsHtml(vals, { action: 'plan-week' }) + '<div class="legend">' + (p.blocks || []).map(function (b, i) { var G = GOALS[b.goal] || GOALS.force; return '<span><i style="background:' + G.color + '"></i>Bloc ' + (i + 1) + ' · ' + esc(G.label) + '</span>'; }).join('') + '<span><i style="background:#6B7680"></i>Décharge</span><span><i style="background:#fff;height:3px;border-radius:2px"></i>Réalisé</span></div><h3 style="margin-top:4px">Historique</h3>' + histHtml + '</div>';
      }
    } else {
      var tv = rows.map(function (r, i) { var t = 0; r.items.forEach(function (x) { t += p.kind === 'course' ? (x.g.runMin || 0) : x.g.ua; }); return t; });
      chart = '<div class="card col" style="gap:12px"><h3>' + (p.kind === 'course' ? 'Minutes de course par semaine' : 'Charge interne par semaine (UA)') + '</h3>' + barsHtml(rows.map(function (r, i) { var v = tv[i], pv = i ? tv[i - 1] : 0, vr = pv ? (v - pv) / pv * 100 : null, light = p.kind === 'course' && runIsDeload(p, r.w); return { v: v, lab: (!W && !(r.w === curW || r.w === 1 || r.w === L)) ? '' : String(v), n: W ? 'S' + r.w : String(r.w), c: light ? '#6B7680' : colorOf(p), cur: r.w === curW, var: vr == null || (!W && !(p.kind === 'course' && vr > num(p.capPct, 15) + 0.5 && !runIsDeload(p, r.w - 1))) ? null : (vr >= 0 ? '+' : '') + Math.round(vr) + '%', hot: p.kind === 'course' && vr != null && vr > num(p.capPct, 15) + 0.5 && !runIsDeload(p, r.w - 1), aria: 'Semaine ' + r.w + ' : ' + v }; }), { action: 'plan-week' }) + '</div>';
    }
    var table;
    if (W) {
      var sn = sessList(p);
      table = '<div class="card" style="overflow-x:auto"><table class="tb"><thead><tr><th>Sem.</th><th>Date</th>' + (p.kind === 'muscu' ? '<th>Objectif</th>' : '') + sn.map(function (s) { return '<th>' + esc(JOURS[num(s.day, 0) | 0]) + ' · ' + esc(s.name || 'Séance') + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr class="' + (r.w === curW ? 'cur' : '') + '"><td class="bc" style="font-size:16px">S' + r.w + '</td><td class="t2" style="white-space:nowrap">' + r.mw.getDate() + ' ' + MOIS[r.mw.getMonth()] + '</td>' + (r.spec ? '<td><span class="pill" style="color:' + r.spec.color + ';border:1px solid ' + r.spec.color + '">' + esc(r.spec.ph) + '</span><div class="small mu" style="margin-top:4px">' + (r.spec.test ? '1RM' : r.spec.s + '×' + r.spec.r + ' @ ' + fmtN(r.spec.p) + ' %') + '</div></td>' : '') +
          r.items.map(function (x) { return '<td>' + (p.kind === 'muscu' ? x.g.items.filter(function (it) { return it.scheme; }).map(function (it) { return '<div><span class="t2">' + esc(it.name) + '</span> <b>' + esc(it.scheme) + '</b> ' + esc(it.load) + '</div>'; }).join('') : '<b>' + esc(x.g.title) + '</b>') + (x.log && x.log.done ? '<div class="done-tag">' + ICON.check + 'Faite' + (x.log.rpe ? ' · RPE ' + x.log.rpe : '') + '</div>' : '') + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
    } else {
      table = '<div class="col">' + rows.map(function (r) {
        var c = r.spec ? r.spec.color : (p.kind === 'course' && runIsDeload(p, gwOf(p, r.w)) ? '#6B7680' : colorOf(p));
        return '<div class="wcard' + (r.w === curW ? ' cur' : '') + '"><div class="row"><span class="badge" style="background:' + c + '">S' + r.w + '</span><span class="col grow" style="gap:0"><b>' + (r.spec ? esc(r.spec.ph) + ' · ' + (r.spec.test ? '1RM' : r.spec.s + '×' + r.spec.r + ' @ ' + fmtN(r.spec.p) + ' %') : 'Semaine ' + r.w) + '</b><span class="small mu">' + r.mw.getDate() + ' ' + MOIS[r.mw.getMonth()] + '</span></span></div>' +
          r.items.map(function (x) { return '<div class="small" style="border-top:1px solid var(--bd);padding-top:6px"><b>' + esc(JOURS[effDay(p, x.s, r.w)]) + ' · ' + esc(p.kind === 'muscu' ? x.g.title : x.g.title) + '</b>' + (p.kind === 'muscu' ? x.g.items.filter(function (it) { return it.scheme; }).map(function (it) { return '<div class="t2">' + esc(it.name) + ' · ' + esc(it.scheme) + (it.load ? ' · ' + esc(it.load) : '') + '</div>'; }).join('') : '') + (x.log && x.log.done ? '<div class="done-tag">' + ICON.check + 'Faite' + (x.log.rpe ? ' · RPE ' + x.log.rpe : '') + '</div>' : '') + '</div>'; }).join('') + '</div>';
      }).join('') + '</div>';
    }
    return '<section class="col" style="gap:14px" aria-label="Plan">' + head + skPanelHtml(p) + (p.kind === 'muscu' ? '<div class="card col">' + blocksBar(p) + '</div>' : '') + chart + table + '</section>';
  };

  // ---------- Vue Analyse ----------
  var ormCard = function (progs) {
    var rows = [];
    progs.forEach(function (p) {
      if (p.kind !== 'muscu') return;
      var seen = {};
      (p.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e) {
        if (e.mode !== 'pct' || num(e.offset, 0) !== 0 || seen[e.name]) return; seen[e.name] = 1;
        var ref = num(e.orm, 0), wNow = weekOf(p, T0) || (T0 > progEnd(p) ? progLen(p) + 1 : 1), tr = tmTrace(p, e, wNow + (T0 > progEnd(p) ? 0 : 1)), tm = ref * tr.f, dp = (tr.f - 1) * 100;
        var last = tr.steps.length ? tr.steps[tr.steps.length - 1] : null;
        rows.push('<div class="col" style="gap:6px;padding:10px 0;border-top:1px solid var(--bd)"><div class="row between"><span style="font-weight:600">' + esc(e.name) + '</span>' + pillHtml(p) + '</div><span class="small t2">Référence <b>' + kg(ref) + '</b> · 1RM de travail <b style="color:' + (dp > 0.3 ? 'var(--ok)' : (dp < -0.3 ? 'var(--warn)' : 'inherit')) + '">' + kg(Math.round(tm * 2) / 2) + '</b>' + (Math.abs(dp) > 0.3 ? ' (' + (dp > 0 ? '+' : '') + fmtN(dp) + ' %)' : '') + (tr.steps.length ? ' · ' + tr.steps.length + ' séance(s) prise(s) en compte' : ' · pas encore de séance notée') + '</span></div>');
      }); });
    });
    if (!rows.length) return '';
    return '<div class="card col"><h3>1RM : référence et 1RM de travail</h3><p class="small mu">Le 1RM de travail sert à calculer tes charges. Il se recale après chaque séance notée, d’après l’écart entre ce que tu as fait (charge, reps, RPE) et ce que le plan attendait, avec la moitié de l’écart et au plus ±5 % par séance.</p>' + rows.join('') + '</div>';
  };
  var analyseHtml = function () {
    var W = wide(), progs = visible();
    if (!progs.length) return '<section class="card"><p class="mu">Aucun programme affiché.</p></section>';
    var s = progs.reduce(function (a, p) { var x = progStart(p); return !a || x < a ? x : a; }, null), e = progs.reduce(function (a, p) { var x = progEnd(p); return !a || x > a ? x : a; }, null);
    var n = Math.min(30, Math.ceil((dayDiff(e, s) + 1) / 7));
    var mon = parseISO(ui.weekStart), weeks = [];
    for (var i = 0; i < n; i++) { var m = addDays(s, i * 7), st = weekStats(m); weeks.push({ m: m, st: st }); }
    var segP = progs.concat(weeks.some(function (x) { return x.st.byProg.__cf; }) ? [CFP] : []);
    /* Semaines terminées : charge faite (repère = charge prévue). Semaine en cours et à venir : charge prévue, en pâle. */
    weeks.forEach(function (x) { x.past = addDays(x.m, 6) < T0; x.val = x.past ? x.st.uaDone : x.st.ua; x.by = x.past ? x.st.byProgDone : x.st.byProg; });
    var anyPast = weeks.some(function (x) { return x.past; }), anyFut = weeks.some(function (x) { return !x.past; });
    var vals = weeks.map(function (x, i) {
      var cur = iso(x.m) === iso(mon), pw = i ? weeks[i - 1] : null, pv = pw && !startsThisWeek(x.m) && pw.past === x.past ? pw.val : 0, vr = pv ? (x.val - pv) / pv * 100 : null, showN = W || cur || i === 0 || i === weeks.length - 1, hot = vr != null && vr > 15 && !pw.st.light;
      return { v: x.val, ghost: !x.past, real: x.past && x.st.ua ? x.st.ua : 0, segs: segP.filter(function (p) { return x.by[p.id]; }).map(function (p) { return { v: x.by[p.id], c: colorOf(p) }; }), lab: (!W && !cur) ? '' : fmtN(x.val / 1000) + 'k', n: showN ? x.m.getDate() + '/' + (x.m.getMonth() + 1) : '', cur: cur, var: (!W && !hot) ? null : (vr == null ? '' : (vr >= 0 ? '+' : '') + Math.round(vr) + '%'), hot: hot, d: iso(x.m), aria: 'Semaine du ' + x.m.getDate() + ' ' + MOIS[x.m.getMonth()] + ' : ' + (x.past ? thou(x.st.uaDone) + ' UA faites sur ' + thou(x.st.ua) + ' prévues' : thou(x.st.ua) + ' UA prévues') };
    });
    var legend = segP.map(function (p) { return '<span><i style="background:' + colorOf(p) + '"></i>' + esc(p.name) + '</span>'; }).join('') +
      (anyPast ? '<span><i class="lg-mark"></i>prévu</span>' : '') + (anyFut ? '<span><i class="lg-ghost"></i>à venir (prévu)</span>' : '');
    var adh = progs.map(function (p) {
      var past = 0, done = 0, L = progLen(p);
      for (var w = 1; w <= L; w++) sessList(p).forEach(function (ss) { var d = addDays(progStart(p), (w - 1) * 7 + effDay(p, ss, w)); var lg = (p.logs || {})[w + '|' + ss.id], dn = !!(lg && lg.done); if (d <= T0 || dn) { past++; if (dn) done++; } });
      var pc = past ? Math.round(done / past * 100) : 0;
      return '<div class="col" style="gap:6px;padding:10px 0;border-top:1px solid var(--bd)"><div class="row between">' + pillHtml(p) + '<span class="bc" style="font-size:18px">' + (past ? pc + ' %' : '—') + '</span></div><span aria-hidden="true" style="display:block;height:6px;border-radius:3px;background:var(--bd);overflow:hidden"><span style="display:block;height:100%;width:' + pc + '%;background:' + colorOf(p) + '"></span></span><span class="small mu">' + done + ' faites sur ' + past + ' prévues à ce jour</span></div>';
    }).join('');
    return '<section class="col" style="gap:14px" aria-label="Analyse"><div class="card col" style="gap:12px"><h2>Charge interne hebdo, toutes activités</h2><p class="small mu">Durée × RPE en UA' + (segP.length > progs.length ? ', CrossFit compris' : '') + '. Semaines passées : ce que tu as fait (RPE noté), le trait marque ce qui était prévu. Semaine en cours et suivantes : le prévu, en pâle. Orange : hausse de plus de 15 % sur une semaine. Touche une semaine pour l’ouvrir.</p>' +
      '<div class="anscroll" style="overflow-x:auto"><div style="min-width:' + (W ? 0 : Math.max(320, n * 48)) + 'px">' + barsHtml(vals, { action: 'an-week' }) + '</div></div><div class="legend">' + legend + '</div></div>' +
      plioCard() + ormCard(progs) + '<div class="card col"><h3>Assiduité</h3>' + adh + '</div></section>';
  };

  // ---------- Rendu principal ----------
  var renderPending = false;
  var render = function () { if (typeof window.render === 'function') window.render(); };
  var buildHtml = function () {
    var body; if (ui.view === 'mois') ui.view = 'semaine';
    if (!state.programs.length && !ui.xf && (ui.view === 'semaine' || ui.view === 'mois' || ui.view === 'analyse')) body = emptyHtml();
    else if (ui.view === 'programmes') body = programsHtml();
    else if (ui.view === 'plan') body = planHtml();
    else if (ui.view === 'skill') body = skillHtml();
    else if (ui.view === 'analyse') body = analyseHtml();
    else body = weekHtml();
    return '<div class="wrap">' + headerHtml() + body + '</div>';
  };

  // ---------- Éditeur ----------
  var ed = null;
  var dayOpts = function (v) { return JOURSL.map(function (j, i) { return '<option value="' + i + '"' + ((num(v, 0) | 0) === i ? ' selected' : '') + '>' + j + '</option>'; }).join(''); };
  var opt = function (list, v) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (String(v) === String(o[0]) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join(''); };
  var fld = function (label, path, val, attrs) { return '<label class="field"><span>' + label + '</span><input class="in" data-f="' + path + '" value="' + esc(val == null ? '' : val) + '" ' + (attrs || '') + '></label>'; };
  var nfld = function (label, path, val, extra) { return fld(label, path, val, 'type="text" inputmode="decimal" autocomplete="off" step="any" data-t="n" ' + (extra || '')); };
  var sel = function (label, path, html, rr) { return '<label class="field"><span>' + label + '</span><select class="in" data-f="' + path + '"' + (rr ? ' data-rr="1"' : '') + (path.indexOf('day') >= 0 || path.indexOf('weeks') >= 0 || path.indexOf('offset') >= 0 || /\.(ss|alt|testOn|side)$/.test(path) ? ' data-t="n"' : '') + '>' + html + '</select></label>'; };
  var getPath = function (obj, path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[/^\d+$/.test(k) ? +k : k]; }, obj); };
  /* Matériel : à la barre, tout est arrondi à 2,5 kg (disques de 1,25 kg). Sinon, pas de charge libre. */
  var EQ_LAB = { barre: 'barre · 2,5 kg', halt: 'haltères · 2 kg', poulie: 'poulie · 5 kg', autre: 'pas libre', libre: 'pas libre' };
  var eqEd = function (pth, e, dflt) { var auto = eqOf({ name: e.name, mode: e.mode }), cur = eqOf(e), m = EQ_STEP[cur];
    return sel('Matériel', pth + 'eq', opt([['', 'Automatique (' + EQ_LAB[auto] + ')'], ['barre', 'Barre et disques · de 2,5 en 2,5 kg'], ['halt', 'Haltères · de 2 en 2 kg'], ['poulie', 'Poulie · de 5 en 5 kg'], ['libre', 'Autre · pas libre']], e.eq || '')) +
      nfld(m ? 'Pas de charge (kg) · ' + fmtN(m) + ' mini' : 'Pas de charge (kg)', pth + 'step', stepOf(e, dflt)); };
  /* Unité (répétitions ou secondes de maintien) et « par côté » : pour les exercices notés série par série */
  var unitEd = function (pth, e) { if (['kg', 'reps', 'plan', 'dbl'].indexOf(e.mode) < 0) return ''; var u = exUnit(e) === 's';
    return sel('Unité', pth + 'unit', opt([['r', 'Répétitions'], ['s', 'Secondes (maintien)']], u ? 's' : 'r'), true) + sel('Côtés', pth + 'side', opt([[0, 'Les deux ensemble'], [1, 'Chaque côté (' + (u ? 'temps' : 'reps') + ' par côté)']], exSide(e) ? 1 : 0)); };
  var dblEd = function (pth, e) {
    var lo = num(e.reps, 8), hi = num(e.repsMax, 12), U = exUnit(e) === 's', uw = U ? ' s' : ' reps';
    return nfld('Séries', pth + 'sets', e.sets) + nfld('Charge de départ (kg, 0 = sans)', pth + 'startKg', e.startKg) + nfld(U ? 'Secondes min de la plage' : 'Reps min de la plage', pth + 'reps', e.reps) + nfld(U ? 'Secondes max de la plage' : 'Reps max de la plage', pth + 'repsMax', e.repsMax) +
      nfld('+ kg quand c’est validé', pth + 'incKg', e.incKg) + eqEd(pth, e, 0.5) + sel('Séances à ' + fmtN(hi) + uw + ' pour monter', pth + 'need', opt([[1, '1 séance'], [2, '2 de suite'], [3, '3 de suite']], num(e.need, 2) || 2)) +
      '<p class="small t2" style="grid-column:1/-1;margin:0">Quand toutes tes séries atteignent ' + fmtN(hi) + uw + ' ' + (num(e.need, 2) === 1 ? 'une fois' : (num(e.need, 2) || 2) + ' séances de suite') + ', la charge monte de ' + fmtN(num(e.incKg, 2.5) || 2.5) + ' kg et l’objectif repasse à ' + fmtN(lo) + '–' + fmtN(Math.min(hi, lo + (U ? 10 : 2))) + uw + ', puis remonte ' + (U ? 'de 5 s' : 'd’une rep') + ' par séance. Calculé à partir des séries que tu notes ; les semaines de décharge ne comptent pas.</p>';
  };
  var stepsEd = function (pth, e) {
    var st = e.steps || [], L = progLen(ed.draft);
    var rows = st.map(function (z, k) { var q = pth + 'steps.' + k + '.';
      return '<div class="stepr"><div class="row between"><span class="small"><b>Palier ' + (k + 1) + '</b></span>' + (st.length > 1 ? '<button class="btn sm ghost icon" data-a="ed-del-step" data-p="' + esc(pth) + '" data-k="' + k + '" aria-label="Supprimer le palier ' + (k + 1) + '">' + ICON.trash + '</button>' : '') + '</div>' +
        '<div class="fgrid">' + nfld('Dès la semaine', q + 'w', z.w) + nfld('Séries', q + 'sets', z.sets) + fld(exUnit(e) === 's' ? 'Secondes (ex. 30 ou 30-45)' : 'Reps (ex. 15 ou 12-15)', q + 'reps', z.reps) + nfld('Charge kg (0 = sans)', q + 'kg', z.kg || 0) + nfld('RPE visé', q + 'rpe', z.rpe || '') + fld('Repos', q + 'rest', z.rest, 'placeholder="ex. 2 min"') + '</div></div>'; }).join('');
    var pv = []; for (var w = 1; w <= Math.min(L, 26); w++) { var a = planItem(e, w); pv.push('S' + w + ' ' + a.scheme + (a.loadNum ? ' @ ' + fmtN(a.loadNum) + ' kg' : '')); }
    return '<div class="col" style="gap:8px;grid-column:1/-1">' + rows + '<div class="row"><button class="btn sm" data-a="ed-add-step" data-p="' + esc(pth) + '">' + ICON.plus + 'Ajouter un palier</button><button class="btn sm ghost" data-a="ed-hsr" data-p="' + esc(pth) + '">Modèle HSR 15 → 6 RM</button></div>' +
      '<div class="stepq"><label class="field"><span>Saisie rapide : un palier par semaine (ex. 2x15, 3x15, 2x12 8kg, 3x12 2sem, 4x10 rpe8)</span><textarea class="in" rows="2" data-q="' + esc(pth) + '" placeholder="Tape tes schémas, séparés par des virgules" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea></label><button class="btn sm" data-a="ed-quick" data-p="' + esc(pth) + '">Créer les paliers</button></div>' +
      '<details class="small mu stpv"><summary>Semaine par semaine</summary><p style="margin:6px 0 0;line-height:1.6">' + esc(pv.join(' · ')) + '</p></details></div>';
  };
  /* Réglages pliométrie d'un exercice (programme de pliométrie libre) */
  var plEd = function (pth, e) {
    if (!e.pl) e.pl = plDef(e.name); var P0 = e.pl, q = pth + 'pl.';
    var o = function (m) { return Object.keys(m).map(function (k) { return [k, m[k]]; }); };
    return '<div class="fgrid w2 plfg">' + sel('Catégorie', q + 'cat', opt(o(PL_CAT), P0.cat)) + sel('Appuis', q + 'app', opt(o(PL_APP), P0.app)) + sel('Direction', q + 'dir', opt(o(PL_DIR), P0.dir)) +
      sel('Dosage', q + 'dos', opt([['ct', 'Contacts (séries × contacts)'], ['int', 'Intervalles (travail / repos × tours)']], P0.dos || 'ct'), true) +
      (P0.dos === 'int' ? nfld('Travail (s)', q + 'work', P0.work == null ? 30 : P0.work) + nfld('Repos entre les tours (s)', q + 'rest', P0.rest == null ? 30 : P0.rest) + nfld('Tours', q + 'rounds', P0.rounds == null ? 6 : P0.rounds) + nfld('+ s de travail par semaine', q + 'incW', P0.incW || 0) : '') +
      nfld('Hauteur box / haie (cm, 0 = sans)', q + 'h', P0.h || 0) + sel('Surface', q + 'surf', opt(PL_SURF, P0.surf || '')) + sel('Intention', q + 'int', opt(PL_INT, P0.int || '')) + '</div>' +
      (P0.dos === 'int' ? '<p class="small mu" style="margin:0">En intervalles, les paliers ci-dessus ne servent pas : le lecteur enchaîne travail et repos, tu notes tes sauts à chaque tour.</p>' : '<p class="small mu" style="margin:0">Paliers ci-dessus : séries × contacts' + (P0.app === 'uni' ? ' par jambe' : '') + ' de chaque semaine.</p>');
  };
  var fxExEd = function (i, s) {
    var ex = s.exercises || [];
    if (!ex.length) return '<div class="col" style="gap:6px"><span class="small mu">Pour noter séries, reps, charge et RPE (et planifier la progression semaine par semaine), passe en exercices structurés.</span><div class="row">' +
      (fxTwin(ed.draft, s) ? '<button class="btn sm primary" data-a="ed-fx-twin" data-i="' + i + '">Reprendre les exercices de « ' + esc(fxTwin(ed.draft, s).name) + ' » (' + JOURSL[num(fxTwin(ed.draft, s).day, 0) | 0].toLowerCase() + ')</button>' : '') +
      ((s.detail || '').trim() ? '<button class="btn sm" data-a="ed-fx-conv" data-i="' + i + '">Convertir le contenu en exercices</button>' : '') + '<button class="btn sm ghost" data-a="ed-fx-add" data-i="' + i + '">' + ICON.plus + 'Ajouter un exercice</button></div></div>';
    return '<div class="col" style="gap:8px"><b class="small">Exercices</b>' + ex.map(function (e, j) { var pth = 'fixed.' + i + '.exercises.' + j + '.';
      return '<div class="exr"><div class="row between"><span class="small mu">Exercice ' + (j + 1) + '</span><span class="row" style="gap:4px">' +
        '<button class="btn sm ghost icon mvb" data-a="ed-fx-mv" data-i="' + i + '" data-j="' + j + '" data-d="-1" aria-label="Monter"' + (j ? '' : ' disabled') + '>↑</button><button class="btn sm ghost icon mvb" data-a="ed-fx-mv" data-i="' + i + '" data-j="' + j + '" data-d="1" aria-label="Descendre"' + (j < ex.length - 1 ? '' : ' disabled') + '>↓</button>' +
        '<button class="btn sm ghost icon" data-a="ed-fx-del" data-i="' + i + '" data-j="' + j + '" aria-label="Supprimer l’exercice">' + ICON.trash + '</button></span></div>' +
        '<div class="fgrid w2">' + fld('Nom', pth + 'name', e.name, 'list="pl-lib" autocomplete="off"') + sel('Type', pth + 'mode', opt(FX_MODES, e.mode), true) + '</div>' +
        (e.mode === 'plan' ? '<div class="fgrid">' + unitEd(pth, e) + stepsEd(pth, e) + '</div>' : e.mode === 'dbl' ? '<div class="fgrid">' + unitEd(pth, e) + dblEd(pth, e) + '</div>' : '<div class="fgrid w2">' + fld('Prescription', pth + 'text', e.text, 'placeholder="ex. 5 × 45 s isométrie"') + '</div>') +
        (ed.draft.plio ? plEd(pth, e) : '') +
        '<div class="fgrid w2">' + fld('Consignes (séparées par ·)', pth + 'note', e.note, 'placeholder="ex. Tempo 3 s / 3 s · douleur ≤ 3/10"') + (j < ex.length - 1 && (e.mode === 'plan' || e.mode === 'dbl') ? sel('Superset avec le suivant', pth + 'ss', opt([[0, 'Non'], [1, 'Oui']], num(e.ss, 0) > 0 ? 1 : 0)) : '') + '</div></div>'; }).join('') +
      '<button class="btn sm" data-a="ed-fx-add" data-i="' + i + '">' + ICON.plus + 'Ajouter un exercice</button></div>';
  };
  var editorBody = function () {
    var d = ed.draft, k = d.kind, h = '';
    h += '<div class="sec"><h3>Général</h3><div class="fgrid w2">' + fld('Nom du programme', 'name', d.name, 'maxlength="60"') + fld('Début (semaine 1 = lundi de cette date)', 'start', d.start, 'type="date" data-rr="1"') + '</div>';
    h += '<div class="field"><span>Couleur</span><div class="row">' + COLORS.map(function (c) { return '<button class="swatch' + (d.color === c ? ' on' : '') + '" data-a="ed-color" data-c="' + c + '" aria-label="Couleur ' + c + '" aria-pressed="' + (d.color === c) + '" style="background:' + c + '"></button>'; }).join('') + '</div></div>';
    h += '</div>';
    if (k === 'muscu') {
      h += '<div class="sec"><h3>Modèle de cycle</h3><p class="small mu">Un modèle remplace les blocs ci-dessous. Tes séances et exercices sont conservés.</p><div class="presets">' + CYCLE_PRESETS.map(function (c) { return '<button class="preset' + (d.preset === c.id ? ' on' : '') + '" data-a="ed-preset" data-id="' + c.id + '"><b>' + c.label + '</b><span>' + c.desc + '</span></button>'; }).join('') + '</div></div>';
      h += '<div class="sec"><h3>Blocs (mésocycles) <span class="small mu" style="font-family:inherit">' + progLen(d) + ' semaines au total</span></h3>' + (d.blocks || []).map(function (b, i) {
        var G = GOALS[b.goal] || GOALS.force, cu = b.custom || DEF_CUSTOM;
        return '<div class="sub"><div class="row between"><span class="row"><span class="badge" style="background:' + G.color + '">B' + (i + 1) + '</span><span class="small mu">' + esc(G.desc) + ' · repos ' + esc(G.rest) + '</span></span>' + ((d.blocks || []).length > 1 ? '<button class="btn sm ghost icon" data-a="ed-del-block" data-i="' + i + '" aria-label="Supprimer le bloc ' + (i + 1) + '">' + ICON.trash + '</button>' : '') + '</div><div class="fgrid">' +
          sel('Objectif', 'blocks.' + i + '.goal', opt(GOAL_ORDER.map(function (g) { return [g, GOALS[g].label]; }), b.goal), true) +
          sel('Durée', 'blocks.' + i + '.weeks', opt([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map(function (n) { return [n, n + (n > 1 ? ' semaines' : ' semaine')]; }), b.weeks), true) +
          sel('Dernière semaine', 'blocks.' + i + '.end', opt([['deload', 'Décharge'], ['test', 'Test 1RM'], ['none', 'Aucune (travail)']], b.end), true) + '</div>' +
          (b.goal === 'perso' ? '<div class="fgrid">' + nfld('Séries', 'blocks.' + i + '.custom.s', cu.s) + nfld('Répétitions', 'blocks.' + i + '.custom.r', cu.r) + nfld('% 1RM semaine 1', 'blocks.' + i + '.custom.p0', cu.p0) + nfld('+ % par semaine', 'blocks.' + i + '.custom.inc', cu.inc) + nfld('RPE visé', 'blocks.' + i + '.custom.rpe', cu.rpe) + '</div>' : '') + '</div>';
      }).join('') + '<button class="btn" data-a="ed-add-block">' + ICON.plus + 'Ajouter un bloc</button></div>';
      h += '<div class="sec"><h3>Séances de la semaine type</h3><p class="small mu">Entre ta séance une fois : séries, répétitions et charges se calculent pour chaque semaine selon le bloc. « Principal » suit le % du 1RM du modèle, « Charge en kg » progresse de l’incrément choisi, « Poids du corps » ajoute des répétitions.</p>' +
        ((d.sessions || []).length ? '' : '<div class="row"><button class="btn" data-a="ed-sample">Remplir avec un exemple (A/B, 5 mouvements)</button></div>') +
        (d.sessions || []).map(function (s, i) {
          var nTest = (d.blocks || []).filter(function (b0) { return b0.end === 'test'; }).length;
          return '<div class="sub"><div class="row between"><b>Séance ' + (i + 1) + '</b><button class="btn sm ghost icon" data-a="ed-del-sess" data-i="' + i + '" aria-label="Supprimer la séance ' + (i + 1) + '">' + ICON.trash + '</button></div><div class="fgrid w2">' + fld('Nom', 'sessions.' + i + '.name', s.name) + '</div><div class="fgrid">' + sel('Jour', 'sessions.' + i + '.day', dayOpts(s.day)) + nfld('Durée (min)', 'sessions.' + i + '.dur', s.dur) + '</div>' +
            (s.exercises || []).map(function (e, j) {
              var pth = 'sessions.' + i + '.exercises.' + j + '.';
              var f = '';
              var restF = fld('Repos (vide = auto)', pth + 'rest', e.rest, 'placeholder="ex. 3 min"');
              if (e.mode === 'pct') f = nfld('1RM (kg)', pth + 'orm', e.orm) + sel('Variante', pth + 'offset', opt([[0, 'Principale'], [-5, 'Secondaire −5 %'], [-10, 'Secondaire −10 %'], [-15, 'Secondaire −15 %']], e.offset || 0)) + nfld('Reps max (0 = selon bloc)', pth + 'repCap', e.repCap || 0) + nfld('Séries max (0 = selon bloc)', pth + 'setCap', e.setCap || 0) + eqEd(pth, e, 2.5) + fld('Note', pth + 'note', e.note);
              var U = exUnit(e) === 's';
              if (e.mode === 'pct') { /* déjà rempli ci-dessus */ }
              else if (e.mode === 'kg') f = nfld('Séries', pth + 'sets', e.sets) + nfld(U ? 'Secondes (min)' : 'Reps (min)', pth + 'reps', e.reps) + nfld(U ? 'Secondes max (+5 s / sem., 0 = non)' : 'Reps max (double progression, 0 = non)', pth + 'repsMax', e.repsMax || 0) + nfld('Charge S1 (kg)', pth + 'startKg', e.startKg) + nfld(num(e.repsMax, 0) > num(e.reps, 0) ? (U ? '+ kg à chaque cycle de secondes' : '+ kg à chaque cycle de reps') : '+ kg / semaine', pth + 'incKg', e.incKg) + eqEd(pth, e, 0.5) + fld('Note', pth + 'note', e.note);
              else if (e.mode === 'reps') f = nfld('Séries', pth + 'sets', e.sets) + nfld(U ? 'Secondes S1' : 'Reps S1', pth + 'reps', e.reps) + nfld(U ? '+ s / sem.' : '+ reps / sem.', pth + 'incReps', e.incReps) + nfld(U ? 'Secondes max' : 'Reps max', pth + 'maxReps', e.maxReps) + sel('Semaine test', pth + 'testMax', opt([[0, '1 série en moins'], [1, U ? 'Test : maintien max' : 'Test : max unbroken']], num(e.testMax, 0) > 0 || e.testMax === true ? 1 : 0)) + fld('Note', pth + 'note', e.note);
              else if (e.mode === 'plan') f = stepsEd(pth, e) + fld('Note', pth + 'note', e.note);
              else if (e.mode === 'dbl') f = dblEd(pth, e) + fld('Note', pth + 'note', e.note);
              else f = fld('Prescription', pth + 'text', e.text, 'placeholder="ex. 3×12 RPE 8"') + fld('Note', pth + 'note', e.note);
              f = unitEd(pth, e) + f;
              if (e.mode !== 'libre' && e.mode !== 'plan') f += restF;
              if (e.mode !== 'libre') f += sel('Semaines', pth + 'alt', opt([[0, 'Toutes'], [1, 'Impaires (S1, S3…)'], [2, 'Paires (S2, S4…)']], num(e.alt, 0))) +
                (nTest > 1 && (e.mode === 'pct' || e.mode === 'reps') ? sel('Testé en', pth + 'testOn', opt([[0, 'Chaque semaine de test']].concat(Array.from({ length: nTest }, function (_, q) { return [q + 1, 'Semaine de test ' + (q + 1)]; })), num(e.testOn, 0))) : '');
              if (e.mode !== 'libre' && j < s.exercises.length - 1) f += sel('Superset avec le suivant', pth + 'ss', opt([[0, 'Non'], [1, 'Oui, enchaîner sans repos']], num(e.ss, 0) > 0 ? 1 : 0));
              return '<div class="exr"><div class="row between"><span class="small mu">Exercice ' + (j + 1) + '</span><button class="btn sm ghost icon" data-a="ed-del-ex" data-i="' + i + '" data-j="' + j + '" aria-label="Supprimer l’exercice">' + ICON.trash + '</button></div><div class="fgrid w2">' + fld('Nom', pth + 'name', e.name, 'list="pl-lib" autocomplete="off" placeholder="Choisis ou écris un exercice"') + sel('Type', pth + 'mode', opt(EX_MODES, e.mode), true) + '</div><div class="fgrid">' + f + '</div></div>';
            }).join('') + '<button class="btn sm" data-a="ed-add-ex" data-i="' + i + '">' + ICON.plus + 'Ajouter un exercice</button></div>';
        }).join('') + '<button class="btn" data-a="ed-add-sess">' + ICON.plus + 'Ajouter une séance</button></div>';
    }
    if (k === 'course') {
      h += '<div class="sec"><h3>Modèle</h3><p class="small mu">Un modèle remplace les séances et réglages ci-dessous.</p><div class="presets">' + RUN_PRESETS.map(function (c) { return '<button class="preset' + (d.preset === c.id ? ' on' : '') + '" data-a="ed-preset" data-id="' + c.id + '"><b>' + c.label + '</b><span>' + c.desc + '</span></button>'; }).join('') + '</div></div>';
      h += '<div class="sec"><h3>Réglages</h3><div class="fgrid">' + nfld('Nombre de semaines', 'weeks', d.weeks, 'data-rr="1"') + sel('Semaine allégée', 'deloadEvery', opt([[0, 'Jamais'], [3, 'Toutes les 3 sem.'], [4, 'Toutes les 4 sem.'], [5, 'Toutes les 5 sem.']], d.deloadEvery || 0), false) + nfld('Réduction allégée (%)', 'deloadPct', d.deloadPct) + nfld('Garde-fou hausse hebdo (%)', 'capPct', d.capPct) + '</div></div>';
      h += '<div class="sec"><h3>Séances de la semaine type</h3>' + (d.runs || []).map(function (r, i) {
        var pth = 'runs.' + i + '.', f = '';
        if (r.type === 'intervalles') f = nfld('Répétitions S1', pth + 'reps0', r.reps0) + nfld('+ rép. / semaine', pth + 'repsInc', r.repsInc) + nfld('Rép. max', pth + 'maxReps', r.maxReps) + nfld('Effort (min)', pth + 'effort', r.effort) + nfld('Récup (min)', pth + 'recup', r.recup) + nfld('Échauffement (min)', pth + 'warm', r.warm);
        else if (r.type === 'libre') f = nfld('Durée (min)', pth + 'startMin', r.startMin);
        else f = nfld('Durée S1 (min)', pth + 'startMin', r.startMin) + sel('Progression', pth + 'mode', opt([['min', 'En minutes'], ['pct', 'En %']], r.mode || 'min'), true) + nfld(r.mode === 'pct' ? '+ % / semaine' : '+ min / semaine', pth + 'inc', r.inc) + (r.mode === 'pct' ? '' : nfld('À partir de (min)', pth + 'switchMin', r.switchMin || 0) + nfld('puis + min / semaine', pth + 'inc2', r.inc2 || 0)) + nfld('Durée max (min)', pth + 'maxMin', r.maxMin);
        return '<div class="sub"><div class="row between"><b>Séance ' + (i + 1) + '</b><button class="btn sm ghost icon" data-a="ed-del-run" data-i="' + i + '" aria-label="Supprimer la séance ' + (i + 1) + '">' + ICON.trash + '</button></div><div class="fgrid w2">' + fld('Nom', pth + 'name', r.name) + sel('Type', pth + 'type', opt([['continu', 'Course continue'], ['intervalles', 'Intervalles / marche-course'], ['libre', 'Libre (durée fixe)']], r.type), true) + '</div><div class="fgrid">' + sel('Jour', pth + 'day', dayOpts(r.day)) + f + nfld('RPE prévu', pth + 'rpe', r.rpe) + '</div>' + fld('Consigne (allure, zone…)', pth + 'note', r.note) + '</div>';
      }).join('') + '<button class="btn" data-a="ed-add-run">' + ICON.plus + 'Ajouter une séance</button></div>';
    }
    if (k === 'fixe' && d.skill) {
      var DS = skDef(d) || {};
      h += '<div class="sec"><h3>' + (d.plio ? 'Modèle de pliométrie' : 'Programme skill · ' + esc(DS.name || '')) + '</h3><p class="small mu">Le contenu des séances suit le programme (phases, tests, bilans). Tu peux changer les jours et la place du bloc.</p><div class="fgrid w2">' +
        (d.fixed || []).map(function (s, i) { return sel('Séance ' + esc(s.slot || '') + ' · ' + esc(((DS.slots || {})[s.slot] || {}).label || ''), 'fixed.' + i + '.day', dayOpts(s.day)); }).join('') +
        sel('Ces jours-là', 'skill.place', opt([['avant', 'En début de ma séance prévue'], ['part', 'Séance à part']], d.skill.place || 'avant')) + '</div></div>';
    } else if (k === 'fixe') {
      h += '<div class="sec"><h3>Modèle</h3><div class="presets">' + FIXED_PRESETS.map(function (c) { return '<button class="preset' + (d.preset === c.id ? ' on' : '') + '" data-a="ed-preset" data-id="' + c.id + '"><b>' + c.label + '</b><span>' + c.desc + '</span></button>'; }).join('') + '</div></div>';
      h += '<div class="sec"><h3>Réglages</h3><div class="fgrid">' + nfld('Nombre de semaines', 'weeks', d.weeks, 'data-rr="1"') + '</div></div>';
      h += '<div class="sec"><h3>Séances récurrentes</h3>' + (d.fixed || []).map(function (s, i) {
        var pth = 'fixed.' + i + '.';
        return '<div class="sub"><div class="row between"><b>Séance ' + (i + 1) + '</b><button class="btn sm ghost icon" data-a="ed-del-fixed" data-i="' + i + '" aria-label="Supprimer la séance ' + (i + 1) + '">' + ICON.trash + '</button></div><div class="fgrid w2">' + fld('Nom', pth + 'name', s.name) + fld('Précision (soir, lieu…)', pth + 'note', s.note) + '</div><div class="fgrid">' + sel('Jour', pth + 'day', dayOpts(s.day)) + nfld('Durée (min)', pth + 'dur', s.dur) + nfld('RPE prévu', pth + 'rpe', s.rpe) + '</div>' + ((s.exercises || []).length ? '' : '<label class="field"><span>Contenu (une ligne par exercice)</span><textarea class="in" data-f="' + pth + 'detail" rows="3">' + esc(s.detail || '') + '</textarea></label>') + fxExEd(i, s) + '</div>';
      }).join('') + '<button class="btn" data-a="ed-add-fixed">' + ICON.plus + 'Ajouter une séance</button></div>';
    }
    h += '<div class="sec"><h3>Aperçu du plan généré</h3><div id="ed-preview">' + previewHtml(d) + '</div></div>';
    if (!ed.isNew) h += '<div class="row"><button class="btn danger" data-a="ed-delete">' + ICON.trash + 'Supprimer ce programme</button></div>';
    return h;
  };
  var previewHtml = function (d) {
    var L = progLen(d), list = sessList(d);
    if (!list.length) return '<p class="mu small">Ajoute au moins une séance pour voir le plan se construire.</p>';
    var rows = '';
    for (var w = 1; w <= L; w++) {
      var mw = addDays(progStart(d), (w - 1) * 7), sp = d.kind === 'muscu' ? muscuSpec(d, w) : null, c = sp ? sp.color : (d.kind === 'course' && runIsDeload(d, w) ? '#6B7680' : colorOf(d));
      var txt = list.map(function (s) {
        var g = gen(d, s, w); if (!g) return '';
        if (d.kind === 'muscu') { var main = g.items.filter(function (it) { return it.load; }).slice(0, 2).map(function (it) { return esc(it.name) + ' ' + esc(it.scheme) + ' ' + esc(it.load); }).join(' · '); return '<div><b>' + esc(JOURS[num(s.day, 0) | 0]) + '</b> ' + (main || esc(g.meta)) + '</div>'; }
        return '<div><b>' + esc(JOURS[num(s.day, 0) | 0]) + '</b> ' + esc(g.title) + '</div>';
      }).join('');
      rows += '<div class="row" style="align-items:flex-start;gap:10px;padding:8px 0;border-top:1px solid var(--bd)"><span class="badge" style="background:' + c + '">S' + w + '</span><div class="col grow small" style="gap:2px"><span class="mu">' + mw.getDate() + ' ' + MOIS[mw.getMonth()] + (sp ? ' · ' + esc(sp.ph) + (sp.test ? '' : ' · ' + sp.s + '×' + sp.r + ' @ ' + fmtN(sp.p) + ' %') : '') + '</span>' + txt + '</div></div>';
    }
    return '<div class="card" style="padding:8px 12px">' + rows + '</div>';
  };
  var setPath = function (obj, path, val) { var ks = path.split('.'), o = obj; for (var i = 0; i < ks.length - 1; i++) { var k = /^\d+$/.test(ks[i]) ? +ks[i] : ks[i]; if (o[k] == null) o[k] = {}; o = o[k]; } var last = ks[ks.length - 1]; o[/^\d+$/.test(last) ? +last : last] = val; };
  var renderEditor = function () {
    var sh = $id('sheet'); if (!sh) return;
    if (!ed) { sh.innerHTML = ''; document.body.style.overflow = ''; return; }
    var prevBody = sh.querySelector('.sheet-body'), top = prevBody ? prevBody.scrollTop : 0;
    sh.innerHTML = libDatalist('pl-lib') + '<div class="sheet" role="dialog" aria-modal="true" aria-label="Éditeur de programme"><div class="sheet-in"><div class="sheet-head"><button class="btn ghost sm" data-a="ed-cancel">Annuler</button><h2>' + (ed.isNew ? 'Nouveau · ' : '') + esc(ed.draft.plio ? 'Pliométrie' : KIND[ed.draft.kind].label) + '</h2><button class="btn primary sm" data-a="ed-save">Enregistrer</button></div><div class="sheet-body">' + editorBody() + '</div></div></div>';
    document.body.style.overflow = 'hidden';
    var nb = sh.querySelector('.sheet-body'); if (nb) nb.scrollTop = top;
  };
  var prevT = null;
  var refreshPreview = function () { clearTimeout(prevT); prevT = setTimeout(function () { var el = $id('ed-preview'); if (el && ed) el.innerHTML = previewHtml(ed.draft); }, 150); };
  var openEditor = function (p, isNew) { ed = { draft: clone(p), isNew: !!isNew }; renderEditor(); };
  /* Passage en secondes : on ne touche qu'aux valeurs qui ressemblent à des reps (≤ 20) */
  var toSecs = function (ex) { var sm = function (v) { return !(num(v, 0) > 20); };
    if (sm(ex.reps)) ex.reps = 30; if (ex.mode === 'reps') { if (!(num(ex.incReps, 0) >= 5)) ex.incReps = 5; if (sm(ex.maxReps)) ex.maxReps = 60; }
    if (ex.mode === 'dbl' && sm(ex.repsMax)) ex.repsMax = 45; if (ex.mode === 'kg' && num(ex.repsMax, 0) > 0 && sm(ex.repsMax)) ex.repsMax = 45;
    (ex.steps || []).forEach(function (z) { if (sm(parseInt(z.reps, 10))) z.reps = 30; }); };
  var toReps = function (ex) { var bg = function (v) { return num(v, 0) > 20; };
    if (bg(ex.reps)) ex.reps = ex.mode === 'dbl' ? 8 : 10; if (ex.mode === 'reps') { if (num(ex.incReps, 0) >= 5) ex.incReps = 1; if (bg(ex.maxReps)) ex.maxReps = 12; }
    if (bg(ex.repsMax)) ex.repsMax = ex.mode === 'dbl' ? 12 : 0; (ex.steps || []).forEach(function (z) { if (bg(parseInt(z.reps, 10))) z.reps = 10; }); };
  var sheetEl = floatRoot;
  var onField = function (e) {
    var t = e.target, f = t.getAttribute && t.getAttribute('data-f'); if (!f || !ed) return;
    var v = t.getAttribute('data-t') === 'n' ? num(t.value, 0) : t.value;
    if (f === 'start' && v) { var dd = parseISO(v); if (dd) v = iso(mondayOf(dd)); }
    setPath(ed.draft, f, v);
    if (/\.mode$/.test(f) && f.indexOf('exercises') >= 0) {
      var parts = f.split('.'), ex = ed.draft[parts[0]][+parts[1]].exercises[+parts[3]];
      if (v === 'plan' && !(ex.steps || []).length) ex.steps = [{ w: 1, sets: num(ex.sets, 3) || 3, reps: ex.reps || 10, kg: num(ex.startKg, 0) || 0, rpe: 7 }];
      if (v === 'dbl') { if (ex.sets == null) ex.sets = 3; if (!(num(ex.reps, 0) > 0) || num(ex.reps) > 30) ex.reps = 8; if (!(num(ex.repsMax, 0) > num(ex.reps, 0))) ex.repsMax = Math.max(num(ex.reps) + 4, 12); if (ex.startKg == null) ex.startKg = (ex.steps && ex.steps[0] && num(ex.steps[0].kg, 0)) || 20; if (!(num(ex.incKg, 0) > 0)) ex.incKg = 2.5; if (!ex.need) ex.need = 2; }
      if (v === 'pct' && ex.orm == null) { ex.orm = 100; ex.offset = 0; }
      if (v === 'kg' && ex.sets == null) { ex.sets = 3; ex.reps = 10; ex.startKg = 20; ex.incKg = 1; }
      if (v === 'reps' && ex.sets == null) { ex.sets = 3; ex.reps = 5; ex.incReps = 1; ex.maxReps = 12; }
      if (exUnit(ex) === 's') toSecs(ex);
    }
    /* Unité choisie (ou exercice de maintien pris dans la bibliothèque) : valeurs de départ en secondes, ou en reps */
    var exM = f.match(/^(sessions|fixed)\.(\d+)\.exercises\.(\d+)\.(unit|name)$/), exU = exM ? ((ed.draft[exM[1]][+exM[2]] || {}).exercises || [])[+exM[3]] : null;
    if (exU && exM[4] === 'unit') { if (v === 's') toSecs(exU); else toReps(exU); renderEditor(); return; }
    if (exU && exM[4] === 'name' && e.type === 'change' && ed.draft.plio && plFind(v)) { var pd = plDef(v); exU.pl = exU.pl || {}; exU.pl.cat = pd.cat; exU.pl.app = pd.app; exU.pl.dir = pd.dir; renderEditor(); return; }
    if (exU && exM[4] === 'name' && e.type === 'change' && exU.unit == null && exUnit(exU) === 's') { exU.unit = 's'; toSecs(exU); renderEditor(); return; }
    if (/^runs\.\d+\.type$/.test(f)) { var r = ed.draft.runs[+f.split('.')[1]]; if (v === 'intervalles' && r.reps0 == null) Object.assign(r, { reps0: 6, repsInc: 1, maxReps: 10, effort: 2, recup: 1, warm: 10 }); if (v !== 'intervalles' && r.startMin == null) Object.assign(r, { startMin: 30, mode: 'min', inc: 2, maxMin: 60 }); }
    if (/^blocks\.\d+\.goal$/.test(f)) { ed.draft.preset = null; var b = ed.draft.blocks[+f.split('.')[1]]; if (!b.custom) b.custom = clone(DEF_CUSTOM); }
    if (/^blocks\./.test(f)) ed.draft.preset = null;
    if (t.getAttribute('data-rr') && e.type === 'change') renderEditor(); else refreshPreview();
  };
  sheetEl.addEventListener('input', function (e) { if (e.target.tagName !== 'SELECT' && e.target.type !== 'date') onField(e); });
  sheetEl.addEventListener('change', onField);
  (function () {
    var re = $id('run'); if (!re) return;
    re.addEventListener('input', function (e) { var f = e.target.getAttribute && e.target.getAttribute('data-rf'); if (!f || !ui.run) return; if (f === 'newEx' || f === 'name') { ui.run[f] = e.target.value; return; } if (!ui.run.d) return; ui.run.d[f] = e.target.value === '' ? null : e.target.value; });
    re.addEventListener('change', function (e) {
      if (!e.target.getAttribute || e.target.getAttribute('data-rf') !== 'note' || !ui.run || ui.run.end || ui.run.add) return;
      var x = findInst(ui.run.key), it = x ? x.g.items[ui.run.exI] : null; if (!x || !it) return;
      editBegin(); saveNote(x, it, e.target.value); toast('Note enregistrée');
    });
    re.addEventListener('keydown', function (e) { if (e.key !== 'Enter' || !e.target.getAttribute || e.target.getAttribute('data-rf') !== 'newEx') return; e.preventDefault(); var bt = re.querySelector('[data-a="run-addname"]'); if (bt) bt.click(); });
  })();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && ui.run && ui.run.open) { wakeOn(); drawTimer(); } });
  /* Reprise : l'app a été fermée pendant la séance (appel, téléphone verrouillé…) */
  var runResume = function () { try {
    var rs0 = JSON.parse(localStorage.getItem(RUNK) || 'null');
    if (rs0 && rs0.key && Date.now() - num(rs0.t0, 0) < 5 * 3600000 && findInst(rs0.key)) {
      ui.run = { key: rs0.key, exI: num(rs0.exI, 0) | 0, t0: num(rs0.t0, Date.now()), end: !!rs0.end, add: !!rs0.add, open: !!rs0.open };
      if (num(rs0.rest, 0) > Date.now() - 60000) { tm.end = num(rs0.rest); tm.label = rs0.restLbl || 'Repos'; tm.beeped = tm.end <= Date.now(); clearInterval(tm.iv); tm.iv = setInterval(drawTimer, 250); }
      if (ui.run.open) { runLock(true); wakeOn(); drawRun(); }
    } else if (rs0) localStorage.removeItem(RUNK);
  } catch (e) {} };

  // ---------- Actions ----------
  var loadExample = function () {
    var start = nextMondayISO(), now = Date.now();
    var m = newProgram('muscu'); m.name = 'Force hiver'; m.start = start; m.sessions = sampleSessions(); m.createdAt = now;
    var c = newProgram('course'); c.name = 'Reprise 40 min'; c.start = start; c.weeks = 14; c.runs = [{ id: uid(), name: 'Course continue', day: 6, type: 'continu', startMin: 28, mode: 'min', inc: 1, maxMin: 40, rpe: 4, note: 'Allure facile, pas de tempo' }]; c.createdAt = now + 1;
    var f = newProgram('fixe'); f.start = start; f.createdAt = now + 2;
    var hp = FIXED_PRESETS[1], r = newProgram('fixe'); r.name = hp.name; r.color = hp.color; r.preset = hp.id; r.weeks = 14; r.fixed = withIds(hp.fixed); r.start = start; r.createdAt = now + 3;
    [m, c, f, r].forEach(function (p) { state.programs.push(p); persist(p); });
    ui.view = 'semaine'; ui.weekStart = start; ui.sel = null;
    toast('Exemple chargé : 4 programmes sur 14 semaines');
    render();
  };
  var applyPreset = function (id) {
    var d = ed.draft;
    if (d.kind === 'muscu') { var c = CYCLE_PRESETS.filter(function (x) { return x.id === id; })[0]; if (!c) return; d.blocks = newBlocks(c.blocks); d.preset = id; if (!d.name || CYCLE_PRESETS.some(function (x) { return d.name === 'Cycle ' + x.label.split(' ·')[0].toLowerCase() || d.name === x.label; })) d.name = c.label; }
    if (d.kind === 'course') { var r = RUN_PRESETS.filter(function (x) { return x.id === id; })[0]; if (!r) return; d.weeks = r.weeks; d.deloadEvery = r.deloadEvery; d.deloadPct = r.deloadPct; d.capPct = r.capPct; d.runs = withIds(r.runs); d.preset = id; if (r.id !== 'vide') d.name = r.label; }
    if (d.kind === 'fixe') { var f = FIXED_PRESETS.filter(function (x) { return x.id === id; })[0]; if (!f) return; d.weeks = f.weeks; d.fixed = withIds(f.fixed); if (!state.programs.some(function (q) { return q.color === f.color && q.id !== d.id; })) d.color = f.color; d.preset = id; if (f.name) d.name = f.name; }
    renderEditor();
  };
  var setLog = function (key, patch) {
    var x = findInst(key); if (!x) return;
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, cur = Object.assign({}, p.logs[k] || {}), nx = Object.assign(cur, patch);
    ['fin', 'reopen', 'km', 'fcm', 'fcx', 'dplus', 'dur'].forEach(function (f) { if (nx[f] == null) delete nx[f]; });
    if (!nx.done && !nx.rpe && !nx.note && !(nx.ex && Object.keys(nx.ex).length) && !nx.km && !nx.dur) delete p.logs[k]; else p.logs[k] = nx;
    persist(p);
  };
  var setExLog = function (key, exId, patch) {
    var x = findInst(key); if (!x) return;
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, lg = Object.assign({}, p.logs[k] || {}), exs = Object.assign({}, lg.ex || {}), cur = Object.assign({}, exs[exId] || {});
    if (!('plan' in patch)) delete cur.plan;
    Object.keys(patch).forEach(function (f) { var v = patch[f]; if (v === '' || v == null || !isFinite(num(v, NaN))) delete cur[f]; else cur[f] = num(v); });
    if (Object.keys(cur).length) exs[exId] = cur; else delete exs[exId];
    lg.ex = exs; if (Object.keys(exs).length) lg.done = true;
    p.logs[k] = lg; persist(p);
  };
  var saveSets = function (key, exId, sets, asPlan) {
    var x = findInst(key); if (!x) return;
    var p = x.p; p.logs = p.logs || {};
    var k = x.w + '|' + x.s.id, lg = Object.assign({}, p.logs[k] || {}), exs = Object.assign({}, lg.ex || {});
    if (sets.length) exs[exId] = asPlan ? { sets: sets, plan: 1 } : { sets: sets }; else delete exs[exId];
    lg.ex = exs; if (Object.keys(exs).length) lg.done = true;
    p.logs[k] = lg; persist(p);
  };
  // Garde les références (1RM, charge de départ, reps) que tu as ajustées après la préparation de la mise à jour
  var keepUserRefs = function (old, q, since) {
    var oe = {}; (old.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e) { oe[e.id] = e; }); });
    (q.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e) { var o = oe[e.id]; if (o && num(o.refAt, 0) > since) { ['orm', 'startKg', 'reps', 'maxReps', 'refAt'].forEach(function (f) { if (o[f] != null) e[f] = o[f]; }); } }); });
  };
  // Reprend suivi, modifications et déplacements ; si la date de début change, chaque saisie reste à sa vraie date
  var carryTracking = function (old, q) {
    var shift = Math.round(dayDiff(progStart(old), progStart(q)) / 7);
    var xid = {}; (old.extras || []).forEach(function (e) { xid[e.id] = 1; });
    var mv = function (obj) { var out = {}; Object.keys(obj || {}).forEach(function (k) { var i = k.indexOf('|'), w = num(k.slice(0, i)) + shift; if (w >= 1 || xid[k.slice(i + 1).split('|')[0]]) out[w + k.slice(i)] = obj[k]; }); return out; };
    q.extras = clone(old.extras || []);
    q.logs = mv(old.logs); q.overrides = mv(old.overrides); q.moves = mv(old.moves); q.orders = mv(old.orders); q.cancels = mv(old.cancels); q.pauses = mv(old.pauses);
  };
  var findEx = function (p, exId) { var f = null; (p.kind === 'muscu' ? (p.sessions || []) : (p.fixed || [])).forEach(function (s) { (s.exercises || []).forEach(function (e) { if (e.id === exId) f = e; }); }); return f; };
  /* Glisser vers la gauche une ligne d'exercice (téléphone) : dévoile « Retirer ». Le geste ne se
     déclenche que s'il est nettement horizontal, pour ne pas gêner le défilement vertical. */
  var swS = null, swAt = 0, SWW = 104;
  var swCloseAll = function (keep) { if (!mainRoot) return; Array.prototype.forEach.call(mainRoot.querySelectorAll('.exline.swiped'), function (r) { if (r !== keep) r.classList.remove('swiped'); }); };
  var elIv = setInterval(function () { if (!mainRoot) return; Array.prototype.forEach.call(mainRoot.querySelectorAll('[data-elapsed]'), function (el) { el.textContent = elapsedTxt(num(el.getAttribute('data-elapsed'), Date.now())); }); }, 20000); if (elIv && elIv.unref) elIv.unref();
  document.addEventListener('touchstart', function (e) {
    var t0 = e.composedPath ? e.composedPath()[0] : e.target, row = t0 && t0.closest ? t0.closest('.exline[data-sw]') : null;
    if (t0 && t0.closest && t0.closest('.exswipe')) return;
    swCloseAll(row); if (!row || !e.touches || e.touches.length !== 1) { swS = null; return; }
    swS = { row: row, x: e.touches[0].clientX, y: e.touches[0].clientY, base: row.classList.contains('swiped') ? -SWW : 0, v: null, lock: null };
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!swS || !e.touches || e.touches.length !== 1) return;
    var dx = e.touches[0].clientX - swS.x, dy = e.touches[0].clientY - swS.y;
    if (!swS.lock) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; swS.lock = Math.abs(dx) > Math.abs(dy) * 1.3 ? 'h' : 'v'; }
    if (swS.lock !== 'h') return;
    if (e.cancelable) e.preventDefault();
    swS.v = Math.max(-SWW - 16, Math.min(0, swS.base + dx));
    swS.row.classList.add('dragging'); swS.row.style.setProperty('--sx', swS.v + 'px');
  }, { passive: false });
  var swEnd = function () {
    if (!swS) return; var r = swS.row;
    if (swS.lock === 'h') { r.classList.remove('dragging'); r.style.removeProperty('--sx'); r.classList.toggle('swiped', swS.v != null && swS.v < -SWW / 2); swAt = Date.now(); }
    swS = null;
  };
  document.addEventListener('touchend', swEnd, { passive: true });
  document.addEventListener('touchcancel', swEnd, { passive: true });
  document.addEventListener('click', function (e) {
    var t0 = e.composedPath ? e.composedPath()[0] : e.target; if (!t0 || !t0.closest) return;
    if (Date.now() - swAt < 400 && !t0.closest('.exswipe')) return;
    var opened = mainRoot && mainRoot.querySelector('.exline.swiped');
    if (opened && !t0.closest('.exswipe')) { swCloseAll(null); if (opened.contains(t0)) return; }
    var b = t0.closest('[data-a]'); if (!b) return;
    editBegin();
    var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'), key = b.getAttribute('data-key');
    var ae = activeIn();
    if (a !== 'ov-save' && ae && ae !== b && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA') && mainRoot && mainRoot.contains(ae)) ae.blur();
    if (a.indexOf('run-') === 0 || a.indexOf('hold-') === 0) { runAct(a, b); return; }
    var p, i;
    if (/^ska?-/.test(a)) { skAct(a, b); render(); return; }
    if (/^pl(io)?-/.test(a)) { plAct(a, b); render(); return; }
    switch (a) {
      case 'view': ui.view = b.getAttribute('data-v'); ui.confirm = null; window.scrollTo(0, 0); break;
      case 'today': ui.jump = 'today'; ui.view = 'semaine'; ui.weekStart = iso(mondayOf(T0)); ui.day = dow(T0); ui.sel = null; ui.month = iso(new Date(T0.getFullYear(), T0.getMonth(), 1)); ui.mDay = iso(T0); break;
      case 'toggle': ui.hidden[id] = !ui.hidden[id]; try { localStorage.setItem('planif-ui', JSON.stringify({ hidden: ui.hidden })); } catch (er) {} break;
      case 'wk': ui.weekStart = iso(addDays(parseISO(ui.weekStart), 7 * num(b.getAttribute('data-d')))); ui.sel = null; ui.edit = null; break;
      case 'day': ui.day = num(b.getAttribute('data-day')) | 0; ui.sel = null; ui.edit = null; break;
      case 'sel': ui.sel = !wide() && ui.sel === key ? null : key; ui.day = num(b.getAttribute('data-day')) | 0; ui.edit = null; ui.more = null; ui.jump = ui.sel ? 'sel' : 'pd-' + ui.day; break;   /* la page reste sur la séance ouverte (ou sur son jour une fois refermée) */
      case 'evf-new': ui.addMenu = false; ui.xf = null; ui.evf = { name: '', date: iso(addDays(parseISO(ui.weekStart), Math.max(0, Math.min(6, ui.day)))), type: 'run', km: '', main: '1', taper: '2' };
        setTimeout(function () { var el = $id('evform'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); break;
      case 'evf-set': if (ui.evf) ui.evf[b.getAttribute('data-k')] = b.getAttribute('data-v'); break;
      case 'evf-cancel': ui.evf = null; break;
      case 'evf-save': if (ui.evf) { var F2 = ui.evf, fd2 = parseISO(F2.date); if (!fd2) { toast('Choisis une date'); return; }
          var old2 = F2.id ? evById(F2.id) : null, ev2 = Object.assign({}, old2 || {}, { id: F2.id || uid(), name: String(F2.name || '').trim() || EV_T[F2.type], date: iso(fd2), type: F2.type, km: F2.type === 'run' ? num(String(F2.km).replace(',', '.'), 0) || null : null, main: F2.main === '1', taper: F2.taper === '1' ? 1 : 2 });
          if (!ev2.main) { ev2.applied = false; } if (old2 && old2.applied && (old2.date !== ev2.date || old2.taper !== ev2.taper)) ev2.skip = {};
          saveEv(ev2); ui.evf = null; ui.weekStart = iso(mondayOf(fd2)); ui.day = dow(fd2); ui.sel = null; ui.evPrev = ev2.main && !ev2.applied ? ev2.id : null; ui.jump = 'ev-' + ev2.id;
          toast(ev2.main && !ev2.applied ? 'Ajoutée · vérifie les adaptations proposées' : 'Compétition enregistrée'); } break;
      case 'ev-edit': var ev3 = evById(id); if (ev3) { ui.evf = { id: ev3.id, name: ev3.name, date: ev3.date, type: ev3.type, km: ev3.km || '', main: ev3.main ? '1' : '0', taper: String(ev3.taper || 2) }; ui.jump = 'evform'; } break;
      case 'evr-open': var ev9 = evById(id); if (ev9) { var r9 = ev9.result || {}; ui.evr = { id: id, km: r9.km || ev9.km || '', t: r9.secs ? fmtHMS(r9.secs) : '', fc: r9.fc || '', rpe: r9.rpe || '', rank: r9.rank || '', tot: r9.tot || '', note: r9.note || '', dur: r9.dur || '' }; } break;
      case 'evr-cancel': ui.evr = null; break;
      case 'evr-save': var ev10 = evById(id), F3 = ui.evr; if (ev10 && F3) { var n3 = function (v) { var x = num(String(v || '').replace(',', '.'), 0); return x > 0 ? x : null; };
          var res = { km: n3(F3.km), secs: ev10.type === 'run' ? parseHMS(F3.t) : null, fc: n3(F3.fc), rpe: n3(F3.rpe) ? Math.min(10, Math.round(n3(F3.rpe))) : null, rank: n3(F3.rank) ? Math.round(n3(F3.rank)) : null, tot: n3(F3.tot) ? Math.round(n3(F3.tot)) : null, dur: n3(F3.dur) ? Math.round(n3(F3.dur)) : null, note: String(F3.note || '').trim() };
          if (ev10.type === 'run' && String(F3.t || '').trim() && !res.secs) { toast('Temps non compris : écris par ex. 48:30 ou 1:02:30'); return; }
          ev10.result = res; saveEv(ev10); ui.evr = null; var h10 = HOST(); if (ev10.type !== 'run' && h10 && h10.competSet) h10.competSet(ev10.id, { dur: res.dur, rpe: res.rpe });
          toast(ev10.type === 'run' && res.secs ? 'Course notée · elle compte comme une sortie' : 'Résultat enregistré'); } break;
      case 'ev-wods': var ev11 = evById(id), h11 = HOST(); if (ev11 && h11 && h11.compet) { h11.compet({ id: ev11.id, name: ev11.name || EV_T[ev11.type], date: ev11.date, dur: (ev11.result || {}).dur, rpe: (ev11.result || {}).rpe }); } return;
      case 'ev-share': var ev12 = evById(id), h12 = HOST(); if (ev12 && h12 && h12.share) h12.share(ev12.id); return;
      case 'ev-del': if (ui.confirm === 'evdel|' + id) { dropEv(id); ui.confirm = null; ui.evPrev = null; toast('Compétition supprimée · le plan revient comme avant'); } else ui.confirm = 'evdel|' + id; break;
      case 'ev-prev': ui.evPrev = ui.evPrev === id ? null : id; break;
      case 'ev-apply': var ev4 = evById(id); if (ev4) { ev4.applied = true; ev4.appliedAt = iso(T0); saveEv(ev4); ui.evPrev = null; toast('Adaptations appliquées'); } break;
      case 'ev-unapply': var ev5 = evById(id); if (ev5) { ev5.applied = false; saveEv(ev5); toast('Adaptations retirées · le plan revient comme prévu'); } break;
      case 'ev-keep': var ev6 = evById(id); if (ev6) { ev6.skip = Object.assign({}, ev6.skip || {}); ev6.skip[key] = true; saveEv(ev6); toast('Séance gardée telle quelle'); } break;
      case 'ev-go': var ev7 = evById(id); if (ev7) { var d7 = parseISO(ev7.date); ui.weekStart = iso(mondayOf(d7)); ui.day = dow(d7); ui.sel = null; ui.jump = 'ev-' + ev7.id; } break;
      case 'cancel-ask': ui.cancelAsk = key; ui.more = null; ui.moveOpen = null; ui.copyOpen = null; break;
      case 'cancel-no': ui.cancelAsk = null; break;
      case 'cancel-keep': case 'cancel-shift': ui.cancelAsk = null; var cx0 = findInst(key), cd = cx0 ? dow(cx0.date) : ui.day; if (cancelInst(key, a === 'cancel-shift')) { ui.sel = null; ui.day = cd; ui.jump = 'pd-' + cd; toast(a === 'cancel-shift' ? 'Séance supprimée · la suite est décalée d’une semaine' : 'Séance supprimée · la suite reste comme prévu'); } break;
      case 'restore': var rs0 = restoreInst(key); if (rs0) { ui.sel = key; ui.jump = 'sel'; toast(rs0.unshift ? 'Séance rétablie · le décalage est retiré' : 'Séance rétablie'); } break;
      case 'more': ui.more = ui.more === key ? null : key; if (ui.more !== key) { ui.moveOpen = null; ui.copyOpen = null; } break;
      case 'add-menu': ui.addMenu = !ui.addMenu; if (iso(mondayOf(T0)) === ui.weekStart) ui.day = dow(T0); break;
      case 'done': if (!futureOk(key)) return; var x0 = findInst(key), pg0 = progressOf(x0), on0 = pg0 ? pg0.state !== 'finie' : !(x0 && x0.log && x0.log.done);
        setLog(key, on0 ? { done: true, fin: (x0 && x0.log && x0.log.fin) || Date.now(), reopen: null } : { done: !!(x0 && x0.log && x0.log.ex && Object.keys(x0.log.ex).length), fin: null, reopen: 1 }); break;
      case 'rpe': if (!futureOk(key)) return; var n = num(b.getAttribute('data-n')) | 0, x1 = findInst(key); setLog(key, { done: true, rpe: (x1 && x1.log && x1.log.rpe === n) ? null : n }); break;
      case 'adj':
        var x2 = findInst(key), dl = num(b.getAttribute('data-d'));
        if (x2) { (x2.s.exercises || []).forEach(function (ex) { if (ex.mode === 'pct' && num(ex.orm) > 0) ex.orm = Math.max(5, num(ex.orm) + dl); if (ex.mode === 'kg') ex.startKg = Math.max(0, num(ex.startKg) + (dl > 0 ? 1 : -1) * Math.max(1, num(ex.incKg, 1))); }); persist(x2.p); toast(dl > 0 ? 'Référence montée : tout le cycle est recalculé' : 'Référence baissée : tout le cycle est recalculé'); }
        break;
      /* Décocher un rond coché par erreur : seulement une saisie « comme prévu », jamais des séries
         notées une à une (celles-là se corrigent dans l'exercice ouvert). */
      case 'lg-unplan':
        var xu = findInst(key), exu = b.getAttribute('data-ex'), ru = xu && ((xu.log || {}).ex || {})[exu];
        if (xu && ru && ru.plan) { var pu = xu.p, ku = xu.w + '|' + xu.s.id, lgu = Object.assign({}, pu.logs[ku] || {}), exs2 = Object.assign({}, lgu.ex || {}); delete exs2[exu]; lgu.ex = exs2;
          if (!Object.keys(exs2).length && !lgu.fin) lgu.done = false;
          if (!lgu.done && !lgu.rpe && !lgu.note && !Object.keys(exs2).length) delete pu.logs[ku]; else pu.logs[ku] = lgu; persist(pu); }
        break;
      case 'lg-plan': if (!futureOk(key)) return;
        var xp = findInst(key), exid = b.getAttribute('data-ex');
        if (xp) { var itp = xp.g.items.filter(function (z) { return z.id === exid; })[0]; if (itp) { var nS = runNx(xp, itp), ps = []; for (var q = 0; q < nS; q++) ps.push({ kg: itp.mode === 'reps' ? null : itp.loadNum, reps: itp.repsPlan, rpe: itp.rpePlan }); saveSets(key, exid, ps, true); } }
        break;
      case 'orm-set':
        var xo = findInst(key), eo = xo ? findEx(xo.p, b.getAttribute('data-ex')) : null, vo = num(b.getAttribute('data-v'));
        if (eo && vo > 0) { var cnt = 0; (xo.p.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e2) { if (e2.mode === 'pct' && e2.name === eo.name) { e2.orm = vo; e2.refAt = Date.now(); cnt++; } }); }); persist(xo.p); toast('1RM ' + eo.name + ' : ' + kg(vo) + '. Tout le cycle est recalculé'); }
        break;
      case 'orm-set-p':
        var pp2 = progById(b.getAttribute('data-id') || ui.planId), ep = pp2 ? findEx(pp2, b.getAttribute('data-ex')) : null, vp = num(b.getAttribute('data-v'));
        if (ep && vp > 0) { (pp2.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e2) { if (e2.mode === 'pct' && e2.name === ep.name) { e2.orm = vp; e2.refAt = Date.now(); } }); }); persist(pp2); toast('1RM ' + ep.name + ' : ' + kg(vp) + '. Tout le cycle est recalculé'); }
        break;
      case 'kg-set':
        var xk = findInst(key), ek = xk ? findEx(xk.p, b.getAttribute('data-ex')) : null, vk = num(b.getAttribute('data-v'));
        if (ek) { var kE = kWork(xk.p, xk.w), sp0 = muscuSpec(xk.p, xk.w), base0 = (sp0 && (sp0.deload || sp0.test)) ? vk / 0.9 : vk; var cyc0 = num(ek.repsMax, 0) > num(ek.reps, 0) ? Math.floor(kE / (num(ek.repsMax) - num(ek.reps) + 1)) : kE; ek.startKg = Math.max(0, r05(base0 - num(ek.incKg, 0) * cyc0)); ek.refAt = Date.now(); persist(xk.p); toast(ek.name + ' : la suite repart de ' + kg(vk)); }
        break;
      case 'reps-set':
        var xr = findInst(key), er = xr ? findEx(xr.p, b.getAttribute('data-ex')) : null, vr2 = num(b.getAttribute('data-v'));
        if (er) { var kR = kWork(xr.p, xr.w); er.reps = Math.max(1, vr2 - num(er.incReps, 0) * kR); er.refAt = Date.now(); if (num(er.maxReps, 0) > 0 && vr2 >= num(er.maxReps)) er.maxReps = vr2 + 3; persist(xr.p); toast(er.name + ' : la suite repart de ' + vr2 + ' reps'); }
        break;
      case 'inbox-add': case 'inbox-no':
        var msg = (state.inbox || []).filter(function (m) { return m._id === id; })[0];
        if (msg && a === 'inbox-add') { var nadd = 0; msg.programs.forEach(function (q) { if (!q || !KIND[q.kind]) return; q = clone(q); var old = q.id ? progById(q.id) : null; if (old) { keepUserRefs(old, q, msg.createdAt || 0); carryTracking(old, q); q.createdAt = old.createdAt; state.programs = state.programs.map(function (z) { return z.id === q.id ? q : z; }); persist(q); nadd++; return; } if (!q.id) q.id = uid(); q.logs = q.logs || {}; q.overrides = q.overrides || {}; q.createdAt = Date.now() + nadd; (q.sessions || q.runs || q.fixed || []).forEach(function (s) { s.id = s.id || uid(); (s.exercises || []).forEach(function (e) { e.id = e.id || uid(); }); }); state.programs.push(q); persist(q); nadd++; }); (msg.remove || []).forEach(function (rid) { if (progById(rid)) { state.programs = state.programs.filter(function (z) { return z.id !== rid; }); removeStored(rid); nadd++; } }); toast('Mise à jour appliquée'); }
        if (msg && store.inbox) store.inbox.doc(id).delete().catch(function () {});
        state.inbox = (state.inbox || []).filter(function (m) { return m._id !== id; });
        break;
      case 'move': ui.moveOpen = null;
        var xm = findInst(key), nd = num(b.getAttribute('data-day')) | 0;
        if (xm) { xm.p.moves = xm.p.moves || {}; var mk = xm.w + '|' + xm.s.id; if (nd === (num(xm.s.day, 0) | 0)) delete xm.p.moves[mk]; else xm.p.moves[mk] = nd; persist(xm.p); ui.day = nd; ui.sel = key; toast('Séance déplacée au ' + JOURSL[nd].toLowerCase()); }
        break;
      case 'xf-new': ui.addMenu = false;
        var xd = addDays(parseISO(ui.weekStart), Math.max(0, Math.min(6, ui.day))), xk = 'muscu', xp = xfPrograms(xk, iso(xd))[0];
        ui.xf = { kind: xk, date: iso(xd), pid: xfDef(xk, iso(xd)), name: '', dur: '', rpe: 0, km: '', note: '', ex: [], newEx: '' };
        setTimeout(function () { var el = $id('xform'); if (el && !wide()) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); break;
      case 'xf-cancel': ui.xf = null; break;
      case 'xf-todo': if (ui.xf) ui.xf.todo = b.getAttribute('data-v') === '1' ? 1 : 0; break;
      case 'xf-kind': if (ui.xf) { var nk = b.getAttribute('data-k'); if (nk !== ui.xf.kind) { ui.xf.kind = nk; ui.xf.pid = xfDef(nk, ui.xf.date); ui.xf.ex = []; } } break;
      case 'xf-rpe': if (ui.xf) { var rn = num(b.getAttribute('data-n')) | 0; ui.xf.rpe = ui.xf.rpe === rn ? 0 : rn; } break;
      case 'xf-ex': if (ui.xf) { var rf = b.getAttribute('data-ref'), ri = -1; ui.xf.ex.forEach(function (z, i) { if (z.ref === rf) ri = i; }); if (ri >= 0) ui.xf.ex.splice(ri, 1); else { var re0 = findEx(progById(ui.xf.pid), rf); ui.xf.ex.push({ ref: rf, id: rf, name: re0 ? re0.name : '' }); } } break;
      case 'xf-add': if (ui.xf) { var inp0 = document.querySelector('[data-xf="newEx"]'), nn = String((inp0 && inp0.value) || ui.xf.newEx || '').trim(); if (nn) { var lbx = libFind(nn); ui.xf.ex.push({ ref: null, id: 'xe' + uid(), name: lbx ? libName(lbx) : nn, lib: lbx ? lbx[0] : null }); ui.xf.newEx = ''; } if (inp0) inp0.blur(); } break;
      case 'xf-rm': if (ui.xf) ui.xf.ex.splice(num(b.getAttribute('data-i')), 1); break;
      case 'xf-save':
        if (!ui.xf) break;
        var F = ui.xf, fd = parseISO(F.date);
        if (!fd) { toast('Choisis une date.'); break; }
        var P = F.pid === '__hors' ? horsProg(true) : progById(F.pid);
        if (!P) { toast('Choisis un programme.'); break; }
        var xid0 = F.id || ('x' + uid()), oldLog = null, oldOv = {};
        if (F.id) { var OP = progById(F.origPid); if (OP) { var oe0 = (OP.extras || []).filter(function (z) { return z.id === F.id; })[0]; if (oe0) { var ow = extraW(OP, oe0); oldLog = (OP.logs || {})[ow + '|' + F.id] || null; if (OP.logs) delete OP.logs[ow + '|' + F.id]; Object.keys(OP.overrides || {}).forEach(function (k) { var ps2 = k.split('|'); if (ps2[0] === String(ow) && ps2[1] === F.id) { oldOv[ps2.slice(2).join('|')] = OP.overrides[k]; delete OP.overrides[k]; } }); OP.extras = OP.extras.filter(function (z) { return z.id !== F.id; }); if (OP !== P) persist(OP); } } }
        var isTodo = xfTodo(F) && !(oldLog && oldLog.done);
        var XE = { id: xid0, extra: true, kind: F.kind, date: F.date, day: dow(fd), todo: isTodo ? 1 : undefined, name: String(F.name || '').trim() || (isTodo ? (F.kind === 'muscu' ? 'Séance muscu' : F.kind === 'course' ? 'Course' : 'Activité') : ''), dur: num(F.dur, 0) || null, rpe: num(F.rpe, 0) || null, km: F.kind === 'course' ? (num(F.km, 0) || null) : null, note: String(F.note || '').trim(), exercises: F.kind === 'muscu' ? F.ex.map(function (z) { return { id: z.id, ref: z.ref || null, name: z.name, lib: z.lib || null }; }) : [] };
        P.extras = (P.extras || []).concat([XE]); P.logs = P.logs || {};
        var nw = extraW(P, XE), lgx = Object.assign({}, oldLog || {}); lgx.done = true; if (XE.rpe) lgx.rpe = XE.rpe; else delete lgx.rpe;
        if (lgx.ex) { var keep = {}; XE.exercises.forEach(function (z) { if (lgx.ex[z.id]) keep[z.id] = lgx.ex[z.id]; }); lgx.ex = keep; }
        if (isTodo) { delete lgx.done; if (Object.keys(lgx).length) P.logs[nw + '|' + xid0] = lgx; } else P.logs[nw + '|' + xid0] = lgx;
        Object.keys(oldOv).forEach(function (eid) { P.overrides = P.overrides || {}; P.overrides[nw + '|' + xid0 + '|' + eid] = oldOv[eid]; });
        persist(P);
        ui.xf = null; ui.weekStart = iso(mondayOf(fd)); ui.day = dow(fd); ui.sel = P.id + '|' + nw + '|' + xid0; ui.edit = null;
        if (ui.hidden[P.id]) { ui.hidden[P.id] = false; }
        toast(F.id ? 'Séance modifiée' : isTodo ? 'Séance planifiée le ' + dLabel(fd) : (F.kind === 'muscu' && F.ex.length ? 'Séance ajoutée : note tes séries' : 'Séance ajoutée')); break;
      case 'x-edit':
        var xx = findInst(key); if (xx && xx.s.extra) { var E = xx.s; ui.xf = { id: E.id, todo: E.todo && !(xx.log && xx.log.done) ? 1 : 0, origPid: xx.p.id, kind: E.kind, date: E.date, pid: xx.p.hors ? '__hors' : xx.p.id, name: E.name || '', dur: E.dur == null ? '' : E.dur, rpe: (xx.log && xx.log.rpe) || E.rpe || 0, km: E.km == null ? '' : E.km, note: E.note || '', ex: clone(E.exercises || []), newEx: '' }; }
        break;
      case 'x-del': ui.confirm = 'xdel:' + key; break;
      case 'x-today': var mk = moveExtra(key, iso(T0)); if (mk) { ui.sel = mk; ui.weekStart = iso(mondayOf(T0)); ui.day = dow(T0); toast('Reportée à aujourd’hui'); } break;
      case 'x-del-yes':
        var xd2 = findInst(key); if (xd2 && xd2.s.extra) { var PP = xd2.p, did2 = xd2.s.id; PP.extras = (PP.extras || []).filter(function (z) { return z.id !== did2; }); if (PP.logs) delete PP.logs[xd2.w + '|' + did2]; Object.keys(PP.overrides || {}).forEach(function (k) { if (k.indexOf(xd2.w + '|' + did2 + '|') === 0) delete PP.overrides[k]; }); persist(PP); ui.sel = null; toast('Séance supprimée'); }
        ui.confirm = null; break;
      case 'pain': var pz = painApi(); if (pz && pz.set) { var pv = num(b.getAttribute('data-n')) | 0, pd = b.getAttribute('data-d'), pzz = b.getAttribute('data-z'); pz.set(pd, pzz, 'seance', pz.get(pd, pzz, 'seance') === pv ? null : pv); } break;
      case 'cf-open': var hh = HOST(); if (hh && hh.open) hh.open(b.getAttribute('data-id')); return;
      case 'move-open': if (ui.cancelAsk) { ui.cancelAsk = null; ui.more = key; ui.moveOpen = key; break; } ui.moveOpen = ui.moveOpen === key ? null : key; break;
      case 'reorder': ui.reorder = key || null; ui.edit = null; break;
      case 'ex-tog': var tk = b.getAttribute('data-k'); ui.exOpen = ui.exOpen || {}; ui.exOpen[tk] = !ui.exOpen[tk]; break;
      case 'ex-all': var xe = findInst(key); ui.exOpen = ui.exOpen || {}; if (xe) { var allO = xe.g.items.every(function (it) { return ui.exOpen[key + '|' + it.id]; }); xe.g.items.forEach(function (it) { ui.exOpen[key + '|' + it.id] = !allO; }); } break;
      case 'mv-up': case 'mv-down':
        var xo2 = findInst(key); if (xo2) { var p2 = xo2.p, okk = xo2.w + '|' + xo2.s.id, ids = xo2.g.items.map(function (e) { return e.id; }), ix = ids.indexOf(b.getAttribute('data-ex')), jx = a === 'mv-up' ? ix - 1 : ix + 1;
          if (ix >= 0 && jx >= 0 && jx < ids.length) { var tmp = ids[ix]; ids[ix] = ids[jx]; ids[jx] = tmp; p2.orders = p2.orders || {}; p2.orders[okk] = ids; persist(p2); } }
        break;
      case 'ord-all': var xa = findInst(key); if (xa) { var oa = orderedEx(xa.p, xa.s, xa.w); xa.s.exercises = oa; var pref = '|' + xa.s.id; Object.keys(xa.p.orders || {}).forEach(function (k2) { if (k2.slice(-pref.length) === pref) delete xa.p.orders[k2]; }); persist(xa.p); toast('Nouvel ordre appliqué à toutes les semaines'); } break;
      case 'ord-reset': var xr0 = findInst(key); if (xr0 && xr0.p.orders) { delete xr0.p.orders[xr0.w + '|' + xr0.s.id]; persist(xr0.p); } break;
      case 'skip': case 'unskip':
        var xs = findInst(key), exs2 = b.getAttribute('data-ex');
        if (xs) { var lg2 = Object.assign({}, (xs.p.logs || {})[xs.w + '|' + xs.s.id] || {}), em = Object.assign({}, lg2.ex || {}); if (a === 'skip') em[exs2] = { skipped: true }; else delete em[exs2]; lg2.ex = em; xs.p.logs = xs.p.logs || {}; xs.p.logs[xs.w + '|' + xs.s.id] = lg2; persist(xs.p); }
        break;
      case 'noadj':
        var xn = findInst(key), exn = b.getAttribute('data-ex');
        if (xn) { var lgn = Object.assign({}, (xn.p.logs || {})[xn.w + '|' + xn.s.id] || {}), en = Object.assign({}, lgn.ex || {}); if (en[exn]) { en[exn] = Object.assign({}, en[exn]); if (en[exn].noAdj) delete en[exn].noAdj; else en[exn].noAdj = 1; } lgn.ex = en; xn.p.logs[xn.w + '|' + xn.s.id] = lgn; persist(xn.p); }
        break;
      case 'rest': startTimer(b.getAttribute('data-r') || '2 min'); return;
      case 'rest-add': if (tm.end) { tm.end += 30000; tm.beeped = false; drawTimer(); } return;
      case 'rest-stop': tm.end = 0; clearInterval(tm.iv); drawTimer(); return;
      case 'ov-edit': ui.edit = key; break;
      case 'sw-open': ui.swap = ui.swap === key ? null : key; ui.swapAll = false; ui.edit = null; break;
      case 'sw-cancel': ui.swap = null; break;
      case 'sw-pick': case 'sw-undo':
        var sp = key.split('|'), sx = findInst(sp[0] + '|' + sp[1] + '|' + sp[2]), sit = sx ? sx.g.items.filter(function (z) { return z.id === sp[3]; })[0] : null;
        if (sx && sit) {
          if (a === 'sw-undo') { doSwap(sx, sit, null); toast('Retour à ' + sit.origName); }
          else { var cont = b.closest('.swp'), sn = b.getAttribute('data-n') || String(((cont && cont.querySelector('[data-swn]')) || {}).value || '').trim(), lbn = libFind(sn), alle = !!(cont && cont.querySelector('[data-swall]') && cont.querySelector('[data-swall]').checked);
            if (!sn) { toast('Choisis ou tape un exercice'); return; }
            doSwap(sx, sit, lbn ? libName(lbn) : sn, alle); toast((lbn ? libName(lbn) : sn) + ' remplace ' + (sit.origName || sit.name)); }
        }
        ui.swap = null; break;
      case 'ad-open': ui.addEx = key; break;
      case 'ad-cancel': ui.addEx = null; break;
      case 'ad-do':
        var ax = findInst(key), acont = b.closest('.adx'), an = b.getAttribute('data-n') || String(((acont && acont.querySelector('[data-adn]')) || {}).value || '').trim();
        if (!ax) break; if (!an) { toast('Tape ou choisis un exercice'); return; }
        if (addExTo(ax, an)) { ui.addEx = null; toast('Exercice ajouté à la séance'); }
        break;
      case 'ex-rm': var xr1 = findInst(key), rid = b.getAttribute('data-ex'), rit1 = xr1 ? xr1.g.items.filter(function (z) { return z.id === rid; })[0] : null;
        if (xr1 && rit1 && canRmEx(xr1, rit1)) { rmEx(xr1, rit1); toast(rit1.name + ' retiré de cette séance' + (rit1.added ? '' : ' · « Remettre » en bas de la liste')); } break;
      case 'ex-unrm': var xr2 = findInst(key); if (xr2) { unRmEx(xr2, b.getAttribute('data-ex')); toast('Exercice remis dans la séance'); } break;
      case 'ad-rm': var rp0 = key.split('|'), rx = findInst(rp0[0] + '|' + rp0[1] + '|' + rp0[2]), rit = rx ? rx.g.items.filter(function (z) { return z.id === rp0[3]; })[0] : null; if (rx && rit && rit.added && !isDoneIt(rx, rit)) { rmAddedEx(rx, rit); toast('Exercice retiré'); } break;
      case 'nt-open': ui.noteEdit = key; setTimeout(function () { var t0 = $id('nt-text'); if (t0) t0.focus(); }, 30); break;
      case 'nt-cancel': ui.noteEdit = null; break;
      case 'nt-save': case 'nt-del':
        var np0 = key.split('|'), nx0 = findInst(np0[0] + '|' + np0[1] + '|' + np0[2]), nit = nx0 ? nx0.g.items.filter(function (z) { return z.id === np0[3]; })[0] : null;
        if (nx0 && nit) { saveNote(nx0, nit, a === 'nt-del' ? '' : (($id('nt-text') || {}).value || '')); toast(a === 'nt-del' ? 'Note effacée' : 'Note enregistrée'); }
        ui.noteEdit = null; break;
      case 'cp-open': ui.copyOpen = ui.copyOpen === key ? null : key; break;
      case 'cp-cancel': ui.copyOpen = null; break;
      case 'cp-do':
        var cx = findInst(key), cd = b.getAttribute('data-d') || (($id('cp-date') || {}).value || '');
        if (!cx || !parseISO(cd)) { toast('Choisis une date'); return; }
        var nk = copyInst(cx, cd);
        if (nk) { var cfd = parseISO(cd); ui.copyOpen = null; ui.weekStart = iso(mondayOf(cfd)); ui.day = dow(cfd); ui.sel = nk; ui.view = 'semaine'; toast('Copiée le ' + dLabel(cfd) + ' : à réaliser'); }
        break;
      case 'real-edit':
        var rk2 = b.getAttribute('data-k'), pr = rk2.split('|'); if (!futureOk(pr.slice(0, 3).join('|'))) return; pr = rk2.split('|'); var xe = findInst(pr.slice(0, 3).join('|'));
        if (xe) { var ite = xe.g.items.filter(function (z) { return z.id === pr[3]; })[0], ex0 = getSets(((xe.log || {}).ex || {})[pr[3]]);
          if (ex0.length) ui.realDraft = clone(ex0); else { var n0 = parseInt(ite && ite.sets, 10) || 1; ui.realDraft = []; for (var q2 = 0; q2 < n0; q2++) ui.realDraft.push({ kg: ite && ite.mode !== 'reps' ? ite.loadNum : null, reps: ite ? ite.repsPlan : null, rpe: ite ? ite.rpePlan : null }); } }
        ui.realEdit = rk2; ui.sdSel = 0; break;
      case 'real-close': ui.realEdit = null; ui.realDraft = null; break;
      case 'sd-sel': ui.sdSel = num(b.getAttribute('data-i')) | 0; break;
      case 'sd-step': if (ui.realDraft) { var sf = b.getAttribute('data-f'), sdv = num(b.getAttribute('data-d')), s0 = Math.min(ui.sdSel || 0, ui.realDraft.length - 1);
          ui.realDraft.forEach(function (z, i) { if (i < s0) return; var cv = num(z[sf], 0); z[sf] = Math.max(0, Math.round((cv + sdv) * 100) / 100); }); } break;
      case 'set-add': if (ui.realDraft) ui.realDraft.push(clone(ui.realDraft[ui.realDraft.length - 1] || { kg: null, reps: null, rpe: null })); break;
      case 'set-del': if (ui.realDraft) ui.realDraft.splice(num(b.getAttribute('data-i')), 1); break;
      case 'real-save':
        var rows2 = (ui.realDraft || []).map(function (z) { var o = {}; ['kg', 'reps', 'rpe'].forEach(function (f) { if (z[f] !== '' && z[f] != null && isFinite(num(z[f], NaN))) o[f] = num(z[f]); }); return o; }).filter(function (o) { return o.kg != null || o.reps != null; });
        saveSets(key, b.getAttribute('data-ex'), rows2, false); ui.realEdit = null; ui.realDraft = null; break;
      case 'ov-cancel': ui.edit = null; break;
      case 'ov-save': case 'ov-clear':
        var ps = key.split('|'), pp = progById(ps[0]);
        if (pp) { pp.overrides = pp.overrides || {}; var ok = ps[1] + '|' + ps[2] + '|' + ps[3]; if (a === 'ov-clear') delete pp.overrides[ok]; else if ($id('ov-sets')) { var o2 = {}; Object.keys(pp.overrides[ok] || {}).forEach(function (k2) { if (['sets', 'reps', 'kg', 'rpe', 'rest', 'scheme', 'load'].indexOf(k2) < 0) o2[k2] = pp.overrides[ok][k2]; });
          [['sets', 'ov-sets'], ['reps', 'ov-reps'], ['kg', 'ov-kg'], ['rpe', 'ov-rpe']].forEach(function (f) { var el = $id(f[1]); if (el && String(el.value).trim() !== '' && isFinite(num(el.value, NaN))) o2[f[0]] = num(el.value); });
          var rel = $id('ov-rest'); if (rel && rel.value) o2.rest = rel.value;
          if (Object.keys(o2).length) pp.overrides[ok] = o2; else delete pp.overrides[ok]; } else { var sc = ($id('ov-scheme') || {}).value || '', lo = ($id('ov-load') || {}).value || ''; if (sc.trim() || lo.trim()) pp.overrides[ok] = { scheme: sc.trim(), load: lo.trim() }; else delete pp.overrides[ok]; } persist(pp); }
        ui.edit = null; if (document.activeElement) document.activeElement.blur(); break;
      case 'mo': var m0 = parseISO(ui.month); ui.month = iso(new Date(m0.getFullYear(), m0.getMonth() + num(b.getAttribute('data-d')), 1)); break;
      case 'mday': ui.mDay = b.getAttribute('data-d'); break;
      case 'open-day': var od = parseISO(b.getAttribute('data-d')); ui.view = 'semaine'; ui.weekStart = iso(mondayOf(od)); ui.day = dow(od); ui.sel = null; break;
      case 'new': openEditor(newProgram(b.getAttribute('data-kind')), true); return;
      case 'edit': p = progById(id); if (p) openEditor(p, false); return;
      case 'dup': p = progById(id); if (p) { var cp = clone(p); cp.id = uid(); cp.name = (p.name || '') + ' (copie)'; cp.logs = {}; cp.overrides = {}; cp.extras = []; cp.moves = {}; cp.orders = {}; cp.cancels = {}; cp.pauses = {}; cp.createdAt = Date.now(); state.programs.push(cp); persist(cp); toast('Programme dupliqué'); } break;
      case 'del': ui.confirm = 'del:' + id; break;
      case 'del-no': ui.confirm = null; break;
      case 'del-yes': state.programs = state.programs.filter(function (z) { return z.id !== id; }); removeStored(id); ui.confirm = null; toast('Programme supprimé'); break;
      case 'plan': ui.planId = id; ui.view = 'plan'; window.scrollTo(0, 0); break;
      case 'planex': ui.planEx = b.getAttribute('data-n'); break;
      case 'plan-week': p = progById(ui.planId); if (p) { ui.weekStart = iso(addDays(progStart(p), (num(b.getAttribute('data-w')) - 1) * 7)); ui.view = 'semaine'; ui.sel = null; ui.day = 0; window.scrollTo(0, 0); } break;
      case 'an-week': ui.weekStart = b.getAttribute('data-d'); ui.view = 'semaine'; ui.sel = null; ui.day = 0; window.scrollTo(0, 0); break;
      case 'example': loadExample(); return;
      case 'export':
        var txt = JSON.stringify({ app: 'planif', v: 1, programs: state.programs });
        ui.exportText = null;
        try { navigator.clipboard.writeText(txt).then(function () { toast('Sauvegarde copiée'); }, function () { ui.exportText = txt; render(); }); } catch (er2) { ui.exportText = txt; }
        break;
      case 'import-open': ui.importOpen = true; break;
      case 'import-close': ui.importOpen = false; break;
      case 'import':
        try {
          var raw = JSON.parse(($id('imp') || {}).value || ''); var arr = Array.isArray(raw) ? raw : raw.programs;
          if (!Array.isArray(arr)) throw new Error('format');
          var cnt = 0; arr.forEach(function (q) { if (!q || !KIND[q.kind]) return; q.id = q.id || uid(); var ex = progById(q.id); if (ex) state.programs = state.programs.map(function (z) { return z.id === q.id ? q : z; }); else state.programs.push(q); persist(q); cnt++; });
          ui.importOpen = false; toast(cnt + ' programme(s) importé(s)');
        } catch (er3) { toast('Texte de sauvegarde non reconnu'); }
        if (document.activeElement) document.activeElement.blur();
        break;
      case 'wipe': ui.confirm = 'wipe'; break;
      case 'reset': ui.confirm = 'reset|' + key; break;
      case 'fx-twin': var xt = findInst(key); if (xt) { var tw0 = fxTwin(xt.p, xt.s); if (tw0) { fxCopy(tw0, xt.s); persist(xt.p); toast('Exercices repris : le mode séance est disponible'); } } break;
      case 'dur-ed': ui.durEd = key; setTimeout(function () { try { var ip = mainRoot.querySelector('.dured input'); if (ip) { ip.focus(); ip.select(); } } catch (e) {} }, 30); break;
      case 'dur-ok': ui.durEd = null; break;
      case 'reset-yes': var xz = findInst(key); ui.confirm = null; if (xz) { resetInst(xz); toast('Séance remise à zéro'); } break;
      case 'wipe-undo': var wb = wipeBak(); if (wb) { var ids = {}; wb.programs.forEach(function (z) { ids[z.id] = 1; }); dropTombs(ids);
          wb.programs.forEach(function (z) { if (state.programs.some(function (q) { return q.id === z.id; })) return; var c2 = clone(z); c2.updatedAt = Math.max(Date.now(), num(wb.at, 0) + 1000); state.programs.push(c2); });
          try { localStorage.removeItem(WIPEK); } catch (eW2) {} saveLocal(); toast(wb.programs.length + ' programme' + (wb.programs.length > 1 ? 's' : '') + ' récupéré' + (wb.programs.length > 1 ? 's' : '')); } break;
      case 'wipe-yes': if ((window.prompt('Pour supprimer tous les programmes et leur suivi sur tous tes appareils, tape EFFACER') || '').trim().toUpperCase() !== 'EFFACER') { ui.confirm = null; toast('Rien n’a été effacé'); break; }
        /* Copie de secours sur cet appareil avant d'effacer : « Récupérer » la remet (et l'emporte sur l'effacement à la synchro) */
        try { localStorage.setItem(WIPEK, JSON.stringify({ at: Date.now(), programs: state.programs })); } catch (eW) {}
        state.programs.forEach(function (z) { removeStored(z.id); }); state.programs = []; saveLocal(); ui.confirm = null; toast('Toutes les données ont été effacées'); break;
      // éditeur
      case 'ed-cancel': ed = null; renderEditor(); return;
      case 'ed-save':
        var d = ed.draft; if (!String(d.name || '').trim()) d.name = KIND[d.kind].label;
        d.start = iso(progStart(d));
        var exists = progById(d.id);
        if (exists) { carryTracking(exists, d); (d.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e) { e.refAt = Date.now(); }); }); }
        if (exists) state.programs = state.programs.map(function (z) { return z.id === d.id ? d : z; }); else state.programs.push(d);
        persist(d); ed = null; renderEditor();
        ui.view = 'plan'; ui.planId = d.id; ui.planEx = null; toast('Programme enregistré'); window.scrollTo(0, 0); break;
      case 'ed-delete': if (ed && !ed.isNew) { var did = ed.draft.id; state.programs = state.programs.filter(function (z) { return z.id !== did; }); removeStored(did); ed = null; renderEditor(); ui.view = 'programmes'; toast('Programme supprimé'); } break;
      case 'ed-preset': applyPreset(id); return;
      case 'ed-color': ed.draft.color = b.getAttribute('data-c'); renderEditor(); return;
      case 'ed-add-block': ed.draft.blocks.push({ goal: 'force', weeks: 4, end: 'deload', custom: clone(DEF_CUSTOM) }); ed.draft.preset = null; renderEditor(); return;
      case 'ed-del-block': ed.draft.blocks.splice(num(b.getAttribute('data-i')), 1); ed.draft.preset = null; renderEditor(); return;
      case 'ed-sample': ed.draft.sessions = sampleSessions(); renderEditor(); return;
      case 'ed-add-sess': ed.draft.sessions = ed.draft.sessions || []; ed.draft.sessions.push({ id: uid(), name: 'Séance ' + String.fromCharCode(65 + ed.draft.sessions.length), day: 1, dur: 60, exercises: [{ id: uid(), name: 'Squat', mode: 'pct', orm: 100, offset: 0 }] }); renderEditor(); return;
      case 'ed-del-sess': ed.draft.sessions.splice(num(b.getAttribute('data-i')), 1); renderEditor(); return;
      case 'ed-add-ex': ed.draft.sessions[num(b.getAttribute('data-i'))].exercises.push({ id: uid(), name: '', mode: 'kg', sets: 3, reps: 10, startKg: 20, incKg: 1 }); renderEditor(); return;
      case 'ed-del-ex': ed.draft.sessions[num(b.getAttribute('data-i'))].exercises.splice(num(b.getAttribute('data-j')), 1); renderEditor(); return;
      case 'ed-add-run': ed.draft.runs = ed.draft.runs || []; ed.draft.runs.push({ id: uid(), name: 'Footing', day: 6, type: 'continu', startMin: 30, mode: 'min', inc: 2, maxMin: 60, rpe: 4, note: 'Allure facile' }); renderEditor(); return;
      case 'ed-del-run': ed.draft.runs.splice(num(b.getAttribute('data-i')), 1); renderEditor(); return;
      case 'ed-add-step': var sp0 = b.getAttribute('data-p'), e0 = getPath(ed.draft, sp0.replace(/\.$/, '')); if (e0) { e0.steps = e0.steps || []; var ls = e0.steps[e0.steps.length - 1] || { w: 0, sets: 3, reps: 10, kg: 0, rpe: 7 }; e0.steps.push(Object.assign({}, ls, { w: num(ls.w, 0) + 2 })); } renderEditor(); return;
      case 'ed-quick': var sp3 = b.getAttribute('data-p'), e3 = getPath(ed.draft, sp3.replace(/\.$/, '')), ta = b.parentNode.querySelector('textarea[data-q]'), tx3 = ta ? ta.value : '';
        if (e3) { var cur = planSteps(e3), r3 = parseSteps(tx3, cur[0] || {}, cur.length ? cur[0].w : 1);
          if (!r3.steps.length) { toast('Rien à créer : écris par ex. « 2x15, 3x15, 2x12 »'); return; }
          if (cur.length > 1 && !window.confirm('Remplacer les ' + cur.length + ' paliers actuels par ' + r3.steps.length + ' nouveaux ?')) return;
          e3.steps = r3.steps; renderEditor(); toast(r3.steps.length + ' paliers créés' + (r3.bad.length ? ' · ignoré : ' + r3.bad.slice(0, 2).join(', ') : '') + ' · vérifie les charges'); }
        return;
      case 'ed-del-step': var sp1 = b.getAttribute('data-p'), e1 = getPath(ed.draft, sp1.replace(/\.$/, '')); if (e1 && e1.steps) e1.steps.splice(num(b.getAttribute('data-k')), 1); renderEditor(); return;
      case 'ed-hsr': var sp2 = b.getAttribute('data-p'), e2 = getPath(ed.draft, sp2.replace(/\.$/, '')); if (e2) { var kg0 = (e2.steps || [])[0] && num(e2.steps[0].kg, 0) || 0; e2.steps = HSR_STEPS.map(function (z) { return Object.assign({}, z, { kg: kg0 }); }); if (!e2.note) e2.note = 'Tempo lent : 3 s en montée, 3 s en descente · Douleur tolérée ≤ 3/10, revenue au calme le lendemain · Charge = la plus lourde qui permet toutes les reps'; } renderEditor(); return;
      case 'ed-fx-add': var fs0 = ed.draft.fixed[num(b.getAttribute('data-i'))]; fs0.exercises = fs0.exercises || []; fs0.exercises.push(ed.draft.plio ? { id: uid(), name: '', mode: 'plan', steps: [{ w: 1, sets: 3, reps: 10, kg: 0, rpe: 6 }], rest: '60 s', pl: plDef('') } : { id: uid(), name: '', mode: 'plan', steps: [{ w: 1, sets: 3, reps: 15, kg: 0, rpe: 7 }] }); renderEditor(); return;
      case 'ed-fx-del': ed.draft.fixed[num(b.getAttribute('data-i'))].exercises.splice(num(b.getAttribute('data-j')), 1); renderEditor(); return;
      case 'ed-fx-mv': var fl = ed.draft.fixed[num(b.getAttribute('data-i'))].exercises, fj = num(b.getAttribute('data-j')), fk = fj + num(b.getAttribute('data-d')); if (fk >= 0 && fk < fl.length) { var ft = fl[fj]; fl[fj] = fl[fk]; fl[fk] = ft; } renderEditor(); return;
      /* « HSR extenseurs 2x15RM » → exercice « HSR extenseurs », palier S1 2 × 15 ; ligne sans schéma → texte libre */
      case 'ed-fx-twin': var fs2 = ed.draft.fixed[num(b.getAttribute('data-i'))], tw2 = fxTwin(ed.draft, fs2); if (tw2) fxCopy(tw2, fs2); renderEditor(); return;
      case 'ed-fx-conv': var fs1 = ed.draft.fixed[num(b.getAttribute('data-i'))];
        fs1.exercises = String(fs1.detail || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
          var m = l.match(/(\d+)\s*[x×]\s*(\d+(?:\s*[-–]\s*\d+)?)\s*(?:RM|reps?)?/i), kgm = l.match(/(\d+(?:[.,]\d+)?)\s*kg/i);
          if (!m) return { id: uid(), name: l, mode: 'libre', text: '' };
          var nm = l.replace(m[0], '').replace(kgm ? kgm[0] : '', '').replace(/[@·\-–,]+\s*$/, '').replace(/\s{2,}/g, ' ').trim() || l;
          return { id: uid(), name: nm, mode: 'plan', steps: [{ w: 1, sets: +m[1], reps: m[2].replace(/\s/g, ''), kg: kgm ? num(kgm[1].replace(',', '.')) : 0, rpe: 7 }] }; });
        renderEditor(); return;
      case 'ed-add-fixed': ed.draft.fixed = ed.draft.fixed || []; ed.draft.fixed.push({ id: uid(), name: 'Séance', day: 0, dur: 60, rpe: 6, note: '', detail: '' }); renderEditor(); return;
      case 'ed-del-fixed': ed.draft.fixed.splice(num(b.getAttribute('data-i')), 1); renderEditor(); return;
      default: return;
    }
    render();
  });
  rootListen('input', function (e) {
    var evr = e.target.getAttribute && e.target.getAttribute('data-evr'); if (evr && ui.evr) { ui.evr[evr] = e.target.value; return; }
    var evf = e.target.getAttribute && e.target.getAttribute('data-evf'); if (evf && ui.evf && e.target.type !== 'date') { ui.evf[evf] = e.target.value; return; }
    var xf = e.target.getAttribute && e.target.getAttribute('data-xf'); if (xf && ui.xf && e.target.tagName !== 'SELECT' && e.target.type !== 'date') { ui.xf[xf] = e.target.value; return; }
    var sd = e.target.getAttribute && e.target.getAttribute('data-sd'); if (!sd || !ui.realDraft) return;
    var ps = sd.split('|'), row = ui.realDraft[+ps[0]]; if (row) row[ps[1]] = e.target.value;
  });
  rootListen('change', function (e) {
    var t = e.target; if (!t.getAttribute) return;
    editBegin();
    var evf2 = t.getAttribute('data-evf'); if (evf2 && ui.evf) { ui.evf[evf2] = t.value; return; }
    /* Import d'un programme skill (fichier JSON) */
    if (t.getAttribute('data-skimp') && t.files && t.files[0]) { var fr = new FileReader(), fl = t.files[0]; t.value = '';
      if (fl.size > 1000000) { toast('Fichier trop lourd'); return; }
      fr.onload = function () { var r = skParse(String(fr.result || '')); if (r.err) { toast(r.err); return; } ui.skDef = r.def; ui.skId = r.def.id; ui.ska = null; ui.view = 'skill'; window.scrollTo(0, 0); render(); };
      fr.onerror = function () { toast('Lecture du fichier impossible'); }; fr.readAsText(fl); return; }
    var evk = t.getAttribute('data-evk'); if (evk) { var pk = evk.split('|'), ev8 = evById(pk[0]); if (ev8) { var kk = pk.slice(1).join('|'); ev8.skip = Object.assign({}, ev8.skip || {}); if (t.checked) delete ev8.skip[kk]; else ev8.skip[kk] = true; saveEv(ev8); render(); } return; }
    var xf2 = t.getAttribute('data-xf'); if (xf2 && ui.xf) { ui.xf[xf2] = t.value; if (xf2 === 'pid' || xf2 === 'date') { if (xf2 === 'pid') ui.xf.ex = ui.xf.ex.filter(function (z) { return !z.ref; }); setTimeout(render, 0); } return; }
    var k = t.getAttribute('data-note');
    if (k) { setLog(k, { note: t.value.trim() }); return; }
    var rl = t.getAttribute('data-rlg');
    if (rl) { var ri = rl.lastIndexOf('|'), rk = rl.slice(0, ri), rf = rl.slice(ri + 1), d = RUNF[rf], raw = String(t.value).trim().replace(',', '.'), pt = {};
      if (!d) return;
      if (raw === '') pt[rf] = null;
      else { var v = parseFloat(raw); if (!isFinite(v) || v < d[0] || v > d[1]) { toast(d[2] + ' : entre ' + fmtN(d[0]) + ' et ' + fmtN(d[1]) + ' ' + d[3]); setTimeout(render, 0); return; }
        pt[rf] = rf === 'km' ? Math.round(v * 100) / 100 : Math.round(v); pt.done = true; }
      if (!futureOk(rk)) { setTimeout(render, 0); return; }
      setLog(rk, pt); setTimeout(render, 0); return; }
    var lgv = t.getAttribute('data-lg');
    if (lgv) { var ps = lgv.split('|'), patch = {}; patch[ps[4]] = t.value.trim(); setExLog(ps.slice(0, 3).join('|'), ps[3], patch); renderPending = true; setTimeout(render, 0); }
  });

  state.programs = sortProgs(state.programs);
  window.vPlan = function () { return '<div id="pl-host"></div>'; };
  window.PLAN = {
    mount: function (host) {
      if (!host) return;
      mainRoot = host.attachShadow({ mode: 'open' });
      mainRoot.innerHTML = STYLE + buildHtml();
      /* Semaine en liste : on se place sur aujourd'hui (ou sur la séance / le jour demandé) */
      if (ui.jump && ui.view === 'semaine' && !wide()) { var jid = ui.jump === 'sel' ? 'psel' : ui.jump === 'today' ? 'pd-' + dow(T0) : ui.jump; ui.jump = null;
        setTimeout(function () { try { var je = mainRoot.getElementById && mainRoot.getElementById(jid); if (je && je.getBoundingClientRect) { var top = je.getBoundingClientRect().top; if (top > window.innerHeight * 0.45 || top < 60) window.scrollTo(0, Math.max(0, top + (window.scrollY || 0) - 14)); } } catch (e) {} }, 0); }
      /* Analyse sur téléphone : le graphique défile, on centre la semaine en cours */
      var sc = mainRoot.querySelector('.anscroll'), cb = sc && sc.querySelector('.bars .cur');
      if (sc && cb && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = Math.max(0, cb.offsetLeft - sc.clientWidth / 2 + cb.offsetWidth / 2);
      rootHandlers.forEach(function (h) { mainRoot.addEventListener(h[0], h[1]); });
      mainRoot.addEventListener('focusout', function () { setTimeout(function () { if (renderPending) { renderPending = false; render(); } }, 350); });
    },
    /* Pendant une saisie dans le plan, on diffère le rendu global de l'app
       (synchronisation, etc.) pour ne pas effacer ce qui est en cours de frappe. */
    hold: function () {
      if ((S.tab !== 'plan' && !(S.tab === 'noter' && S.notePlan)) || !mainRoot) return false;
      var a = mainRoot.activeElement;
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) { renderPending = true; return true; }
      return false;
    },
    unmount: function () { mainRoot = null; },
    /* Minuteur de repos, utilisable depuis la saisie CrossFit */
    timer: function (txt) { startTimer(txt || '2 min'); },
    /* Séances « à réaliser » passées non faites (carte Aujourd'hui) : reporter ou supprimer */
    overdue: function () { return overdueList(14); },
    moveToToday: function (key) { editBegin(); var k = moveExtra(key, iso(today0())); if (k) open2(k); return k; },
    drop: function (key) { editBegin(); dropExtra(key); },
    /* Mode séance plein écran (bouton « Démarrer » de la carte Aujourd'hui) */
    run: function (key) { if (futureOk(key)) runOpen(key); },
    /* Séance de muscu libre : créée vide aujourd'hui, remplie dans le mode séance */
    free: function () { runFree(); },
    freePlio: function () { runFreePlio(); },
    closeForm: function () { ui.xf = null; },
    /* 1RM de travail actuels des mouvements principaux, par mouvement CrossFit lié */
    workingMaxes: function () {
      var out = [];
      state.programs.forEach(function (p) {
        if (p.kind !== 'muscu') return;
        var wNow = weekOf(p, T0) || (T0 > progEnd(p) ? progLen(p) + 1 : 1), seen = {};
        (p.sessions || []).forEach(function (s) { (s.exercises || []).forEach(function (e) {
          if (e.mode !== 'pct' || num(e.offset, 0) !== 0 || !(num(e.orm, 0) > 0)) return; var id = cfIdOf(e); if (!id || seen[id]) return; seen[id] = 1;
          var f = tmTrace(p, e, wNow + (T0 > progEnd(p) ? 0 : 1)).f;
          out.push({ id: id, name: e.name, ref: num(e.orm), work: Math.round(num(e.orm) * f * 2) / 2, prog: p.name || '' });
        }); });
      });
      return out;
    },
    /* Pour le calendrier de l'accueil : séances du plan d'un jour donné (AAAA-MM-JJ) */
    runLog: function () { return runLogList(); },
    /* « Ce que tu travailles » : volume du plan par famille de mouvements */
    famLog: function (a, b) { return famLogList(a, b); }, famOf: function (n) { return famOf(n); },
    /* Accueil › À retenir : ce qui change dans les 7 jours (charge qui monte en double progression, nouveau palier planifié) */
    highlights: function () {
      var out = [], seen = {};
      for (var i = 0; i < 7; i++) { var dt = addDays(T0, i); instancesOn(dt, true).forEach(function (x) {
        if (isFin(x)) return;
        x.g.items.forEach(function (it) { var k = x.p.id + '|' + it.id; if (seen[k]) return;
          if (it.dbl && /^Charge \+/.test(it.dblMsg || '')) { seen[k] = 1; out.push({ type: 'up', key: x.key, date: iso(dt), color: colorOf(x.p), title: it.name + ' : charge à monter', sub: it.scheme.replace('×', ' × ') + (it.loadNum ? ' @ ' + fmtN(it.loadNum) + ' kg' : '') }); }
          else if (it.plan) { var m = String(it.info || '').match(/^Palier (\d+)\/(\d+) · S(\d+)/); if (m && +m[3] === x.w && +m[1] > 1) { seen[k] = 1; out.push({ type: 'step', n: +m[1], key: x.key, date: iso(dt), color: colorOf(x.p), title: it.name + ' : nouveau palier', sub: it.scheme.replace('×', ' × ') + (it.loadNum ? ' @ ' + fmtN(it.loadNum) + ' kg' : '') + ' · palier ' + m[1] + ' sur ' + m[2] }); } }
        }); }); }
      return out;
    },
    /* Accueil : chiffres de la semaine en cours (toutes les séances du plan, faites / prévues) */
    /* Compétitions (accueil, calendrier) */
    events: function () { return events().map(function (e) { var r = evRes(e); return { id: e.id, name: e.name || EV_T[e.type], date: e.date, type: e.type, km: e.km, main: !!e.main, applied: !!e.applied, result: r ? Object.assign({}, r, { time: fmtHMS(r.secs), pace: fmtPace(r.secs, num(r.km, 0) || num(e.km, 0)) }) : null, ua: evUA(e) }; }); },
    /* Depuis l'accueil : noter le résultat d'une compétition (course → formulaire sur la carte ; CrossFit → Noter) */
    /* Image « skill débloqué » : tests de début et de fin */
    skillShare: function (pid) { var p = progById(pid), T = p ? skTests(p) : null; if (!T || !T.done) return null; var D = T.D, xl = findInst(T.last.key);
      return { name: D.name, code: D.code || '', color: D.color, rows: D.tests.map(function (t) { var a = T.first ? T.first.v[t.id] : null, b = T.last.v[t.id]; return { n: t.n, a: skVal(t, a), b: skVal(t, b), obj: t.objTxt || '', up: a != null && b != null && b > a }; }), end: iso(xl ? xl.date : T0) }; },
    noteEvent: function (id) { var e = evById(id); if (!e) return; if (e.type !== 'run') { var h = HOST(); if (h && h.compet) h.compet({ id: e.id, name: e.name || EV_T[e.type], date: e.date, dur: (e.result || {}).dur, rpe: (e.result || {}).rpe }); return 'noter'; }
      PLAN.openEvent(id); var r = e.result || {}; ui.evr = { id: id, km: r.km || e.km || '', t: r.secs ? fmtHMS(r.secs) : '', fc: r.fc || '', rpe: r.rpe || '', rank: r.rank || '', tot: r.tot || '', note: r.note || '', dur: r.dur || '' }; return 'plan'; },
    openEvent: function (id) { var e = evById(id); if (!e) return; var d = parseISO(e.date); ui.view = 'semaine'; ui.weekStart = iso(mondayOf(d)); ui.day = dow(d); ui.sel = null; ui.jump = 'ev-' + e.id; },
    weekSummary: function () { var st = weekStats(mondayOf(T0), true); return { done: st.done, total: st.total, ua: st.ua, uaDone: st.uaDone, ton: st.ton, tonDone: st.tonDone, runMin: st.runMin, runDone: st.runDone }; },
    /* Accueil : ouvrir le plan sur un jour donné (AAAA-MM-JJ) */
    openDay: function (d) { var dt = parseISO(d); if (!dt) return; ui.jump = 'pd-' + dow(dt); ui.view = 'semaine'; ui.weekStart = iso(mondayOf(dt)); ui.day = dow(dt); ui.sel = null; ui.xf = null; ui.edit = null; },
    dayList: function (d) {
      var dt = parseISO(d); if (!dt) return [];
      return instancesOn(dt, true).map(function (x) { var pats = {}, heavy = [], hp = {};
        if (isMuscuInst(x)) x.g.items.forEach(function (it) { var pt = exPattern(it.name); if (pt) pats[pt] = PAT_L[pt]; if (it.mode === 'pct' && it.main && !(x.g.spec || {}).deload && it.loadNum) { heavy.push(it.name + ' ' + it.sets + '×' + it.reps + ' à ' + fmtN(it.loadNum) + ' kg'); if (pt) hp[pt] = PAT_L[pt]; } });
        return { sets: isMuscuInst(x), key: x.key, title: x.g.title, meta: x.g.meta, color: colorOf(x.p), prog: x.p.name || KIND[x.p.kind].label, kind: x.s.extra ? x.s.kind : x.p.kind, done: (function () { var g0 = progressOf(x); return g0 ? g0.state === 'finie' : !!(x.log && x.log.done); })(), rpe: (x.log && x.log.rpe) || null, extra: !!x.s.extra, dur: x.g.dur, pats: pats, heavy: heavy, heavyPats: hp, pg: progressOf(x),
          /* Accueil : aperçu de la séance (bandeau « Aujourd'hui ») */
          hex: String(x.p.color || KIND[x.p.kind].color), wk: x.s.extra ? '' : 'S' + x.w + '/' + progLen(x.p), ph: (x.g.spec && x.g.spec.ph) || '',
          skill: x.g.skill ? { icon: skIcon(x.g.skill.icon, 16), phase: x.g.skill.phase, code: x.g.skill.code, plio: !!x.p.plio } : x.p.plio ? { icon: skIcon('plio', 16), plio: true } : null,
          nEx: x.g.items.length, ton: Math.round(x.g.items.reduce(function (a, it) { return a + num(it.ton, 0); }, 0)),
          items: x.g.items.slice(0, 3).map(function (it) { var kgTxt = it.loadNum && it.mode !== 'reps' && it.mode !== 'libre' && /kg/.test(String(it.load || '')) ? ' @ ' + it.load : ''; return { n: it.name, t: (it.scheme || '') + kgTxt, up: it.dbl && /^Charge \+/.test(it.dblMsg || '') ? '+' + fmtN((it.dblMsg.match(/^Charge \+([\d.,]+)/) || [])[1] || '') + ' kg' : '' }; }),
          tonDone: (function () { var t = sessTon(x); return t ? Math.round(t.ton) : 0; })() }; });
    },
    /* Toutes les séances faites (prévues ou ajoutées), datées, pour les vues Semaines et Année de l'accueil */
    doneList: function () {
      var out = [];
      state.programs.forEach(function (p) {
        var c = colorOf(p), xs = {}; (p.extras || []).forEach(function (e) { xs[e.id] = e; });
        Object.keys(p.logs || {}).forEach(function (k) {
          var lg = p.logs[k]; if (!lg || !lg.done) return;
          var i = k.indexOf('|'), w = num(k.slice(0, i)), sid = k.slice(i + 1), d = null;
          if (xs[sid]) d = xs[sid].date;
          else { var s0 = null; sessList(p).forEach(function (z) { if (z.id === sid) s0 = z; }); if (!s0) return; d = iso(addDays(progStart(p), (w - 1) * 7 + effDay(p, s0, w))); }
          if (d) out.push({ date: d, color: c, prog: p.id });
        });
      });
      return out;
    },
    /* Séries de muscu des mouvements principaux, pour les courbes et records de l'app */
    liftSets: function () {
      var out = [];
      state.programs.forEach(function (p) {
        /* Hors d'un programme de musculation, seules les séances de muscu ajoutées à la main comptent (séance libre, hors programme) */
        var onlyX = p.kind !== 'muscu';
        var xs = {}; (p.extras || []).forEach(function (e) { xs[e.id] = e; });
        if (onlyX && !(p.extras || []).some(function (e) { return e.kind === 'muscu'; })) return;
        Object.keys(p.logs || {}).forEach(function (k) {
          var lg = p.logs[k]; if (!lg || !lg.ex) return;
          var i = k.indexOf('|'), w = num(k.slice(0, i)), sid = k.slice(i + 1), d = null;
          if (onlyX && !(xs[sid] && xs[sid].kind === 'muscu')) return;
          if (xs[sid]) d = xs[sid].date; else { var s0 = null; (p.sessions || []).forEach(function (z) { if (z.id === sid) s0 = z; }); if (!s0) return; d = iso(addDays(progStart(p), (w - 1) * 7 + effDay(p, s0, w))); }
          var ents = [];
          Object.keys(lg.ex).forEach(function (eid) {
            var ex = findEx(p, eid);
            /* exercice remplacé pour cette séance : ses séries comptent pour le nouvel exercice */
            if (!ex && /^xa/.test(eid)) { var adw = ((p.overrides || {})[w + '|' + sid + '|+add'] || {}).adds || [], adz = adw.filter(function (z) { return z.id === eid; })[0]; if (adz) { var lba = libFind(adz.name); ex = { name: adz.name, mode: lba && (lba[5] === 'reps' || lba[5] === 'sec') ? 'reps' : 'kg' }; } }
            if (!ex && /~sw$/.test(eid)) { var ovw = (p.overrides || {})[w + '|' + sid + '|' + eid.slice(0, -3)]; if (ovw && ovw.swap && ovw.swap.name) { var lbw = libFind(ovw.swap.name); ex = { name: ovw.swap.name, mode: lbw && (lbw[5] === 'reps' || lbw[5] === 'sec') ? 'reps' : 'kg' }; } }
            if (!ex && xs[sid]) { var xe = (xs[sid].exercises || []).filter(function (z) { return z.id === eid; })[0]; if (xe) { var lbx = xe.ref ? null : libFind(xe.name); ex = xe.ref ? findEx(p, xe.ref) : { name: xe.name, mode: lbx && (lbx[5] === 'reps' || lbx[5] === 'sec') ? 'reps' : 'kg' }; } }
            if (!ex || ['pct', 'kg', 'reps'].indexOf(ex.mode || 'kg') < 0) return;
            /* Maintien en secondes : ne nourrit ni les records ni le 1RM estimé */
            if (exUnit(ex) === 's' || (ex.unit == null && libFind(ex.name) && libFind(ex.name)[5] === 'sec')) return;
            var id = cfIdOf(ex); if (!id) return;
            var bw = ex.mode === 'reps';
            var sets = getSets(lg.ex[eid]).filter(function (z) { return num(z.reps, 0) > 0; }).map(function (z) { return { weight: num(z.kg, 0), reps: num(z.reps), diff: Math.max(0, 10 - (num(z.rpe, 0) || 8)) }; });
            if (sets.length) ents.push({ movementId: id, sets: sets });
          });
          if (ents.length) out.push({ id: 'plan-' + p.id + '-' + k, date: d, entries: ents, metcons: [], plan: true });
        });
      });
      return out;
    },
    /* Historique des séances du plan faites, pour l'onglet Suivi */
    historyList: function () {
      var out = [];
      var stx = function (ss, it) {
        var un = it && it.unit === 's' ? ' s' : ''; if (it && it.plio) { var fp = function (z) { return (z.reps != null ? z.reps : '?') + (it.plio.cat === 'co' ? ' sauts' : ' contacts') + (it.side ? ' /jambe' : '') + (z.miss ? ' (' + z.miss + ' raté' + (z.miss > 1 ? 's' : '') + ')' : ''); }; return ss.map(fp).join(' / '); }
        var f = function (z) { return (num(z.kg, 0) > 0 ? fmtN(num(z.kg)) + ' kg × ' : '') + (z.reps != null ? z.reps : '?') + (un || (num(z.kg, 0) > 0 ? '' : ' reps')) + (z.rpe ? ' · RPE ' + fmtN(num(z.rpe)) : ''); };
        var same = ss.every(function (z) { return f(z) === f(ss[0]); });
        return same ? ss.length + ' × ' + f(ss[0]) : ss.map(f).join(' / ');
      };
      state.programs.forEach(function (p) {
        Object.keys(p.logs || {}).forEach(function (k) {
          var lg = p.logs[k]; if (!lg || !lg.done) return;
          var x = findInst(p.id + '|' + k); if (!x) return;
          var lines = [], mu = isMuscuInst(x);
          x.g.items.forEach(function (it) {
            var raw = (lg.ex || {})[it.id];
            if (raw && raw.skipped) { lines.push({ n: it.name, t: 'non fait' }); return; }
            var ss = getSets(raw);
            if (ss.length) lines.push({ n: it.name, t: stx(ss, it) });
            else lines.push({ n: it.name, t: (mu ? 'prévu ' : '') + (it.scheme || '') + (it.load && it.load !== 'Poids du corps' ? ' · ' + it.load : '') });
          });
          out.push({ key: x.key, date: iso(x.date), title: x.g.title, prog: p.name || KIND[p.kind].label, color: colorOf(p), kind: x.s.extra ? x.s.kind : p.kind, rpe: lg.rpe || null, dur: x.g.dur, note: lg.note || '', lines: lines, extra: !!x.s.extra });
        });
      });
      events().forEach(function (ev) { var r = evRes(ev); if (ev.type !== 'run' || !r || !(r.secs > 0)) return; var km = num(r.km, 0) || num(ev.km, 0);
        var rk = r.rank > 0 ? r.rank + (r.rank === 1 ? 'er' : 'e') + (r.tot > 0 ? ' sur ' + r.tot : '') : '';
        out.push({ key: 'ev|' + ev.id, date: ev.date, title: (ev.name || 'Course') + ' · ' + fmtHMS(r.secs), prog: 'Compétition', color: '#E0B000', kind: 'course', race: true, rpe: r.rpe || null, dur: Math.round(r.secs / 60), note: r.note || '',
          lines: [{ n: 'Résultat', t: [km ? fmtN(km) + ' km' : '', fmtHMS(r.secs), fmtPace(r.secs, km), r.fc ? 'FC moy. ' + r.fc : ''].filter(Boolean).join(' · ') }].concat(rk ? [{ n: 'Classement', t: rk }] : []) }); });
      return out;
    },
    /* Accès au moteur pour les tests automatiques (lecture seule, aucune interface ne s'en sert) */
    engine: { runEndHtml: function (x) { return runEndHtml(x); }, parseRest: function (t) { return parseRest(t); }, xfHtml: function () { return extraFormHtml(); }, runAddHtmlP: function (x) { return runAddHtml(x); }, plioCard: function () { return plioCard(); }, runExHtmlP: function (x, it) { return runExHtml(x, it, '#fff'); }, editorBodyP: function () { return editorBody(); }, PLIO6: PLIO6, plFind: plFind, detailHtml: function (x) { return detailHtml(x); }, skCi: skCi, genSkill: genSkill, skTests: skTests, skParse: skParse, skillHtml: function () { return skillHtml(); }, skPanelHtml: skPanelHtml, skBoxHtml: skBoxHtml, programsHtml: function () { return programsHtml(); }, SKILL_TTB: SKILL_TTB, muscuItemHtml: function (x, it) { return muscuItemHtml(x, it); }, openEditor: function (p) { openEditor(p); }, exUnit: exUnit, runExHtml: function (x, it) { return runExHtml(x, it, '#fff'); }, holdTick: function () { holdTick(); }, famLogList: famLogList, sessTon: sessTon, tonDoneOf: tonDoneOf, editorBody: function () { return editorBody(); }, ed: function () { return ed; }, onField: function (e) { onField(e); }, stepOf: function (ex, d) { return stepOf(ex, d); }, eqOf: function (ex) { return eqOf(ex); }, weekHtml: function () { return weekHtml(); }, ui: function () { return ui; }, parseSteps: function (t, b, w) { return parseSteps(t, b, w); }, debrief: function (x) { return debriefOf(x); }, setAt: function (x, it, j, z) { return runSetAt(x, it, j, z); }, labelSupersets: function (l) { return labelSupersets(l); }, ssStep: function (x, i) { return ssStep(x, i); }, doSwap: function (x, it, n, all) { doSwap(x, it, n, all); }, copyInst: function (x, d) { return copyInst(x, d); }, addExTo: function (x, n) { return addExTo(x, n); }, saveNote: function (x, it, t) { saveNote(x, it, t); }, lastNote: function (n, d) { return lastNote(n, d); }, overdue: function () { return overdueList(14); }, moveExtra: function (k, d) { return moveExtra(k, d); }, editBegin: function () { editBegin(); }, persist: function (p) { persist(p); }, gen: gen, tmTrace: tmTrace, kgShift: kgShift, findEx: findEx, findInst: findInst, muscuSpec: muscuSpec, logsFor: logsFor, cfIdOf: cfIdOf, exPattern: exPattern, libFind: libFind, LIB: LIB, progStart: progStart, instancesOn: instancesOn, weekStats: weekStats, parseISO: parseISO, iso: iso, addDays: addDays, rstep: rstep, e1rm: e1rm },
    library: function () { return LIB.map(function (l) { return { id: l[0], n: libName(l), k: l[2], g: l[3], pat: l[4], mode: l[5] }; }); },
    programs: function () { return state.programs.map(function (p) { return { id: p.id, name: p.name || KIND[p.kind].label, color: colorOf(p), kind: p.kind }; }); },
    /* Annuler une séance en cours depuis l'accueil */
    cancelRun: function (key) { var x = findInst(key); if (!x) return false; runCancelInst(x); toast('Séance annulée'); render(); return true; },
    open: function (key) { if (/^ev\|/.test(key)) return PLAN.openEvent(key.slice(3)); var x = findInst(key); if (!x) return; ui.jump = 'sel'; ui.view = 'semaine'; ui.weekStart = iso(mondayOf(x.date)); ui.day = dow(x.date); ui.sel = key; ui.xf = null; ui.edit = null; },
    /* Ouvre un programme skill (depuis le profil de performance) : celui en cours s'il existe, sinon sa présentation */
    openSkill: function (id) { var D = SKILLS.filter(function (x) { return x.id === id && !x.soon; })[0]; if (!D) return;
      var act = skProgs().filter(function (p) { return p.skill.id === id && !p.skill.def; })[0];
      if (act) { ui.view = 'plan'; ui.planId = act.id; } else { ui.skId = id; ui.skDef = null; ui.ska = null; ui.view = 'skill'; } },
    add: function (d, kind) { var dt = parseISO(d); if (!dt) return; ui.view = 'semaine'; ui.weekStart = iso(mondayOf(dt)); ui.day = dow(dt); ui.sel = null; var k = kind || 'muscu'; ui.xf = { kind: k, date: d, pid: xfDef(k, d), name: '', dur: '', rpe: 0, km: '', note: '', ex: [], newEx: '' }; }
  };
  function open2(key) { var x = findInst(key); if (!x) return; ui.view = 'semaine'; ui.weekStart = iso(mondayOf(x.date)); ui.day = dow(x.date); ui.sel = key; ui.xf = null; ui.edit = null; }
  // Les mouvements de musculation de la bibliothèque rejoignent la liste du suivi CrossFit
  if (typeof window.registerMoves === 'function') window.registerMoves(LIB.filter(function (l) { return /^mu-/.test(l[0]); }).map(function (l) { return { id: l[0], n: libName(l), al: l[1].split('|'), k: l[2], g: 'Muscu · ' + l[3], pat: l[4], u: l[5] === 'sec' ? 'sec' : 'reps' }; }));
  runResume();
  if (S.tab === 'plan') render();
})();
