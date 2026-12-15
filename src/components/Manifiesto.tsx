import { TEXTOS, type Lang } from '@/lib/data'

/** separa la frase en palabras y marca las que van entre *asteriscos* */
function partir(frase: string) {
  const out: { w: string; acc: boolean }[] = []
  let acento = false
  for (const w of frase.split(' ')) {
    if (w.startsWith('*')) acento = true
    out.push({ w: w.replaceAll('*', ''), acc: acento })
    if (w.replace(/[,.]$/, '').endsWith('*')) acento = false
  }
  return out
}

/** Frase que se ilumina palabra por palabra con el scroll (--p lo pone Efectos). */
export default function Manifiesto({ lang }: { lang: Lang }) {
  const palabras = partir(TEXTOS[lang].manifiesto)
  return (
    <section className="manifiesto" data-scroll="pin">
      <div className="manifiesto-pin">
        <p className="manifiesto-txt" style={{ ['--n' as string]: palabras.length }}>
          {palabras.map(({ w, acc }, i) => (
            <span key={i} className={acc ? 'acc' : undefined} style={{ ['--i' as string]: i }}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
