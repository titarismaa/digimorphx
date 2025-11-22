import React from 'react'

const Hero = () => {
  return (
    <section className="min-h-screen bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
      
      <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-secondary-500/10 rounded-full blur-3xl animate-float delay-2000" />

      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-white rounded-2xl border border-neutral-200 shadow-sm mb-8 hover:shadow-md transition-shadow duration-300">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-primary-500 rounded-full" />
                <span className="w-2 h-2 bg-secondary-500 rounded-full" />
                <span className="w-2 h-2 bg-green-500 rounded-full" />
              </div>
              <span className="text-sm font-semibold text-neutral-700">Digital Innovation Studio</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 mb-6 leading-tight">
              Elevate Your
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Digital Presence
              </span>
            </h1>

            <p className="text-xl text-neutral-600 mb-8 max-w-2xl leading-relaxed">
              We design and develop digital experiences that captivate your audience, 
              strengthen your brand, and drive measurable business growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button className="group relative bg-neutral-900 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-neutral-800 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Start Your Project
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
              <button className="group px-8 py-4 rounded-2xl font-semibold border-2 border-neutral-300 text-neutral-700 hover:border-primary-500 hover:text-primary-600 transition-all duration-300">
                View Case Studies
              </button>
            </div>

            <div className="flex flex-wrap gap-8">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary-600">50+</div>
                <div className="text-sm text-neutral-600">Projects Delivered</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-secondary-600">98%</div>
                <div className="text-sm text-neutral-600">Client Satisfaction</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-green-600">2.5x</div>
                <div className="text-sm text-neutral-600">Avg. Growth</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="relative">
              <div className="bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 border border-neutral-200 shadow-2xl">
                
                <div className="grid grid-cols-1 gap-4">
                  
                  <div className="bg-white rounded-xl p-4 border border-neutral-200 hover:border-primary-500 transition-all duration-300 hover:shadow-md">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-base font-semibold text-neutral-900 mb-1">Web Development</div>
                        <div className="text-sm text-neutral-600">Modern, responsive websites and applications</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-neutral-200 hover:border-secondary-500 transition-all duration-300 hover:shadow-md">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17v4a2 2 0 002 2h4M15 5l2 2" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-base font-semibold text-neutral-900 mb-1">Graphic Design</div>
                        <div className="text-sm text-neutral-600">Stunning visuals and brand identity design</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-neutral-200 hover:border-green-500 transition-all duration-300 hover:shadow-md">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-base font-semibold text-neutral-900 mb-1">Social Media Management</div>
                        <div className="text-sm text-neutral-600">Strategic campaigns and community growth</div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              <div className="absolute -top-3 -right-3 w-16 h-16 bg-primary-500/10 rounded-2xl border border-primary-500/20 backdrop-blur-sm" />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 bg-secondary-500/10 rounded-2xl border border-secondary-500/20 backdrop-blur-sm" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero