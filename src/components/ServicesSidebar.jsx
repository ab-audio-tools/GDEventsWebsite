import React from 'react';
import Link from 'next/link';
import { servicesData } from '../data/servicesData';

const ServicesSidebar = ({ currentSlug }) => {
  const total = servicesData.length;

  return (
    <aside className="services-sidebar" aria-label="Altri servizi">
      <div className="services-sidebar__header">
        <span className="services-sidebar__label">Servizi</span>
        <span className="services-sidebar__count">01 — {String(total).padStart(2, '0')}</span>
      </div>

      <nav className="services-sidebar__nav">
        {servicesData.map((service, i) => {
          const isActive = service.slug === currentSlug;
          return (
            <Link
              key={service.slug}
              href={`/servizi/${service.slug}`}
              className={`services-sidebar__item${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="services-sidebar__num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="services-sidebar__name">{service.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="services-sidebar__footer">
        <p className="services-sidebar__tagline">Service AVL · Milano</p>
        <a className="services-sidebar__phone" href="tel:+390249452872">
          +39 02 49452872
        </a>
      </div>
    </aside>
  );
};

export default ServicesSidebar;
