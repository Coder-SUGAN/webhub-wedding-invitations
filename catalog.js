// Relative assets belong beside index.html. Add designs with any supported format.
const formats = [
  ['Image','Normal invitation','1,500','One shareable JPG'],
  ['Video','Video invitation','4,500','An animated MP4'],
  ['Web','E-invitation','9,500','An interactive web page']
]
const designs = [
  ...['Sinhala','Hindu','Muslim'].map((style,i)=>({
    name:['Tharushi & Kavindu','Meera & Arjun','Amina & Yusuf'][i],
    style, cover:'art'+i+'.webp', Image:style+'.jpg', Video:style+'.mp4', Web:'invitations.html#'+style.toLowerCase()
  })),
  {name:'Golden Doors',style:'Tamil Hindu · Six scenes',cover:'gold.webp',Web:'golden.html'},
  {name:'Blush Letter',style:'Floral · Open the seal',cover:'rose.webp',Web:'blush.html'},
  {name:'Moonlit Vows',style:'Celestial · Save the date',theme:'moon',couple:'Isha & Rayan',event:'18 September 2027',venue:'Galle',Web:'inline'},
  {name:'Citrus Garden',style:'Botanical · Garden party',theme:'garden',couple:'Tara & Dev',event:'16 October 2027',venue:'Kandy',Web:'inline'}
]
const projects = [
  ['PizzaVilla','Interactive pizza ordering demo','pizzavilla-sugan-omega'],
  ['CV4U Studio','AI-assisted CV builder','cv4u-studio'],
  ['Eventdesk','Event operations dashboard','eventdesk-zeta'],
  ['UniPulse','Blood donor and campus drive platform','unipulse-lk'],
  ['ORVÈNE','Skincare and fragrance storefront','orvene-sand']
]
