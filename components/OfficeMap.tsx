import { site } from '@/lib/site'

const place = encodeURIComponent(site.address)

/** Google Maps view of the head office. The embed needs no API key and loads only when scrolled near. */
export function OfficeMap() {
  return (
    <div className="map">
      <iframe title="Google map showing the LocumStaff office in Silver Lakes, Pretoria" src={`https://www.google.com/maps?q=${place}&z=14&output=embed`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <div className="map-card">
        <strong>LocumStaff head office</strong>
        <span>{site.address}</span>
        <span>{site.hours}</span>
        <a className="btn btn-gold" href={`https://www.google.com/maps/dir/?api=1&destination=${place}`} target="_blank" rel="noreferrer">Get directions</a>
      </div>
    </div>
  )
}
