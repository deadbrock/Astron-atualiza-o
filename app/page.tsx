"use client"

import { ArrowRight, Play, ChevronDown } from "lucide-react"
import { motion } from "framer-motion"
import { Section } from "@/components/Section"
import { SectionHeader } from "@/components/SectionHeader"
import { FeatureCard } from "@/components/FeatureCard"
import { ObjectiveCard } from "@/components/ObjectiveCard"
import { PrototypeCard } from "@/components/PrototypeCard"
import { CTAButton } from "@/components/CTAButton"
import { Card, CardContent } from "@/components/ui/card"
import { 
  objectives, 
  features, 
  prototypeBlocks, 
  benefits, 
  evolutionPhases 
} from "@/lib/data"

export default function Home() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-cyan-50">
      {/* Hero Section */}
      <Section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="relative z-10">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Evolução do <span className="text-primary">Astron</span><br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Sistema de Gestão de Vagas
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto"
          >
            Automação inteligente, IA de triagem e dashboards estratégicos para transformar 
            seu processo de recrutamento em vantagem competitiva.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <CTAButton 
              icon={ArrowRight}
              onClick={() => scrollToSection("funcionalidades")}
            >
              Explorar Funcionalidades
            </CTAButton>
            <CTAButton 
              variant="outline" 
              icon={Play}
              onClick={() => scrollToSection("prototipo")}
            >
              Visão do Protótipo
            </CTAButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-muted-foreground" />
            </motion.div>
          </motion.div>
        </div>
        </div>
      </Section>

      {/* Objetivo da Atualização */}
      <Section className="bg-gradient-to-br from-white via-purple-50/30 to-white">
        <SectionHeader
          title="Objetivo da Atualização"
          subtitle="Transforme seu processo de recrutamento em um diferencial estratégico para o negócio"
        />
        <div className="grid md:grid-cols-3 gap-8">
          {objectives.map((objective, index) => (
            <ObjectiveCard
              key={index}
              icon={objective.icon}
              title={objective.title}
              description={objective.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </Section>

      {/* Principais Funcionalidades */}
      <Section id="funcionalidades" className="bg-gradient-to-br from-cyan-50/50 via-white to-violet-50/50">
        <SectionHeader
          title="Principais Funcionalidades"
          subtitle="Ferramentas modernas para otimizar cada etapa do processo de recrutamento"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              benefit={feature.benefit}
              delay={index * 0.1}
            />
          ))}
        </div>
      </Section>

      {/* Protótipo Conceitual */}
      <Section id="prototipo" className="bg-gradient-to-br from-white via-pink-50/30 to-white">
        <SectionHeader
          title="Protótipo Conceitual"
          subtitle="Visão estratégica das principais interfaces do Astron"
        />
        <div className="mb-8 text-center">
          <Card className="inline-block bg-gradient-to-r from-violet-100 to-purple-100 border-violet-300">
            <CardContent className="py-4 px-6">
              <p className="text-sm text-violet-900">
                <strong>Nota:</strong> Esta é uma representação conceitual. As interfaces reais serão desenvolvidas 
                com design profissional e identidade visual do Astron.
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {prototypeBlocks.map((block, index) => (
            <PrototypeCard
              key={index}
              title={block.title}
              description={block.description}
              elements={block.elements}
              delay={index * 0.15}
            />
          ))}
        </div>
      </Section>

      {/* Benefícios e ROI */}
      <Section className="bg-gradient-to-br from-cyan-50/50 via-white to-purple-50/50">
        <SectionHeader
          title="Benefícios e ROI"
          subtitle="Resultados tangíveis que impactam diretamente o resultado do negócio"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Modelo de Evolução */}
      <Section className="bg-gradient-to-br from-white via-violet-50/30 to-white">
        <SectionHeader
          title="Modelo de Evolução Modular"
          subtitle="Crescimento progressivo adaptado à maturidade e necessidades da sua empresa"
        />
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-8">
                {evolutionPhases.map((phase, phaseIndex) => (
                  <motion.div
                    key={phaseIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: phaseIndex * 0.2 }}
                    className="relative"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                          {phaseIndex + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-3">
                          {phase.title}
                        </h3>
                        <ul className="space-y-2">
                          {phase.items.map((item, itemIndex) => (
                            <motion.li
                              key={itemIndex}
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: phaseIndex * 0.2 + itemIndex * 0.1 }}
                              className="flex items-center gap-2 text-muted-foreground"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {phaseIndex < evolutionPhases.length - 1 && (
                      <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-border -translate-x-1/2" />
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <Card className="bg-gradient-to-r from-cyan-100 to-purple-100 border-purple-300">
              <CardContent className="py-6">
                <p className="text-foreground">
                  <strong>Flexibilidade total:</strong> Você define o ritmo de evolução do Astron. 
                  Cada fase pode ser ativada conforme a maturidade da operação e orçamento disponível.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* CTA Final */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            O Futuro do Astron<br />
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Começa Agora
            </span>
          </h2>
          <p className="text-xl text-foreground max-w-2xl mx-auto">
            Leve seu sistema de gestão de vagas para o próximo nível com automação inteligente, 
            IA e uma experiência excepcional para candidatos e recrutadores.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Card className="max-w-2xl mx-auto bg-white/90 backdrop-blur-sm border-2 border-primary/20">
              <CardContent className="py-8">
                <p className="text-foreground font-medium">
                  <strong className="text-primary">Astron</strong> - O sistema de gestão de vagas que evolui com você. 
                  Cada nova funcionalidade é desenhada para maximizar eficiência e resultados.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary via-accent to-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">Astron</h3>
            <p className="text-sm opacity-90">
              Sistema de Gestão de Vagas - Transformando recrutamento com tecnologia e inteligência
            </p>
            <p className="text-xs opacity-75 pt-4">
              © {new Date().getFullYear()} Astron. Proposta comercial confidencial.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
