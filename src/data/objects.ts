export type ObjectKind = 'book'|'ball'|'glass'|'plant'|'frame'|'vase'|'mug'|'plates'|'lamp'|'mouse'
export type ObjectSpec = { kind:ObjectKind; w:number; h:number; color:string; density:number; restitution:number; fragile?:boolean; value?:number }
export const objectSpecs: Record<ObjectKind,ObjectSpec> = {
  book:{kind:'book',w:52,h:18,color:'#b94e3d',density:.004,restitution:.05}, ball:{kind:'ball',w:28,h:28,color:'#e5ad2f',density:.001,restitution:.75},
  glass:{kind:'glass',w:22,h:40,color:'#9fcbd1',density:.0008,restitution:.15,fragile:true}, plant:{kind:'plant',w:38,h:54,color:'#bd7045',density:.002,restitution:.08},
  frame:{kind:'frame',w:42,h:49,color:'#d6a931',density:.001,restitution:.12,fragile:true}, vase:{kind:'vase',w:32,h:52,color:'#5f9e95',density:.0015,restitution:.1,fragile:true,value:250},
  mug:{kind:'mug',w:32,h:34,color:'#e7e0c5',density:.001,restitution:.12,fragile:true}, plates:{kind:'plates',w:46,h:24,color:'#e8cdb2',density:.002,restitution:.08,fragile:true},
  lamp:{kind:'lamp',w:44,h:70,color:'#e9ae3a',density:.001,restitution:.1,fragile:true}, mouse:{kind:'mouse',w:34,h:18,color:'#987f72',density:.0007,restitution:.4}
}
export const levelObjects: {kind:ObjectKind;x:number;y:number}[] = [
  {kind:'mug',x:210,y:216},{kind:'book',x:280,y:225},{kind:'ball',x:370,y:215},{kind:'plates',x:445,y:221},{kind:'glass',x:520,y:211},{kind:'plant',x:650,y:202},{kind:'frame',x:740,y:203},
  {kind:'mouse',x:930,y:346},{kind:'book',x:1010,y:349},{kind:'vase',x:1090,y:329},{kind:'mug',x:1180,y:341},{kind:'ball',x:1270,y:340},{kind:'plates',x:1350,y:346},
  {kind:'lamp',x:1500,y:190},{kind:'glass',x:1600,y:206},{kind:'frame',x:1680,y:202},{kind:'plant',x:1770,y:201},{kind:'book',x:1870,y:221},{kind:'mug',x:1950,y:211},
  {kind:'vase',x:2060,y:178},{kind:'glass',x:2150,y:206},{kind:'mouse',x:2220,y:217},{kind:'ball',x:2300,y:213},{kind:'plates',x:2380,y:220}
]
