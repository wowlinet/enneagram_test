import { PageIntro } from '@/components/Design'
import type { Metadata } from 'next'
import { Users, Target, Heart, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - Enneagram Test',
  description: 'Learn about our mission to help people discover their true selves through the Enneagram personality system.',
}

export default function AboutPage() {
  return (
    <div className="editorial">
      <PageIntro label="About us" title="Our" accent="mission">
        We help people use the nine Enneagram types to understand their everyday choices and relationships.
      </PageIntro>
      <div className="shell section-space">
        {/* Mission & Vision Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="panel">
            <div className="flex items-center mb-6">
              <Target className="h-8 w-8 text-action mr-3" />
              <h2 className="text-ink">Our Mission</h2>
            </div>
            <p className="text-body leading-relaxed">
              To provide accessible, accurate, and insightful Enneagram assessments that empower individuals to understand their core motivations, overcome limiting patterns, and unlock their full potential for personal and professional growth.
            </p>
          </div>

          <div className="panel">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 text-rust mr-3" />
              <h2 className="text-ink">Our Vision</h2>
            </div>
            <p className="text-body leading-relaxed">
              To create a world where people understand themselves and others more deeply, fostering compassion, effective communication, and meaningful relationships through the transformative power of Enneagram wisdom.
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mb-16 bg-sage rounded-2xl p-8">
          <h2 className="text-center text-ink mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-sage rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-action" />
              </div>
              <h3 className="mb-3">Authenticity</h3>
              <p className="text-body">
                We believe in the power of authentic self-discovery and encourage genuine exploration of one&apos;s true nature without judgment.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-sage rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-action" />
              </div>
              <h3 className="mb-3">Compassion</h3>
              <p className="text-body">
                We approach every individual with empathy and understanding, recognizing that personal growth is a unique journey for everyone.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-sage rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-rust" />
              </div>
              <h3 className="mb-3">Excellence</h3>
              <p className="text-body">
                We are committed to providing the highest quality assessments and insights based on rigorous research and proven methodologies.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="text-center">
          <h2 className="mb-8">Why Choose Our Enneagram Test?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="panel">
              <h3 className="mb-3">45 questions</h3>
              <p className="text-body text-sm">
                Reflect on five statements for each of the nine types.
              </p>
            </div>

            <div className="panel">
              <h3 className="mb-3">Comprehensive Results</h3>
              <p className="text-body text-sm">
                Receive detailed insights into your type, including strengths, challenges, and growth opportunities.
              </p>
            </div>

            <div className="panel">
              <h3 className="mb-3">Privacy Protected</h3>
              <p className="text-body text-sm">
                Your answers and results stay in the browser where you take the test.
              </p>
            </div>

            <div className="panel">
              <h3 className="mb-3">Ongoing Support</h3>
              <p className="text-body text-sm">
                Access to resources, articles, and guidance to support your continued personal development journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}