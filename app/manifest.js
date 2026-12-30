export default function manifest() {
  return { name:'Афиша — іс-шаралар', short_name:'Афиша', start_url:'/', display:'standalone', background_color:'#f3f4ff', theme_color:'#232766',
    icons:[192,512].map(s => ({ src:`/icon-${s}.png`, sizes:`${s}x${s}`, type:'image/png' })) };
}
