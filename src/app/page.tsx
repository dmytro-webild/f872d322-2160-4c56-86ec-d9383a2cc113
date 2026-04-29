"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { BarChart2, Shield, Smartphone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Curriculum",
          id: "features",
        },
        {
          name: "Instructors",
          id: "team",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="ForexMastery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Master the Forex Market in 30 Minutes"
      description="Unlock the secrets to professional currency trading. Join our accelerated boot camp and start your journey towards financial independence today."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@alex_trader",
          testimonial: "Changed my entire approach to trading in just one week.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-executives-showing-thumbs-up_1098-1828.jpg",
        },
        {
          name: "Sarah K.",
          handle: "@sarah_fx",
          testimonial: "Clear, concise, and incredibly actionable strategies.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/graduation-concept-with-students-looking-smartphone_23-2148201852.jpg",
        },
        {
          name: "John M.",
          handle: "@john_trade",
          testimonial: "Finally a course that cuts the fluff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-student-attending-school_23-2150911559.jpg",
        },
        {
          name: "Emily P.",
          handle: "@emily_fx",
          testimonial: "The best investment I've made for my career.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/certificate-with-ribbon-bow-laptop_23-2148769668.jpg",
        },
        {
          name: "Mark D.",
          handle: "@mark_trades",
          testimonial: "The practical guidance here is unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/older-woman-with-thumb-up_1149-1162.jpg",
        },
      ]}
      buttons={[
        {
          text: "Start Learning",
          href: "#pricing",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/business-man-investment-trading-this-deal-stock-exchange-people-working-office_146671-15034.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-fair-haired-beautiful-female-woman-with-broad-smile-thumbs-up_176420-14970.jpg",
          alt: "student portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/optimistic-confident-carefree-chill-african-american-female_176420-31297.jpg",
          alt: "student portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blur-portrait-african-smiling-guy-with-his-hand-focus-relaxed-black-man-elegant-suit-sitting-bench-showing-thumb-up_197531-21913.jpg",
          alt: "student portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-woman-sitting-cafe-with-laptop-making-notes-smiling-camera-working-having_1258-189145.jpg",
          alt: "student portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-hispanic-university-student-using-laptop-homework-school-library_662251-1192.jpg",
          alt: "student portrait",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Risk Management",
        },
        {
          type: "text",
          text: "Technical Analysis",
        },
        {
          type: "text",
          text: "Live Trading",
        },
        {
          type: "text",
          text: "Currency Pairs",
        },
        {
          type: "text",
          text: "Portfolio Growth",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "10k+",
          description: "Successful Students",
        },
        {
          id: "2",
          value: "500+",
          description: "Strategy Modules",
        },
        {
          id: "3",
          value: "98%",
          description: "Satisfaction Rate",
        },
      ]}
      title="Proven Results"
      description="Our methodologies are backed by thousands of successful trades."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Advanced Charting",
          description: "Master technical analysis with precision tools.",
          icon: BarChart2,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/man-trading-browsing-online-stock-investments-night_169016-57990.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/startup-team-review-financial-reports-performance-metrics-laptop_482257-90887.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-investment-trading-this-deal-stock-exchange-people-working-office_146671-15034.jpg?_wi=2",
          imageAlt: "forex chart analysis",
        },
        {
          title: "Risk Management",
          description: "Protect your capital like the pros.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/gold-bitcoin-padlock_93675-128376.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/piggy-with-coin-money-savings-concept-pink-background-3d-rendering_56104-1444.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/mobile-app-analytics-dashboard_23-2151957122.jpg",
          imageAlt: "forex chart analysis",
        },
        {
          title: "Mobile Trading",
          description: "Trade on the go with real-time alerts.",
          icon: Smartphone,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-cozy-office_23-2149739353.jpg?_wi=1",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-financial-neon-bull_23-2151691910.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/middle-eastern-businessman-does-daily-tasks-corporate-job_482257-116713.jpg?_wi=1",
          imageAlt: "forex chart analysis",
        },
      ]}
      title="Comprehensive Curriculum"
      description="Everything you need to navigate currency markets with confidence."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      team={[
        {
          id: "1",
          name: "David Wells",
          role: "Head Mentor",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-cozy-office_23-2149739353.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Anna Chen",
          role: "Market Analyst",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-eastern-businessman-does-daily-tasks-corporate-job_482257-116713.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Robert Stone",
          role: "Risk Specialist",
          imageSrc: "http://img.b2bpic.net/free-photo/conceptual-image-showcasing-businessman-digital-environment_482257-127120.jpg",
        },
      ]}
      title="Learn from Experts"
      description="Our mentors have decades of combined trading experience."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          role: "Trader",
          testimonial: "The best course available.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-nice-friendlylooking-hispanic-male-student-yellow-tshirt-grinning-delighted-l_1258-109369.jpg",
        },
        {
          id: "2",
          name: "Sarah K.",
          role: "Investor",
          testimonial: "Absolutely life-changing strategies.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-satisfied-bearded-guy-white-shirt-showing-thumbs-up-approval-like-agree-positive-answer_1258-26715.jpg",
        },
        {
          id: "3",
          name: "John M.",
          role: "Day Trader",
          testimonial: "Clear, concise, professional.",
          imageSrc: "http://img.b2bpic.net/free-photo/very-good-smiling-satisfied-woman-showing-thumbs-up-near-white-teeth-smile-give-approval-recommend-smth-excellent-standing-white_176420-40928.jpg",
        },
        {
          id: "4",
          name: "Emily P.",
          role: "Financier",
          testimonial: "I've doubled my profit ratio.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-overjoyed-woman-rejoicing-her-success_74855-3513.jpg",
        },
        {
          id: "5",
          name: "Mark D.",
          role: "Student",
          testimonial: "Easy to follow and execute.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-satisfied-bearded-guy-white-shirt-showing-thumbs-up-approval-like-agree-positiv_1258-113975.jpg",
        },
      ]}
      title="Student Success Stories"
      description="See why traders choose us for their professional development."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$99",
          subtitle: "Perfect for beginners",
          features: [
            "Access to modules",
            "Weekly webinars",
          ],
          buttons: [
            {
              text: "Get Started",
            },
          ],
        },
        {
          id: "pro",
          badge: "Best Value",
          price: "$299",
          subtitle: "For serious traders",
          features: [
            "All basic features",
            "Mentorship sessions",
            "Live support",
          ],
          buttons: [
            {
              text: "Get Started",
            },
          ],
        },
      ]}
      title="Simple Pricing"
      description="Pick the tier that fits your trading goals."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Is this for beginners?",
          content: "Yes, absolutely. We start from the basics.",
        },
        {
          id: "2",
          title: "What tools do I need?",
          content: "A stable internet connection and a laptop.",
        },
        {
          id: "3",
          title: "Can I trade on weekends?",
          content: "Forex markets are closed on weekends.",
        },
      ]}
      title="Common Questions"
      description="Need more information? We are here to help."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Start Your 30-Minute Journey"
      description="Leave your email to get immediate access to our introductory lesson."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-smartphone-notebook-with-pencil-glass-water-pots-with-flowers-workplace_613910-4447.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="ForexMastery"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Terms",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
