import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Label } from '@/components/ui/label.jsx'
import logoGeoso from './assets/logo-geoso.png'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Users, 
  TrendingUp, 
  Shield, 
  Zap, 
  Target, 
  Award, 
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Star,
  BarChart3,
  Smartphone,
  Database,
  Headphones,
  DollarSign,
  Clock,
  Globe
} from 'lucide-react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isQuoteDialogOpen, setIsQuoteDialogOpen] = useState(false)
  const [isAppointmentDialogOpen, setIsAppointmentDialogOpen] = useState(false)
  
  // États pour le formulaire de devis
  const [quoteForm, setQuoteForm] = useState({
    company: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    sector: '',
    employees: '',
    services: [],
    currentProvider: '',
    budget: '',
    timeline: '',
    description: ''
  })
  
  // États pour le formulaire de RDV
  const [appointmentForm, setAppointmentForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    preferredDate: '',
    preferredTime: '',
    meetingType: '',
    subject: '',
    description: ''
  })
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Ici on pourrait ajouter la logique d'envoi du formulaire
    alert('Message envoyé avec succès ! Nous vous répondrons rapidement.')
    setFormData({ name: '', phone: '', email: '', company: '', message: '' })
  }
  
  // Nouvelles fonctions pour les formulaires professionnels
  const handleQuoteSubmit = (e) => {
    e.preventDefault()
    alert('Demande de devis envoyée avec succès ! Nous vous contacterons dans les plus brefs délais.')
    setIsQuoteDialogOpen(false)
    setQuoteForm({
      company: '', firstName: '', lastName: '', email: '', phone: '', position: '',
      sector: '', employees: '', services: [], currentProvider: '', budget: '', timeline: '', description: ''
    })
  }
  
  const handleAppointmentSubmit = (e) => {
    e.preventDefault()
    alert('Demande de rendez-vous envoyée avec succès ! Nous vous confirmerons le créneau par email.')
    setIsAppointmentDialogOpen(false)
    setAppointmentForm({
      firstName: '', lastName: '', email: '', phone: '', company: '', position: '',
      preferredDate: '', preferredTime: '', meetingType: '', subject: '', description: ''
    })
  }
  
  const handleServiceToggle = (service) => {
    setQuoteForm(prev => ({
      ...prev,
      services: prev.services.includes(service) 
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }))
  }
  
  const services = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Gestion des Sinistres",
      description: "Automobile, Prévoyance et Soins de Santé avec expertise sectorielle",
      features: ["Traitement rapide", "Expertise métier", "Réduction des coûts"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Digitalisation",
      description: "Applications mobiles, GED, Big Data et analyse prédictive",
      features: ["Apps iOS/Android", "Dématérialisation", "Intelligence artificielle"]
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Centre Client",
      description: "Infoline, Cross-selling et rétention clientèle multicanal",
      features: ["Support 24/7", "Cross-selling", "Fidélisation"]
    }
  ]

  const advantages = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Optimisation des Coûts",
      description: "30% à 60% de réduction garantie"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Savoir-faire",
      description: "Expertise sectorielle reconnue"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Maîtrise des Coûts",
      description: "Référentiel prix et procédures recours"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Qualité",
      description: "Indicateurs de performance et reporting"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Agilité",
      description: "Adaptation rapide aux besoins"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Résultats",
      description: "Engagement sur les performances"
    }
  ]

  const testimonials = [
    {
      name: "Jean-Charles Freimuller",
      position: "Directeur Général",
      company: "Compagnie d'Assurance",
      content: "Geoso s'est révélée être un partenaire à la hauteur de nos exigences et a fait preuve d'un grand professionnalisme, de beaucoup de rigueur et de fiabilité.",
      rating: 5
    },
    {
      name: "Jalal Bencheqroun",
      position: "Directeur Général",
      company: "Assureur Partenaire",
      content: "Leur sérieux et force de proposition font la différence. Nos résultats de performance correspondent totalement à nos attentes de productivité et nos exigences de qualité.",
      rating: 5
    },
    {
      name: "Olivier Dubois",
      position: "Directeur",
      company: "Groupe Assurance",
      content: "Une réelle facilité à appréhender des problématiques de gestion complexes et les conséquences en matière de systèmes d'information.",
      rating: 5
    }
  ]

  const stats = [
    { number: "1M+", label: "Contrats gérés par an" },
    { number: "300M€", label: "En primes traitées" },
    { number: "60%", label: "Réduction des coûts max" },
    { number: "15+", label: "Années d'expertise" }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src={logoGeoso} 
                alt="Geoso - ITO & BPO Insurance Specialist" 
                className="h-10 md:h-12"
              />
            </div>

            {/* Navigation Desktop */}
            <nav className="hidden md:flex space-x-8">
              <a href="#accueil" className="geoso-text-primary hover:geoso-text-secondary transition-colors">Accueil</a>
              <a href="#apropos" className="geoso-text-primary hover:geoso-text-secondary transition-colors">À Propos</a>
              <a href="#services" className="geoso-text-primary hover:geoso-text-secondary transition-colors">Services</a>
              <a href="#temoignages" className="geoso-text-primary hover:geoso-text-secondary transition-colors">Témoignages</a>
              <a href="#contact" className="geoso-text-primary hover:geoso-text-secondary transition-colors">Contact</a>
            </nav>

            {/* CTA et Contact */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center geoso-text-primary">
                <Phone className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">+212 529 009 465</span>
              </div>
              <button className="geoso-btn-primary">
                Demander un devis
              </button>
            </div>

            {/* Menu Mobile */}
            <button 
              className="md:hidden geoso-text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Menu Mobile Dropdown */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#accueil" className="block px-3 py-2 geoso-text-primary">Accueil</a>
                <a href="#apropos" className="block px-3 py-2 geoso-text-primary">À Propos</a>
                <a href="#services" className="block px-3 py-2 geoso-text-primary">Services</a>
                <a href="#temoignages" className="block px-3 py-2 geoso-text-primary">Témoignages</a>
                <a href="#contact" className="block px-3 py-2 geoso-text-primary">Contact</a>
                <div className="px-3 py-2">
                  <button className="geoso-btn-primary w-full">Demander un devis</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="geoso-hero-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="geoso-title mb-6">
                Leader Marocain de l'Externalisation des Processus d'Assurance
              </h1>
              <p className="geoso-body mb-8 text-white/90">
                Optimisez vos coûts de gestion avec nos experts BPO spécialisés. 
                Nous mettons notre expertise à disposition des assureurs pour une meilleure performance financière.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="text-2xl md:text-3xl font-bold geoso-text-accent">{stat.number}</div>
                    <div className="text-sm text-white/80">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="geoso-btn-primary flex items-center justify-center">
                  Découvrir nos services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                <Dialog open={isQuoteDialogOpen} onOpenChange={setIsQuoteDialogOpen}>
                  <DialogTrigger asChild>
                    <button className="geoso-btn-secondary flex items-center justify-center">
                      Demander un devis gratuit
                    </button>
                  </DialogTrigger>
                </Dialog>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div className="animate-fade-in-up animate-delay-200">
              <Card className="bg-white/95 backdrop-blur">
                <CardHeader>
                  <CardTitle className="geoso-text-primary">Vous voulez en savoir plus ?</CardTitle>
                  <CardDescription>
                    Contactez-nous pour découvrir nos services d'externalisation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      name="name"
                      placeholder="Votre nom complet"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="phone"
                      placeholder="Votre numéro de téléphone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="email"
                      type="email"
                      placeholder="Votre adresse email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="company"
                      placeholder="Le nom de votre société"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                    />
                    <Button type="submit" className="geoso-btn-primary w-full">
                      Contactez-nous
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="geoso-subtitle geoso-text-primary mb-4">
              Nos Solutions d'Externalisation
            </h2>
            <p className="geoso-body text-gray-600 max-w-3xl mx-auto">
              Découvrez nos différents services innovants conçus pour rendre la gestion de votre assurance plus facile et plus efficace
            </p>
          </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
              <Card key={index} className="geoso-card animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <CardHeader>
                  <div className="geoso-text-secondary mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="geoso-text-primary">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 geoso-text-secondary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="geoso-subtitle geoso-text-primary mb-4">
              Pourquoi Choisir Geoso ?
            </h2>
            <p className="geoso-body text-gray-600 max-w-3xl mx-auto">
              Notre expertise et notre engagement garantissent l'optimisation de vos coûts de gestion
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex items-start space-x-4 animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="geoso-bg-accent p-3 rounded-lg">
                  <div className="geoso-text-primary">
                    {advantage.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold geoso-text-primary mb-2">{advantage.title}</h3>
                  <p className="text-gray-600 text-sm">{advantage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="geoso-subtitle geoso-text-primary mb-6">
                Qui sommes-nous ?
              </h2>
              <p className="geoso-body text-gray-600 mb-6">
                Geoso, société du groupe GeoAgility, est un BPO spécialisé dans le conseil et l'outsourcing 
                des fonctions back-office, middle-office et front office pour les acteurs du secteur de l'assurance.
              </p>
              <p className="geoso-body text-gray-600 mb-6">
                Partenaire de nos clients, nous offrons des solutions qui professionnalisent et renforcent 
                la chaîne de valeur de l'assurance, et contribuent à une meilleure performance financière.
              </p>
              <p className="geoso-body text-gray-600 mb-8">
                Notre expertise dans le digital nous permet d'accompagner les acteurs de l'assurance qui 
                souhaitent apporter des solutions innovantes pour mieux répondre aux besoins de leur clientèle connectée.
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="geoso-bg-primary p-4 rounded-full">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="font-semibold geoso-text-primary">Nadia Lazrak</div>
                  <div className="text-sm text-gray-600">Fondatrice / Geoso</div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up animate-delay-200">
              <div className="geoso-gradient p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-6">Notre Mission</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Globe className="w-6 h-6 mr-3" />
                    <span>Accompagner la transformation digitale</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="w-6 h-6 mr-3" />
                    <span>Optimiser les performances financières</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="w-6 h-6 mr-3" />
                    <span>Garantir la qualité de service</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-6 h-6 mr-3" />
                    <span>Assurer la croissance durable</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="temoignages" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="geoso-subtitle geoso-text-primary mb-4">
              Ce que nos clients disent de nous
            </h2>
            <p className="geoso-body text-gray-600 max-w-3xl mx-auto">
              Découvrez les témoignages de nos partenaires qui nous font confiance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="geoso-card animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <CardHeader>
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-gray-600 italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-t pt-4">
                    <div className="font-semibold geoso-text-primary">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                    <div className="text-sm geoso-text-secondary">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 geoso-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="geoso-subtitle mb-6">
            Prêt à Optimiser Vos Processus d'Assurance ?
          </h2>
          <p className="geoso-body mb-8 text-white/90">
            Contactez notre équipe pour découvrir comment nos solutions personnalisées 
            peuvent répondre à vos besoins spécifiques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog open={isQuoteDialogOpen} onOpenChange={setIsQuoteDialogOpen}>
              <DialogTrigger asChild>
                <button className="geoso-btn-primary flex items-center justify-center">
                  Demander un devis gratuit
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </DialogTrigger>
            </Dialog>
            <Dialog open={isAppointmentDialogOpen} onOpenChange={setIsAppointmentDialogOpen}>
              <DialogTrigger asChild>
                <button className="geoso-btn-secondary flex items-center justify-center">
                  Planifier un appel
                  <Phone className="ml-2 w-4 h-4" />
                </button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="geoso-subtitle geoso-text-primary mb-4">
              Contactez-nous
            </h2>
            <p className="geoso-body text-gray-600 max-w-3xl mx-auto">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-semibold geoso-text-primary mb-6">Informations de contact</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 geoso-text-secondary mt-1" />
                  <div>
                    <div className="font-medium geoso-text-primary">Téléphone</div>
                    <div className="text-gray-600">+212 529 009 465</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 geoso-text-secondary mt-1" />
                  <div>
                    <div className="font-medium geoso-text-primary">Email</div>
                    <div className="text-gray-600">contact@geoso.fr</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 geoso-text-secondary mt-1" />
                  <div>
                    <div className="font-medium geoso-text-primary">Adresse</div>
                    <div className="text-gray-600">Maroc</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 geoso-text-secondary mt-1" />
                  <div>
                    <div className="font-medium geoso-text-primary">Horaires</div>
                    <div className="text-gray-600">Lun - Ven: 9h00 - 18h00</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in-up animate-delay-200">
              <Card>
                <CardHeader>
                  <CardTitle className="geoso-text-primary">Envoyez-nous un message</CardTitle>
                  <CardDescription>
                    Remplissez le formulaire ci-dessous et nous vous répondrons rapidement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name="name"
                        placeholder="Nom complet"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                      <Input
                        name="phone"
                        placeholder="Téléphone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Adresse email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="company"
                      placeholder="Nom de votre société"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                    />
                    <Textarea
                      name="message"
                      placeholder="Votre message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                    />
                    <Button type="submit" className="geoso-btn-primary w-full">
                      Envoyer le message
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="geoso-bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <img 
                src={logoGeoso} 
                alt="Geoso" 
                className="h-8 mb-4 brightness-0 invert"
              />
              <p className="text-white/80 text-sm mb-4">
                Leader Marocain de l'externalisation des processus business pour les assureurs
              </p>
              <div className="flex items-center text-sm">
                <Phone className="w-4 h-4 mr-2" />
                +212 529 009 465
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Gestion des Sinistres</li>
                <li>Digitalisation</li>
                <li>Centre Client</li>
                <li>Gestion de l'Épargne</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Secteurs</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Compagnies d'Assurance</li>
                <li>Intermédiaires</li>
                <li>Bancassureurs</li>
                <li>TPA</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>contact@geoso.fr</li>
                <li>+212 529 009 465</li>
                <li>Maroc</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2024 Geoso. Tous droits réservés. | Mentions légales | Politique de confidentialité</p>
          </div>
        </div>
      </footer>
      
      {/* Dialogue Formulaire de Devis */}
      <Dialog open={isQuoteDialogOpen} onOpenChange={setIsQuoteDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl geoso-text-primary">Demande de Devis Personnalisé</DialogTitle>
            <DialogDescription>
              Remplissez ce formulaire pour recevoir un devis adapté à vos besoins spécifiques
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleQuoteSubmit} className="space-y-6">
            {/* Informations de l'entreprise */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Informations de l'entreprise</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Nom de l'entreprise *</Label>
                  <Input 
                    id="company"
                    value={quoteForm.company}
                    onChange={(e) => setQuoteForm({...quoteForm, company: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="sector">Secteur d'activité *</Label>
                  <Select value={quoteForm.sector} onValueChange={(value) => setQuoteForm({...quoteForm, sector: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez votre secteur" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="assurance-vie">Assurance Vie</SelectItem>
                      <SelectItem value="assurance-auto">Assurance Automobile</SelectItem>
                      <SelectItem value="assurance-sante">Assurance Santé</SelectItem>
                      <SelectItem value="assurance-habitation">Assurance Habitation</SelectItem>
                      <SelectItem value="reassurance">Réassurance</SelectItem>
                      <SelectItem value="courtage">Courtage</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="employees">Nombre d'employés</Label>
                  <Select value={quoteForm.employees} onValueChange={(value) => setQuoteForm({...quoteForm, employees: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Taille de l'entreprise" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employés</SelectItem>
                      <SelectItem value="11-50">11-50 employés</SelectItem>
                      <SelectItem value="51-200">51-200 employés</SelectItem>
                      <SelectItem value="201-500">201-500 employés</SelectItem>
                      <SelectItem value="500+">Plus de 500 employés</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="currentProvider">Prestataire actuel (optionnel)</Label>
                  <Input 
                    id="currentProvider"
                    value={quoteForm.currentProvider}
                    onChange={(e) => setQuoteForm({...quoteForm, currentProvider: e.target.value})}
                    placeholder="Nom du prestataire actuel"
                  />
                </div>
              </div>
            </div>

            {/* Contact principal */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Contact principal</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">Prénom *</Label>
                  <Input 
                    id="firstName"
                    value={quoteForm.firstName}
                    onChange={(e) => setQuoteForm({...quoteForm, firstName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom *</Label>
                  <Input 
                    id="lastName"
                    value={quoteForm.lastName}
                    onChange={(e) => setQuoteForm({...quoteForm, lastName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email professionnel *</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input 
                    id="phone"
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="position">Fonction/Poste *</Label>
                  <Input 
                    id="position"
                    value={quoteForm.position}
                    onChange={(e) => setQuoteForm({...quoteForm, position: e.target.value})}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Services souhaités */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Services souhaités *</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  'Gestion des Sinistres',
                  'Digitalisation',
                  'Centre Client',
                  'Gestion de l\'Épargne',
                  'Souscription',
                  'Comptabilité',
                  'Conformité Réglementaire',
                  'Formation'
                ].map((service) => (
                  <label key={service} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={quoteForm.services.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                      className="rounded border-gray-300"
                    />
                    <span>{service}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Détails du projet */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Détails du projet</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="budget">Budget estimé</Label>
                  <Select value={quoteForm.budget} onValueChange={(value) => setQuoteForm({...quoteForm, budget: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Fourchette budgétaire" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="moins-50k">Moins de 50k€</SelectItem>
                      <SelectItem value="50k-100k">50k€ - 100k€</SelectItem>
                      <SelectItem value="100k-250k">100k€ - 250k€</SelectItem>
                      <SelectItem value="250k-500k">250k€ - 500k€</SelectItem>
                      <SelectItem value="plus-500k">Plus de 500k€</SelectItem>
                      <SelectItem value="a-definir">À définir</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timeline">Délai souhaité</Label>
                  <Select value={quoteForm.timeline} onValueChange={(value) => setQuoteForm({...quoteForm, timeline: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Quand souhaitez-vous démarrer ?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediat">Immédiatement</SelectItem>
                      <SelectItem value="1-3-mois">Dans 1-3 mois</SelectItem>
                      <SelectItem value="3-6-mois">Dans 3-6 mois</SelectItem>
                      <SelectItem value="6-12-mois">Dans 6-12 mois</SelectItem>
                      <SelectItem value="plus-12-mois">Plus de 12 mois</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description détaillée de vos besoins</Label>
                <Textarea 
                  id="description"
                  value={quoteForm.description}
                  onChange={(e) => setQuoteForm({...quoteForm, description: e.target.value})}
                  placeholder="Décrivez vos besoins spécifiques, vos objectifs, et toute information pertinente..."
                  rows={4}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-4">
              <Button type="button" variant="outline" onClick={() => setIsQuoteDialogOpen(false)}>
                Annuler
              </Button>
              <button type="submit" className="geoso-btn-primary">
                Envoyer la demande
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialogue Formulaire de RDV */}
      <Dialog open={isAppointmentDialogOpen} onOpenChange={setIsAppointmentDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl geoso-text-primary">Planifier un Rendez-vous</DialogTitle>
            <DialogDescription>
              Réservez un créneau pour discuter de vos besoins avec nos experts
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAppointmentSubmit} className="space-y-6">
            {/* Informations personnelles */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Vos informations</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="appt-firstName">Prénom *</Label>
                  <Input 
                    id="appt-firstName"
                    value={appointmentForm.firstName}
                    onChange={(e) => setAppointmentForm({...appointmentForm, firstName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="appt-lastName">Nom *</Label>
                  <Input 
                    id="appt-lastName"
                    value={appointmentForm.lastName}
                    onChange={(e) => setAppointmentForm({...appointmentForm, lastName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="appt-email">Email *</Label>
                  <Input 
                    id="appt-email"
                    type="email"
                    value={appointmentForm.email}
                    onChange={(e) => setAppointmentForm({...appointmentForm, email: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="appt-phone">Téléphone *</Label>
                  <Input 
                    id="appt-phone"
                    value={appointmentForm.phone}
                    onChange={(e) => setAppointmentForm({...appointmentForm, phone: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="appt-company">Entreprise *</Label>
                  <Input 
                    id="appt-company"
                    value={appointmentForm.company}
                    onChange={(e) => setAppointmentForm({...appointmentForm, company: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="appt-position">Fonction</Label>
                  <Input 
                    id="appt-position"
                    value={appointmentForm.position}
                    onChange={(e) => setAppointmentForm({...appointmentForm, position: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* Préférences de rendez-vous */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Préférences de rendez-vous</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferredDate">Date souhaitée *</Label>
                  <Input 
                    id="preferredDate"
                    type="date"
                    value={appointmentForm.preferredDate}
                    onChange={(e) => setAppointmentForm({...appointmentForm, preferredDate: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="preferredTime">Créneau horaire *</Label>
                  <Select value={appointmentForm.preferredTime} onValueChange={(value) => setAppointmentForm({...appointmentForm, preferredTime: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choisissez un créneau" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9h-10h">9h00 - 10h00</SelectItem>
                      <SelectItem value="10h-11h">10h00 - 11h00</SelectItem>
                      <SelectItem value="11h-12h">11h00 - 12h00</SelectItem>
                      <SelectItem value="14h-15h">14h00 - 15h00</SelectItem>
                      <SelectItem value="15h-16h">15h00 - 16h00</SelectItem>
                      <SelectItem value="16h-17h">16h00 - 17h00</SelectItem>
                      <SelectItem value="17h-18h">17h00 - 18h00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="meetingType">Type de rendez-vous *</Label>
                  <Select value={appointmentForm.meetingType} onValueChange={(value) => setAppointmentForm({...appointmentForm, meetingType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Comment souhaitez-vous nous rencontrer ?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="visio">Visioconférence (Teams/Zoom)</SelectItem>
                      <SelectItem value="telephone">Appel téléphonique</SelectItem>
                      <SelectItem value="presentiel">Rendez-vous en présentiel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Sujet de la rencontre */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold geoso-text-primary">Objet de la rencontre</h3>
              <div>
                <Label htmlFor="subject">Sujet principal *</Label>
                <Select value={appointmentForm.subject} onValueChange={(value) => setAppointmentForm({...appointmentForm, subject: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="De quoi souhaitez-vous parler ?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="presentation-services">Présentation de nos services</SelectItem>
                    <SelectItem value="projet-specifique">Discussion sur un projet spécifique</SelectItem>
                    <SelectItem value="audit-processus">Audit de vos processus actuels</SelectItem>
                    <SelectItem value="partenariat">Opportunité de partenariat</SelectItem>
                    <SelectItem value="formation">Besoins en formation</SelectItem>
                    <SelectItem value="autre">Autre sujet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="appt-description">Description (optionnel)</Label>
                <Textarea 
                  id="appt-description"
                  value={appointmentForm.description}
                  onChange={(e) => setAppointmentForm({...appointmentForm, description: e.target.value})}
                  placeholder="Décrivez brièvement ce que vous aimeriez aborder lors de notre entretien..."
                  rows={3}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-4">
              <Button type="button" variant="outline" onClick={() => setIsAppointmentDialogOpen(false)}>
                Annuler
              </Button>
              <button type="submit" className="geoso-btn-primary">
                Confirmer le rendez-vous
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App

