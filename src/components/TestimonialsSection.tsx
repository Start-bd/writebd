import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rafiq Ahmed",
    role: "Content Creator",
    location: "Dhaka",
    avatar: "RA",
    content: "WriteBD has transformed how I work. What used to take me 4 hours now takes 30 minutes. The Bangla quality is exceptional - it actually understands our language nuances!",
    rating: 5
  },
  {
    name: "Fatima Khan",
    role: "Digital Marketer",
    location: "Chittagong",
    avatar: "FK",
    content: "As a digital marketing agency owner, we needed a tool that could handle both Bangla and English content. WriteBD is perfect. Our content output increased 5x since we started using it.",
    rating: 5
  },
  {
    name: "Kamal Hossain",
    role: "University Student",
    location: "Rajshahi",
    avatar: "KH",
    content: "The Assignment Helper saved my semester! I use it for essay drafts and research summaries. The AI understands academic writing perfectly. Highly recommend for students.",
    rating: 5
  },
  {
    name: "Nasreen Akter",
    role: "Freelance Writer",
    location: "Sylhet",
    avatar: "NA",
    content: "I was skeptical at first, but WriteBD actually helped me earn more. I can now take on more clients because I write faster. Best investment I've made for my freelance career.",
    rating: 5
  },
  {
    name: "Arif Rahman",
    role: "E-commerce Owner",
    location: "Khulna",
    avatar: "AR",
    content: "Product descriptions, Facebook ads, email campaigns - WriteBD does it all. My conversion rates improved 40% after using AI-generated copy. The local payment options are a huge plus!",
    rating: 5
  },
  {
    name: "Sumon Das",
    role: "Blogger",
    location: "Mymensingh",
    avatar: "SD",
    content: "Finally, an AI tool built for Bangladesh! The SEO features help my blog posts rank on Google. I've seen 3x increase in organic traffic since switching to WriteBD.",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Is WriteBD Trusted by <span className="gradient-text">Real Creators?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Yes — over 50,000 students, freelancers, and businesses across Bangladesh use WriteBD weekly. Here is what they say about writing faster in Bangla and English.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
              itemScope
              itemType="https://schema.org/Review"
            >
              <meta itemProp="itemReviewed" content="WriteBD" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4" itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                <meta itemProp="ratingValue" content={testimonial.rating.toString()} />
                <meta itemProp="bestRating" content="5" />
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6" itemProp="reviewBody">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3" itemProp="author" itemScope itemType="https://schema.org/Person">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium text-sm" itemProp="name">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
