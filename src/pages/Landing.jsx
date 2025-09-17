import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  Zap, 
  Palette, 
  Users, 
  BarChart, 
  ArrowRight, 
  Check,
  Sparkles,
  Target,
  Layers
} from 'lucide-react'
import AuthModal from '../components/AuthModal'

const Landing = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [authModalOpen, setAuthModalOpen] = useState(false)

  // Redirect authenticated users
  if (user) {
    navigate('/dashboard')
    return null
  }

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: "AI-Powered Asset Generation",
      description: "Generate logos, images, social media posts, and marketing copy with advanced AI models. Input prompts, select styles, and customize outputs instantly."
    },
    {
      icon: <Palette className="w-8 h-8 text-primary" />,
      title: "Brand Kit Management",
      description: "Upload brand assets and set guidelines. AI ensures all generated assets adhere to your defined brand elements for consistent identity."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Collaborative Workspaces",
      description: "Work with your team in shared environments. Features include shared libraries, commenting, and version control for seamless collaboration."
    },
    {
      icon: <BarChart className="w-8 h-8 text-primary" />,
      title: "Performance Analytics",
      description: "Track asset performance with analytics integration. A/B test variations to identify the most effective content for your campaigns."
    }
  ]

  const plans = [
    {
      name: "Creator",
      price: "$29",
      features: [
        "50 AI generations/month",
        "5GB storage",
        "1 brand kit",
        "Basic templates",
        "Email support"
      ]
    },
    {
      name: "Pro",
      price: "$79",
      popular: true,
      features: [
        "200 AI generations/month",
        "25GB storage",
        "5 brand kits",
        "Advanced templates",
        "Team collaboration (3 seats)",
        "Priority support",
        "Analytics dashboard"
      ]
    },
    {
      name: "Business",
      price: "$199",
      features: [
        "Unlimited AI generations",
        "100GB storage",
        "Unlimited brand kits",
        "Custom templates",
        "Team collaboration (unlimited)",
        "A/B testing",
        "Advanced analytics",
        "API access",
        "Dedicated support"
      ]
    }
  ]

  return (
    <>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6 leading-tight">
                Craft & Command Your
                <span className="text-primary block">Brand's Visual Identity</span>
                <span className="text-accent">with AI</span>
              </h1>
              <p className="text-xl text-muted max-w-3xl mx-auto mb-8 leading-relaxed">
                A powerful web application for creatives and marketers to generate visual assets and copy, 
                maintain brand consistency, collaborate seamlessly, and analyze performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="btn-primary flex items-center space-x-2 text-lg px-8 py-4"
                >
                  <span>Start Creating Free</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="btn-secondary text-lg px-8 py-4">
                  Watch Demo
                </button>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">
                Everything you need to build your brand
              </h2>
              <p className="text-xl text-muted max-w-2xl mx-auto">
                Powerful AI-driven tools designed for modern marketing teams and creative professionals
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="card hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-text mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 lg:py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">
                Choose your plan
              </h2>
              <p className="text-xl text-muted">
                Start free, scale as you grow
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <div 
                  key={index}
                  className={`card relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
                    <div className="text-4xl font-bold text-text">
                      {plan.price}
                      <span className="text-lg text-muted font-normal">/month</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-muted">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={() => setAuthModalOpen(true)}
                    className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-r from-primary to-accent">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to transform your brand?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of creators and marketers who are already using Brand Forge AI
            </p>
            <button
              onClick={() => setAuthModalOpen(true)}
              className="bg-white text-primary hover:bg-gray-50 px-8 py-4 rounded-md font-semibold text-lg transition-colors flex items-center space-x-2 mx-auto"
            >
              <span>Start Your Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      </div>

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />
    </>
  )
}

export default Landing