'use client'

import { PageIntro } from '@/components/Design'
import { Mail, Send } from 'lucide-react'

export default function ContactPage() {
  function composeEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`
    window.location.href = `mailto:support@enneagramtest.com?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="editorial">
      <PageIntro label="Contact us" title="Get in" accent="touch">
        Have a question about the test or your report? Write to us using your email app.
      </PageIntro>
      <div className="shell section-space">
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
          {/* Contact Form */}
          <div className="panel">
            <h2 className="mb-6">Send Us a Message</h2>
            
            <form data-clarity-mask="True" onSubmit={composeEmail} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-body mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-body mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent transition-colors"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-body mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent transition-colors"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-body mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-line rounded-lg focus:ring-2 focus:ring-action focus:border-transparent transition-colors resize-none"
                    placeholder="Please describe your inquiry in detail..."
                  />
                </div>

              <button type="submit" className="pill w-full gap-2"><Send size={17}/>Open email draft</button>
              <p className="text-sm">Review and send the draft in your email app. You can also write directly to support@enneagramtest.com.</p>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="panel">
              <h2 className="mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-action mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="mb-1">Email</h3>
                    <p className="text-body">support@enneagramtest.com</p>
                    <p className="text-body">info@enneagramtest.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="panel">
              <h2 className="mb-6">Frequently Asked Questions</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2">How long does the test take?</h3>
                  <p className="text-body text-sm">
                    Our comprehensive Enneagram test typically takes 5–10 minutes to complete.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2">Is my data secure?</h3>
                  <p className="text-body text-sm">
                    Your results stay in this browser. Clear site data to remove them from a shared device.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2">Can I retake the test?</h3>
                  <p className="text-body text-sm">
                    Absolutely! You can retake the test anytime to track your personal growth and development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}