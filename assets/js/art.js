'use strict';
/* Roshni Talkies: the marquee shows the learner's next lesson */
function facade(line1,line2){
const fins=[0,1,2,3,4,5,6].map(i=>`<path d="M${352+i*22} 330V${196-i*12}h12V330z" fill="#0b8a90"/><path d="M${352+i*22} 330V${196-i*12}h4V330z" fill="#6fd0cf"/>`).join('')+[0,1,2,3,4,5,6].map(i=>`<path d="M${836-i*22} 330V${196-i*12}h12V330z" fill="#04565f"/><path d="M${836-i*22} 330V${196-i*12}h4V330z" fill="#0b8a90"/>`).join('');
const bulbs=[...Array(27)].map((_,i)=>`<circle cx="${342+i*19.900}" cy="336" r="4.500" fill="#fff3c4"/><circle cx="${342+i*19.900}" cy="424" r="4.500" fill="#fff3c4"/>`).join('');
const sky=(y,c,a)=>`<path d="M0 480V${a.map((h,i)=>`${y-h}H${(i+1)*1200/a.length}V`).join('')}480z" fill="${c}"/>`;
const poster=(x,c,d)=>`<g transform="translate(${x} 436)"><rect width="46" height="62" fill="#2a0f2e"/><rect x="3" y="3" width="40" height="56" fill="${c}"/>${d}</g>`;
const kid=(x,y,s,skin,top,hair)=>`<g transform="translate(${x} ${y}) scale(${s})">${top}<ellipse cx="0" cy="-62" rx="13" ry="15" fill="${skin}"/><path d="M4-76a13 15 0 0 1 0 28c5-8 5-20 0-28z" fill="#00000026"/>${hair}</g>`;
return`<svg class="fac" viewBox="0 0 1200 540" role="img" aria-label="Painting of Roshni Talkies, an old Mumbai cinema. The sign reads: ${esc(line1)}. ${esc(line2)}" preserveAspectRatio="xMidYMax slice">
<circle cx="205" cy="150" r="74" fill="#fff0b8" opacity=".9"/>
<g opacity=".38">${sky(400,'#d9552f',[70,120,60,150,95,40,110,160,80,130,60,100])}</g><g opacity=".5">${sky(430,'#a52a55',[90,50,110,70,40,60,50,90,60,120,80,140,60])}</g>
<g fill="none" stroke="#2a0f2e" stroke-width="3" stroke-linecap="round"><path d="M300 92q9-9 15 0q8-9 16 0M345 122q7-7 12 0q6-7 12 0M912 88q9-9 15 0q8-9 16 0"/></g>
<path d="M330 500V300l40-40h460l40 40v200z" fill="#067680"/><path d="M700 260h130l40 40v200H760z" fill="#04565f"/>
${fins}
<path d="M516 330V96l24-26h120l24 26v234z" fill="#f4e6c8"/><path d="M640 70h20l24 26v234h-44z" fill="#d9bf8f"/><path d="M540 70l10-22h100l10 22z" fill="#0b8a90"/><path d="M596 48V14l30 9-26 9v16z" fill="#c8105a"/>
<rect x="560" y="88" width="80" height="228" rx="8" fill="#2a0f2e"/><rect x="565" y="93" width="70" height="218" rx="5" fill="#c8105a"/>
${[...'ROSHNI'].map((c,i)=>`<text x="600" y="${128+i*34.500}" text-anchor="middle" font-family="Yatra One,serif" font-size="35" fill="#fff3c4">${c}</text>`).join('')}
<path d="M322 326h556l22 12v84l-22 12H322l-22-12v-84z" fill="#2a0f2e"/><path d="M332 344h536v72H332z" fill="#fff8e2"/><path d="M332 344h536v9H332z" fill="#d9c79b"/>${bulbs}
<text x="600" y="378" text-anchor="middle" font-family="Yatra One,serif" font-size="${line1.length>24?23:28}" fill="#c8105a">${esc(line1)}</text><text x="600" y="406" text-anchor="middle" font-family="Mukta,sans-serif" font-weight="800" font-size="${line2.length>52?15:18}" fill="#2a0f2e">${esc(line2)}</text>
<path d="M340 434h520v66H340z" fill="#3a1238"/><path d="M340 434h520v14H340z" fill="#1b0a20"/>
<g>${[0,1,2,3].map(i=>`<rect x="${486+i*58}" y="444" width="52" height="56" fill="#ffc94f"/><path d="M${486+i*58} 500l52-34v34z" fill="#ff9d4d"/><rect x="${532+i*58-(i%2?44:0)}" y="468" width="4" height="14" fill="#2a0f2e"/>`).join('')}</g>
${poster(356,'#ffb81c','<circle cx="23" cy="24" r="11" fill="#c8105a"/><path d="M8 52q15-20 30 0z" fill="#2a0f2e"/>')}${poster(414,'#c8105a','<path d="M23 12l5 12h12l-10 8 4 13-11-8-11 8 4-13-10-8h12z" fill="#ffc94f"/>')}${poster(740,'#0b8a90','<circle cx="16" cy="22" r="8" fill="#f4e6c8"/><circle cx="30" cy="26" r="8" fill="#ffb81c"/><path d="M6 54q10-24 34 0z" fill="#2a0f2e"/>')}${poster(798,'#f4e6c8','<path d="M6 50L23 12l17 38z" fill="#c8105a"/><circle cx="23" cy="34" r="6" fill="#2a0f2e"/>')}
<rect y="498" width="1200" height="42" fill="#4a1c49"/><rect y="498" width="1200" height="7" fill="#7a3566"/><path d="M60 524h90M260 524h90M460 524h90M660 524h90M860 524h90M1060 524h90" stroke="#ffc94f" stroke-width="4"/>
<g><path d="M70 500V400h190v100z" fill="#8c3a1c"/><path d="M200 500V400h60v100z" fill="#6b2712"/><path d="M52 400l22-44h182l22 44z" fill="#c8105a"/>${[0,1,2,3].map(i=>`<path d="M${83+i*50} 356h24l${i<2?-3+i*4:4} 44h-28z" fill="#fff3d9"/>`).join('')}
<rect x="84" y="402" width="162" height="22" rx="3" fill="#ffc94f"/><text x="165" y="419" text-anchor="middle" font-family="Yatra One,serif" font-size="18" fill="#2a0f2e">Dadi's Chai</text>
<rect x="62" y="448" width="206" height="12" fill="#f4e6c8"/><path d="M200 448h68v12h-68z" fill="#d9bf8f"/>
<path d="M96 448v-10q0-12 16-12t16 12v10z" fill="#d6d9de"/><path d="M118 428q10 4 10 12v8h-8z" fill="#9aa1ab"/><path d="M128 436l12-6" stroke="#9aa1ab" stroke-width="5"/>${[0,1,2].map(i=>`<path d="M${206+i*17} 434h12l-2 14h-8z" fill="#c96f2d"/><path d="M${206+i*17} 434h12v3h-12z" fill="#fff3d9"/>`).join('')}
<path d="M76 440q-6-10 0-18t0-16" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/></g>
${kid(292,502,1.050,'#a8643a','<path d="M-20 0q0-46 20-48 20 2 20 48z" fill="#fff3d9"/><path d="M8-46q12 6 12 46H6z" fill="#e2c9a0"/><path d="M-18-6q8-34 24-40" stroke="#c8105a" stroke-width="7" fill="none"/>','<path d="M-14-60q-2-20 14-20t14 20q-6-10-14-10t-14 10z" fill="#d6d9de"/><circle cx="0" cy="-82" r="6" fill="#d6d9de"/>')}
<g transform="translate(915 398)"><path d="M12 84V34Q18 2 60 0h70q34 2 42 44l10 40z" fill="#ffc21a"/><path d="M12 84V34Q18 2 60 0h70q20 1 31 18H50q-22 3-22 30v36z" fill="#1c1c22"/><path d="M44 62V34q2-12 16-12h38v40z" fill="#5a2333"/><path d="M112 62V22h26q14 6 20 40z" fill="#fff3d9"/><path d="M8 58h176q12 6 12 30H8z" fill="#11803f"/><path d="M8 76h188l0 12H8z" fill="#0a5a2b"/><rect x="186" y="62" width="10" height="9" rx="3" fill="#fff3c4"/><g fill="#1b0a20"><circle cx="46" cy="90" r="15"/><circle cx="168" cy="90" r="15"/></g><g fill="#d6d9de"><circle cx="46" cy="90" r="6"/><circle cx="168" cy="90" r="6"/></g><circle cx="84" cy="38" r="9" fill="#a8643a"/><path d="M74 36q2-12 11-11t9 9z" fill="#1b0a20"/></g>
${kid(660,508,.88,'#c98a5a','<path d="M-15 0l3-48h24l3 48h-9l-6-30-6 30z" fill="#2a3f8f"/><path d="M-15-22q0-26 15-27 15 1 15 27z" fill="#c8105a"/><rect x="13" y="-18" width="17" height="19" rx="2" fill="#ffc94f"/>','<path d="M-15-46q-5-34 15-33t15 33l-6 2q4-20-8-22-9 4-10 20z" fill="#1b0a20"/>')}
</svg>`;}
