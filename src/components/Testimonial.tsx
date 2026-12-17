import { testimonial } from '../config/site'
import { Quote } from './Icons'
import './Testimonial.css'

// NOTE: placeholder testimonial — see `testimonial` in src/config/site.ts.
export default function Testimonial() {
  return (
    <section
      className="testi"
      id="testimonial"
      aria-label="Customer testimonial"
      data-placeholder={testimonial.isPlaceholder ? 'true' : undefined}
    >
      <div className="testi__photo" aria-hidden="true">
        <img src="/images/rear-light.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="testi__inner">
        <figure className="testi__body">
          <Quote className="testi__mark" />
          <blockquote>
            <p>“{testimonial.quote}”</p>
          </blockquote>
          <figcaption className="testi__author">
            <img src={testimonial.photo} alt="" width="46" height="46" loading="lazy" decoding="async" />
            <span>
              <b>{testimonial.name}</b>
              <span>{testimonial.business}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
