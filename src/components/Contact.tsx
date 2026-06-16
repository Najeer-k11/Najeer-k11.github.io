import React, { useEffect, useRef, useState } from 'react'
import { Mail, Send, ArrowUpRight } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { splitWords } from '../lib/splitText'
import { Magnetic } from './Magnetic'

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

const socials = [
  { label: 'GitHub', href: 'https://github.com/Najeer-k11' },
  { label: 'Email', href: 'mailto:kvenkatanajeer@gmail.com' },
  { label: 'pub.dev', href: 'https://pub.dev/publishers/venx.site/packages' }
]

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle')
  const rootRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const heading = headingRef.current
    if (!root || !heading || prefersReducedMotion()) return
    const words = splitWords(heading)
    const ctx = gsap.context(() => {
      gsap.from(words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.05,
        scrollTrigger: { trigger: heading, start: 'top 85%', once: true }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const validateEmail = (email: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(formData.email))
      newErrors.email = 'Please enter a valid email'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors])
      setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    const subject = encodeURIComponent(
      formData.subject || 'Contact Form Submission'
    )
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.location.href = `mailto:kvenkatanajeer@gmail.com?subject=${subject}&body=${body}`
    setSubmitStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  const inputBase =
    'w-full rounded-xl border bg-white/[0.03] px-5 py-4 font-[Outfit] text-[#EDE8E3] placeholder:text-[#EDE8E3]/30 transition-colors duration-300 focus:outline-none focus:border-[#F03F24]'

  return (
    <section
      id='contact'
      ref={rootRef}
      className='relative w-full scroll-mt-24 px-5 pt-28 sm:px-8 sm:pt-36'
    >
      <div className='mx-auto w-full max-w-7xl'>
        <div className='mb-14 flex items-center gap-4 font-[Outfit] text-xs uppercase tracking-[0.3em] text-[#F03F24]'>
          <span>(04)</span>
          <span className='text-[#EDE8E3]/50'>Contact</span>
        </div>

        <h2
          ref={headingRef}
          className='max-w-4xl font-[ZenDots] text-4xl leading-[1.05] text-[#EDE8E3] sm:text-6xl lg:text-7xl'
        >
          Let&apos;s build something{' '}
          <span className='text-[#F03F24]'>together</span>
        </h2>

        <div className='mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]'>
          {/* left: contact details */}
          <div className='flex flex-col justify-between gap-12'>
            <p className='max-w-md font-[Outfit] text-lg leading-relaxed text-[#EDE8E3]/65'>
              Have a project, a package idea, or a role in mind? Drop a message
              and I&apos;ll get back to you soon.
            </p>

            <div>
              <a
                href='mailto:kvenkatanajeer@gmail.com'
                data-cursor='Mail'
                className='group inline-flex items-center gap-3 font-[Outfit] text-xl text-[#EDE8E3] transition-colors hover:text-[#F03F24] sm:text-2xl'
              >
                <Mail size={22} />
                kvenkatanajeer@gmail.com
              </a>

              <div className='mt-8 flex flex-wrap gap-3'>
                {socials.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    data-cursor='Open'
                    className='group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 font-[Outfit] text-sm text-[#EDE8E3]/80 transition-colors hover:border-[#F03F24] hover:text-[#F03F24]'
                  >
                    {s.label}
                    <ArrowUpRight
                      size={15}
                      className='transition-transform group-hover:rotate-45'
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* right: form */}
          <form onSubmit={handleSubmit} className='space-y-5'>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              <div>
                <input
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder='Your name *'
                  className={`${inputBase} ${
                    errors.name ? 'border-[#F03F24]' : 'border-white/10'
                  }`}
                />
                {errors.name && (
                  <p className='mt-1.5 font-[Outfit] text-xs text-[#F03F24]'>
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='Your email *'
                  className={`${inputBase} ${
                    errors.email ? 'border-[#F03F24]' : 'border-white/10'
                  }`}
                />
                {errors.email && (
                  <p className='mt-1.5 font-[Outfit] text-xs text-[#F03F24]'>
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <input
              name='subject'
              value={formData.subject}
              onChange={handleChange}
              placeholder='Subject'
              className={`${inputBase} border-white/10`}
            />

            <div>
              <textarea
                name='message'
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder='Tell me about your project... *'
                className={`${inputBase} resize-none ${
                  errors.message ? 'border-[#F03F24]' : 'border-white/10'
                }`}
              />
              {errors.message && (
                <p className='mt-1.5 font-[Outfit] text-xs text-[#F03F24]'>
                  {errors.message}
                </p>
              )}
            </div>

            <Magnetic strength={0.25}>
              <button
                type='submit'
                data-cursor='Send'
                className='group flex w-full items-center justify-center gap-2 rounded-xl bg-[#F03F24] px-6 py-5 font-[Outfit] font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-[#ff5638]'
              >
                Send message
                <Send
                  size={18}
                  className='transition-transform duration-300 group-hover:translate-x-1'
                />
              </button>
            </Magnetic>

            {submitStatus === 'success' && (
              <p className='rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-center font-[Outfit] text-sm text-green-400'>
                ✓ Thanks! Your mail client should open — I&apos;ll reply soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
