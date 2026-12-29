import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-linen bg-pine text-ivory/80 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory/10">
                <Compass className="h-5 w-5 text-brass" />
              </div>
              <span className="font-serif text-xl font-bold text-white">StayEase</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/65">
              A full-stack Hotel Booking and Management System engineered with React, Spring Boot
              Microservices, Spring Cloud Gateway, Eureka, JWT Security, MySQL, and Apache Kafka.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-brass">Destinations</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {['Goa', 'Jaipur', 'Udaipur', 'Mumbai', 'Bengaluru', 'Manali'].map((city) => (
                <li key={city}>
                  <Link to={`/hotels?city=${city}`} className="hover:text-white transition">
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-brass">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/hotels" className="hover:text-white transition">
                  Browse Hotels
                </Link>
              </li>
              <li>
                <Link to="/my-bookings" className="hover:text-white transition">
                  Booking History
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition">
                  List Your Property
                </Link>
              </li>
              <li>
                <a
                  href="http://localhost:8080/swagger-ui.html"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  Swagger API Docs
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-ivory/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory/50">
          <span>© 2026 StayEase Hospitality Platform · Capstone Project #13</span>
          <span>9 Microservices · MySQL · Apache Kafka · JWT RBAC</span>
        </div>
      </div>
    </footer>
  );
};
