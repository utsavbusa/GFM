"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, User, ArrowLeft, Share2, BookmarkPlus } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "../../components/navigation"
import { useParams } from "next/navigation"

// This would typically come from a database or API
const getBlogPost = (id: string) => {
  const posts = [
    {
      id: 1,
      title: "Revolutionary Glass Filter Media Technology Transforms Water Treatment Industry",
      excerpt:
        "Our latest breakthrough in glass filter media technology is setting new standards for water treatment efficiency and environmental sustainability.",
      content: `
        <p>The water treatment industry is experiencing a revolutionary transformation with the introduction of advanced glass filter media technology. This breakthrough innovation is not just changing how we approach water filtration—it's redefining the entire landscape of sustainable water treatment solutions.</p>

        <h2>The Science Behind Glass Filter Media</h2>
        <p>Glass filter media represents a quantum leap forward in filtration technology. Unlike traditional sand filters, our certified glass media offers superior performance characteristics that deliver exceptional results across multiple parameters:</p>

        <ul>
          <li><strong>Enhanced Filtration Efficiency:</strong> Glass media can filter particles down to 5 microns, compared to 20-25 microns for sand</li>
          <li><strong>Extended Lifespan:</strong> Glass media lasts 3-5 times longer than traditional sand filters</li>
          <li><strong>Reduced Backwash Requirements:</strong> Up to 50% less water needed for backwashing</li>
          <li><strong>Chemical Resistance:</strong> Superior resistance to chemical degradation</li>
        </ul>

        <h2>Environmental Impact and Sustainability</h2>
        <p>The environmental benefits of glass filter media extend far beyond improved filtration performance. Our technology contributes to sustainability in several key ways:</p>

        <p>First, the reduced backwash requirements translate to significant water savings. A typical municipal water treatment facility can save millions of gallons of water annually by switching to glass media. This conservation effort is particularly crucial in water-stressed regions where every drop counts.</p>

        <p>Second, the extended lifespan of glass media reduces the frequency of media replacement, minimizing waste and reducing the carbon footprint associated with transportation and disposal of filter media.</p>

        <h2>Real-World Applications and Results</h2>
        <p>The practical applications of glass filter media technology span across various sectors, from municipal water treatment to industrial processes and swimming pool filtration. Recent case studies demonstrate remarkable improvements in water quality and operational efficiency.</p>

        <p>One notable example is the City of Springfield's water treatment facility, which reported a 40% reduction in energy consumption and a 60% improvement in water clarity after implementing our glass filter media system. The facility also achieved significant cost savings through reduced chemical usage and maintenance requirements.</p>

        <h2>The Future of Water Treatment</h2>
        <p>As we look toward the future, glass filter media technology represents just the beginning of a new era in water treatment. Ongoing research and development efforts are focused on further enhancing the performance characteristics of glass media while exploring new applications and integration possibilities with smart water treatment systems.</p>

        <p>The integration of IoT sensors and AI-driven monitoring systems with glass filter media creates opportunities for predictive maintenance, optimized performance, and real-time quality assurance. This convergence of advanced materials science and digital technology promises to deliver even greater efficiency and reliability in water treatment operations.</p>

        <h2>Conclusion</h2>
        <p>The transformation of the water treatment industry through glass filter media technology is not just a technological advancement—it's a commitment to environmental stewardship and sustainable resource management. As more facilities adopt this innovative solution, we move closer to a future where clean, safe water is accessible to all while minimizing our environmental impact.</p>
      `,
      author: "Dr. Sarah Johnson",
      date: "2024-01-15",
      readTime: "5 min read",
      category: "Technology",
      image: "/placeholder.svg?height=400&width=800",
      tags: ["Technology", "Innovation", "Sustainability", "Water Treatment"],
    },
    // Add more posts as needed
  ]

  return posts.find((post) => post.id === Number.parseInt(id)) || posts[0]
}

export default function BlogPost() {
  const params = useParams()
  const post = getBlogPost(params.id as string)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navigation />

      <article className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link href="/news">
              <Button variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to News
              </Button>
            </Link>
          </motion.div>

          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge className="mb-4 bg-green-100 text-green-700">{post.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-gray-800 leading-tight">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:text-blue-600">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="hover:bg-green-50 hover:text-green-600">
                <BookmarkPlus className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
            </div>
          </motion.div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="prose prose-lg max-w-none mb-12"
          >
            <div
              className="text-gray-700 leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="hover:bg-blue-100 hover:text-blue-700 cursor-pointer">
                  {tag}
                </Badge>
              ))}
            </div>
          </motion.div>

          {/* Related Articles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Related Articles</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {[1, 2].map((i) => (
                    <Link key={i} href={`/news/${i + 1}`}>
                      <div className="flex space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group">
                        <div className="relative w-20 h-20 flex-shrink-0">
                          <Image
                            src="/placeholder.svg?height=80&width=80"
                            alt="Related article"
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                            Related Article Title {i}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">Brief description of the related article...</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </article>
    </div>
  )
}
