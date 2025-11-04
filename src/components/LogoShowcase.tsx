import { motion } from 'motion/react';
import { Logo, LogoBadge, LogoMonogram } from './Logo';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function LogoShowcase() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={{ color: '#800000', fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Our Brand Identity
          </h2>
          <p style={{ color: '#666', fontSize: '1.2rem' }}>
            The Regional College logo represents excellence, tradition, and innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Primary Logo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>Primary Logo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-[#003366] p-8 rounded-lg flex items-center justify-center min-h-[200px]">
                  <Logo size="lg" showText={true} animated={true} />
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Full logo with emblem and text - Use on headers and official documents
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Logo Icon Only */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>Emblem Only</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-[#F5F5F5] p-8 rounded-lg flex items-center justify-center min-h-[200px]">
                  <Logo size="lg" showText={false} animated={true} />
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Emblem without text - Use for small spaces and app icons
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Badge Logo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>Circular Badge</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-white p-8 rounded-lg flex items-center justify-center min-h-[200px]">
                  <LogoBadge size="lg" />
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Badge variation - Perfect for certificates and awards
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* White Background */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>On White</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-white border-2 p-8 rounded-lg flex items-center justify-center min-h-[200px]" style={{ borderColor: '#E5E5E5' }}>
                  <div className="flex items-center gap-3">
                    <Logo size="md" showText={false} animated={false} />
                    <div>
                      <h3 style={{ color: '#003366', fontSize: '1.2rem', fontWeight: 'bold' }}>Regional College</h3>
                      <p style={{ color: '#800000', fontSize: '0.9rem' }}>Jaipur</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Logo on white background - Use for print materials
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Dark Background */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>On Dark</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-[#1a1a1a] p-8 rounded-lg flex items-center justify-center min-h-[200px]">
                  <Logo size="md" showText={true} animated={false} />
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Logo on dark background - Use for website headers
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>Monogram</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-[#F5F5F5] p-8 rounded-lg flex items-center justify-center min-h-[200px]">
                  <LogoMonogram size="lg" />
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Modern monogram - Perfect for social media profiles and app icons
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Small Size */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>Compact Versions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-[#F5F5F5] p-8 rounded-lg flex items-center justify-center gap-6 min-h-[200px]">
                  <Logo size="sm" showText={false} animated={false} />
                  <LogoBadge size="sm" />
                  <LogoMonogram size="sm" />
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Small formats - Use for mobile interfaces and favicons
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stacked Variation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle style={{ color: '#003366' }}>Stacked Layout</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-white border-2 p-8 rounded-lg flex flex-col items-center justify-center min-h-[200px]" style={{ borderColor: '#E5E5E5' }}>
                  <LogoMonogram size="md" />
                  <h3 className="mt-3" style={{ color: '#003366', fontSize: '1.1rem', fontWeight: 'bold', textAlign: 'center' }}>
                    Regional College
                  </h3>
                  <p style={{ color: '#800000', fontSize: '0.9rem' }}>Jaipur, Rajasthan</p>
                </div>
                <p className="mt-4 text-sm" style={{ color: '#666' }}>
                  Vertical layout - Ideal for posters and banners
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Usage Guidelines */}
        <motion.div
          className="mt-16 p-8 rounded-2xl"
          style={{ backgroundColor: '#003366' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
        >
          <h3 className="text-white text-center mb-6" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
            Logo Usage Guidelines
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
            <div>
              <h4 className="mb-3 flex items-center gap-2" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#D4AF37' }}>
                ✓ Do's
              </h4>
              <ul className="space-y-2" style={{ fontSize: '1rem', lineHeight: '1.8' }}>
                <li>• Maintain minimum clear space around logo</li>
                <li>• Use official color variations only</li>
                <li>• Keep proportions when scaling</li>
                <li>• Use high-resolution files for print</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 flex items-center gap-2" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ff6b6b' }}>
                ✗ Don'ts
              </h4>
              <ul className="space-y-2" style={{ fontSize: '1rem', lineHeight: '1.8' }}>
                <li>• Don't distort or stretch the logo</li>
                <li>• Don't change colors or add effects</li>
                <li>• Don't rotate or tilt the emblem</li>
                <li>• Don't place on busy backgrounds</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Logo Meaning */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0 }}
        >
          <Card style={{ backgroundColor: '#F5F5F5', border: 'none' }}>
            <CardHeader>
              <CardTitle style={{ color: '#800000', fontSize: '1.8rem', textAlign: 'center' }}>
                Logo Symbolism
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: '#003366' }}>
                    <span className="text-white text-2xl">🛡️</span>
                  </div>
                  <h4 style={{ color: '#003366', fontWeight: 'bold', marginBottom: '0.5rem' }}>Shield</h4>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>
                    Represents protection, strength, and the institution's commitment to safeguarding students' futures
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: '#800000' }}>
                    <span className="text-white text-2xl">📚</span>
                  </div>
                  <h4 style={{ color: '#003366', fontWeight: 'bold', marginBottom: '0.5rem' }}>Open Book</h4>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>
                    Symbolizes knowledge, learning, and the continuous pursuit of academic excellence
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D4AF37' }}>
                    <span className="text-white text-2xl">⭐</span>
                  </div>
                  <h4 style={{ color: '#003366', fontWeight: 'bold', marginBottom: '0.5rem' }}>Star</h4>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>
                    Represents excellence, achievement, and the bright future awaiting our students
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Color Palette */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-center mb-8" style={{ color: '#800000', fontSize: '2rem', fontWeight: 'bold' }}>
            Brand Colors
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Primary Blue', color: '#003366', text: 'Trust & Professionalism' },
              { name: 'Secondary Maroon', color: '#800000', text: 'Heritage & Excellence' },
              { name: 'Accent Gold', color: '#D4AF37', text: 'Achievement & Success' },
              { name: 'Light Gray', color: '#F5F5F5', text: 'Clean & Modern' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div 
                  className="w-full h-32 rounded-lg mb-3 shadow-lg"
                  style={{ backgroundColor: item.color }}
                />
                <h4 style={{ color: '#003366', fontWeight: 'bold', marginBottom: '0.3rem' }}>
                  {item.name}
                </h4>
                <p style={{ color: '#666', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                  {item.color}
                </p>
                <p style={{ color: '#999', fontSize: '0.8rem' }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
