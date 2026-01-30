import { Link } from 'react-router-dom'
import {
  Car,
  Truck,
  GraduationCap,
  Shield,
  CheckCircle,
  ArrowRight,
  Star
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { services } from '../data/services'

export default function Landing() {
  const lessonServices = services.filter(s => s.category === 'lesson')
  const courseServices = services.filter(s => s.category === 'course')
  const hireServices = services.filter(s => s.category === 'hire')

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920')] bg-cover bg-center opacity-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Learn to Drive with
              <span className="text-yellow-400"> Confidence</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Professional driving instruction for Code 08 and Code 10 licenses.
              Join thousands of successful students who learned to drive with KZL Driving School.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100">
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-12 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                <span>2,500+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>Licensed & Insured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From beginner lessons to test preparation, we have everything you need
              to get your driver's license.
            </p>
          </div>

          {/* Lessons */}
          <div className="mb-16">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-primary-600" />
              Driving Lessons
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {lessonServices.map((service) => (
                <Card key={service.id} hover className="border-2 border-transparent hover:border-primary-200">
                  <div className="flex items-start gap-4">
                    <div className={`
                      w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                      ${service.licenseType === 'Code 08' ? 'bg-blue-100' : 'bg-orange-100'}
                    `}>
                      {service.licenseType === 'Code 08' ? (
                        <Car className="w-7 h-7 text-blue-600" />
                      ) : (
                        <Truck className="w-7 h-7 text-orange-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-gray-900">{service.name}</h4>
                      <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                      <div className="mt-4">
                        <span className="text-2xl font-bold text-primary-600">
                          R{service.pricePerHour}
                        </span>
                        <span className="text-gray-500"> /hour</span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {service.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div className="mb-16">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary-600" />
              Full Courses
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {courseServices.map((service) => (
                <Card key={service.id} hover className="border-2 border-primary-200 bg-primary-50/30">
                  <div className="absolute -top-3 left-6">
                    <span className="bg-primary-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                      Best Value
                    </span>
                  </div>
                  <div className="flex items-start gap-4 pt-2">
                    <div className={`
                      w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                      ${service.licenseType === 'Code 08' ? 'bg-blue-100' : 'bg-orange-100'}
                    `}>
                      {service.licenseType === 'Code 08' ? (
                        <Car className="w-7 h-7 text-blue-600" />
                      ) : (
                        <Truck className="w-7 h-7 text-orange-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-gray-900">{service.name}</h4>
                      <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                      <p className="text-primary-600 text-sm font-medium mt-2">{service.includes}</p>
                      <div className="mt-4">
                        <span className="text-3xl font-bold text-primary-600">
                          R{service.price.toLocaleString()}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Vehicle Hire */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-primary-600" />
              Vehicle Hire for Test (JHB Only)
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {hireServices.map((service) => (
                <Card key={service.id} hover>
                  <div className="flex items-start gap-4">
                    <div className={`
                      w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                      ${service.licenseType === 'Code 08' ? 'bg-blue-100' : 'bg-orange-100'}
                    `}>
                      {service.licenseType === 'Code 08' ? (
                        <Car className="w-7 h-7 text-blue-600" />
                      ) : (
                        <Truck className="w-7 h-7 text-orange-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-gray-900">{service.name}</h4>
                      <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                      <span className="inline-block mt-2 text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                        {service.note}
                      </span>
                      <div className="mt-4">
                        <span className="text-2xl font-bold text-primary-600">
                          R{service.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Summary */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              No hidden fees. Pay only for what you need.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl mx-auto">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Service</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-900">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="font-medium">Code 08 Lesson</span>
                    <span className="text-gray-500 text-sm ml-2">(per hour)</span>
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-primary-600">R350</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="font-medium">Code 10 Lesson</span>
                    <span className="text-gray-500 text-sm ml-2">(per hour)</span>
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-primary-600">R450</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-primary-50">
                  <td className="py-4 px-4">
                    <span className="font-medium">Code 08 Full Course</span>
                    <span className="text-primary-600 text-sm ml-2">(15 hours + test prep)</span>
                  </td>
                  <td className="py-4 px-4 text-right font-bold text-primary-600">R4,500</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-primary-50">
                  <td className="py-4 px-4">
                    <span className="font-medium">Code 10 Full Course</span>
                    <span className="text-primary-600 text-sm ml-2">(20 hours + test prep)</span>
                  </td>
                  <td className="py-4 px-4 text-right font-bold text-primary-600">R7,500</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="font-medium">Car Hire for Test</span>
                    <span className="text-gray-500 text-sm ml-2">(JHB only)</span>
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-primary-600">R800</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="font-medium">Truck Hire for Test</span>
                    <span className="text-gray-500 text-sm ml-2">(JHB only)</span>
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-primary-600">R1,500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center mt-12">
            <Link to="/register">
              <Button size="lg">
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Start Your Driving Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Create your account today and book your first lesson.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100">
                Create Account
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Already have an account? Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
