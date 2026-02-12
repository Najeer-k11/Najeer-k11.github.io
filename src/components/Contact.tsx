import React, { useEffect, useRef, useState } from 'react'
import { Mail, Send, User, MessageSquare } from 'lucide-react'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject || 'Contact Form Submission')
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    
    // Replace with your actual email address
    const mailtoLink = `mailto:kvenkatanajeer@gmail.com?subject=${subject}&body=${body}`
    
    // Open email client
    window.location.href = mailtoLink
    
    // Show success message and reset form
    setSubmitStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setSubmitStatus('idle')
    }, 5000)
  }

  return (
    <div
      ref={sectionRef}
      className='scroll-section relative min-h-screen w-screen flex flex-col justify-center items-center px-6 py-20 overflow-hidden bg-[#F03F24] z-10'
    >

      <div className='z-40 w-full max-w-2xl'>
        {/* Section Header */}
        <div className='text-center mb-12'>
          <h2
            className={`font-[ZenDots] text-4xl lg:text-5xl text-white mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            GET IN <span className='text-black'>TOUCH</span>
          </h2>
          <p
            className={`font-[Outfit] text-lg opacity-70 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-70 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Have a project in mind? Let's work together
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className={`space-y-6 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Name Field */}
          <div>
            <label htmlFor='name' className='block font-[Outfit] text-sm mb-2 opacity-70'>
              Name *
            </label>
            <div className='relative'>
              <User className='absolute left-4 top-1/2 -translate-y-1/2 text-[#F03F24] opacity-50' size={20} />
              <input
                type='text'
                id='name'
                name='name'
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-[#1a1a1a] border ${
                  errors.name ? 'border-red-500' : 'border-[#2a2a2a]'
                } rounded-lg px-12 py-4 font-[Outfit] text-white 
                  focus:outline-none focus:border-[#F03F24] transition-all duration-300
                  placeholder:opacity-50`}
                placeholder='Your name'
              />
            </div>
            {errors.name && (
              <p className='text-red-500 text-sm mt-1 font-[Outfit]'>{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor='email' className='block font-[Outfit] text-sm mb-2 opacity-70'>
              Email *
            </label>
            <div className='relative'>
              <Mail className='absolute left-4 top-1/2 -translate-y-1/2 text-[#F03F24] opacity-50' size={20} />
              <input
                type='email'
                id='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-[#1a1a1a] border ${
                  errors.email ? 'border-red-500' : 'border-[#2a2a2a]'
                } rounded-lg px-12 py-4 font-[Outfit] text-white 
                  focus:outline-none focus:border-[#F03F24] transition-all duration-300
                  placeholder:opacity-50`}
                placeholder='your.email@example.com'
              />
            </div>
            {errors.email && (
              <p className='text-red-500 text-sm mt-1 font-[Outfit]'>{errors.email}</p>
            )}
          </div>

          {/* Subject Field */}
          <div>
            <label htmlFor='subject' className='block font-[Outfit] text-sm mb-2 opacity-70'>
              Subject
            </label>
            <div className='relative'>
              <MessageSquare className='absolute left-4 top-1/2 -translate-y-1/2 text-[#F03F24] opacity-50' size={20} />
              <input
                type='text'
                id='subject'
                name='subject'
                value={formData.subject}
                onChange={handleChange}
                className='w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-12 py-4 font-[Outfit] text-white 
                  focus:outline-none focus:border-[#F03F24] transition-all duration-300
                  placeholder:opacity-50'
                placeholder='What is this about?'
              />
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor='message' className='block font-[Outfit] text-sm mb-2 opacity-70'>
              Message *
            </label>
            <textarea
              id='message'
              name='message'
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className={`w-full bg-[#1a1a1a] border ${
                errors.message ? 'border-red-500' : 'border-[#2a2a2a]'
              } rounded-lg px-4 py-4 font-[Outfit] text-white 
                focus:outline-none focus:border-[#F03F24] transition-all duration-300
                placeholder:opacity-50 resize-none`}
              placeholder='Tell me about your project...'
            />
            {errors.message && (
              <p className='text-red-500 text-sm mt-1 font-[Outfit]'>{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type='submit'
            className='w-full hover:text-white  bg-black text-[#F03F24] font-[Outfit] font-semibold 
              py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2
              hover:shadow-[0_0_30px_rgba(240,63,36,0.5)]
              group'
          >
            Send Message
            <Send size={18} className='group-hover:translate-x-1 transition-transform duration-300' />
          </button>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <div className='bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4 text-center'>
              <p className='text-green-500 font-[Outfit]'>
                ✓ Message sent successfully! I'll get back to you soon.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className='bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4 text-center'>
              <p className='text-red-500 font-[Outfit]'>
                ✗ Something went wrong. Please try again.
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
