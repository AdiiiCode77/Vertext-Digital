import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CurvyHighlight from "@/components/common/curvyHighlights";

export const metadata: Metadata = {
  title: "FAQs | Vertex Digital",
  description: "Frequently asked questions about Vertex Digital's services, process, timelines, and support.",
  alternates: { canonical: "/faqs" },
  openGraph: {
    title: "FAQs | Vertex Digital",
    description: "Frequently asked questions about Vertex Digital's services, process, timelines, and support.",
    url: "/faqs",
  },
};

export default function FAQsPage() {
  return (
    <div className="">
      <Navbar />
      <main className="pt-24 md:pt-28 pb-3">
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-3xl">
            <h1 className="text-xl sm:text-4xl md:text-5xl font-bold text-center mb-6"> <CurvyHighlight>Frequently Asked</CurvyHighlight> Questions</h1>
            <p className="text-center text-muted-foreground mb-10">
              Quick answers to common questions about our services, process, and collaboration.
            </p>

            <div className="rounded-xl">
              <Accordion type="single" collapsible className="divide-y">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What services do you offer?</AccordionTrigger>
                  <AccordionContent>
                    We specialize in web and mobile development, UI/UX design, AI integrations, and cloud infrastructure. We tailor solutions to your business goals.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>How long does a typical project take?</AccordionTrigger>
                  <AccordionContent>
                    Timelines vary by scope. Most MVPs take 4–10 weeks, while full-scale products can take several months. We provide a detailed timeline after discovery.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>What is your development process?</AccordionTrigger>
                  <AccordionContent>
                    We follow a clear process: discovery, design, implementation, testing, and launch, with weekly updates and transparent milestones throughout.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Do you offer post-launch support?</AccordionTrigger>
                  <AccordionContent>
                    Yes. We offer maintenance plans, monitoring, and iterative improvements based on real user feedback and analytics.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger>How do we get started?</AccordionTrigger>
                  <AccordionContent>
                    Reach out via the contact form. We’ll schedule a free consultation, define goals, and propose a tailored plan with scope, timeline, and pricing.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
      </main>
      {/* FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What services do you offer?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'We specialize in web and mobile development, UI/UX design, AI integrations, and cloud infrastructure. We tailor solutions to your business goals.'
                }
              },
              {
                '@type': 'Question',
                name: 'How long does a typical project take?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Timelines vary by scope. Most MVPs take 4–10 weeks, while full-scale products can take several months. We provide a detailed timeline after discovery.'
                }
              },
              {
                '@type': 'Question',
                name: 'What is your development process?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'We follow a clear process: discovery, design, implementation, testing, and launch, with weekly updates and transparent milestones throughout.'
                }
              },
              {
                '@type': 'Question',
                name: 'Do you offer post-launch support?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. We offer maintenance plans, monitoring, and iterative improvements based on real user feedback and analytics.'
                }
              },
              {
                '@type': 'Question',
                name: 'How do we get started?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Reach out via the contact form. We’ll schedule a free consultation, define goals, and propose a tailored plan with scope, timeline, and pricing.'
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}


