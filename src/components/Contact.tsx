import { site } from "@/content/site";

export function Contact() {
  return (
    <footer id="contact" className="on-deep bg-deep text-white">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-28 sm:px-8 sm:pt-24 sm:pb-16">
        <h2 className="max-w-2xl text-4xl sm:text-5xl">Have an internship opening?</h2>
        <p className="mt-4 max-w-xl text-lg text-[#d5dffb]">
          I would be glad to hear about it. WhatsApp and email both reach me directly.
        </p>
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-padma">
            Message on WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="btn bg-white text-deep hover:bg-mist">
            Send an email
          </a>
        </div>
        <ul className="mt-10 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap">
          <li><a className="link inline-block py-1" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a className="link inline-block py-1" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
          <li><a className="link inline-block py-1" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="link inline-block py-1" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a className="link inline-block py-1" href={site.cv} download>Download CV</a></li>
        </ul>
        <p className="mt-14 text-base text-[#b9c8f4]">{site.name}, Sri Lanka</p>
      </div>
    </footer>
  );
}
