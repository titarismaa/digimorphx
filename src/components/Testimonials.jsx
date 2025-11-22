import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "xxxxx",
      company: "xxxxxxxx",
      role: "CEO",
      content: "DigimorphX completely transformed our online presence. Our website traffic increased by 300% and conversion rates doubled within the first quarter.",
      avatar: "PN",
      rating: 5
    },
    {
      name: "xxxxx", 
      company: "xxxxxxxx",
      role: "CEO",
      content: "The graphic design work exceeded our expectations. Our brand identity now stands out in the competitive retail market. Professional and timely delivery.",
      avatar: "NN",
      rating: 5
    },
    {
      name: "xxxxx",
      company: "xxxxxxxx", 
      role: "CEO",
      content: "Outstanding web development services. The application they built is both beautiful and highly functional. Their attention to detail is remarkable.",
      avatar: "DF",
      rating: 5
    }
  ]

  const renderStars = (rating) => {
    return (
      <div className="flex text-yellow-400">
        {[...Array(rating)].map((_, i) => (
          <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        ))}
      </div>
    )
  }

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover how we've helped businesses across various industries achieve their digital goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-500/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-4 italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                  <div className="text-blue-600 text-sm font-medium">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials