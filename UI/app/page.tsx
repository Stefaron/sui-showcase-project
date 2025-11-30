"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureCard } from "@/components/FeatureCard";
import {
  Coins,
  Shield,
  Zap,
  TrendingUp,
  Lock,
  Globe,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Features Section */}
      <section id="features" className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Experience the perfect blend of traditional gold stability and modern blockchain technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Coins}
              title="Gold-Backed Tokens"
              description="Each aceGOLD token is backed by real gold value, providing stability and trust in every transaction."
              delay={0}
            />
            <FeatureCard
              icon={Zap}
              title="Instant Transactions"
              description="Leverage Sui blockchain's speed for lightning-fast minting, redemption, and payment processing."
              delay={0.1}
            />
            <FeatureCard
              icon={Shield}
              title="Secure & Transparent"
              description="Smart contracts ensure every transaction is secure, verifiable, and transparent on the blockchain."
              delay={0.2}
            />
            <FeatureCard
              icon={TrendingUp}
              title="Oracle Price Feed"
              description="Real-time gold price updates through our oracle system ensure fair and accurate conversions."
              delay={0.3}
            />
            <FeatureCard
              icon={Lock}
              title="Self-Custody"
              description="Your assets, your control. Connect your wallet and maintain full ownership of your tokens."
              delay={0.4}
            />
            <FeatureCard
              icon={Globe}
              title="Global Payments"
              description="Send gold-backed payments anywhere in the world instantly, without borders or delays."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Simple, secure, and straightforward process
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-amber-200 dark:border-amber-800">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6">
                    1
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                    Connect Wallet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Connect your Sui wallet to access the platform securely. We support all major Sui wallets.
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-600" />
              </motion.div>

              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-amber-200 dark:border-amber-800">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6">
                    2
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                    Deposit USDC
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Deposit USDC to mint aceGOLD tokens based on current gold prices from our oracle.
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-600" />
              </motion.div>

              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-amber-200 dark:border-amber-800">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6">
                    3
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                    Use aceGOLD
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Make instant payments to merchants or redeem your aceGOLD back to USDC anytime.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
                  Why Choose aceGOLD?
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                  Combining the timeless value of gold with cutting-edge blockchain technology
                </p>

                <div className="space-y-4">
                  {[
                    "No intermediaries - Direct peer-to-peer transactions",
                    "Lower fees compared to traditional gold trading",
                    "24/7 availability - Trade anytime, anywhere",
                    "Fractional ownership - Start with any amount",
                    "Instant settlements - No waiting periods",
                    "Complete transparency - All transactions on-chain",
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-6 h-6 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 dark:text-gray-300 text-lg">
                        {benefit}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/30 dark:to-yellow-900/30 rounded-3xl p-12 border-2 border-amber-200 dark:border-amber-800">
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600 dark:text-gray-400">Gold Price</span>
                        <Sparkles className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-white">
                        $2,050.00
                      </div>
                      <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                        +2.5% today
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600 dark:text-gray-400">Total Locked Value</span>
                        <Lock className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-white">
                        $1.2M
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Across all contracts
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600 dark:text-gray-400">Transactions</span>
                        <Zap className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-white">
                        15,420
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        All time
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-amber-600 via-yellow-600 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl md:text-2xl text-amber-50 mb-12">
              Join thousands of users who trust aceGOLD for their gold-backed digital assets
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/dashboard"
                className="group px-10 py-5 bg-white text-amber-600 font-bold text-lg rounded-xl shadow-2xl hover:shadow-3xl transition-all hover:scale-105 flex items-center gap-3"
              >
                <span>Launch App Now</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>

              <a
                href="https://docs.sui.io"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold text-lg rounded-xl hover:bg-white hover:text-amber-600 transition-all hover:scale-105"
              >
                Read Documentation
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 justify-center items-center text-amber-50">
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6" />
                <span className="font-medium">Secure & Audited</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-6 h-6" />
                <span className="font-medium">Lightning Fast</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-6 h-6" />
                <span className="font-medium">Global Access</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="text-2xl font-bold">aceGOLD</span>
              </div>
              <p className="text-gray-400">
                The future of gold-backed digital assets on Sui blockchain.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-amber-500 transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-amber-500 transition-colors">How It Works</a></li>
                <li><a href="#benefits" className="hover:text-amber-500 transition-colors">Benefits</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://docs.sui.io" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">Documentation</a></li>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Community</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">Twitter</a></li>
                <li><a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">Discord</a></li>
                <li><a href="https://t.me" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">Telegram</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 aceGOLD. All rights reserved. Built on Sui Blockchain.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}