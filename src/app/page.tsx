import Link from "next/link";

const actions = [
  {
    href: "/customerForm",
    title: "New Registration",
    description: "Register as a new customer and pay the advance to get started.",
    accent: "text-[#f26522] bg-[#f26522]/10",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.5v15m7.5-7.5h-15" />
    ),
  },
  {
    href: "/rentForm",
    title: "Pay Monthly Rent",
    description: "Registered customers can pay their next monthly rental cycle here.",
    accent: "text-[#f26522] bg-[#f26522]/10",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.25 8.25h19.5M2.25 8.25v10.5a1.5 1.5 0 001.5 1.5h16.5a1.5 1.5 0 001.5-1.5V8.25M2.25 8.25V6.75a1.5 1.5 0 011.5-1.5h16.5a1.5 1.5 0 011.5 1.5v1.5M6 15h4.5" />
    ),
  },
  {
    href: "/returnForm",
    title: "Return Product",
    description: "Discontinue your subscription and request a pickup for your RO unit.",
    accent: "text-red-500 bg-red-50",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    ),
  },
  {
    href: "/closeForm",
    title: "Close Account & Refund",
    description: "Confirm your final refund amount and complete account closure.",
    accent: "text-red-500 bg-red-50",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
    ),
  },
  {
    href: "/bankDetailsForm",
    title: "Bank Account Details",
    description: "Registered customers can add or update the bank account we send payments to.",
    accent: "text-[#f26522] bg-[#f26522]/10",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.25 21h19.5M4.5 21V9.75M9.75 21V9.75M14.25 21V9.75M19.5 21V9.75M2.25 9.75L12 3l9.75 6.75M4.5 9.75h15" />
    ),
  },
  {
    href: "/locationChangeForm",
    title: "Location Change",
    description: "Registered customers can request an update to their service address.",
    accent: "text-[#f26522] bg-[#f26522]/10",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-gray-900 flex flex-col font-sans">
      <header className="bg-white/90 backdrop-blur sticky top-0 z-10 flex items-center justify-center px-4 py-3.5 border-b border-gray-200">
        <img src="/rentomate-logo.png" alt="Rentomate - Own Less, Live Smart" className="h-9 sm:h-10 w-auto object-contain" />
      </header>

      <main className="relative flex-grow flex flex-col items-center px-4 pt-14 pb-16 sm:pt-20">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(242,101,34,0.10),transparent)]" />

        <div className="relative text-center mb-12 max-w-xl">
          <span className="inline-flex items-center gap-2 mb-5 rounded-full border border-[#f26522]/20 bg-white px-3 py-1 text-xs font-semibold tracking-wider uppercase text-[#f26522] shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f26522]" />
            Water Purifier Subscriptions
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Welcome to <span className="text-[#f26522]">Rentomate</span>
          </h1>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Be Pure, Live Fresh. Manage your registration, rent, and returns all in one place.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-soft hover:border-[#f26522]/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gray-200/70 transition-all flex items-center gap-4"
            >
              <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${action.accent}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {action.icon}
                </svg>
              </div>
              <div className="flex-grow min-w-0">
                <h2 className="text-[15px] font-semibold text-gray-900 mb-0.5 group-hover:text-[#f26522] transition-colors">
                  {action.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed">{action.description}</p>
              </div>
              <span className="w-8 h-8 shrink-0 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-[#f26522] group-hover:border-[#f26522] group-hover:text-white transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="relative mt-10 inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-4 py-2 text-gray-500">
          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="text-xs font-medium uppercase tracking-wider">Your information is secure and encrypted</span>
        </div>
      </main>
    </div>
  );
}
