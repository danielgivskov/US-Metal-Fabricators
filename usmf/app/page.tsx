import Hero from "../components/Hero";
import {Services,Industries,Gallery,CTA,Reveal,Buttons} from "../components/ui";
const why=["Precision craftsmanship","Fast turnaround","Certified welding","Commercial and residential","Custom solutions","South Florida based"];
export default function Home(){return <><Hero/>
<section className="sec wrap"><h2 className="h2">Fabrication, welding and cutting under one roof</h2><Services limit={6}/></section>
<section className="sec bg-neutral-100"><div className="wrap"><h2 className="h2">Why choose us</h2><ul className="grid gap-x-12 md:grid-cols-3">{why.map(w=><li key={w} className="border-t-2 border-char py-6 text-xl font-semibold">{w}</li>)}</ul></div></section>
<section className="sec bg-char text-white"><div className="wrap"><h2 className="h2">Industries we serve</h2><Industries/></div></section>
<section className="sec wrap"><Reveal><h2 className="h2">Our work</h2></Reveal><Gallery/></section>
<section className="sec bg-neutral-100"><div className="wrap"><h2 className="h2">Customer reviews</h2><div className="grid gap-4 md:grid-cols-3">{["contractor","marine","homeowner"].map(t=><blockquote key={t} className="border border-white bg-white/70 p-8 shadow-xl backdrop-blur"><p>[Placeholder: add a real {t} review]</p><footer className="mt-6 text-sm">Customer name, company</footer></blockquote>)}</div></div></section>
<CTA/><section className="sec wrap"><h2 className="h2">Tell us what you need built</h2><p>Contractors, architects, municipalities and homeowners are welcome.</p><Buttons/></section></>}
