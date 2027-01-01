import { asset } from '../lib/asset'
/** Corner sprays shared by the supporting cards. */
export function CardFlorals() {
  return (
    <>
      <img src={asset('illustrations/florals-walima-corner.webp')} alt="" className="card-floral card-floral-tl" />
      <img src={asset('illustrations/florals-walima-corner.webp')} alt="" className="card-floral card-floral-br" />
    </>
  )
}
