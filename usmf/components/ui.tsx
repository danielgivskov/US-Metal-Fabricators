"use client";
import Link from "next/link";
import {motion,useInView,animate} from "framer-motion";
import {useEffect,useRef,useState,ReactNode} from "react";
import * as I from "lucide-react";
import {SITE,SERVICES,INDUSTRIES} from "../lib/site";
const icons=[I.Hammer,I.Building2,I.Sparkles,I.Layers,I.Flame,I.Zap,I.Store,I.Factory,I.Anchor,I.Wrench,I.Puzzle,I.GripHorizontal,I.TrendingUp,I.DoorClosed,I.Fence];
export const Reveal=({children}:{children:ReactNode})=><motion.div initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}}>{children}</motion.div>;
export const photo=(f:string)=>({background:`linear-gradient(#1a1a1a55,#1a1a1ad9),url(/images/${f}.jpg) center/cover,linear-gradient(135deg,#68727d,#1a1a1a 70%)`});
export function Services({limit=15}:{limit?:number}){return <ul className="grid gap-px bg-steel sm:grid-cols-2 lg:grid-cols-3">{SERVICES.slice(0,limit).map(([t,d],i)=>{const Icon=icons[i];return <li key={t} className="group bg-white p-8 transition duration-300 hover:bg-char hover:text-white hover:[transform:perspective(800px)_rotateX(4deg)]"><Icon aria-hidden className="mb-10 h-9 w-9 text-blue transition group-hover:scale-110 group-hover:text-arc"/><h3 className="text-xl">{t}</h3><p className="mt-3 opacity-75">{d}</p></li>})}</ul>}
export const Industries=()=><ul>{INDUSTRIES.map(([t,d])=><li key={t} className="grid gap-2 border-t border-steel/40 py-7 transition-all hover:pl-4 md:grid-cols-2"><h3 className="text-2xl md:text-4xl">{t}</h3><p className="self-center opacity-75">{d}</p></li>)}</ul>;
const shots=[["welding","Welding",80],["stainless","Stainless fabrication",56],["cnc","CNC cutting",64],["structural","Structural steel",72],["aluminum","Aluminum fabrication",88],["equipment","Shop equipment",60],["finished","Finished projects",76]] as const;
export const Gallery=()=><div className="columns-1 gap-4 sm:columns-2 lg:columns-3">{shots.map(([f,t,h])=><figure key={f} className="group relative mb-4 break-inside-avoid overflow-hidden text-white" style={{height:h*4}}><div className="absolute inset-0 transition duration-700 group-hover:scale-110" style={photo(f)}/><figcaption className="absolute bottom-0 m-4 border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">{t}</figcaption></figure>)}</div>;
export function Counter({to,label}:{to:number;label:string}){const r=useRef<HTMLDivElement>(null),seen=useInView(r,{once:true}),[n,set]=useState(0);
useEffect(()=>{if(!seen)return;const a=animate(0,to,{duration:1.4,onUpdate:v=>set(Math.round(v))});return()=>a.stop()},[seen,to]);
return <div ref={r}><p className="text-6xl font-bold text-blue">{n}</p><p>{label}</p></div>}
export const PageHero=({title,text,img}:{title:string;text:string;img:string})=><header className="text-white" style={photo(img)}><div className="wrap pb-20 pt-44"><h1 className="max-w-4xl text-4xl md:text-7xl">{title}</h1><p className="mt-6 max-w-xl text-lg">{text}</p></div></header>;
export const Buttons=()=><div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn bg-blue text-white">Request a quote</Link><a href={`tel:${SITE.tel}`} className="btn border border-current">Call now</a></div>;
export const CTA=()=><section className="sec bg-char text-white"><div className="wrap"><Reveal><h2 className="h2">Need custom metal fabrication?</h2><p>Send drawings, photos or a rough sketch. Call {SITE.phone} or request a quote.</p><Buttons/></Reveal></div></section>;
