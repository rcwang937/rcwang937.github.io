/* Static adaptation of the map-first interaction in chriscerie/campus-maps.
 * MapLibre replaces its token-dependent Mapbox renderer. Coordinates: OSM WGS84.
 * Building centres are landmarks, not confirmed parking spaces or visitor doors.
 */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const places = [
    {id:'college',name:'苏世民书院',type:'目的地',symbol:'院',coords:[116.32362,40.00630],keywords:'schwarzman college 书院',description:'停车后步行前往书院。标记为建筑位置，访客入口请按接待方指引。',query:'清华大学苏世民书院'},
    {id:'pool',name:'陈明游泳馆',type:'停车参考地标',symbol:'P',coords:[116.32508,40.00630],keywords:'停车 游泳馆 pool parking',description:'在游泳馆附近寻找允许停放的空位，没有固定停车位置，计时收费。标记为游泳馆，不代表专用停车场或保证有空位。',query:'清华大学陈明游泳馆'},
    {id:'northeast',name:'东北门',type:'入校校门',symbol:'门',coords:[116.3293306,40.0080047],keywords:'东北门 northeast gate',description:'车辆提前报备后，直接刷身份证入校，再前往陈明游泳馆附近。',query:'清华大学东北门'},
    {id:'south',name:'南门',type:'入校校门',symbol:'门',coords:[116.3226948,39.9933456],keywords:'南门 south gate',description:'车辆提前报备后，直接刷身份证入校。校内车速限速，驾车约 10 分钟到陈明游泳馆附近寻找空位停车。',query:'清华大学南门'}
  ];
  let map;
  const markers = new Map();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit(ids = places.map(p => p.id)) {
    if (!map) return;
    const bounds = new maplibregl.LngLatBounds();
    places.filter(p => ids.includes(p.id)).forEach(p => bounds.extend(p.coords));
    map.fitBounds(bounds, {padding:{top:85,bottom:70,left:65,right:65},maxZoom:16.6,duration:reduceMotion?0:550});
  }
  function select(id, move=true) {
    const p=places.find(p=>p.id===id);
    byId('place-title').textContent=p.name;
    byId('place-type').textContent=p.type;
    byId('place-description').textContent=p.description;
    byId('navigate').href='https://map.baidu.com/search/'+encodeURIComponent(p.query);
    document.querySelectorAll('.place-button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
    markers.forEach((el,key)=>{el.classList.toggle('selected',key===id);el.setAttribute('aria-pressed',String(key===id));});
    if(move && map) map.flyTo({center:p.coords,zoom:17,duration:reduceMotion?0:550});
  }
  places.forEach(p=>{
    const b=document.createElement('button');b.type='button';b.className='place-button';b.dataset.id=p.id;
    const dot=document.createElement('span');dot.className='place-dot '+p.id;dot.setAttribute('aria-hidden','true');
    b.append(dot,document.createTextNode(p.name));b.addEventListener('click',()=>select(p.id));byId('places').append(b);
  });
  byId('search').addEventListener('input',e=>{
    const q=e.target.value.trim().toLowerCase();let count=0;
    places.forEach(p=>{const visible=(p.name+' '+p.keywords).toLowerCase().includes(q);document.querySelector('[data-id="'+p.id+'"]').hidden=!visible;if(visible)count++;});
    byId('no-results').hidden=count>0;
  });
  byId('search').addEventListener('keydown',e=>{if(e.key==='Enter'){const first=document.querySelector('.place-button:not([hidden])');if(first)first.click();}});
  byId('gate').addEventListener('change',e=>{
    const gate=places.find(p=>p.id===e.target.value);
    const longerDrive=gate.id!=='northeast';
    byId('gate-title').textContent=gate.name+' · 入校核验';
    byId('drive-time').textContent=longerDrive?'约 10 分钟':'约 5–10 分钟';
    byId('total').textContent=longerDrive?'到校门后合计约 22–32 分钟':'到校门后合计约 17–32 分钟';
    select(e.target.value,false);fit([e.target.value,'pool','college']);
  });
  byId('show-all').addEventListener('click',()=>fit());
  select('college',false);
  async function init() {
    try {
      if(!window.maplibregl) throw new Error('Map library unavailable');
      const response=await fetch(byId('map').dataset.mapUrl);
      if(!response.ok)throw new Error('Map data unavailable');
      const geojson=await response.json();
      const kind=k=>['==',['get','kind'],k];
      map=new maplibregl.Map({container:'map',center:[116.3255,40.003],zoom:15.4,minZoom:14,maxZoom:19,maxBounds:[[116.309,39.988],[116.341,40.019]],attributionControl:false,style:{version:8,sources:{campus:{type:'geojson',data:geojson}},layers:[
        {id:'background',type:'background',paint:{'background-color':'#f1f2ed'}},
        {id:'green',type:'fill',source:'campus',filter:kind('green'),paint:{'fill-color':'#dbe7d0','fill-outline-color':'#d2dfc8'}},
        {id:'water',type:'fill',source:'campus',filter:['all',kind('water'),['==',['geometry-type'],'Polygon']],paint:{'fill-color':'#c6e1e9'}},
        {id:'road-border',type:'line',source:'campus',filter:kind('road'),paint:{'line-color':'#d5d8d2','line-width':['interpolate',['linear'],['zoom'],14,2,17,13,19,30]},layout:{'line-join':'round','line-cap':'round'}},
        {id:'roads',type:'line',source:'campus',filter:kind('road'),paint:{'line-color':'#fff','line-width':['interpolate',['linear'],['zoom'],14,1,17,10,19,26]},layout:{'line-join':'round','line-cap':'round'}},
        {id:'buildings',type:'fill',source:'campus',filter:kind('building'),paint:{'fill-color':'#dce0de','fill-outline-color':'#c7cfcb'}},
        {id:'college',type:'fill',source:'campus',filter:['==',['get','name'],'苏世民书院'],paint:{'fill-color':'#e5b4ad','fill-outline-color':'#c9837c'}},
        {id:'pool',type:'fill',source:'campus',filter:['==',['get','name'],'陈明游泳馆'],paint:{'fill-color':'#e2d4b9','fill-outline-color':'#bd9e67'}}
      ]}});
      map.addControl(new maplibregl.NavigationControl({showCompass:true}),'bottom-right');
      map.addControl(new maplibregl.ScaleControl({unit:'metric'}),'bottom-left');
      map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>'}));
      map.on('error',()=>{byId('map-status').hidden=false;byId('map-status').textContent='地图加载异常，请刷新重试。到访说明仍可查看。';});
      map.on('load',()=>{
        byId('map-status').hidden=true;
        const labelNames=new Set(['紫荆操场','北体育馆','中央主楼','东大操场','新清华学堂','清华大学艺术博物馆','紫荆路','学堂路','至善路','日新路','荷清路','清华东路']);
        const seen=new Set();
        geojson.features.forEach(f=>{
          const name=f.properties.name;if(!labelNames.has(name)||seen.has(name))return;seen.add(name);
          const cs=f.geometry.type==='Polygon'?f.geometry.coordinates[0]:f.geometry.coordinates;
          const point=cs.reduce((a,p)=>[a[0]+p[0]/cs.length,a[1]+p[1]/cs.length],[0,0]);
          const el=document.createElement('span');el.className='map-label '+(f.properties.kind==='road'?'road':'');el.textContent=name;
          new maplibregl.Marker({element:el}).setLngLat(point).addTo(map);
        });
        places.forEach(p=>{
          const el=document.createElement('button');el.type='button';el.className='map-marker '+p.id;el.setAttribute('aria-label',p.name+'，查看详情');
          const pin=document.createElement('span');pin.className='pin';pin.textContent=p.symbol;pin.setAttribute('aria-hidden','true');
          const label=document.createElement('span');label.className='marker-label';label.textContent=p.name;
          el.append(pin,label);el.addEventListener('click',()=>select(p.id));markers.set(p.id,el);
          new maplibregl.Marker({element:el,anchor:'top',offset:[0,-20]}).setLngLat(p.coords).addTo(map);
        });
        map.on('click','buildings',e=>{
          const name=e.features[0].properties.name;if(!name)return;
          if(name==='苏世民书院'){select('college');return;}
          if(name==='陈明游泳馆'){select('pool');return;}
          new maplibregl.Popup().setLngLat(e.lngLat).setText(name).addTo(map);
        });
        map.on('mouseenter','buildings',()=>{map.getCanvas().style.cursor='pointer';});
        map.on('mouseleave','buildings',()=>{map.getCanvas().style.cursor='';});
        select('college',false);fit();
      });
    }catch(error){byId('map-status').textContent='地图暂时无法显示。请使用支持 WebGL 的浏览器，或点击“在百度地图中查看”。';byId('show-all').disabled=true;}
  }
  init();
})();
