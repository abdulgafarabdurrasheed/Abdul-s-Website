const WHATSAPP_NUMBER = '2348088879240';

function sendToWhatsApp(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const text = `Hi, I'm ${name}.\nEmail: ${email}\n\n${message}`;

  window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
}

export default function Contact() {
  return (
    <div className="w-full text-neutral-200">
      <div className="mb-10 border-b border-neutral-700 pb-4">
        <h1 className="text-3xl font-bold text-white md:text-4xl">Get In Touch</h1>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
            I'm always open to new projects, creative ideas, and collaboration.
            Whether it's a Hack Club initiative, a full-stack gig, or open-source work, let's talk.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4 border border-neutral-800 p-4 transition-colors hover:border-neutral-600">
              <span aria-hidden="true" className="fa-solid fa-location-dot text-xl"></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">Location</p>
                <p className="text-sm text-white">Ibadan, Oyo, Nigeria</p>
              </div>
            </div>

            <a
              href="mailto:abdulthedeveloper@gmail.com"
              className="group flex items-center gap-4 border border-neutral-800 p-4 transition-colors hover:border-neutral-600"
            >
              <span aria-hidden="true" className="fa-regular fa-envelope text-xl"></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">Email</p>
                <p className="text-sm text-white group-hover:text-neutral-300">abdulthedeveloper@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/abdulgafarabdurrasheed"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 border border-neutral-800 p-4 transition-colors hover:border-neutral-600"
            >
              <span aria-hidden="true" className="fa-brands fa-github text-xl"></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">GitHub</p>
                <p className="text-sm text-white group-hover:text-neutral-300">@abdulgafarabdurrasheed</p>
              </div>
            </a>

            <a
              href="https://devabdulsite.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 border border-neutral-800 p-4 transition-colors hover:border-neutral-600"
            >
              <span aria-hidden="true" className="fa-regular fa-folder-open text-xl"></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">Portfolio</p>
                <p className="text-sm text-white group-hover:text-neutral-300">devabdulsite.netlify.app ↗</p>
              </div>
            </a>
          </div>
        </div>

        <form
          className="space-y-5 border border-neutral-700 bg-neutral-900/60 p-6 md:p-8"
          onSubmit={sendToWhatsApp}
        >
          <h2 className="mb-2 text-lg font-bold text-white">Send a Message</h2>

          <div>
            <label htmlFor="contact-name" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="w-full border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white transition-colors focus:border-neutral-300 focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white transition-colors focus:border-neutral-300 focus:outline-none"
              placeholder="Your email address"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className="w-full resize-y border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white transition-colors focus:border-neutral-300 focus:outline-none"
              placeholder="How can we work together?"
            />
          </div>

          <p className="text-xs leading-relaxed text-neutral-400">
            This opens WhatsApp with your message ready. Review it there and tap Send to deliver it.
          </p>
          <button
            type="submit"
            className="w-full bg-white px-4 py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-neutral-200"
          >
            Continue to WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
