"use client"

import { useState, useEffect } from "react"
import {
  ChevronDown,
  ChevronRight,
  Copy,
  Facebook,
  Heart,
  Instagram,
  Link2,
  Moon,
  Share2,
  Star,
  Sun,
  Twitter,
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"

// Blog data structure
const blogData = [
  {
    id: "zodiac-signs",
    title: "Understanding Your Zodiac Sign",
    category: "Zodiac Signs",
    excerpt:
      "Your zodiac sign, determined by your birth date, is one of the twelve segments of the celestial belt that extends approximately 8° north or south of the ecliptic...",
    content: `
      <h2 class="text-2xl font-bold text-amber-800 mt-6 mb-4">What Are Zodiac Signs?</h2>
      <p>
        Your zodiac sign, determined by your birth date, is one of the twelve segments of the celestial belt
        that extends approximately 8° north or south of the ecliptic, the apparent path of the Sun across the
        celestial sphere over the course of the year.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">The Twelve Zodiac Signs</h3>
      <p class="mt-4">
        The twelve signs are Aries (March 21-April 19), Taurus (April 20-May 20), Gemini (May 21-June 20),
        Cancer (June 21-July 22), Leo (July 23-August 22), Virgo (August 23-September 22), Libra (September
        23-October 22), Scorpio (October 23-November 21), Sagittarius (November 22-December 21), Capricorn
        (December 22-January 19), Aquarius (January 20-February 18), and Pisces (February 19-March 20).
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Understanding Your Sign</h3>
      <p class="mt-4">
        Each sign has its own set of characteristics, strengths, weaknesses, and compatibility with other
        signs. Understanding your zodiac sign can provide insights into your personality traits, preferences,
        and potential life paths. While not scientifically proven, many find value in the self-reflection that
        astrology encourages.
      </p>
      
      <h4 class="text-lg font-bold text-amber-600 mt-5 mb-3">Frequently Asked Questions</h4>
      <ul class="list-disc pl-6 space-y-2 mt-3">
        <li><strong>What if I was born on the cusp?</strong> If you were born on the cusp (the transition between two signs), you may exhibit traits from both signs. For a more accurate reading, check your exact birth time and consult a professional astrologer.</li>
        <li><strong>Are zodiac signs scientific?</strong> Astrology is not considered a science by the modern scientific community. However, many people find value in it as a tool for self-reflection and understanding.</li>
        <li><strong>How do zodiac signs affect compatibility?</strong> Traditional astrology suggests that certain signs are more compatible than others. Fire signs (Aries, Leo, Sagittarius) often match well with other fire or air signs, while water signs (Cancer, Scorpio, Pisces) may connect better with other water or earth signs.</li>
        <li><strong>Can my zodiac sign change?</strong> Your zodiac sign is determined by the position of the sun at your birth and does not change throughout your life.</li>
      </ul>
    `,
    image: "/placeholder.svg?height=200&width=400",
    relatedIds: ["planetary-movements", "birth-charts", "moon-phases"],
  },
  {
    id: "planetary-movements",
    title: "How Planetary Movements Affect Us",
    category: "Planetary Movements",
    excerpt:
      "In astrology, the movements of planets through different zodiac signs and houses are believed to influence human behavior and events on Earth...",
    content: `
      <h2 class="text-2xl font-bold text-amber-800 mt-6 mb-4">Planetary Influences in Astrology</h2>
      <p>
        In astrology, the movements of planets through different zodiac signs and houses are believed to
        influence human behavior and events on Earth. Each planet represents different aspects of life and
        personality.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">The Inner Planets</h3>
      <p class="mt-4">
        Mercury, for example, governs communication and intellect. When Mercury goes retrograde (appears to
        move backward), many astrologers suggest that communication, technology, and travel may face
        disruptions. Venus influences love and relationships, while Mars represents energy, action, and
        desire.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">The Outer Planets</h3>
      <p class="mt-4">
        Jupiter and Saturn are considered social planets, affecting broader life themes over longer periods.
        Jupiter represents expansion, growth, and abundance, while Saturn represents limitations, discipline,
        and responsibility. The outer planets—Uranus, Neptune, and Pluto—move slowly and are associated with
        generational changes and transformative experiences.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Practical Applications</h3>
      <p class="mt-4">
        Understanding planetary movements can help you navigate life's challenges and opportunities with
        greater awareness. Many astrologers create transit charts to track how current planetary positions
        interact with your birth chart, potentially revealing important timing for major life decisions.
      </p>
      
      <h4 class="text-lg font-bold text-amber-600 mt-5 mb-3">Frequently Asked Questions</h4>
      <ul class="list-disc pl-6 space-y-2 mt-3">
        <li><strong>What is Mercury retrograde?</strong> Mercury retrograde is an optical illusion where Mercury appears to move backward in its orbit. In astrology, this period is associated with communication issues, technology problems, and travel delays.</li>
        <li><strong>How long do planetary transits last?</strong> It depends on the planet. Mercury, Venus, and Mars move relatively quickly, with transits lasting days to weeks. Jupiter and Saturn transits can last months, while the outer planets can influence for years.</li>
        <li><strong>Which planet has the strongest influence?</strong> In traditional astrology, the Sun and Moon (considered "luminaries" rather than planets) have the strongest influence, followed by the ruling planet of your ascendant sign.</li>
        <li><strong>Can planetary movements predict specific events?</strong> Most modern astrologers view planetary movements as indicating tendencies and energies rather than predicting specific events. They suggest these energies can be worked with consciously.</li>
      </ul>
    `,
    image: "/placeholder.svg?height=200&width=400",
    relatedIds: ["zodiac-signs", "astrology-history", "birth-charts"],
  },
  {
    id: "moon-phases",
    title: "The Influence of Moon Phases",
    category: "Moon Phases",
    excerpt:
      "The Moon completes its cycle around the Earth approximately every 29.5 days, moving through eight distinct phases...",
    content: `
      <h2 class="text-2xl font-bold text-amber-800 mt-6 mb-4">The Lunar Cycle</h2>
      <p>
        The Moon completes its cycle around the Earth approximately every 29.5 days, moving through eight
        distinct phases. In astrology, these phases are believed to influence our emotions, intuition, and
        subconscious patterns.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Key Moon Phases</h3>
      <p class="mt-4">
        The New Moon represents beginnings and is an ideal time for setting intentions and starting new
        projects. As the Moon waxes (grows fuller), energy builds, making it a good time for taking action and
        development. The Full Moon represents culmination, revelation, and heightened emotions—a time when
        things come to light or reach completion. During the waning phase (growing smaller), energy decreases,
        making it suitable for reflection, release, and letting go.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">The Moon in Zodiac Signs</h3>
      <p class="mt-4">
        Beyond the phases, the Moon's position in different zodiac signs also influences its effects. A Full
        Moon in emotional Cancer, for instance, might intensify feelings and domestic concerns, while a Full
        Moon in analytical Virgo might bring clarity to practical matters.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Living by Lunar Rhythms</h3>
      <p class="mt-4">
        Many people find value in aligning their activities with lunar cycles, such as planning important
        beginnings during New Moons and completing projects or releasing habits during Full Moons. Tracking
        the Moon's phases can provide a natural rhythm to your life and decision-making processes.
      </p>
      
      <h4 class="text-lg font-bold text-amber-600 mt-5 mb-3">Frequently Asked Questions</h4>
      <ul class="list-disc pl-6 space-y-2 mt-3">
        <li><strong>How do moon phases affect emotions?</strong> Many people report feeling more emotionally sensitive during Full Moons and more introspective during New Moons. The waxing phase often brings increasing energy, while the waning phase can bring a sense of release.</li>
        <li><strong>What is a Blue Moon?</strong> A Blue Moon traditionally refers to the second Full Moon in a calendar month, which happens approximately every 2.5 years.</li>
        <li><strong>Are some moon phases better for certain activities?</strong> According to lunar gardening traditions, the waxing moon is better for planting above-ground crops, while the waning moon is better for root vegetables. Similarly, many people find the New Moon ideal for starting projects and the Full Moon perfect for completion.</li>
        <li><strong>How can I track moon phases?</strong> Many calendar apps and websites track moon phases. You can also use dedicated moon phase apps or a traditional almanac.</li>
      </ul>
    `,
    image: "/placeholder.svg?height=200&width=400",
    relatedIds: ["zodiac-signs", "planetary-movements", "astrology-history"],
  },
  {
    id: "birth-charts",
    title: "Decoding Your Birth Chart",
    category: "Birth Charts",
    excerpt: "Your birth chart, also called a natal chart, is a map of the sky at the exact moment you were born...",
    content: `
      <h2 class="text-2xl font-bold text-amber-800 mt-6 mb-4">What Is a Birth Chart?</h2>
      <p>
        Your birth chart, also called a natal chart, is a map of the sky at the exact moment you were born. It
        shows the positions of the Sun, Moon, planets, and other celestial points in relation to the zodiac
        signs and houses.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Beyond Your Sun Sign</h3>
      <p class="mt-4">
        While many people know their Sun sign (determined by the Sun's position at birth), a complete birth
        chart reveals much more. Your Moon sign reflects your emotional nature and instinctive reactions. Your
        Ascendant or Rising sign represents how others perceive you and your approach to the world.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Planets and Houses</h3>
      <p class="mt-4">
        The positions of Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto in your chart
        influence different aspects of your personality and life experiences. Additionally, these planets fall
        into twelve houses, each representing different areas of life such as career, relationships, and
        spirituality.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Aspects and Relationships</h3>
      <p class="mt-4">
        Aspects, or angles between planets, indicate how different parts of your personality interact.
        Harmonious aspects (like trines and sextiles) suggest ease and flow, while challenging aspects (like
        squares and oppositions) may indicate tension or growth opportunities.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Professional Interpretation</h3>
      <p class="mt-4">
        A professional astrologer can provide a detailed interpretation of your birth chart, offering insights
        into your strengths, challenges, and potential life paths. Many find that understanding their birth
        chart provides validation for innate tendencies and guidance for personal development.
      </p>
      
      <h4 class="text-lg font-bold text-amber-600 mt-5 mb-3">Frequently Asked Questions</h4>
      <ul class="list-disc pl-6 space-y-2 mt-3">
        <li><strong>What information do I need for a birth chart?</strong> For an accurate birth chart, you need your date of birth, exact time of birth, and location of birth (city/town).</li>
        <li><strong>What if I don't know my birth time?</strong> Without an exact birth time, your chart will be less precise, particularly regarding your Ascendant and house placements. Some astrologers can perform a chart rectification to estimate your birth time based on life events.</li>
        <li><strong>How often should I consult my birth chart?</strong> Your birth chart remains the same throughout your life, but transits (current planetary positions) interact with your chart differently over time. Many people find value in seasonal or annual reviews.</li>
        <li><strong>Can twins have different birth charts?</strong> Yes, even a few minutes' difference in birth time can change certain aspects of the chart, particularly the Ascendant, which changes approximately every two hours.</li>
      </ul>
    `,
    image: "/placeholder.svg?height=200&width=400",
    relatedIds: ["zodiac-signs", "planetary-movements", "moon-phases"],
  },
  {
    id: "astrology-history",
    title: "The Ancient Origins of Astrology",
    category: "Astrology History",
    excerpt:
      "Astrology has roots that stretch back thousands of years, with evidence of celestial observation and interpretation found in many ancient civilizations...",
    content: `
      <h2 class="text-2xl font-bold text-amber-800 mt-6 mb-4">The Historical Development of Astrology</h2>
      <p>
        Astrology has roots that stretch back thousands of years, with evidence of celestial observation and
        interpretation found in many ancient civilizations. The Babylonians are credited with developing the
        first organized system of astrology around 2,400 BCE, creating the zodiac wheel that divided the sky
        into twelve equal parts.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Ancient Civilizations</h3>
      <p class="mt-4">
        The ancient Egyptians further refined astrological concepts, connecting celestial movements to their
        deities and developing early forms of horoscopic astrology. Greek astronomers and philosophers,
        including Ptolemy who wrote the influential text "Tetrabiblos" in the 2nd century CE, systematized
        astrology and integrated it with their understanding of the cosmos.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Medieval and Renaissance Periods</h3>
      <p class="mt-4">
        During the Islamic Golden Age (8th to 14th centuries), scholars preserved and expanded upon Greek
        astrological texts, making significant contributions to mathematical astrology. In medieval Europe,
        astrology was considered a legitimate academic discipline, taught in universities alongside astronomy,
        medicine, and philosophy.
      </p>
      <p class="mt-4">
        The Renaissance saw a revival of interest in astrology among intellectuals and royalty. Famous
        astronomers like Johannes Kepler and Galileo Galilei practiced astrology alongside their scientific
        work. However, with the Scientific Revolution and the Enlightenment, astrology gradually lost its
        academic standing.
      </p>
      
      <h3 class="text-xl font-bold text-amber-700 mt-5 mb-3">Modern Revival</h3>
      <p class="mt-4">
        In the 20th century, psychologist Carl Jung's work on archetypes and the collective unconscious helped
        revitalize psychological astrology. Today, while scientifically controversial, astrology continues to
        be practiced worldwide as a tool for self-understanding, timing, and exploring the connection between
        cosmic patterns and human experience.
      </p>
      
      <h4 class="text-lg font-bold text-amber-600 mt-5 mb-3">Frequently Asked Questions</h4>
      <ul class="list-disc pl-6 space-y-2 mt-3">
        <li><strong>When did astrology and astronomy separate?</strong> Astrology and astronomy began to diverge during the Scientific Revolution (16th-17th centuries), though the complete separation didn't occur until the 18th century.</li>
        <li><strong>Did different cultures develop astrology independently?</strong> Yes, many cultures developed their own astrological systems, including Chinese, Mayan, and Vedic (Indian) astrology, each with unique features reflecting their cultural worldviews.</li>
        <li><strong>Was astrology always considered a spiritual practice?</strong> Not always. In many ancient cultures, astrology was considered a practical science used for agricultural timing, medical diagnosis, and political decision-making.</li>
        <li><strong>How has modern technology changed astrology?</strong> Computer programs have made precise calculations more accessible, allowing for more complex chart analysis. The internet has also democratized astrological knowledge, making it available to a wider audience.</li>
      </ul>
    `,
    image: "/placeholder.svg?height=200&width=400",
    relatedIds: ["zodiac-signs", "planetary-movements", "moon-phases"],
  },
]

// Featured articles for the main page (first 4)
const featuredArticles = blogData.slice(0, 4)

// Related Article Card Component
interface Article {
  id: string
  title: string
  category: string
  excerpt: string
  content: string
  image: string
  relatedIds: string[]
}

const RelatedArticleCard = ({ article, onClick }: { article: Article; onClick: () => void }) => {
  return (
    <Card
      className="overflow-hidden transition-all hover:shadow-md cursor-pointer border-l-4 border-amber-500"
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="relative h-32 w-full">
          <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-500 to-transparent opacity-60"></div>
          <div className="absolute bottom-0 p-3">
            <p className="text-xs font-medium text-white">{article.category}</p>
            <h3 className="text-sm font-bold text-white">{article.title}</h3>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Article Card Component for Main Page
const ArticleCard = ({ article, onClick }: { article: Article; onClick: () => void }) => {
  const [likes, setLikes] = useState(0)
  const [hasLiked, setHasLiked] = useState(false)

  const handleLike = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (hasLiked) {
      setLikes(likes - 1)
      setHasLiked(false)
    } else {
      setLikes(likes + 1)
      setHasLiked(true)
    }
  }

  return (
    <Card
      className="overflow-hidden transition-all hover:shadow-lg cursor-pointer h-full flex flex-col border-t-4 border-amber-500"
      onClick={onClick}
    >
      <div className="relative h-48 w-full">
        <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-500 to-transparent opacity-40"></div>
        <div className="absolute top-2 left-2">
          <div className="inline-flex items-center rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-medium text-white">
            {article.category}
          </div>
        </div>
      </div>
      <CardContent className="flex flex-col flex-grow p-4">
        <h3 className="mb-2 text-xl font-bold text-amber-700">{article.title}</h3>
        <p className="mb-4 text-sm text-gray-600 line-clamp-3">{article.excerpt}</p>
        <div className="mt-auto flex items-center justify-between">
          <Button
            variant="ghost"
            className="text-sm text-amber-600 hover:bg-amber-50 hover:text-amber-700 p-0"
            onClick={(e) => {
              e.stopPropagation()
              onClick()
            }}
          >
            Read More <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1 rounded-full ${
              hasLiked ? "text-red-500 hover:text-red-600" : "text-amber-600 hover:text-amber-700"
            } hover:bg-amber-50 p-1`}
            onClick={handleLike}
          >
            <Heart className={`h-4 w-4 ${hasLiked ? "fill-current" : ""}`} />
            <span>{likes}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Enhanced Share Dialog Component
const ShareDialog = ({ postId, postTitle }: { postId: string; postTitle: string }) => {
  const url =
    typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}#${postId}` : `#${postId}`

  const shareOptions = [
    {
      name: "Twitter",
      icon: <Twitter className="h-5 w-5" />,
      action: () => {
        const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`Check out this article: ${postTitle}`)}`
        window.open(shareUrl, "_blank", "width=600,height=400")
      },
    },
    {
      name: "Facebook",
      icon: <Facebook className="h-5 w-5" />,
      action: () => {
        const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        window.open(shareUrl, "_blank", "width=600,height=400")
      },
    },
    {
      name: "Instagram",
      icon: <Instagram className="h-5 w-5" />,
      action: () => {
        toast({
          title: "Instagram Sharing",
          description: "Save the image and share it on Instagram with this link in your bio.",
        })
      },
    },
    {
      name: "Copy Link",
      icon: <Link2 className="h-5 w-5" />,
      action: () => {
        navigator.clipboard
          .writeText(url)
          .then(() => {
            toast({
              title: "Link Copied!",
              description: "Article link has been copied to clipboard.",
            })
          })
          .catch(() => {
            // Fallback for clipboard API failure
            const tempInput = document.createElement("input")
            tempInput.value = url
            document.body.appendChild(tempInput)
            tempInput.select()
            document.execCommand("copy")
            document.body.removeChild(tempInput)

            toast({
              title: "Link Copied!",
              description: "Article link has been copied to clipboard.",
            })
          })
      },
    },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full text-amber-600 hover:bg-amber-50 hover:text-amber-700"
        >
          <Share2 className="h-4 w-4" />
          <span className="sr-only">Share</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-amber-700">Share this article</DialogTitle>
          <DialogDescription>Choose how you'd like to share "{postTitle}"</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
          {shareOptions.map((option) => (
            <Button
              key={option.name}
              variant="outline"
              className="flex items-center justify-start gap-2 h-auto py-3 hover:bg-amber-50 hover:text-amber-700"
              onClick={() => {
                option.action()
              }}
            >
              {option.icon}
              <span>{option.name}</span>
            </Button>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <div className="grid flex-1 gap-2">
            <label htmlFor="link" className="sr-only">
              Link
            </label>
            <input
              id="link"
              defaultValue={url}
              readOnly
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <Button
            type="submit"
            size="sm"
            className="px-3 bg-amber-500 hover:bg-amber-600"
            onClick={() => {
              navigator.clipboard
                .writeText(url)
                .then(() => {
                  toast({
                    title: "Link Copied!",
                    description: "Article link has been copied to clipboard.",
                  })
                })
                .catch(() => {
                  // Fallback
                  const linkInput = document.getElementById("link")
                  if (linkInput) {
                    (linkInput as HTMLInputElement).select()
                  }
                  document.execCommand("copy")

                  toast({
                    title: "Link Copied!",
                    description: "Article link has been copied to clipboard.",
                  })
                })
            }}
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
        <DialogClose asChild>
          <Button type="button" variant="secondary" className="mt-2">
            Close
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

// Blog Post Component for Detailed View
interface BlogPostProps {
  post: Article;
  expandedPosts: string[];
  toggleExpand: (postId: string) => void;
  allPosts: Article[];
  setActiveTab: React.Dispatch<React.SetStateAction<string | undefined>>;
  setExpandedPosts: React.Dispatch<React.SetStateAction<string[]>>;
}

const BlogPost = ({ post, expandedPosts, toggleExpand, allPosts, setActiveTab, setExpandedPosts }: BlogPostProps) => {
  const isExpanded = expandedPosts.includes(post.id)
  const relatedArticles = post.relatedIds
    .map((id) => allPosts.find((p) => p.id === id))
    .filter((article): article is Article => article !== undefined)
  const [likes, setLikes] = useState(0)
  const [hasLiked, setHasLiked] = useState(false)

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1)
      setHasLiked(false)
    } else {
      setLikes(likes + 1)
      setHasLiked(true)
    }
  }

  const handleRelatedArticleClick = (articleId: string) => {
    // Set the active tab to the related article's tab
    setActiveTab(articleId)

    // Expand the related article
    if (!expandedPosts.includes(articleId)) {
      setExpandedPosts((prev) => [...prev, articleId])
    }

    // Scroll to the article after a short delay to allow tab change
    setTimeout(() => {
      const element = document.getElementById(articleId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  return (
    <article id={post.id} className="rounded-lg bg-white p-4 shadow-md md:p-6 border-l-4 border-amber-500">
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <Image
          src={post.image || "/placeholder.svg"}
          alt={post.title}
          width={800}
          height={400}
          className="h-48 w-full object-cover md:h-64"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-500 to-transparent opacity-60"></div>
        <div className="absolute bottom-0 p-4">
          <div className="mb-1 inline-flex items-center rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-medium text-white">
            {post.category}
          </div>
          <h2 className="text-xl font-bold text-white md:text-2xl lg:text-3xl">{post.title}</h2>
        </div>
      </div>

      <div className="prose max-w-none text-gray-700">
        {isExpanded ? <div dangerouslySetInnerHTML={{ __html: post.content }} /> : <p>{post.excerpt}</p>}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <Button
          variant="ghost"
          className="flex items-center text-amber-600 hover:bg-amber-50 hover:text-amber-700"
          onClick={() => toggleExpand(post.id)}
        >
          {isExpanded ? "Show Less" : "Read More"}
          {isExpanded ? <ChevronDown className="ml-1 h-4 w-4" /> : <ChevronRight className="ml-1 h-4 w-4" />}
        </Button>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1 rounded-full ${
              hasLiked ? "text-red-500 hover:text-red-600" : "text-amber-600 hover:text-amber-700"
            }`}
            onClick={handleLike}
          >
            <Heart className={`h-4 w-4 ${hasLiked ? "fill-current" : ""}`} />
            <span>{likes}</span>
          </Button>

          <ShareDialog postId={post.id} postTitle={post.title} />
        </div>
      </div>

      {isExpanded && (
        <div className="mt-8">
          <h3 className="mb-4 flex items-center text-lg font-semibold text-amber-700">
            <Star className="mr-2 h-5 w-5" /> Related Articles
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {relatedArticles.map((article) => (
              <div key={article.id} onClick={() => handleRelatedArticleClick(article.id)}>
                <RelatedArticleCard article={article} onClick={() => handleRelatedArticleClick(article.id)} />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export default function BlogPage() {
  const [expandedPosts, setExpandedPosts] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<string | undefined>(undefined)
  const [showDetailView, setShowDetailView] = useState(false)

  const toggleExpand = (postId: string) => {
    setExpandedPosts((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]))
  }

  const handleArticleClick = (articleId: string) => {
    setActiveTab(articleId)
    setShowDetailView(true)

    // Update URL hash without page reload
    window.history.pushState(null, "", `#${articleId}`)

    // Expand the article if it's not already expanded
    if (!expandedPosts.includes(articleId)) {
      setExpandedPosts((prev) => [...prev, articleId])
    }
  }

  const handleBackToMain = () => {
    setShowDetailView(false)
    setActiveTab(undefined)
    // Remove hash from URL
    window.history.pushState(null, "", window.location.pathname)
  }

  // Handle URL hash changes to open the correct article
  useEffect(() => {
    // Check for hash in URL on initial load
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "")
      if (hash && blogData.some((post) => post.id === hash)) {
        // Set the active tab to match the hash
        setActiveTab(hash)
        setShowDetailView(true)

        // Expand the post if it's not already expanded
        if (!expandedPosts.includes(hash)) {
          setExpandedPosts((prev) => [...prev, hash])
        }

        // Scroll to the element
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            element.scrollIntoView({ behavior: "smooth" })
          }
        }, 100)
      }
    }

    // Handle hash on initial page load
    handleHashChange()

    // Add event listener for hash changes
    window.addEventListener("hashchange", handleHashChange)

    // Clean up
    return () => {
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [expandedPosts]) // Include expandedPosts in dependencies

  return (
    <div className="min-h-screen bg-amber-50">
      <main className="container mx-auto px-4 py-6 md:py-8">
        {/* Blog Title with Decorative Elements */}
        <div className="mb-6 md:mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="relative">
              <div className="absolute -left-10 -top-6 hidden sm:block">
                <Sun className="h-8 w-8 text-amber-400" />
              </div>
              <div className="absolute -right-10 -top-4 hidden sm:block">
                <Moon className="h-6 w-6 text-amber-600" />
              </div>
              <div className="absolute -bottom-2 -left-8 hidden sm:block">
                <Star className="h-5 w-5 text-amber-500" />
              </div>
              <div className="absolute -bottom-4 -right-6 hidden sm:block">
                <Star className="h-4 w-4 text-amber-300" />
              </div>
              <h1 className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-bold text-amber-600">
                Astrology Insights
              </h1>
            </div>
          </div>
          <p className="mt-2 text-amber-700">Exploring the cosmic influences in our lives</p>
        </div>

        {/* Main Content */}
        {!showDetailView ? (
          <>
            {/* Featured Articles Grid */}
            <div className="mb-8">
              <h2 className="mb-4 md:mb-6 text-xl md:text-2xl font-bold text-amber-700 text-center">
                Featured Articles
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} onClick={() => handleArticleClick(article.id)} />
                ))}
              </div>
            </div>

            {/* View All Articles Button */}
            <div className="mb-8 md:mb-12 mt-6 md:mt-8 flex justify-center">
              <Button
                className="bg-amber-600 text-white hover:bg-amber-700 px-6 py-2 text-sm md:text-base"
                onClick={() => handleArticleClick("astrology-history")}
              >
                View All Articles
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Back Button */}
            <div className="mb-4 md:mb-6">
              <Button
                variant="outline"
                className="border-amber-500 bg-white text-amber-700 hover:bg-amber-100"
                onClick={handleBackToMain}
              >
                ← Back to Articles
              </Button>
            </div>

            {/* Detailed Article View */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="overflow-x-auto pb-2">
                <TabsList className="inline-flex w-auto bg-amber-100 p-1 rounded-md">
                  {blogData.map((post) => (
                    <TabsTrigger
                      key={post.id}
                      value={post.id}
                      className="whitespace-nowrap text-xs md:text-sm px-2 md:px-3 py-1 md:py-1.5 data-[state=active]:bg-amber-500 data-[state=active]:text-white rounded-sm"
                      onClick={() => {
                        // Update URL hash without page reload
                        window.history.pushState(null, "", `#${post.id}`)
                      }}
                    >
                      {post.category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Tab Content */}
              {blogData.map((post) => (
                <TabsContent key={post.id} value={post.id}>
                  <BlogPost
                    post={post}
                    expandedPosts={expandedPosts}
                    toggleExpand={toggleExpand}
                    allPosts={blogData}
                    setActiveTab={setActiveTab}
                    setExpandedPosts={setExpandedPosts}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </>
        )}
      </main>
      <Toaster />
    </div>
  )
}
