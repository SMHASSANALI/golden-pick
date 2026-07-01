import Link from "next/link";
import { SERVICE_LIST } from "../services/servicesData";
import { CITY_LIST } from "../[city]/citiesData";

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-14 text-slate-400">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6">
        <div className="col-span-2 sm:col-span-1">
          <p className="text-lg font-bold tracking-tight text-white">
            Golden<span className="text-amber-500">pick</span>
          </p>
          <p className="mt-3 text-sm">
            Florida&apos;s trusted team for Locksmith, Garage Door, Doors &amp;
            Windows, and Cleaning services.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-3 flex flex-col gap-2">
            {SERVICE_LIST.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="text-sm hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Service Areas</p>
          <ul className="mt-3 flex flex-col gap-2">
            {CITY_LIST.map((city) => (
              <li key={city.slug}>
                <Link href={`/${city.slug}`} className="text-sm hover:text-white">
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li>
              <a href="tel:+18005551234" className="hover:text-white">
                (800) 555-1234
              </a>
            </li>
            <li>
              <a href="mailto:hello@goldenpick.com" className="hover:text-white">
                hello@goldenpick.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-sm sm:px-6 sm:text-left">
        &copy; {new Date().getFullYear()} Goldenpick Home Services. All rights reserved.
      </div>
    </footer>
  );
}
