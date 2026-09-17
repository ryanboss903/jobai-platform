import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const LESSON_GDC_1_CONTENT = `
<h2>Getting Started with Canva</h2>

<h3>Why Canva Changes Everything</h3>
<p>For years, professional design required expensive software like Adobe Photoshop or Illustrator, along with months of training to master them. That era is over. <strong>Canva</strong> is a free, browser-based design tool that has democratized graphic design for millions of people worldwide — and it is particularly powerful for African youth who want to create professional visual content without investing in costly software.</p>

<p>Canva was founded in 2012 by Melanie Perkins, an Australian entrepreneur who believed that design should be accessible to everyone, not just trained professionals. Today, Canva has over 170 million monthly active users across 190 countries. It offers a drag-and-drop interface that makes creating professional designs as easy as arranging blocks. You do not need to understand color theory, typography rules, or layout principles to create something that looks polished — though understanding these things will help you create even better work.</p>

<p>For African youth, Canva is especially valuable because it removes the financial barrier to entry for design work. Whether you want to create social media content for a small business, design marketing materials for a community event, build a portfolio to attract freelance clients, or simply express your creativity, Canva gives you the tools to do it professionally — all from your phone or laptop.</p>

<h3>Setting Up Your Canva Account</h3>
<p>Getting started with Canva takes less than five minutes:</p>

<ol>
<li><strong>Visit canva.com</strong> or download the Canva app from the Google Play Store or Apple App Store. The mobile app is fully functional and lets you design on the go.</li>
<li><strong>Sign up</strong> using your Google account, Facebook account, email address, or Apple ID. Using your email is recommended for professional use — it looks more credible when sharing designs with clients.</li>
<li><strong>Choose your account type:</strong> The free tier (Canva Free) is generous and sufficient for most personal and small business needs. It includes thousands of templates, millions of free photos and graphics, and basic editing tools. Canva Pro (paid) offers additional features like brand kits, background remover, and premium templates — but you can start without it.</li>
<li><strong>Complete your profile:</strong> Add your name and a profile photo. If you plan to use Canva for business, set up a "Team" even if it is just you — this unlocks additional features.</li>
<li><strong>Explore the dashboard:</strong> The home screen shows recent designs, template suggestions, and your projects. Take five minutes to click around and familiarize yourself with the layout before starting your first design.</li>
</ol>

<h3>Understanding the Canva Interface</h3>
<p>Once you are logged in, the Canva interface is divided into several key areas:</p>

<ul>
<li><strong>Home Dashboard:</strong> Your starting point. Shows recent designs, template suggestions, and quick-access buttons for common design types. The search bar at the top lets you find templates by type (Instagram post, logo, flyer) or by theme (wedding, business, education).</li>
<li><strong>Design Editor:</strong> When you create or open a design, this is where you work. The left sidebar contains templates, elements, text, uploads, and more. The top toolbar changes based on what element you have selected. The canvas in the center is your design area.</li>
<li><strong>Templates Panel:</strong> Browse or search thousands of pre-made templates organized by category. Each template is fully customizable — change colors, text, images, and layout to match your needs.</li>
<li><strong>Elements Panel:</strong> Access shapes, lines, graphics, photos, videos, audio, charts, grids, frames, and more. Many elements are free; others require Canva Pro.</li>
<li><strong>Text Panel:</strong> Add headings, subheadings, and body text. Browse font combinations or start with a blank text box. Canva offers hundreds of free fonts.</li>
<li><strong>Uploads Panel:</strong> Upload your own images, videos, and audio files. These are stored in your Canva account and can be used across all your designs.</li>
</ul>

<h3>Canva vs. Other Design Tools</h3>
<p>Understanding how Canva compares to other tools helps you choose the right one for each project:</p>

<ul>
<li><strong>Canva:</strong> Best for quick, template-based designs. Ideal for social media posts, simple marketing materials, presentations, and anyone without design experience. Free tier is generous.</li>
<li><strong>Figma:</strong> Best for UI/UX design and professional collaborative projects. Steeper learning curve but more powerful for complex designs. Free tier available.</li>
<li><strong>Adobe Express:</strong> Similar to Canva with Adobe's design ecosystem. Good for quick social media content but less template variety than Canva.</li>
<li><strong>Adobe Photoshop/Illustrator:</strong> Industry-standard professional tools. Much steeper learning curve and expensive subscription. Overkill for most non-designer needs.</li>
</ul>

<p>For most African youth starting out, <strong>Canva is the right choice</strong>. It is free, easy to learn, and produces professional results. As your skills grow, you can explore Figma for more complex projects.</p>

<h3>Creating Your First Design</h3>
<p>Let us walk through creating a simple Instagram post — the most common design need for young Africans:</p>

<ol>
<li><strong>Click "Create a design"</strong> in the top-right corner of the dashboard.</li>
<li><strong>Choose "Instagram Post"</strong> from the dropdown or search for it. This creates a square canvas (1080x1080 pixels) optimized for Instagram.</li>
<li><strong>Browse templates</strong> on the left sidebar. Choose one that matches the vibe you want — professional, playful, bold, minimalist. Click a template to apply it to your canvas.</li>
<li><strong>Customize the text:</strong> Click on any text element to edit it. Change the words, font, size, color, and alignment. Keep your message clear and concise.</li>
<li><strong>Change the background:</strong> Click on the background to change its color or image. Use the color picker to select a specific color, or browse the "Photos" tab for background images.</li>
<li><strong>Add elements:</strong> Browse the "Elements" tab to add shapes, icons, illustrations, or photos. Drag and drop them onto your canvas. Resize by dragging corners.</li>
<li><strong>Download your design:</strong> Click "Share" then "Download." Choose PNG for high quality or JPG for smaller file size. For social media, PNG is recommended.</li>
</ol>

<p>The entire process takes about 10 minutes for a simple design. As you become more comfortable, you will create designs even faster.</p>

<h3>Canva on Mobile</h3>
<p>The Canva mobile app is not a watered-down version — it is a fully functional design tool. You can create, edit, and download designs entirely from your phone. This is particularly important in Africa, where many young people primarily access the internet through smartphones.</p>

<p>Key mobile features include:</p>
<ul>
<li><strong>Design templates</strong> optimized for mobile screens</li>
<li><strong>Photo editing</strong> with filters, adjustments, and background removal</li>
<li><strong>Video editing</strong> for short-form content like Reels and TikToks</li>
<li><strong>Direct sharing</strong> to Instagram, Facebook, WhatsApp, and other platforms</li>
<li><strong>Camera integration</strong> to capture and edit photos directly in the app</li>
</ul>

<p>The mobile app is available on both Android and iOS. For most social media design tasks, the mobile app is all you need.</p>

<h3>Understanding Canva's Pricing</h3>
<p>Canva offers three tiers:</p>

<ul>
<li><strong>Canva Free:</strong> Thousands of templates, millions of free photos and graphics, basic editing tools, 5GB storage. This is sufficient for most personal and small business needs.</li>
<li><strong>Canva Pro:</strong> Approximately $12.99/month (or less with annual billing). Includes brand kits, premium templates, background remover, 100GB storage, and additional AI features. Worth it if you design regularly for business.</li>
<li><strong>Canva for Teams:</strong> Designed for teams with collaboration features, brand controls, and shared asset libraries. Starts at $14.99/month for up to 5 people.</li>
</ul>

<p>For beginners, <strong>start with the free tier</strong>. You can create professional-quality designs without spending anything. Upgrade to Pro only when you find yourself consistently needing premium features.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Canva is a free, browser-based design tool that makes professional design accessible to everyone.</li>
<li>The free tier is generous — thousands of templates, millions of free assets, and full editing capabilities.</li>
<li>The mobile app is fully functional — you can design professional content entirely from your phone.</li>
<li>Start with simple projects (social media posts) and gradually explore more complex design types.</li>
<li>Canva is the right starting point for most African youth — free, easy to learn, and produces professional results.</li>
<li>Upgrade to Pro only when you consistently need premium features — the free tier is sufficient for most needs.</li>
</ul>
`;

const LESSON_GDC_2_CONTENT = `
<h2>Templates &amp; Design Basics</h2>

<h3>Why Templates Are Your Best Friend</h3>
<p>Templates are pre-designed layouts created by professional designers. They give you a head start by handling the hard parts — composition, color harmony, typography pairing, and visual hierarchy — while you focus on your content. Using templates is not cheating; it is smart. Even professional designers use templates as starting points for their work.</p>

<p>The key to using templates effectively is <strong>customization</strong>. A template is a starting point, not a finished product. The difference between an amateur and a skilled Canva user is how they modify templates to create something unique. When you customize a template properly, no one will know it started as a template.</p>

<h3>How to Choose the Right Template</h3>
<p>With thousands of templates available, choosing the right one can feel overwhelming. Here is how to narrow your search:</p>

<ul>
<li><strong>Start with the platform:</strong> Choose a template sized for where it will be posted. Instagram posts are 1080x1080, Stories are 1080x1920, Facebook covers are 820x312, and so on. Canva automatically creates the right canvas size when you select the platform.</li>
<li><strong>Match the tone:</strong> Browse templates that match the mood you want — professional, playful, bold, elegant, minimalist. Look at the colors, fonts, and imagery to gauge the tone.</li>
<li><strong>Consider your content:</strong> Choose a template that has space for your specific content. If you have a lot of text, choose a template with clear text hierarchy. If you have strong images, choose a template with large image areas.</li>
<li><strong>Think about brand consistency:</strong> If you have brand colors and fonts, choose templates that can easily be adapted to your brand. Avoid templates with very distinctive styles that are hard to customize.</li>
</ul>

<h3>Customizing Templates Like a Pro</h3>
<p>Here is how to make a template truly yours:</p>

<ol>
<li><strong>Change the colors:</strong> Click on any colored element and use the color picker to change it. Use your brand colors if you have them, or create a harmonious palette. Canva suggests complementary colors — use these to maintain visual harmony.</li>
<li><strong>Replace the text:</strong> Click on text elements to edit them. Keep the text hierarchy — if the template has a large headline and small subtitle, maintain that relationship with your content. Do not make all text the same size.</li>
<li><strong>Swap the images:</strong> Click on image elements and drag new images onto them, or click "Replace" to swap images. Use high-quality images that relate to your content. Canva has millions of free stock photos in the "Photos" tab.</li>
<li><strong>Adjust the layout:</strong> Move elements around, resize them, or delete elements you do not need. The template is a suggestion — you are free to modify the layout to better suit your content.</li>
<li><strong>Add your own elements:</strong> Browse the "Elements" tab to add icons, shapes, illustrations, or additional images. These additions make the design uniquely yours.</li>
</ol>

<h3>Understanding Design Fundamentals in Canva</h3>
<p>Even without formal design training, understanding these basic principles will improve your Canva designs:</p>

<p><strong>Visual Hierarchy:</strong> The most important element should be the most prominent. In most designs, this means the headline is the largest text, followed by the subheading, then body text. Size, color, and placement all create hierarchy. When someone looks at your design, their eye should go to the most important element first.</p>

<p><strong>Alignment:</strong> Elements should be aligned to create order and structure. Canva provides gridlines and snap-to guides that help you align elements. Misaligned elements look sloppy and unprofessional. Always check that your text and images are properly aligned.</p>

<p><strong>Contrast:</strong> Different elements should stand out from each other. High contrast between text and background ensures readability. Use dark text on light backgrounds or light text on dark backgrounds. Avoid placing text over busy images without a contrasting overlay or text box.</p>

<p><strong>White Space:</strong> Also called negative space, this is the empty area around elements. Do not fill every inch of your design with content. White space gives your design room to breathe and makes it easier to read. A clean design with ample white space looks more professional than a cluttered one.</p>

<p><strong>Repetition:</strong> Consistent use of colors, fonts, and element styles creates unity across your design. If you use a particular shade of blue for your headline, use it for accents throughout the design. This creates visual harmony and makes the design feel cohesive.</p>

<h3>Color Basics for Non-Designers</h3>
<p>Color is one of the most powerful tools in design. Here is how to use it effectively in Canva:</p>

<ul>
<li><strong>Use the color wheel:</strong> Canva's color picker shows complementary colors (opposite on the wheel) and analogous colors (next to each other). Complementary colors create bold contrast; analogous colors create calm harmony.</li>
<li><strong>Stick to 2-3 colors:</strong> Too many colors create visual chaos. Choose a primary color (dominant), secondary color (supporting), and accent color (for highlights). This 60-30-10 rule works for most designs.</li>
<li><strong>Consider meaning:</strong> Colors carry meaning across cultures. In many African cultures, green represents growth and fertility, red represents vitality and sacrifice, gold represents wealth and royalty, and white represents purity and peace. Be aware of these associations when designing for African audiences.</li>
<li><strong>Test readability:</strong> Always check that text is readable against its background. If in doubt, add a semi-transparent overlay behind the text to improve contrast.</li>
</ul>

<h3>Typography Basics</h3>
<p>Font choice significantly impacts how your design is perceived:</p>

<ul>
<li><strong>Serif fonts</strong> (like Times New Roman, Georgia) have small strokes at the ends of letters. They feel traditional, elegant, and authoritative. Best for formal documents, editorial content, and luxury brands.</li>
<li><strong>Sans-serif fonts</strong> (like Helvetica, Arial, Open Sans) are clean and modern. They feel approachable, friendly, and professional. Best for digital content, social media, and most business designs.</li>
<li><strong>Script fonts</strong> (like Great Vibes, Playlist) mimic handwriting. They feel personal, elegant, and creative. Use sparingly — they are hard to read in large blocks and should be limited to headlines or accents.</li>
<li><strong>Display fonts</strong> (like Bebas Neue, Impact) are bold and attention-grabbing. Best for headlines and short text. Too heavy for body text.</li>
</ul>

<p><strong>Rule of thumb:</strong> Use no more than 2 fonts per design. One font for headlines, one for body text. Canva's "Font Combinations" feature suggests pairings that work well together.</p>

<h3>Practical Exercise: Create a Branded Social Media Post</h3>
<p>Here is a step-by-step exercise to practice your skills:</p>

<ol>
<li>Create a new Instagram Post design in Canva.</li>
<li>Search for "minimalist business" templates and choose one you like.</li>
<li>Change the primary color to a bold color that represents your brand or style.</li>
<li>Replace the text with your own content — a quote, tip, or announcement.</li>
<li>Swap the image with a photo from Canva's library that matches your message.</li>
<li>Add a small logo or icon in the corner to brand the design.</li>
<li>Download as PNG and share it on your social media.</li>
</ol>

<p>This exercise teaches you the core skills you will use in every Canva project: template selection, color customization, text editing, image replacement, and element placement.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Templates are professional starting points — customize them to make them uniquely yours.</li>
<li>Design fundamentals (hierarchy, alignment, contrast, white space, repetition) improve every design.</li>
<li>Stick to 2-3 colors and 2 fonts per design for visual harmony.</li>
<li>Always ensure text is readable against its background — test contrast before downloading.</li>
<li>Color carries cultural meaning — be intentional about your color choices for African audiences.</li>
<li>Practice with the branded social media post exercise to build confidence.</li>
</ul>
`;

const LESSON_GDC_3_CONTENT = `
<h2>Social Media Post Design</h2>

<h3>Why Visual Content Dominates Social Media</h3>
<p>Human brains process images 60,000 times faster than text. Posts with images get 2.3 times more engagement than text-only posts. On platforms like Instagram, TikTok, and Facebook, visual content is not optional — it is the language of the platform. If you want to build an audience, grow a business, or establish a personal brand on social media, you need to create visually compelling content consistently.</p>

<p>For African youth, social media design skills are increasingly valuable. Small businesses need social media content to reach customers. NGOs need visual content for campaigns. Individuals need professional profiles to attract opportunities. Freelancers need design skills to serve clients. Canva makes all of this possible without expensive software or years of training.</p>

<h3>Platform-Specific Design Requirements</h3>
<p>Each social media platform has different size requirements and design conventions. Designing for the right dimensions ensures your content looks professional and is not cropped awkwardly.</p>

<ul>
<li><strong>Instagram Feed Post:</strong> 1080x1080 (square) or 1080x1350 (vertical). Square is the classic format; vertical gets more screen real estate on mobile. Carousel posts (multiple images) get 3x more engagement than single images. Use bold, clean designs with minimal text.</li>
<li><strong>Instagram Story:</strong> 1080x1920 (full screen vertical). Designed for quick, ephemeral content. Use large text, bold colors, and interactive elements (polls, questions, sliders). Stories that use stickers get 83% more engagement.</li>
<li><strong>Facebook Post:</strong> 1200x630 for link posts, 1080x1080 for image posts. More text-friendly than Instagram. Video content gets 6x more engagement. Use compelling thumbnails for video posts.</li>
<li><strong>Twitter/X Post:</strong> 1200x675. Concise messaging with strong visuals. Infographics and data visualizations perform well. Keep text minimal — the tweet itself provides context.</li>
<li><strong>LinkedIn Post:</strong> 1200x627. Professional tone, data-driven content works well. Carousel documents (PDFs) get high engagement. Use clean, corporate-appropriate designs.</li>
<li><strong>TikTok:</strong> 1080x1920 vertical. Bold, attention-grabbing, trend-aware. First 3 seconds are critical. Use large text overlays that are readable on small screens.</li>
</ul>

<h3>Design Principles for Social Media</h3>
<p>Social media design has unique requirements because viewers scroll quickly and consume content on small screens:</p>

<ul>
<li><strong>Thumb-stopping power:</strong> Use bold colors, contrasting elements, or unexpected visuals to stop the scroll. The first impression determines whether someone reads your content. You have less than 1 second to capture attention.</li>
<li><strong>Clear hierarchy:</strong> Headline first, supporting text second, CTA (call-to-action) third. Do not make viewers work to understand your message. The most important information should be immediately visible.</li>
<li><strong>Brand consistency:</strong> Use your brand colors, fonts, and style consistently across all posts. This builds recognition over time. Create templates for recurring content types so your feed looks cohesive.</li>
<li><strong>Mobile-first:</strong> Most social media is consumed on phones — design for small screens. Test your designs on a phone before posting. If text is unreadable, make it larger. If details are lost, simplify.</li>
<li><strong>Readability:</strong> Use high-contrast text against backgrounds. Add text shadows or overlays if placing text over images. Keep fonts simple and bold. Remember that most people will view your design on a small phone screen.</li>
</ul>

<h3>Content Pillars and Visual Consistency</h3>
<p>Most successful social media accounts organize their content into 3-5 "pillars" — recurring themes they post about. For each pillar, create a visual template in Canva. This ensures consistency while saving design time.</p>

<p><strong>Example content pillars for a small business:</strong></p>
<ul>
<li><strong>Product highlights:</strong> Template featuring product photos with pricing and key features</li>
<li><strong>Customer testimonials:</strong> Template with customer quote, photo, and star rating</li>
<li><strong>Tips and education:</strong> Template with numbered tips or how-to information</li>
<li><strong>Behind-the-scenes:</strong> Template for sharing team photos, workspace, or process</li>
<li><strong>Quotes and inspiration:</strong> Template with motivational quotes in your brand style</li>
</ul>

<p>By creating templates for each pillar, you maintain visual consistency across your feed while only spending 10-15 minutes per post instead of 30-60 minutes.</p>

<h3>Tools for Social Media Design</h3>
<ul>
<li><strong>Canva:</strong> The most popular tool for social media design. Thousands of templates sized for every platform. Free tier is generous. The Content Planner feature lets you schedule posts directly from Canva.</li>
<li><strong>Figma:</strong> Professional design tool with a free tier. Excellent for creating reusable component libraries and collaborative design projects.</li>
<li><strong>Adobe Express:</strong> Quick, template-based design with Adobe's design quality. Good for quick social media content and short videos.</li>
<li><strong>CapCut:</strong> Free video editing tool by ByteDance (TikTok's parent company). Essential for creating short-form video content.</li>
</ul>

<h3>Creating a Content Calendar</h3>
<p>Consistency is key to social media success. A content calendar helps you plan and schedule posts in advance:</p>

<ol>
<li><strong>Decide your posting frequency:</strong> Start with 3-4 posts per week. It is better to post consistently 3 times per week than to post daily for a week and then disappear for a month.</li>
<li><strong>Plan content themes:</strong> Assign a theme to each day (e.g., Monday = Tips, Wednesday = Product, Friday = Inspiration). This makes content creation systematic.</li>
<li><strong>Batch create designs:</strong> Set aside 2-3 hours once a week to create all your designs for the week. This is more efficient than creating one design at a time.</li>
<li><strong>Schedule in advance:</strong> Use Canva's Content Planner, Buffer, or Later to schedule posts. This ensures consistency even when you are busy.</li>
</ol>

<h3>Common Social Media Design Mistakes</h3>
<ul>
<li><strong>Too much text:</strong> Social media is visual. If your design is mostly text, it will be ignored. Keep text minimal and let visuals do the talking.</li>
<li><strong>Inconsistent branding:</strong> Using different colors, fonts, and styles for every post makes your brand unrecognizable. Create and stick to brand guidelines.</li>
<li><strong>Ignoring platform norms:</strong> A design that works on Instagram may not work on LinkedIn. Adapt your style to each platform's audience and conventions.</li>
<li><strong>Low-quality images:</strong> Blurry or pixelated images look unprofessional. Always use high-resolution images and export at the highest quality.</li>
<li><strong>No clear CTA:</strong> Every post should have a purpose. Tell viewers what to do next — visit your website, comment, share, or click a link.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Social media graphics must capture attention in a fraction of a second — thumb-stopping power is essential.</li>
<li>Different platforms have different size requirements — design for the right dimensions.</li>
<li>Mobile-first design is essential — most social media is consumed on phones.</li>
<li>Brand consistency across all social platforms builds recognition over time.</li>
<li>Create templates for recurring content types to maintain consistency and save time.</li>
<li>Batch create designs and schedule in advance for consistent posting.</li>
</ul>
`;

const LESSON_GDC_4_CONTENT = `
<h2>Logo &amp; Brand Kit Creation</h2>

<h3>Why Branding Matters for Everyone</h3>
<p>Branding is not just for big companies. Whether you are a freelancer, small business owner, content creator, or job seeker, having a consistent visual identity makes you look professional, trustworthy, and memorable. People form first impressions in 0.05 seconds — before they read a single word. Your visual identity shapes that impression.</p>

<p>A brand is more than a logo. It is the complete visual and emotional experience people have when they encounter your work. Consistent branding across all touchpoints — social media, business cards, websites, presentations — builds recognition and trust. Studies show that consistent branding across platforms increases revenue by up to 23%.</p>

<h3>Understanding Brand Identity Components</h3>
<p>A complete brand identity includes several elements:</p>

<ul>
<li><strong>Logo:</strong> The primary visual symbol of your brand. It should be simple, memorable, and versatile — working equally well on a business card and a billboard.</li>
<li><strong>Color palette:</strong> 3-5 colors that represent your brand. Use these consistently across all designs. Colors evoke emotions — choose intentionally.</li>
<li><strong>Typography:</strong> 1-2 fonts that represent your brand personality. Use these consistently for headlines, body text, and accents.</li>
<li><strong>Imagery style:</strong> The type of photos, illustrations, and graphics you use. Are they bright and colorful? Dark and moody? Minimal and clean?</li>
<li><strong>Voice and tone:</strong> How you communicate — formal or casual, serious or playful, authoritative or approachable. This applies to both visual and written content.</li>
</ul>

<h3>Designing a Logo in Canva</h3>
<p>Canva makes logo design accessible to non-designers. Here is a step-by-step process:</p>

<ol>
<li><strong>Research and inspiration:</strong> Before opening Canva, look at logos of brands you admire. What do you like about them? What colors and fonts do they use? Save screenshots of logos that inspire you. Look at both African and international brands for inspiration.</li>
<li><strong>Choose a logo type:</strong> There are several common logo types:
<ul>
<li><strong>Wordmark:</strong> Your name or business name in a distinctive font (e.g., Google, Coca-Cola)</li>
<li><strong>Lettermark:</strong> Initials or abbreviations (e.g., IBM, HBO)</li>
<li><strong>Symbol:</strong> An icon or graphic that represents your brand (e.g., Apple, Nike)</li>
<li><strong>Combination:</strong> A symbol combined with your name (e.g., Adidas, Burger King)</li>
</ul>
For most African youth starting out, a wordmark or combination logo is the most practical choice.</li>
<li><strong>Search for logo templates in Canva:</strong> Type "logo" in the search bar and browse templates. Filter by industry to find relevant options. Choose a template that resonates with your brand personality.</li>
<li><strong>Customize the template:</strong> Change the text to your name or business name. Swap colors to match your brand palette. Modify the icon or symbol if needed. Remove elements that do not fit your vision.</li>
<li><strong>Create variations:</strong> Design a horizontal version and a stacked version. Create versions for light and dark backgrounds. Export in PNG format with transparent background for versatility.</li>
<li><strong>Test your logo:</strong> Place it on different backgrounds, resize it to very small sizes, and print it in black and white. A good logo works in all these conditions.</li>
</ol>

<h3>Color Palette Selection</h3>
<p>Choosing the right colors is one of the most important branding decisions. Here is how to create a professional palette in Canva:</p>

<ul>
<li><strong>Start with psychology:</strong> Colors evoke specific emotions:
<ul>
<li><strong>Red:</strong> Energy, passion, urgency, excitement</li>
<li><strong>Blue:</strong> Trust, professionalism, calm, reliability</li>
<li><strong>Green:</strong> Growth, health, nature, sustainability</li>
<li><strong>Yellow:</strong> Optimism, warmth, creativity, happiness</li>
<li><strong>Purple:</strong> Luxury, creativity, mystery, wisdom</li>
<li><strong>Orange:</strong> Enthusiasm, warmth, creativity, adventure</li>
<li><strong>Black:</strong> Sophistication, elegance, power, authority</li>
</ul></li>
<li><strong>Use Canva's color palette generator:</strong> Click on any color in your design, then click "Add a new color." Canva suggests complementary, analogous, and triadic palettes based on your selected color.</li>
<li><strong>The 60-30-10 rule:</strong> Use your primary color for 60% of the design (backgrounds, large areas), secondary color for 30% (text, smaller elements), and accent color for 10% (highlights, CTAs).</li>
<li><strong>Document your palette:</strong> Write down the exact color codes (hex values) for each color in your palette. Use these consistently across all designs.</li>
</ul>

<h3>Typography Selection</h3>
<p>Your font choices communicate your brand personality as much as your colors do:</p>

<ul>
<li><strong>Professional/corporate:</strong> Clean sans-serif fonts like Montserrat, Open Sans, or Lato</li>
<li><strong>Creative/artisanal:</strong> Unique fonts like Playfair Display, Abril Fatface, or Lobster</li>
<li><strong>Modern/tech:</strong> Geometric sans-serif fonts like Poppins, Raleway, or Futura</li>
<li><strong>Luxury/elegant:</strong> Serif fonts like Cormorant Garamond, Libre Baskerville, or Cinzel</li>
</ul>

<p>Canva offers hundreds of free fonts. Experiment with different combinations, but remember: <strong>use no more than 2 fonts per brand</strong> — one for headlines, one for body text.</p>

<h3>Building a Brand Kit in Canva</h3>
<p>Canva Pro includes a Brand Kit feature that stores your brand assets in one place. Here is how to set it up:</p>

<ol>
<li>Go to "Brand Kit" in the left sidebar of the Canva dashboard.</li>
<li><strong>Upload your logo:</strong> Add your primary logo and any variations. Canva will make these available across all your designs.</li>
<li><strong>Add your color palette:</strong> Enter the hex codes for your brand colors. These will be available as one-click selections in the color picker.</li>
<li><strong>Add your fonts:</strong> Upload custom fonts or select from Canva's library. Set default fonts for headings and body text.</li>
<li><strong>Add brand templates:</strong> Save your design templates to your Brand Kit for easy access. This ensures consistency across all your designs.</li>
</ol>

<p>If you do not have Canva Pro, you can still maintain brand consistency by saving your color codes, font names, and logo files in a reference document that you consult when creating designs.</p>

<h3>Practical Brand Identity Exercise</h3>
<p>Create a complete brand identity for a fictional business or personal brand:</p>

<ol>
<li>Define your brand personality (3-5 adjectives that describe how you want to be perceived)</li>
<li>Design a logo using a Canva template</li>
<li>Choose a color palette of 3-5 colors</li>
<li>Select 2 fonts that match your brand personality</li>
<li>Create a social media post using your new brand elements</li>
<li>Create a business card design using your brand elements</li>
</ol>

<p>This exercise teaches you the complete branding process and gives you a portfolio piece to show potential clients.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Branding is not just for big companies — it makes everyone look more professional and trustworthy.</li>
<li>A brand identity includes logo, colors, typography, imagery style, and voice.</li>
<li>Canva makes logo and brand design accessible to non-designers with templates and customization tools.</li>
<li>Color psychology and typography choices communicate your brand personality.</li>
<li>The 60-30-10 rule helps create balanced, harmonious color palettes.</li>
<li>Document your brand assets and use them consistently across all designs.</li>
</ul>
`;

const LESSON_GDC_5_CONTENT = `
<h2>Presentation Design</h2>

<h3>Why Presentation Design Matters</h3>
<p>A well-designed presentation supports your message and keeps your audience engaged. A poorly designed one distracts from your content and undermines your credibility. Research shows that 91% of people feel more confident in a presenter who has a visually compelling slide deck. Design is not decoration — it is communication.</p>

<p>Presentations are everywhere in professional life: business pitches, team updates, academic presentations, conference talks, sales pitches, and project proposals. The ability to create compelling presentations is one of the most valuable professional skills you can develop. And with Canva, you do not need to be a designer to create presentations that impress.</p>

<h3>Presentation Design Principles</h3>
<ul>
<li><strong>One idea per slide:</strong> Each slide should communicate a single concept. If you need to explain multiple points, use multiple slides. This prevents cognitive overload and keeps your audience focused.</li>
<li><strong>Minimal text:</strong> Slides are visual aids, not scripts. Use bullet points sparingly — no more than 6 lines per slide, no more than 6 words per line. If your audience is reading, they are not listening.</li>
<li><strong>High-quality visuals:</strong> Use professional images, icons, and charts instead of clipart or low-resolution graphics. Visuals should enhance your message, not just fill space.</li>
<li><strong>Consistent design:</strong> Use the same fonts, colors, and layouts throughout. Create a master slide template that ensures consistency.</li>
<li><strong>Data visualization:</strong> Present data using charts and graphs, not tables of numbers. Choose the right chart type: bar for comparison, line for trends, pie for proportions.</li>
</ul>

<h3>Storytelling in Presentations</h3>
<p>Structure your presentation as a story for maximum impact:</p>
<ol>
<li><strong>Set the context:</strong> Where we are now (current situation, challenge, opportunity).</li>
<li><strong>Introduce the conflict:</strong> The challenge, problem, or tension that needs resolution.</li>
<li><strong>Present the resolution:</strong> Your solution, recommendation, or vision.</li>
<li><strong>End with a call to action:</strong> What should the audience do next? Be specific.</li>
</ol>

<p>Stories are 22x more memorable than facts alone. Every presentation should have a narrative arc that takes the audience on a journey.</p>

<h3>Creating a Presentation in Canva</h3>
<ol>
<li><strong>Choose a template:</strong> Search for "presentation" in Canva and browse templates by style. Choose one that matches your content and audience.</li>
<li><strong>Plan your slides:</strong> Before designing, outline your content. A good rule is 1 slide per minute of speaking time.</li>
<li><strong>Customize the template:</strong> Change colors to match your brand, swap fonts if needed, and replace placeholder images.</li>
<li><strong>Create a title slide:</strong> Make it bold and clear. Include your topic, your name, and any relevant context.</li>
<li><strong>Build content slides:</strong> Follow the one-idea-per-slide rule. Use Canva's layout suggestions for different content types.</li>
<li><strong>Create a conclusion slide:</strong> Summarize your key points and include a clear call to action.</li>
<li><strong>Review and refine:</strong> Go through each slide and ask: "Does this support my message? Is it clear?"</li>
</ol>

<h3>Color and Typography in Presentations</h3>
<ul>
<li><strong>Use your brand colors:</strong> Maintain brand consistency in presentations.</li>
<li><strong>High contrast:</strong> Ensure text is readable against backgrounds — especially important for projectors.</li>
<li><strong>Limit fonts:</strong> Use one font for headlines and one for body text.</li>
<li><strong>Readable sizes:</strong> Headlines 36pt+, body text 24pt+.</li>
</ul>

<h3>Presenting Your Slides</h3>
<ul>
<li><strong>Practice:</strong> Run through your presentation at least 3 times before presenting.</li>
<li><strong>Do not read your slides:</strong> Talk to your audience, not to the screen.</li>
<li><strong>Use speaker notes:</strong> Canva allows speaker notes that only you can see while presenting.</li>
<li><strong>Engage your audience:</strong> Ask questions, make eye contact, vary your tone.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>One idea per slide — keep slides focused and clean.</li>
<li>Minimal text, high-quality visuals, and consistent design create professional presentations.</li>
<li>Structure presentations as stories: context, conflict, resolution, call to action.</li>
<li>Practice your delivery — design supports the speaker, not replaces them.</li>
<li>Data should be visualized with charts, not presented as tables of numbers.</li>
</ul>
`;

const LESSON_GDC_6_CONTENT = `
<h2>Video &amp; Animation in Canva</h2>

<h3>The Rise of Video Content</h3>
<p>Video content dominates social media. TikTok, Instagram Reels, YouTube Shorts, and Facebook Watch have made short-form video the most engaging content format. Posts with video get 48% more views than posts without. For African youth, video is not just content — it is a career opportunity. Content creators, marketers, and entrepreneurs who can produce quality video content have a significant advantage.</p>

<p>Canva includes powerful video editing and animation tools that let you create professional video content without expensive software or technical expertise. Whether you are creating social media reels, marketing videos, animated presentations, or educational content, Canva provides everything you need.</p>

<h3>Creating Video Content in Canva</h3>
<p>Canva's video editor is designed for short-form content. Here is how to create your first video:</p>

<ol>
<li><strong>Choose a video format:</strong> Click "Create a design" and select the video format you need. Instagram Reels are 1080x1920, YouTube thumbnails are 1280x720, and standard video is 1920x1080.</li>
<li><strong>Browse video templates:</strong> Canva offers thousands of video templates organized by platform and style.</li>
<li><strong>Add your content:</strong> Replace placeholder text and images with your own. Upload your own video clips or use Canva's library of stock footage.</li>
<li><strong>Edit your video:</strong> Trim clips by dragging the edges on the timeline. Rearrange clips by dragging them. Add transitions for smooth flow.</li>
<li><strong>Add text overlays:</strong> Add titles, captions, callouts, or subtitles. Use bold, readable fonts.</li>
<li><strong>Add music:</strong> Canva includes free music tracks. Browse by mood or genre. Adjust volume levels so music does not overpower your message.</li>
<li><strong>Download and share:</strong> Export as MP4 for video or GIF for short animated clips.</li>
</ol>

<h3>Animation Basics in Canva</h3>
<p>Animation adds movement and energy to your designs:</p>

<ul>
<li><strong>Page animations:</strong> Apply animation to entire slides — effects include Fade, Pan, Rise, Slide, and Tumble.</li>
<li><strong>Element animations:</strong> Animate individual elements within a slide. Choose from Basic, Writing, Photo, Line, and Block styles.</li>
<li><strong>Animation timing:</strong> Control when each element appears and disappears. Use sequential reveals that guide viewer attention.</li>
<li><strong>Motion paths:</strong> Define custom movement paths for elements. Make text or images follow a specific route across the screen.</li>
</ul>

<h3>Creating Animated Social Media Content</h3>
<ol>
<li><strong>Start with a static design:</strong> Create your design as usual.</li>
<li><strong>Add page animation:</strong> Click "Animate" and choose an effect.</li>
<li><strong>Animate individual elements:</strong> Select elements and add animations for layered movement.</li>
<li><strong>Set timing:</strong> Stagger the timing so elements appear one at a time.</li>
<li><strong>Download as MP4 or GIF:</strong> For social media, MP4 is recommended.</li>
</ol>

<h3>Video Editing Features</h3>
<ul>
<li><strong>Trim and split:</strong> Cut videos to the exact length you need.</li>
<li><strong>Speed control:</strong> Speed up or slow down clips for dramatic effect.</li>
<li><strong>Filters and adjustments:</strong> Apply color filters and adjust brightness, contrast, and saturation.</li>
<li><strong>Transitions:</strong> Add smooth transitions between clips — dissolve, slide, fade, or wipe.</li>
<li><strong>Audio controls:</strong> Adjust volume, fade in/out, and sync audio with visual elements.</li>
</ul>

<h3>Tips for Video Content Creation</h3>
<ul>
<li><strong>Hook viewers in the first 3 seconds:</strong> The opening moment determines whether viewers watch or scroll.</li>
<li><strong>Design for sound-off:</strong> Add captions or text overlays so your message is clear even on mute.</li>
<li><strong>Keep it short:</strong> For social media, 15-30 seconds is ideal.</li>
<li><strong>Use vertical format:</strong> Design in 9:16 vertical format for maximum screen real estate.</li>
<li><strong>Maintain brand consistency:</strong> Use your brand colors, fonts, and logo in video content.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Video content gets 48% more views than static content — it is the most engaging format.</li>
<li>Canva's video editor is designed for short-form content.</li>
<li>Animation adds movement — use page and element animations for dynamic content.</li>
<li>Hook viewers in the first 3 seconds and design for sound-off viewing.</li>
<li>Keep social media videos short (15-30 seconds) and use vertical format.</li>
</ul>
`;

const LESSON_GDC_7_CONTENT = `
<h2>Print Design &amp; Marketing Materials</h2>

<h3>Print Design Is Not Dead</h3>
<p>In a digital world, print design remains essential for many African businesses and organizations. Business cards, flyers, posters, brochures, banners, and event programs are still powerful marketing tools — especially in communities where digital access is limited or where face-to-face interactions drive business. A well-designed print material can sit on someone's desk for months.</p>

<p>Canva makes print design accessible by providing print-ready templates, professional formatting tools, and direct printing services. You can design a business card on your phone and have it delivered to your door.</p>

<h3>Essential Print Materials for African Businesses</h3>
<ul>
<li><strong>Business cards:</strong> The most fundamental print material. Include your name, title, phone number, email, website, and social media handles. Keep it clean and simple.</li>
<li><strong>Flyers:</strong> Promote events, products, services, or businesses. A4 or A5 size works well. Include a clear headline, essential details, and a call to action.</li>
<li><strong>Posters:</strong> Larger format for events, announcements, or in-store displays. Design should be readable from a distance.</li>
<li><strong>Banners:</strong> For events, conferences, or storefront displays. Large format printing that requires professional design.</li>
<li><strong>Brochures:</strong> Multi-page documents for detailed product or service information. Tri-fold is the most common format.</li>
<li><strong>Menu cards:</strong> For restaurants, cafes, and food businesses. Design should be appetizing and easy to read.</li>
</ul>

<h3>Print Design in Canva</h3>
<ol>
<li><strong>Search for print templates:</strong> Type "business card," "flyer," "poster," or "brochure" in the search bar.</li>
<li><strong>Choose the right size:</strong> Canva defaults to standard print sizes for each template type.</li>
<li><strong>Design with bleed:</strong> Print materials need "bleed" — extra design area beyond the trim edge. Canva shows bleed guides when you enable them.</li>
<li><strong>Export as PDF:</strong> For print, always download as PDF (Print quality). This preserves fonts, colors, and resolution.</li>
</ol>

<h3>Designing Effective Business Cards</h3>
<ul>
<li><strong>Keep it simple:</strong> Name, title, phone, email, website. That is enough.</li>
<li><strong>Include your logo:</strong> Your logo should be the most prominent visual element.</li>
<li><strong>Use readable fonts:</strong> Minimum 8pt for body text, 12pt for name.</li>
<li><strong>Choose quality paper:</strong> Thicker paper (300-350gsm) feels more professional.</li>
<li><strong>Consider double-sided:</strong> Use one side for your logo and name, the other for contact details.</li>
</ul>

<h3>Designing Flyers and Posters</h3>
<ul>
<li><strong>Headline:</strong> The largest text on the design. Should communicate the key message in 5-7 words.</li>
<li><strong>Essential details:</strong> What, when, where, who. Include these clearly.</li>
<li><strong>Visual impact:</strong> Use a large, high-quality image that relates to your message.</li>
<li><strong>Call to action:</strong> Tell viewers what to do next. "Register Now," "Visit Us Today."</li>
<li><strong>Contact information:</strong> Website, phone, social media handles.</li>
</ul>

<h3>Preparing Files for Professional Printing</h3>
<ul>
<li><strong>Resolution:</strong> Use 300 DPI for print quality.</li>
<li><strong>Color mode:</strong> CMYK for print, RGB for digital.</li>
<li><strong>Bleed:</strong> Extend your design 3mm beyond the trim edge on all sides.</li>
<li><strong>Safe zone:</strong> Keep important text at least 5mm from the trim edge.</li>
<li><strong>File format:</strong> PDF (Print quality) for professional printing.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Print design remains essential for many African businesses.</li>
<li>Canva provides print-ready templates with proper bleed, sizing, and color handling.</li>
<li>Business cards should be clean and simple — name, logo, and contact information.</li>
<li>Flyers and posters need large headlines, high-quality images, and clear calls to action.</li>
<li>Always export print materials as PDF (Print quality) at 300 DPI.</li>
</ul>
`;

const LESSON_GDC_8_CONTENT = `
<h2>Building a Canva Design Business</h2>

<h3>Turning Design Skills Into Income</h3>
<p>Graphic design is one of the most in-demand skills in Africa's growing digital economy. Small businesses need social media content, NGOs need marketing materials, entrepreneurs need branding, and individuals need personal designs. If you have learned to create professional designs in Canva, you have a marketable skill that people will pay for.</p>

<p>The beauty of a Canva-based design business is that it requires minimal investment. You need a phone or laptop, internet access, and Canva (free tier is sufficient to start). Many successful designers in Africa started with just Canva and built six-figure businesses.</p>

<h3>Services You Can Offer</h3>
<ul>
<li><strong>Social media content creation:</strong> Designing posts, stories, reels, and carousels for businesses. The most common and profitable service.</li>
<li><strong>Brand identity design:</strong> Creating logos, color palettes, and brand guidelines. More complex and higher-paying.</li>
<li><strong>Print design:</strong> Business cards, flyers, posters, brochures, and menus.</li>
<li><strong>Presentation design:</strong> Creating slide decks for businesses, conferences, and educational institutions.</li>
<li><strong>Video content creation:</strong> Editing short-form videos for social media.</li>
<li><strong>Template creation:</strong> Designing Canva templates to sell on marketplaces like Etsy or Creative Market.</li>
</ul>

<h3>Finding Your First Clients</h3>
<ol>
<li><strong>Start with your network:</strong> Tell friends, family, and acquaintances about your design services. Offer discounted rates for your first few clients.</li>
<li><strong>Approach local businesses:</strong> Visit businesses with poor social media presence. Offer to create a sample post for free.</li>
<li><strong>Join freelance platforms:</strong> Create profiles on Fiverr, Upwork, and PeoplePerHour. Start with competitive pricing to build reviews.</li>
<li><strong>Social media marketing:</strong> Showcase your own designs on Instagram, TikTok, and LinkedIn.</li>
<li><strong>Facebook groups:</strong> Join groups for small business owners and entrepreneurs. Offer design tips and respond to requests.</li>
<li><strong>Referral program:</strong> Offer existing clients a discount for referring new clients.</li>
</ol>

<h3>Pricing Your Services</h3>
<ul>
<li><strong>Hourly pricing:</strong> Charge per hour. Start with $5-15/hour and increase as you gain experience.</li>
<li><strong>Per-project pricing:</strong> Charge a fixed price for each project. Rewards efficiency.</li>
<li><strong>Package pricing:</strong> Offer bundles of services at set prices.</li>
<li><strong>Retainer pricing:</strong> Charge a monthly fee for ongoing design services.</li>
</ul>

<h3>Building Your Portfolio</h3>
<ul>
<li><strong>Create personal projects:</strong> Design for fictional brands, redesign existing logos, or create social media campaigns.</li>
<li><strong>Document your process:</strong> Show before/after comparisons and explain your design decisions.</li>
<li><strong>Use multiple platforms:</strong> Showcase on Behance, Dribbble, Instagram, and a personal website.</li>
<li><strong>Keep it current:</strong> Remove older work and add new projects regularly.</li>
</ul>

<h3>Client Management</h3>
<ul>
<li><strong>Clear communication:</strong> Understand exactly what the client wants before starting.</li>
<li><strong>Contracts:</strong> Use simple contracts outlining scope, timeline, pricing, and revision policy.</li>
<li><strong>Revisions policy:</strong> Include 2-3 rounds of revisions in your price.</li>
<li><strong>Timely delivery:</strong> Deliver on time, every time.</li>
<li><strong>Professional invoicing:</strong> Send professional invoices with clear payment terms.</li>
</ul>

<h3>Scaling Your Design Business</h3>
<ul>
<li><strong>Increase prices:</strong> As your portfolio and reputation grow, increase your rates.</li>
<li><strong>Specialize:</strong> Focus on a niche (e.g., restaurant branding, tech startup design).</li>
<li><strong>Create passive income:</strong> Sell Canva templates, design assets, or online courses.</li>
<li><strong>Hire help:</strong> As demand grows, hire other Canva designers to handle overflow work.</li>
<li><strong>Expand services:</strong> Add complementary skills — video editing, website design, copywriting.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Canva design skills are marketable — small businesses, NGOs, and individuals need design work.</li>
<li>Start with your network and local businesses, then expand to freelance platforms.</li>
<li>Price fairly based on your market, experience, and the value you deliver.</li>
<li>Your portfolio is your most powerful marketing tool.</li>
<li>Good client management is as important as design quality.</li>
<li>Scale by increasing prices, specializing, creating passive income, and hiring help.</li>
</ul>
`;

const LESSON_PHV_1_CONTENT = `
<h2>Camera Basics &amp; Composition</h2>

<h3>Photography as a Career and Skill</h3>
<p>Photography and video production are among the most valuable creative skills in today's digital economy. Every business needs product photos, every event needs documentation, every social media account needs visual content, and every brand needs video. For African youth, photography offers multiple income streams — from freelance event coverage to stock photography, social media content creation, and filmmaking.</p>

<p>You do not need expensive equipment to start. Modern smartphones have cameras that rival dedicated cameras from just a few years ago. The key is understanding how to use your camera and mastering the principles of composition that make the difference between a snapshot and a photograph.</p>

<h3>Understanding Your Camera</h3>
<p>Whether you are using a smartphone or a dedicated camera, the fundamentals are the same:</p>

<ul>
<li><strong>Lens:</strong> The glass element that focuses light onto the sensor. On phones, the lens is tiny but surprisingly capable.</li>
<li><strong>Sensor:</strong> The digital "film" that captures light. Larger sensors capture more light and produce better quality images.</li>
<li><strong>Aperture:</strong> The opening in the lens that controls how much light enters. Measured in f-stops (f/1.8, f/2.8, f/5.6). Lower numbers mean wider openings and more light. Wide apertures create shallow depth of field — the background blurs while the subject stays sharp.</li>
<li><strong>Shutter speed:</strong> How long the sensor is exposed to light. Fast shutter speeds (1/1000) freeze action. Slow shutter speeds (1/30) create motion blur. For handheld shooting, keep shutter speed above 1/60.</li>
<li><strong>ISO:</strong> Sensor sensitivity to light. Higher ISO values capture more light but introduce "noise." Keep ISO as low as possible for the best image quality.</li>
</ul>

<h3>Composition Rules</h3>
<p>Composition is how you arrange elements within your frame:</p>

<ul>
<li><strong>Rule of Thirds:</strong> Imagine your frame divided into a 3x3 grid. Place your main subject along the gridlines or at their intersections. Most phones have a grid overlay option — enable it.</li>
<li><strong>Leading Lines:</strong> Use natural lines in the scene (roads, fences, rivers) to lead the viewer's eye toward your subject.</li>
<li><strong>Framing:</strong> Use elements in the foreground (doorways, windows, arches) to frame your subject.</li>
<li><strong>Symmetry:</strong> Center your subject for a balanced, harmonious composition. Works well for architecture and formal portraits.</li>
<li><strong>Negative Space:</strong> Leave empty space around your subject. Creates breathing room and draws attention to the subject.</li>
<li><strong>Foreground interest:</strong> Include something in the foreground to add depth to your image.</li>
</ul>

<h3>Phone Photography Tips</h3>
<ul>
<li><strong>Clean your lens:</strong> Phone lenses collect fingerprints. Wipe them before shooting.</li>
<li><strong>Tap to focus:</strong> Tap on your subject to ensure it is sharp and properly exposed.</li>
<li><strong>Use natural light:</strong> Phones perform best in good light. Avoid using the flash.</li>
<li><strong>Get close:</strong> Phone cameras are excellent for close-up shots. Get closer instead of zooming digitally.</li>
<li><strong>Use portrait mode:</strong> Most modern phones have portrait mode for blurry backgrounds.</li>
<li><strong>Steady your phone:</strong> Use both hands or a small tripod to avoid camera shake.</li>
</ul>

<h3>Understanding Light</h3>
<p>Light is the most important element in photography:</p>

<ul>
<li><strong>Natural light:</strong> Sunlight is the best light source. Golden hour (sunrise and sunset) produces warm, soft light that flatters subjects.</li>
<li><strong>Direction of light:</strong> Front lighting illuminates evenly. Side lighting creates depth through shadows. Backlighting creates silhouettes and dramatic effects.</li>
<li><strong>Quality of light:</strong> Hard light creates sharp shadows and high contrast. Soft light creates gentle shadows and even illumination.</li>
<li><strong>Color of light:</strong> Light has color temperature — warm during golden hour, cool during shade or twilight.</li>
</ul>

<h3>Practical Exercises</h3>
<ol>
<li><strong>Rule of thirds practice:</strong> Take 10 photos using the rule of thirds grid.</li>
<li><strong>Golden hour shoot:</strong> Go out during golden hour and take 20 photos.</li>
<li><strong>Light study:</strong> Photograph the same subject at different times of day.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Photography and video production are valuable skills with multiple income streams.</li>
<li>Modern smartphones are capable cameras — you do not need expensive equipment.</li>
<li>Composition rules transform snapshots into compelling photographs.</li>
<li>Light is the most important element — understand direction, quality, and color.</li>
</ul>
`;

const LESSON_PHV_2_CONTENT = `
<h2>Lighting &amp; Exposure</h2>

<h3>Mastering Light for Better Photos</h3>
<p>Photography literally means "drawing with light." Understanding light — its quality, direction, color, and intensity — is the single most important skill for creating compelling photographs. A photographer who masters light can make ordinary subjects look extraordinary.</p>

<h3>The Exposure Triangle</h3>
<p>Exposure determines how bright or dark your image is. Three settings control exposure:</p>

<ul>
<li><strong>Aperture (f-stop):</strong> Controls the size of the lens opening. Wide aperture (f/1.8-f/2.8) lets in more light and creates shallow depth of field. Narrow aperture (f/8-f/16) keeps more of the scene in focus.</li>
<li><strong>Shutter Speed:</strong> Controls how long the sensor is exposed to light. Fast speeds (1/500-1/2000) freeze action. Slow speeds (1/15-2 seconds) create motion blur. For handheld shooting, keep above 1/60.</li>
<li><strong>ISO:</strong> Controls sensor sensitivity. Low ISO (100-400) produces clean images. High ISO (800-3200+) captures more light but introduces grain.</li>
</ul>

<p><strong>The relationship:</strong> These three settings are interconnected. Widening the aperture lets you use a faster shutter speed or lower ISO. Understanding this relationship gives you creative control.</p>

<h3>Natural Light Techniques</h3>
<ul>
<li><strong>Golden hour:</strong> The hour after sunrise and before sunset. Light is warm, soft, and directional — perfect for portraits and landscapes.</li>
<li><strong>Blue hour:</strong> The 20-30 minutes before sunrise and after sunset. Light is cool and blue, creating moody, atmospheric images.</li>
<li><strong>Overcast days:</strong> Cloud cover acts as a giant diffuser, creating soft, even light. Perfect for portraits and product photography.</li>
<li><strong>Open shade:</strong> Place your subject in the shade with open sky in front of them. Works in any weather.</li>
<li><strong>Window light:</strong> Place your subject near a large window with light coming from the side. Creates beautiful dimension.</li>
</ul>

<h3>Artificial Light Basics</h3>
<ul>
<li><strong>Smartphone flash:</strong> Harsh and unflattering. Use only as a last resort.</li>
<li><strong>Ring lights:</strong> Affordable circular lights for even, flattering illumination. Popular among content creators. Price: $15-50.</li>
<li><strong>LED panels:</strong> Versatile lights with adjustable brightness and color temperature.</li>
<li><strong>Reflector:</strong> A simple reflective surface that bounces light onto your subject. Free to make — stretch aluminum foil over cardboard.</li>
</ul>

<h3>Metering and Exposure Control</h3>
<ul>
<li><strong>Automatic mode:</strong> Camera chooses all settings. Good for beginners.</li>
<li><strong>Exposure compensation:</strong> Adjust exposure up or down (+/-). Slide up to brighten, down to darken.</li>
<li><strong>Spot metering:</strong> Meter for a specific area (usually the subject's face).</li>
<li><strong>Histogram:</strong> A graph showing light and dark tone distribution. Check histograms to verify exposure.</li>
</ul>

<h3>Backlighting and Silhouettes</h3>
<ul>
<li><strong>Backlit portraits:</strong> Place light behind subject for rim light that separates them from background.</li>
<li><strong>Silhouettes:</strong> Expose for bright background and let subject go dark. Effective during golden hour.</li>
<li><strong>Lens flare:</strong> Shooting toward sun creates colorful light leaks — use creatively for artistic effect.</li>
</ul>

<h3>Common Exposure Mistakes</h3>
<ul>
<li><strong>Overexposed skies:</strong> Use exposure compensation to darken, or use HDR mode.</li>
<li><strong>Underexposed faces:</strong> Meter for the face, or use a reflector.</li>
<li><strong>Motion blur:</strong> Increase shutter speed or stabilize your camera.</li>
<li><strong>Noise from high ISO:</strong> Use wider aperture, slower shutter, or add artificial light.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>The exposure triangle (aperture, shutter speed, ISO) controls brightness.</li>
<li>Wide aperture creates shallow depth of field; narrow keeps more in focus.</li>
<li>Natural light (golden hour, overcast, open shade) is free and beautiful.</li>
<li>Exposure compensation lets you brighten or darken images.</li>
<li>Check histograms to verify correct exposure.</li>
</ul>
`;

const LESSON_PHV_3_CONTENT = `
<h2>Portrait &amp; Product Photography</h2>

<h3>Portrait Photography Fundamentals</h3>
<p>Portrait photography is one of the most commercially valuable photography skills. Everyone needs portraits — for profiles, resumes, social media, and professional purposes. Good portrait photographers are always in demand.</p>

<p>A great portrait captures more than a likeness — it captures personality, emotion, and connection. The technical elements must be right, but the emotional element is what separates good portraits from great ones.</p>

<h3>Camera Settings for Portraits</h3>
<ul>
<li><strong>Aperture:</strong> Use a wide aperture (f/1.8-f/4) for shallow depth of field. On phones, use portrait mode.</li>
<li><strong>Focal length:</strong> 50mm-85mm is ideal for portraits. Phone cameras typically use wider lenses — step back slightly.</li>
<li><strong>Focus:</strong> Always focus on the eyes. Sharp eyes are the most important element.</li>
<li><strong>Shutter speed:</strong> At least 1/125 for posed portraits. 1/250 or faster for children or moving subjects.</li>
</ul>

<h3>Posing and Direction</h3>
<ul>
<li><strong>Start with conversation:</strong> Talk to your subject before shooting. This relaxes them and produces natural expressions.</li>
<li><strong>Guide, don't pose:</strong> Give natural directions: "Turn slightly left," "Look toward the window," "Think about something that makes you happy."</li>
<li><strong>Angles:</strong> Slightly angling the body is more flattering. For double chins, raise camera slightly above eye level.</li>
<li><strong>Hands:</strong> Give hands something to do — hold a prop, rest on a surface, touch hair.</li>
<li><strong>Eyes:</strong> Catch lights (reflections in eyes) make portraits come alive. Ensure a light source creates catch lights.</li>
</ul>

<h3>Product Photography Basics</h3>
<ul>
<li><strong>Clean background:</strong> Use a plain white, black, or colored background. A white poster board works perfectly.</li>
<li><strong>Natural light:</strong> Place product near a large window with indirect sunlight.</li>
<li><strong>Multiple angles:</strong> Shoot from several angles — front, back, side, detail, and in-use.</li>
<li><strong>Scale reference:</strong> Include something that shows the product's size.</li>
<li><strong>Styling:</strong> Add complementary props that enhance without distracting.</li>
</ul>

<h3>DIY Product Photography Setup</h3>
<p>You can create a professional setup for under $20:</p>
<ol>
<li><strong>Background:</strong> White poster board ($1-2) curved to create seamless backdrop.</li>
<li><strong>Light:</strong> A window with indirect sunlight, or two desk lamps with daylight bulbs.</li>
<li><strong>Reflector:</strong> White foam board or aluminum foil on cardboard.</li>
<li><strong>Phone tripod:</strong> A small tripod ($10-15) ensures sharp, consistent shots.</li>
</ol>

<h3>Editing Product Photos</h3>
<ul>
<li><strong>Adjust exposure:</strong> Ensure product is well-lit and details are visible.</li>
<li><strong>Correct white balance:</strong> Ensure colors are accurate.</li>
<li><strong>Crop and straighten:</strong> Ensure product is centered and image is level.</li>
<li><strong>Remove distractions:</strong> Clean up dust, scratches, or background imperfections.</li>
<li><strong>Consistent style:</strong> Edit all product photos with same adjustments for cohesive look.</li>
</ul>

<h3>Building a Portfolio</h3>
<ul>
<li><strong>Offer free shoots:</strong> Build portfolio with friends, family, and local businesses.</li>
<li><strong>Create styled shoots:</strong> Plan themed sessions with specific concepts and locations.</li>
<li><strong>Show variety:</strong> Include different lighting styles, locations, and subjects.</li>
<li><strong>Get testimonials:</strong> Ask satisfied clients for reviews.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Portrait photography is commercially valuable and always in demand.</li>
<li>Always focus on the eyes — sharp eyes are the most important element.</li>
<li>Make subjects feel comfortable — conversation and natural direction produce best expressions.</li>
<li>Product photography can be done with minimal equipment.</li>
<li>Offer free shoots to build portfolio, then transition to paid work.</li>
</ul>
`;

const LESSON_PHV_4_CONTENT = `
<h2>Video Shooting Fundamentals</h2>

<h3>Why Video Skills Matter</h3>
<p>Video content is the most engaging and fastest-growing content format online. TikTok, YouTube, Instagram Reels, and Facebook Watch have created unprecedented demand for video content. For African youth, video production skills open doors to careers as content creators, filmmakers, marketers, and entrepreneurs.</p>

<p>Video combines all the skills of photography with additional elements: movement, sound, pacing, and storytelling.</p>

<h3>Camera Settings for Video</h3>
<ul>
<li><strong>Resolution:</strong> 1080p (Full HD) is the standard for most content. 4K provides higher quality but larger file sizes.</li>
<li><strong>Frame rate:</strong> 30fps is standard for most content. 24fps creates a cinematic look. 60fps is used for slow-motion effects.</li>
<li><strong>Shutter speed:</strong> The "180-degree rule" says shutter speed should be double your frame rate. For 30fps, use 1/60.</li>
<li><strong>White balance:</strong> Set to match your light source — daylight, cloudy, tungsten, fluorescent.</li>
<li><strong>Focus:</strong> Use continuous autofocus for most video. On phones, tap to focus before recording.</li>
</ul>

<h3>Shooting Techniques</h3>
<ul>
<li><strong>Stability:</strong> Shaky footage looks amateurish. Use a tripod, gimbal, or stabilize your body.</li>
<li><strong>Movement:</strong> Pan (horizontal), tilt (vertical), and dolly (toward/away) are the basics. Keep movements slow and smooth.</li>
<li><strong>Framing:</strong> Apply composition rules but leave headroom and look room for moving subjects.</li>
<li><strong>Coverage:</strong> Shoot wide, medium, and close-up shots. Having multiple angles gives editing options.</li>
<li><strong>Record enough:</strong> Record at least 10 seconds before and after each shot for editing handles.</li>
</ul>

<h3>Audio in Video</h3>
<p>Audio quality is as important as video quality:</p>
<ul>
<li><strong>External microphone:</strong> A clip-on lavalier ($15-30) or shotgun mic ($30-100) dramatically improves audio.</li>
<li><strong>Location sound:</strong> Record in quiet environments. Avoid traffic noise, air conditioning, wind.</li>
<li><strong>Audio levels:</strong> Monitor levels while recording. Peaks should stay below 0dB.</li>
<li><strong>Ambient sound:</strong> Record 30 seconds of "room tone" for use in editing.</li>
</ul>

<h3>Video Lighting</h3>
<ul>
<li><strong>Three-point lighting:</strong> Key light (main, 45 degrees to one side), fill light (softer, opposite side), back light (behind subject).</li>
<li><strong>Consistent lighting:</strong> Video requires consistent lighting throughout the shoot.</li>
<li><strong>Motivated lighting:</strong> Make artificial light appear natural — place lights where natural light would come from.</li>
</ul>

<h3>Storytelling in Video</h3>
<ul>
<li><strong>Hook (0-3 seconds):</strong> Grab attention immediately with compelling visuals or questions.</li>
<li><strong>Body (3-25 seconds):</strong> Main content — keep it focused and engaging with multiple shots.</li>
<li><strong>Conclusion (25-30 seconds):</strong> Clear takeaway, call to action, or resolution.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Video is the most engaging content format — demand for video skills is growing.</li>
<li>Follow the 180-degree rule: shutter speed should be double frame rate.</li>
<li>Stability is critical — use tripod, gimbal, or stabilize your body.</li>
<li>Audio quality is as important as video quality — use external microphone.</li>
<li>Hook viewers in first 3 seconds, deliver message, end with call to action.</li>
</ul>
`;

const LESSON_PHV_5_CONTENT = `
<h2>Editing with Free Tools</h2>

<h3>Why Editing Matters</h3>
<p>Raw footage and unedited photos are like rough diamonds — they have potential but need refinement. Editing is where your creative vision comes to life. Even the best footage looks amateurish without proper editing, while mediocre footage can be transformed into compelling content with skilled editing.</p>

<p>Free editing tools eliminate the barrier to entry. You do not need expensive software to create professional-quality content.</p>

<h3>Photo Editing: Free Tools</h3>
<ul>
<li><strong>Snapseed (Mobile):</strong> Google's free photo editing app. Professional-grade tools including curves, selective adjustments, and healing brush. No ads, no watermarks.</li>
<li><strong>Lightroom Mobile (Mobile/Desktop):</strong> Adobe's free photo editor with professional color grading tools. The free tier is sufficient for most work.</li>
<li><strong>GIMP (Desktop):</strong> Free, open-source alternative to Photoshop. Powerful but steeper learning curve.</li>
<li><strong>Photopea (Web):</strong> Browser-based editor that looks like Photoshop. No installation needed. Free with ads.</li>
<li><strong>Canva (Web/Mobile):</strong> Includes basic photo editing tools — filters, adjustments, background removal.</li>
</ul>

<h3>Video Editing: Free Tools</h3>
<ul>
<li><strong>CapCut (Mobile/Desktop):</strong> Free video editor by ByteDance. Features include trimming, transitions, effects, auto-captions, and music library. No watermarks.</li>
<li><strong>DaVinci Resolve (Desktop):</strong> Professional-grade video editor used in Hollywood. Free version includes nearly all features.</li>
<li><strong>iMovie (Mac/iOS):</strong> Free Apple video editor with simple interface. Good for beginners.</li>
<li><strong>Clipchamp (Web):</strong> Microsoft's free browser-based video editor. Simple interface, good for quick edits.</li>
</ul>

<h3>Photo Editing Workflow</h3>
<ol>
<li><strong>Import and organize:</strong> Import photos and organize by project. Delete obviously bad shots.</li>
<li><strong>Basic adjustments:</strong> Start with exposure, contrast, and white balance.</li>
<li><strong>Crop and straighten:</strong> Improve composition.</li>
<li><strong>Color correction:</strong> Adjust saturation, vibrance, and individual color channels.</li>
<li><strong>Detail work:</strong> Apply sharpening, reduce noise, make local adjustments.</li>
<li><strong>Style:</strong> Apply presets or filters for consistent look.</li>
<li><strong>Export:</strong> Export at highest quality for intended use.</li>
</ol>

<h3>Video Editing Workflow</h3>
<ol>
<li><strong>Import and organize:</strong> Import footage, audio, and music. Watch and rate best clips.</li>
<li><strong>Assembly cut:</strong> Place best clips on timeline in rough order.</li>
<li><strong>Fine cut:</strong> Trim clips to exact lengths, adjust timing, remove unnecessary footage.</li>
<li><strong>Add transitions:</strong> Keep transitions simple — straight cuts are most professional.</li>
<li><strong>Add text and graphics:</strong> Add titles, captions, and graphic elements.</li>
<li><strong>Audio editing:</strong> Add music, adjust levels, remove background noise.</li>
<li><strong>Color correction:</strong> Adjust exposure, contrast, and color balance for consistency.</li>
<li><strong>Export:</strong> Export at 1080p or higher as MP4 with H.264 codec.</li>
</ol>

<h3>Auto-Captions and Accessibility</h3>
<ul>
<li><strong>Auto-caption tools:</strong> CapCut, Descript, and YouTube offer automatic caption generation.</li>
<li><strong>Why captions matter:</strong> 85% of social media video is watched without sound. Captions ensure your message reaches viewers on mute.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Free editing tools (Snapseed, Lightroom Mobile, CapCut, DaVinci Resolve) produce professional results.</li>
<li>Photo workflow: import, basic adjustments, crop, color, detail, style, export.</li>
<li>Video workflow: import, assembly cut, fine cut, transitions, text, audio, color, export.</li>
<li>Auto-captions are essential — 85% of video is watched without sound.</li>
<li>Keep edits simple and professional.</li>
</ul>
`;

const LESSON_PHV_6_CONTENT = `
<h2>Content Creation for Social Media</h2>

<h3>The Social Media Content Landscape</h3>
<p>Social media content creation is both an art and a science. For African youth, it is a career path with real income potential. Successful creators earn through brand partnerships, sponsored content, affiliate marketing, product sales, and platform monetization.</p>

<h3>Understanding Platform Algorithms</h3>
<ul>
<li><strong>Instagram:</strong> Prioritizes saves, shares, and comments. Carousel posts and Reels get most reach.</li>
<li><strong>TikTok:</strong> Prioritizes watch time and completion rate. Hook viewers immediately.</li>
<li><strong>YouTube:</strong> Prioritizes watch time, CTR, and subscriber growth. Thumbnails and titles determine CTR.</li>
<li><strong>LinkedIn:</strong> Prioritizes engagement and dwell time. Text-based posts with personal stories perform well.</li>
<li><strong>Twitter/X:</strong> Prioritizes replies, retweets, and likes. Threads get higher engagement.</li>
</ul>

<h3>Content Types That Perform Well</h3>
<ul>
<li><strong>Educational:</strong> Teaching something valuable — tips, tutorials, how-to guides. Builds authority and trust.</li>
<li><strong>Inspirational:</strong> Quotes, success stories, motivational posts. Generates shares and saves.</li>
<li><strong>Entertaining:</strong> Humor, trends, challenges, behind-the-scenes. Generates engagement and reach.</li>
<li><strong>Personal:</strong> Authentic stories about your life and journey. Builds connection and loyalty.</li>
<li><strong>Promotional:</strong> Products, services, or offers. Keep to 20% of content — too much drives followers away.</li>
</ul>

<h3>Content Planning and Batching</h3>
<ol>
<li><strong>Choose content pillars:</strong> Select 3-5 themes you will consistently post about.</li>
<li><strong>Create a content calendar:</strong> Plan what you will post each day.</li>
<li><strong>Batch create:</strong> Set aside 2-3 hours to create a week's worth of content.</li>
<li><strong>Schedule in advance:</strong> Use Buffer, Later, or Meta Business Suite.</li>
<li><strong>Repurpose content:</strong> Turn one piece into multiple formats across platforms.</li>
</ol>

<h3>Growth Strategies</h3>
<ul>
<li><strong>Post consistently:</strong> At least 3-4 times per week on your primary platform.</li>
<li><strong>Engage with community:</strong> Reply to every comment, DM engaged followers.</li>
<li><strong>Use hashtags strategically:</strong> Mix popular, niche, and branded hashtags.</li>
<li><strong>Collaborate:</strong> Partner with other creators for joint content and shoutouts.</li>
<li><strong>Analyze and adapt:</strong> Review analytics weekly and double down on what works.</li>
</ul>

<h3>Monetization Pathways</h3>
<ul>
<li><strong>Brand partnerships:</strong> Brands pay creators to promote products.</li>
<li><strong>Affiliate marketing:</strong> Earn commissions by promoting products with affiliate links.</li>
<li><strong>Product sales:</strong> Sell your own products, services, or digital content.</li>
<li><strong>Platform monetization:</strong> YouTube Partner Program, TikTok Creator Fund, Instagram bonuses.</li>
<li><strong>Freelance services:</strong> Offer social media management or content creation to businesses.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Content creation is a viable career path with multiple income streams.</li>
<li>Educational, inspirational, and entertaining content performs best.</li>
<li>Plan, batch, and schedule content for consistency.</li>
<li>Growth requires consistency, engagement, collaboration, and adaptation.</li>
</ul>
`;

const LESSON_PHV_7_CONTENT = `
<h2>Building a Photography Portfolio</h2>

<h3>Why Your Portfolio Matters</h3>
<p>In photography and video, your portfolio is everything. It demonstrates your skill, style, and versatility. A strong portfolio can land you clients, partnerships, and opportunities that would otherwise be impossible. Quality always trumps quantity — 20 excellent images are more impressive than 200 mediocre ones.</p>

<h3>What to Include</h3>
<ul>
<li><strong>15-25 of your absolute best images:</strong> Quality over quantity.</li>
<li><strong>Range of skills:</strong> Show versatility — portraits, products, landscapes, events, different lighting.</li>
<li><strong>Consistent style:</strong> Cohesive visual identity across all images.</li>
<li><strong>Personal projects:</strong> Self-initiated projects show passion and creative vision.</li>
<li><strong>Before/after edits:</strong> Demonstrates post-processing skills.</li>
</ul>

<h3>Portfolio Platforms</h3>
<ul>
<li><strong>Instagram:</strong> Most visual platform. Create a dedicated photography account.</li>
<li><strong>Behance:</strong> Adobe's portfolio platform. Excellent for detailed case studies.</li>
<li><strong>Personal website:</strong> Most professional option. Use Squarespace, Wix, WordPress, or Carrd.</li>
<li><strong>Flickr:</strong> Popular among photographers for high-resolution images.</li>
<li><strong>500px:</strong> Professional photography community with licensing opportunities.</li>
</ul>

<h3>Creating a Personal Website</h3>
<ol>
<li><strong>Choose a platform:</strong> Squarespace (best templates), WordPress (most flexible), Wix (easiest), or Carrd (simplest).</li>
<li><strong>Select a clean template:</strong> White or dark backgrounds let photos speak.</li>
<li><strong>Organize by category:</strong> Portraits, Products, Events, Landscapes.</li>
<li><strong>Write an About page:</strong> Tell your story and what drives your photography.</li>
<li><strong>Add contact information:</strong> Make it easy for clients to reach you.</li>
<li><strong>Optimize for mobile:</strong> Most visitors view on phones.</li>
<li><strong>Get a custom domain:</strong> www.yourname.com looks professional.</li>
</ol>

<h3>Building Your Portfolio from Scratch</h3>
<ul>
<li><strong>Personal projects:</strong> Create themed photo series showcasing your skills.</li>
<li><strong>Free shoots:</strong> Offer free sessions to friends, family, and local businesses.</li>
<li><strong>Redesign existing work:</strong> Find businesses with poor photography and offer to reshoot.</li>
<li><strong>Document events:</strong> Cover local events for free to gain experience.</li>
<li><strong>Stock photography:</strong> Upload to stock platforms for portfolio material and passive income.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Your portfolio is your most powerful marketing tool — quality over quantity.</li>
<li>Include 15-25 best images showing range and consistent style.</li>
<li>A personal website is the most professional portfolio option.</li>
<li>Build portfolio with personal projects, free shoots, and event documentation.</li>
<li>Keep portfolio updated and tailored to target audience.</li>
</ul>
`;

const LESSON_PHV_8_CONTENT = `
<h2>Monetizing Photography Skills</h2>

<h3>Photography as a Business</h3>
<p>Photography is not just a creative outlet — it is a business skill with multiple revenue streams. Across Africa, demand for quality photography and video content is growing rapidly. From event coverage to stock photography, from social media management to filmmaking, photographers with the right skills can build sustainable incomes.</p>

<h3>Freelance Photography Services</h3>
<ul>
<li><strong>Event photography:</strong> Weddings, birthdays, corporate events, conferences. Start with smaller events and build up.</li>
<li><strong>Portrait photography:</strong> Headshots, family portraits, graduation photos, personal branding sessions.</li>
<li><strong>Product photography:</strong> E-commerce is growing, and online sellers need quality product images.</li>
<li><strong>Real estate photography:</strong> Property agents need quality photos for sale or rent listings.</li>
<li><strong>Content creation:</strong> Businesses need regular social media content — photos, videos, and graphics.</li>
</ul>

<h3>Stock Photography</h3>
<p>Upload photos to stock platforms and earn royalties each time someone downloads:</p>
<ul>
<li><strong>Shutterstock:</strong> One of the largest platforms. Earn $0.25-$100+ per download.</li>
<li><strong>Adobe Stock:</strong> Integrated with Adobe's creative tools. Competitive royalties.</li>
<li><strong>Alamy:</strong> UK-based with global reach. Higher per-download earnings.</li>
<li><strong>Getty/iStock:</strong> Premium platform with higher quality standards.</li>
</ul>
<p><strong>What sells well:</strong> Images of African people, places, and culture are underrepresented. Local markets, traditional ceremonies, urban landscapes, technology use, and everyday life have strong demand.</p>

<h3>Social Media Management</h3>
<ul>
<li><strong>Content creation:</strong> Regular photo and video shoots for businesses' accounts.</li>
<li><strong>Content scheduling:</strong> Planning and scheduling posts across platforms.</li>
<li><strong>Community management:</strong> Responding to comments, engaging with followers.</li>
<li><strong>Analytics:</strong> Tracking performance and adjusting strategy.</li>
</ul>
<p>Charge monthly retainer fees. Typical packages in Africa: $100-$500/month.</p>

<h3>Teaching and Workshops</h3>
<ul>
<li><strong>Photography workshops:</strong> Teach beginners phone or camera skills.</li>
<li><strong>Online courses:</strong> Create video courses on Udemy, Skillshare, or your own website.</li>
<li><strong>Mentorship:</strong> Offer one-on-one mentoring for aspiring photographers.</li>
<li><strong>YouTube channel:</strong> Free tutorials to build audience, monetize through ads and courses.</li>
</ul>

<h3>Pricing Your Work</h3>
<ul>
<li><strong>Research your market:</strong> Find what other photographers charge. Price competitively but do not undercut.</li>
<li><strong>Cost-based pricing:</strong> Calculate costs and add profit margin.</li>
<li><strong>Value-based pricing:</strong> Price based on value delivered to client.</li>
<li><strong>Package pricing:</strong> Offer tiered packages (Basic, Standard, Premium).</li>
</ul>
<p><strong>Starting rates in Africa:</strong> Event photography: $50-$300/event. Portraits: $20-$100/session. Products: $5-$20/product. Social media packages: $100-$500/month.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Photography offers multiple revenue streams — freelancing, stock, social media management, teaching.</li>
<li>African content is underrepresented on stock platforms — valuable opportunity.</li>
<li>Social media management provides recurring monthly income.</li>
<li>Price based on value, not just time — increase as reputation grows.</li>
</ul>
`;

const LESSON_PS_1_CONTENT = `
<h2>Overcoming Speaking Anxiety</h2>

<h3>Why Public Speaking Feels Terrifying</h3>
<p>Public speaking consistently ranks as one of the most common fears — even above death in some surveys. This fear, known as glossophobia, affects an estimated 75% of people. The physical symptoms are real: sweaty palms, racing heart, trembling voice, dry mouth, and blanking out. If you experience these, you are not alone.</p>

<p>The fear is rooted in human psychology — for most of human history, being the center of attention meant potential danger. Your brain still triggers fight-or-flight response when you stand before a group. Understanding that this fear is biological, not a personal weakness, is the first step to overcoming it.</p>

<p>In Africa, public speaking is particularly valuable because of the emphasis on community, oral tradition, and public leadership. From market presentations to community meetings, from church sermons to business pitches, confident speaking opens doors to leadership and opportunity.</p>

<h3>Understanding the Root Causes</h3>
<ul>
<li><strong>Fear of judgment:</strong> Worrying about what others think. Remember: audiences are generally supportive, not hostile.</li>
<li><strong>Fear of failure:</strong> Worrying about forgetting words or making mistakes. Perfectionism fuels this fear.</li>
<li><strong>Fear of exposure:</strong> Feeling that speaking reveals inadequacies. Imposter syndrome is common.</li>
<li><strong>Lack of experience:</strong> The less you speak publicly, the more threatening it feels.</li>
<li><strong>Past negative experiences:</strong> A bad experience can create lasting anxiety.</li>
</ul>

<h3>Practical Strategies for Managing Anxiety</h3>
<ol>
<li><strong>Preparation:</strong> The most powerful anxiety reducer. Know your material inside and out.</li>
<li><strong>Deep breathing:</strong> Inhale for 4 counts, hold for 4, exhale for 4. Activates parasympathetic nervous system.</li>
<li><strong>Power posing:</strong> Stand in confident posture for 2 minutes before speaking — hands on hips, chest open.</li>
<li><strong>Reframe anxiety as excitement:</strong> Physical symptoms are identical. Tell yourself "I am excited" instead of "I am nervous."</li>
<li><strong>Start small:</strong> Build skills gradually. Start with small, supportive groups. Join Toastmasters.</li>
<li><strong>Visualize success:</strong> Imagine yourself delivering confidently. Prime your brain for success.</li>
<li><strong>Focus on the message:</strong> Shift from "How am I doing?" to "How can I help the audience?"</li>
</ol>

<h3>The Role of Practice</h3>
<ul>
<li><strong>Practice out loud:</strong> Speaking silently is not practice. Speak at full volume.</li>
<li><strong>Record yourself:</strong> Video reveals habits you are unaware of.</li>
<li><strong>Practice in the actual space:</strong> Familiarity with environment reduces anxiety.</li>
<li><strong>Get feedback:</strong> Practice before trusted friends and ask for specific feedback.</li>
<li><strong>Join a speaking club:</strong> Toastmasters provides regular practice in supportive environment.</li>
</ul>

<h3>Managing Anxiety During Presentations</h3>
<ul>
<li><strong>Pause:</strong> Take a breath. 2-3 second pauses feel longer to you than the audience.</li>
<li><strong>Ground yourself:</strong> Feel your feet on the floor. Touch the podium.</li>
<li><strong>Make eye contact:</strong> Look at friendly faces. Find people who are nodding or smiling.</li>
<li><strong>Move purposefully:</strong> Controlled movement channels nervous energy.</li>
<li><strong>Accept imperfection:</strong> If you stumble, acknowledge briefly and move on. Audience is forgiving.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Speaking anxiety is biological and normal — 75% experience it.</li>
<li>Preparation is the most powerful anxiety reducer.</li>
<li>Practice out loud, record yourself, join speaking clubs.</li>
<li>Reframe anxiety as excitement — physical sensations are identical.</li>
<li>Focus on delivering value rather than performing perfectly.</li>
</ul>
`;

const LESSON_PS_2_CONTENT = `
<h2>Structuring a Presentation</h2>

<h3>Why Structure Matters</h3>
<p>A well-structured presentation guides your audience through a clear journey. Without structure, even brilliant content becomes confusing and forgettable. The human brain craves structure — we understand information better when organized into clear sections with logical progression.</p>

<h3>The Classic Presentation Structure</h3>
<ol>
<li><strong>Opening (10% of time):</strong> Capture attention immediately with a compelling question, surprising statistic, brief story, or bold statement. Your opening determines whether the audience pays attention.</li>
<li><strong>Body (80% of time):</strong> Deliver core content in 3-5 main points. For each point: state it clearly, support with evidence, explain why it matters, transition smoothly.</li>
<li><strong>Closing (10% of time):</strong> Summarize key points, restate main message, include clear call to action. End with something memorable.</li>
</ol>

<h3>Presentation Frameworks</h3>
<ul>
<li><strong>Problem-Solution-Benefit:</strong> Present problem, propose solution, explain benefits. Ideal for pitches.</li>
<li><strong>What? So What? Now What?:</strong> Explain what exists, why it matters, what to do. Simple and effective.</li>
<li><strong>The Three-Act Structure:</strong> Set scene, present conflict, resolve. Works for speeches and narratives.</li>
<li><strong>Chronological:</strong> Past, present, future. Ideal for timelines and project updates.</li>
<li><strong>Comparative:</strong> Compare options with pros and cons. Ideal for decision-making presentations.</li>
</ul>

<h3>Crafting a Strong Opening</h3>
<ol>
<li><strong>Start with impact, not introduction:</strong> Do not begin with "Good morning, my name is..." Capture attention first.</li>
<li><strong>Hook immediately:</strong> Use question, statistic, story, or bold statement relevant to audience.</li>
<li><strong>Establish relevance:</strong> Tell audience why this matters to them.</li>
<li><strong>Preview structure:</strong> Briefly outline what you will cover — creates mental roadmap.</li>
</ol>

<h3>Crafting a Memorable Closing</h3>
<ul>
<li><strong>Summarize key points:</strong> Briefly recap main messages. No new information.</li>
<li><strong>Restate core message:</strong> Return to theme from opening for satisfying closure.</li>
<li><strong>Call to action:</strong> Specific, actionable, achievable next steps.</li>
<li><strong>End memorably:</strong> Powerful quote, brief story, or thought-provoking question.</li>
</ul>

<h3>Slide Design and Structure</h3>
<ul>
<li><strong>One idea per slide:</strong> Multiple ideas confuse the audience.</li>
<li><strong>Visual hierarchy:</strong> Headings, subheadings, body text create clear hierarchy.</li>
<li><strong>Descriptive titles:</strong> "Revenue grew 40% in Q3" is better than "Q3 Results."</li>
<li><strong>Consistent navigation:</strong> Help audience track where they are in presentation.</li>
</ul>

<h3>Practice and Timing</h3>
<ul>
<li><strong>Time your presentation:</strong> Most run longer than planned. Cut content to fit.</li>
<li><strong>Practice transitions:</strong> Smooth movement between sections makes presentation polished.</li>
<li><strong>Rehearse full presentation:</strong> At least 3 times before presenting.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Structure guides audience: opening, body, closing.</li>
<li>Start with impact — not introduction.</li>
<li>Organize body into 3-5 main points with evidence.</li>
<li>End with memorable closing and clear call to action.</li>
<li>Practice with timer and rehearse at least 3 times.</li>
</ul>
`;

const LESSON_PS_3_CONTENT = `
<h2>Voice Control &amp; Delivery</h2>

<h3>Your Voice Is Your Instrument</h3>
<p>As a speaker, your voice is your primary tool. It carries your message, conveys emotions, and determines how your audience perceives you. Mastering voice control transforms ordinary speakers into compelling ones. The goal is clarity, variety, and impact.</p>

<h3>Volume Control</h3>
<ul>
<li><strong>Project, do not shout:</strong> Speak loudly enough to reach the back without shouting. Stand tall, breathe from diaphragm.</li>
<li><strong>Vary volume for emphasis:</strong> Slightly louder for key messages, softer for reflective moments.</li>
<li><strong>Adjust to the room:</strong> Small room = conversational. Large hall = project strongly.</li>
<li><strong>Use the microphone:</strong> If available, use it. Speak naturally and let it amplify.</li>
</ul>

<h3>Pacing and Tempo</h3>
<ul>
<li><strong>Average rate:</strong> 120-150 words per minute is ideal for presentations.</li>
<li><strong>Slow down for emphasis:</strong> Slow pace signals importance and gives processing time.</li>
<li><strong>Pause for effect:</strong> Strategic pauses are powerful. Pause before key points for anticipation, after for emphasis.</li>
<li><strong>Speed up for excitement:</strong> Increase pace for exciting information or building momentum.</li>
<li><strong>Avoid filler words:</strong> "Um," "uh," "like" undermine authority. Replace with pauses.</li>
</ul>

<h3>Articulation and Clarity</h3>
<ul>
<li><strong>Enunciate:</strong> Speak each word clearly and completely.</li>
<li><strong>Open your mouth:</strong> Physically open wider than feels natural for better clarity.</li>
<li><strong>Practice tongue twisters:</strong> Warm up articulation muscles before presenting.</li>
<li><strong>Record and listen:</strong> You cannot fix what you do not hear.</li>
</ul>

<h3>Tone and Inflection</h3>
<ul>
<li><strong>Vary your pitch:</strong> Monotone loses audience. Go up for questions, down for statements.</li>
<li><strong>Match tone to content:</strong> Serious topics require serious tone. Excitement deserves enthusiasm.</li>
<li><strong>Use vocal variety:</strong> Change pace, volume, and pitch to maintain engagement.</li>
<li><strong>Pause before key words:</strong> Creates emphasis and anticipation.</li>
</ul>

<h3>Body Language and Vocal Connection</h3>
<ul>
<li><strong>Stand tall:</strong> Good posture supports vocal projection and confidence.</li>
<li><strong>Use gestures:</strong> Natural hand movements complement your vocal delivery.</li>
<li><strong>Move with purpose:</strong> Walk to different areas for different sections. Stand still for important points.</li>
<li><strong>Maintain eye contact:</strong> Connect with different sections of the audience while speaking.</li>
</ul>

<h3>Practical Voice Exercises</h3>
<ol>
<li><strong>Humming:</strong> Hum for 30 seconds to warm up vocal cords. Feel the vibration in your chest and face.</li>
<li><strong>Tongue stretches:</strong> Stick out tongue, move side to side, circle lips. Releases tension.</li>
<li><strong>Deep breathing:</strong> Breathe deeply from diaphragm, not shallow chest breathing.</li>
<li><strong>Read aloud:</strong> Read a passage from a book at different speeds, volumes, and tones.</li>
<li><strong>Record yourself:</strong> Listen for filler words, pacing issues, and clarity problems.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Voice is your primary tool — clarity, variety, and impact matter.</li>
<li>Project your voice without shouting — breathe from diaphragm.</li>
<li>120-150 words per minute is ideal — slow down for emphasis.</li>
<li>Strategic pauses are more powerful than filler words.</li>
<li>Vary pitch, pace, and volume to maintain audience engagement.</li>
<li>Practice voice exercises before presenting.</li>
</ul>
`;

const LESSON_PS_4_CONTENT = `
<h2>Body Language &amp; Stage Presence</h2>

<h3>Why Body Language Matters</h3>
<p>Research shows that 55% of communication is nonverbal — body language, facial expressions, and gestures. What you do with your body often speaks louder than your words. A speaker with confident body language but average content will be more effective than a speaker with brilliant content but nervous, closed body language.</p>

<p>Body language affects both how the audience perceives you and how you feel about yourself. Adopting confident postures actually makes you feel more confident — a phenomenon known as "embodied cognition." Your body influences your mind as much as your mind influences your body.</p>

<h3>Confident Posture</h3>
<ul>
<li><strong>Stand tall:</strong> Feet shoulder-width apart, weight evenly distributed, shoulders back and relaxed. This open posture projects confidence and allows deep breathing.</li>
<li><strong>Avoid slouching:</strong> Slouching signals disinterest and insecurity. Stand as if a string is pulling the crown of your head upward.</li>
<li><strong>Plant your feet:</strong> Avoid shifting weight, rocking, or pacing nervously. Move with purpose, then plant.</li>
<li><strong>Keep hands visible:</strong> Hands in pockets or behind your back creates distance. Keep hands visible and use them for natural gestures.</li>
</ul>

<h3>Effective Gestures</h3>
<ul>
<li><strong>Use purposeful gestures:</strong> Gestures should emphasize points, not distract from them. Open palms signal honesty and openness.</li>
<li><strong>Match gesture to message:</strong> Use fingers to count points, hands to show size, palms to show openness.</li>
<li><strong>Avoid fidgeting:</strong> Touching face, playing with pen, adjusting clothes signals nervousness.</li>
<li><strong>Keep gestures within frame:</strong> From waist to shoulders, slightly wider than body. Too-wide gestures look theatrical.</li>
<li><strong>Use bilateral gestures:</strong> Using both hands equally creates balance and appears more authoritative.</li>
</ul>

<h3>Eye Contact</h3>
<ul>
<li><strong>Connect with individuals:</strong> Look at one person for 3-5 seconds, then move to another. This creates connection without staring.</li>
<li><strong>Cover the room:</strong> Divide the room into sections and make eye contact with each section. Do not focus on just one area.</li>
<li><strong>Look at friendly faces:</strong> Find people who are nodding or smiling. Their positive energy will boost your confidence.</li>
<li><strong>Avoid reading:</strong> Do not read from notes or slides while speaking. Look at the audience.</li>
</ul>

<h3>Stage Presence</h3>
<p>Stage presence is the quality that makes someone compelling to watch. It combines confidence, authenticity, and connection with the audience:</p>

<ul>
<li><strong>Own the space:</strong> Move confidently around the stage. Do not hide behind the podium. Use the entire available space.</li>
<li><strong>Use pauses:</strong> Standing still during a pause creates emphasis and demonstrates confidence. Rushing signals nervousness.</li>
<li><strong>Smile genuinely:</strong> A real smile (Duchenne smile) reaches your eyes. It makes you approachable and builds rapport.</li>
<li><strong>Show energy:</strong> Enthusiasm is contagious. If you are not excited about your content, why should the audience be?</li>
<li><strong>Be authentic:</strong> Do not try to be someone you are not. Authenticity creates genuine connection.</li>
</ul>

<h3>Managing Physical Nervousness</h3>
<ul>
<li><strong>Power pose before speaking:</strong> Stand in a confident posture for 2 minutes backstage. This reduces cortisol and increases testosterone.</li>
<li><strong>Breathe deeply:</strong> Deep belly breathing calms the nervous system. Do this before and during your presentation.</li>
<li><strong>Move purposefully:</strong> Channel nervous energy into controlled movement — walk to a different area, use deliberate gestures.</li>
<li><strong>Ground yourself:</strong> Feel your feet firmly planted on the floor. This physical sensation anchors you in the present.</li>
<li><strong>Release tension:</strong> Shake out your hands, roll your shoulders, stretch your neck before going on stage.</li>
</ul>

<h3>Common Body Language Mistakes</h3>
<ul>
<li><strong>Crossed arms:</strong> Signals defensiveness or closed-off attitude. Keep arms open and visible.</li>
<li><strong>Looking down:</strong> Signals insecurity. Keep head up and eyes forward.</li>
<li><strong>Hiding behind podium:</strong> Creates barrier between you and audience. Step out when possible.</li>
<li><strong>Rigid posture:</strong> Standing too stiffly looks unnatural. Allow natural, relaxed movement.</li>
<li><strong>Distracting gestures:</strong> Repetitive movements (hand waving, finger pointing) distract from message.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>55% of communication is nonverbal — body language is as important as words.</li>
<li>Confident posture (tall, open, planted) projects confidence and allows deep breathing.</li>
<li>Purposeful gestures emphasize points; fidgeting signals nervousness.</li>
<li>Eye contact creates connection — look at individuals for 3-5 seconds each.</li>
<li>Stage presence combines confidence, authenticity, and audience connection.</li>
<li>Power pose before speaking and deep breathing manage physical nervousness.</li>
</ul>
`;

const LESSON_PS_5_CONTENT = `
<h2>Visual Aids &amp; Slide Design</h2>

<h3>When to Use Visual Aids</h3>
<p>Visual aids should enhance your message, not replace it. Use slides, props, handouts, or demonstrations when they add value — data visualization, illustrations of complex concepts, or emphasis of key points. If a visual aid does not add value, do not use it.</p>

<h3>Slide Design Principles</h3>
<ul>
<li><strong>One idea per slide:</strong> Each slide should communicate a single concept. Multiple ideas create cognitive overload.</li>
<li><strong>Minimal text:</strong> Slides are visual aids, not teleprompters. No more than 6 lines, 6 words per line.</li>
<li><strong>High-quality visuals:</strong> Professional images, icons, and charts. No clipart or low-resolution graphics.</li>
<li><strong>Consistent design:</strong> Same fonts, colors, and layouts throughout. Create master template.</li>
<li><strong>High contrast:</strong> Text readable against backgrounds. Dark on light or light on dark.</li>
<li><strong>Readable sizes:</strong> Headlines 36pt+, body text 24pt+. If back row cannot read, it is too small.</li>
</ul>

<h3>Data Visualization</h3>
<p>Present data using charts, not tables of numbers:</p>
<ul>
<li><strong>Bar charts:</strong> For comparison between items.</li>
<li><strong>Line charts:</strong> For trends over time.</li>
<li><strong>Pie charts:</strong> For proportions of a whole (limit to 5-6 slices).</li>
<li><strong>Scatter plots:</strong> For relationships between variables.</li>
<li><strong>Keep it simple:</strong> One chart per slide. Clear labels, minimal gridlines, bold colors for key data.</li>
</ul>

<h3>Types of Visual Aids</h3>
<ul>
<li><strong>Slides (PowerPoint/Canva):</strong> Most common. Good for data, images, and key points.</li>
<li><strong>Handouts:</strong> Detailed information audience can take home. Distribute after presentation, not before.</li>
<li><strong>Props:</strong> Physical objects that illustrate your point. Powerful for product demonstrations.</li>
<li><strong>Whiteboards/Flip charts:</strong> Good for diagrams, calculations, and interactive sessions.</li>
<li><strong>Video clips:</strong> Short clips (30-60 seconds) can illustrate points powerfully. Test before presenting.</li>
</ul>

<h3>Slide Design in Canva</h3>
<ol>
<li>Search "presentation" and choose a clean template.</li>
<li>Customize colors and fonts to match your brand.</li>
<li>Use one idea per slide with descriptive titles.</li>
<li>Add high-quality images from Canva's library.</li>
<li>Create charts using Canva's built-in chart tools.</li>
<li>Export as PDF for sharing or present directly from Canva.</li>
</ol>

<h3>Common Visual Aid Mistakes</h3>
<ul>
<li><strong>Reading slides:</strong> Do not read your slides word for word. Talk to audience, not screen.</li>
<li><strong>Too much text:</strong> Audience reads instead of listening. Keep text minimal.</li>
<li><strong>复杂图表:</strong> Complex charts confuse rather than clarify. Simplify data.</li>
<li><strong>Inconsistent design:</strong> Different fonts/colors for every slide looks unprofessional.</li>
<li><strong>No visual aid at all:</strong> Some presentations benefit from slides; others do not. Do not use them just because you think you should.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Visual aids should enhance, not replace, your message.</li>
<li>One idea per slide, minimal text, high-quality visuals, consistent design.</li>
<li>Charts for data visualization — bar for comparison, line for trends, pie for proportions.</li>
<li>Do not read slides — talk to your audience.</li>
<li>Use the right type of visual aid for your content and audience.</li>
</ul>
`;

const LESSON_PS_6_CONTENT = `
<h2>Storytelling in Presentations</h2>

<h3>Why Stories Work</h3>
<p>Stories are 22x more memorable than facts alone. They activate multiple areas of the brain — not just language processing, but also sensory, emotional, and motor regions. When you tell a story, your audience does not just hear your words — they experience them. This is why the best speakers are not the most knowledgeable — they are the best storytellers.</p>

<p>In African cultures, storytelling is a deeply rooted tradition. From griots in West Africa to oral historians across the continent, stories have always been the primary vehicle for transmitting knowledge, values, and wisdom. You already have a cultural foundation for powerful storytelling — you just need to apply it to presentations.</p>

<h3>The Story Structure</h3>
<p>Every compelling story follows a basic structure:</p>

<ol>
<li><strong>Setup:</strong> Introduce the character, setting, and situation. Make the audience care about what happens next.</li>
<li><strong>Conflict:</strong> Introduce the challenge, problem, or tension. This creates engagement — the audience wants to know how it resolves.</li>
<li><strong>Journey:</strong> Show the struggle, the attempts, the setbacks, and the breakthroughs. This is where most of the story lives.</li>
<li><strong>Resolution:</strong> Show how the conflict was resolved — or the lesson learned. This delivers the payoff.</li>
<li><strong>Moral/Takeaway:</strong> Connect the story to your message. Why did you tell this story? What should the audience learn?</li>
</ol>

<h3>Types of Stories for Presentations</h3>
<ul>
<li><strong>Personal stories:</strong> Your own experiences that illustrate a point. Most powerful because they show vulnerability and authenticity.</li>
<li><strong>Customer/client stories:</strong> Stories about people you have helped. Demonstrates value and builds credibility.</li>
<li><strong>Historical stories:</strong> Events from history that parallel your message. Adds authority and perspective.</li>
<li><strong>Hypothetical stories:</strong> "Imagine a situation where..." Useful when you do not have a real example.</li>
<li><strong>Case studies:</strong> Detailed stories of how a problem was solved. Provides evidence and practical application.</li>
</ul>

<h3>How to Tell a Great Story</h3>
<ul>
<li><strong>Start with a hook:</strong> Open with a question, surprising fact, or dramatic moment. "Three years ago, I was broke, unemployed, and sleeping on my friend's couch."</li>
<li><strong>Be specific:</strong> Specific details make stories vivid. "A small shop in Lagos" is better than "a shop." "Tuesday morning" is better than "one day."</li>
<li><strong>Show, do not tell:</strong> Instead of "I was nervous," say "My hands were shaking so badly I could barely hold the microphone."</li>
<li><strong>Use dialogue:</strong> Direct quotes bring stories to life. "She looked at me and said, 'You have one week to prove yourself.'"</li>
<li><strong>Control pacing:</strong> Speed up during exciting moments, slow down for emphasis. Pause before the resolution for dramatic effect.</li>
<li><strong>End with impact:</strong> The final line should deliver the lesson or emotional payoff. Leave the audience thinking.</li>
</ul>

<h3>Stories in Different Presentation Types</h3>
<ul>
<li><strong>Business pitch:</strong> Start with the customer's problem story. Show how your solution changes their story.</li>
<li><strong>Educational presentation:</strong> Use stories to illustrate concepts. Abstract ideas become concrete through narrative.</li>
<li><strong>Motivational speech:</strong> Personal transformation stories inspire action. Show the journey from struggle to success.</li>
<li><strong>Team update:</strong> Use stories to celebrate wins, acknowledge challenges, and inspire the team.</li>
</ul>

<h3>Finding Your Stories</h3>
<ul>
<li><strong>Keep a story journal:</strong> Write down interesting experiences, conversations, and observations. These become future stories.</li>
<li><strong>Look for patterns:</strong> Your repeated experiences often contain universal lessons.</li>
<li><strong>Ask others:</strong> Friends, family, and colleagues have stories you can use (with permission).</li>
<li><strong>Research:</strong> Books, articles, and documentaries contain countless stories you can adapt.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Stories are 22x more memorable than facts — they create emotional connection.</li>
<li>Every story needs: setup, conflict, journey, resolution, and takeaway.</li>
<li>Personal stories are most powerful — they show vulnerability and authenticity.</li>
<li>Be specific, use dialogue, control pacing, and end with impact.</li>
<li>Keep a story journal to collect future stories from daily experiences.</li>
</ul>
`;

const LESSON_PS_7_CONTENT = `
<h2>Handling Q&amp;A and Difficult Audiences</h2>

<h3>The Q&amp;A Session</h3>
<p>The question-and-answer session is often the most challenging part of a presentation. It tests your knowledge, composure, and ability to think on your feet. A strong Q&amp;A reinforces your credibility; a weak one can undermine an otherwise excellent presentation.</p>

<h3>Preparing for Q&amp;A</h3>
<ul>
<li><strong>Anticipate questions:</strong> Before presenting, list the 10 most likely questions and prepare answers. Most audiences ask predictable questions.</li>
<li><strong>Know your material deeply:</strong> The better you know your content, the more confidently you can answer unexpected questions.</li>
<li><strong>Prepare for hostile questions:</strong> Some questions challenge your position. Prepare calm, respectful responses.</li>
<li><strong>Have backup slides:</strong> Create additional slides with supporting data for anticipated deep-dive questions.</li>
</ul>

<h3>Answering Questions Effectively</h3>
<ol>
<li><strong>Listen fully:</strong> Do not interrupt. Let the questioner finish completely. Take a breath before responding.</li>
<li><strong>Repeat or rephrase:</strong> "If I understand correctly, you are asking..." This ensures you understood and gives the audience time to hear the question.</li>
<li><strong>Answer concisely:</strong> Give a clear, direct answer first. Then elaborate if needed. Do not ramble.</li>
<li><strong>Address the whole room:</strong> Answer to the entire audience, not just the questioner. Make eye contact with others while answering.</li>
<li><strong>Bridge to key messages:</strong> Connect your answer back to your main points. "This relates to what I said earlier about..."</li>
<li><strong>Be honest:</strong> If you do not know the answer, say so. "That is a great question — I do not have that data, but I will find out and follow up." Honesty builds more credibility than bluffing.</li>
</ol>

<h3>Handling Difficult Situations</h3>
<ul>
<li><strong>The hostile questioner:</strong> Stay calm and respectful. Acknowledge their concern, provide a factual response, and move on. Do not get drawn into an argument. "I understand your concern. Here is what the data shows..."</li>
<li><strong>The rambling questioner:</strong> Gently redirect: "If I understand your question correctly, you are asking about X?" This respectfully brings them back on track.</li>
<li><strong>The know-it-all:</strong> Acknowledge their contribution: "That is an excellent point." Then move on. Do not let them take over the Q&amp;A.</li>
<li><strong>The silent audience:</strong> If no one asks questions, wait 10 seconds. If still silent, have a backup question: "A question I often get is..." This primes the pump.</li>
<li><strong>No time for questions:</strong> "I see we are running short on time. Please email me your questions — I am happy to respond individually." Always provide a way for questions to be answered.</li>
</ul>

<h3>Managing Your Composure</h3>
<ul>
<li><strong>Breathe:</strong> Take a breath before answering difficult questions. This calms your nervous system and gives you thinking time.</li>
<li><strong>Stay neutral:</strong> Do not show frustration, anger, or defensiveness. Maintain professional composure.</li>
<li><strong>Buy thinking time:</strong> "That is a great question — let me think about that for a moment." Pausing shows thoughtfulness, not weakness.</li>
<li><strong>Do not take it personally:</strong> Questions are about the topic, not about you. Separate your identity from your presentation.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Anticipate questions and prepare answers before presenting.</li>
<li>Listen fully, repeat the question, answer concisely, address the whole room.</li>
<li>Honesty builds credibility — say "I do not know" when appropriate.</li>
<li>Handle difficult situations with calm, respect, and professional composure.</li>
<li>Breathe before answering difficult questions — pausing shows thoughtfulness.</li>
</ul>
`;

const LESSON_PS_8_CONTENT = `
<h2>Virtual Presentations &amp; Webinars</h2>

<h3>The Rise of Virtual Presenting</h3>
<p>Virtual presentations have become a permanent part of professional life. Zoom meetings, webinars, online workshops, and virtual conferences are now standard. The skills for virtual presenting differ from in-person speaking — you must compensate for the lack of physical presence, manage technology, and keep remote audiences engaged.</p>

<h3>Technology Setup</h3>
<ul>
<li><strong>Camera:</strong> Position at eye level, slightly above. Use a dedicated webcam if possible ($30-50). Ensure good lighting on your face — natural light from a window is ideal.</li>
<li><strong>Microphone:</strong> Built-in laptop microphones are terrible. Use a USB microphone ($30-80) or quality headset. Audio quality is the #1 factor in virtual presentation quality.</li>
<li><strong>Internet:</strong> Use wired connection if possible. Test bandwidth before presenting. Close unnecessary applications and browser tabs.</li>
<li><strong>Background:</strong> Use a clean, professional background. Virtual backgrounds can work but ensure good lighting for the software to detect your edges properly.</li>
<li><strong>Lighting:</strong> Face a window or use a ring light. Avoid backlighting (window behind you) which makes you a silhouette.</li>
</ul>

<h3>Engagement Strategies for Virtual Audiences</h3>
<ul>
<li><strong>Start with interaction:</strong> Open with a poll, question, or chat prompt. "Type your location in the chat" gets people engaged immediately.</li>
<li><strong>Use polls frequently:</strong> Polls every 5-7 minutes maintain engagement. Most platforms (Zoom, Teams) have built-in polling features.</li>
<li><strong>Encourage chat:</strong> Ask questions that prompt chat responses. "Type YES if you agree" or "Share one takeaway in the chat."</li>
<li><strong>Use reactions:</strong> Encourage thumbs up, clapping, or other reactions. This gives you feedback without interrupting.</li>
<li><strong>Breakout rooms:</strong> For workshops, use breakout rooms for small group discussion. People engage more in small groups.</li>
<li><strong>Look at the camera:</strong> When speaking, look at the camera lens, not the screen. This creates the illusion of eye contact with your audience.</li>
</ul>

<h3>Virtual Presentation Structure</h3>
<ol>
<li><strong>Technical check (5 minutes before):</strong> Test audio, video, screen sharing, and internet. Have backup plan if technology fails.</li>
<li><strong>Welcome and housekeeping (2 minutes):</strong> Mute policy, how to ask questions, chat usage, recording notification.</li>
<li><strong>Interactive opening (3 minutes):</strong> Poll, question, or icebreaker to engage immediately.</li>
<li><strong>Content delivery (30-40 minutes):</strong> Shorter than in-person. Break content into 10-minute segments with interaction between each.</li>
<li><strong>Q&amp;A (10 minutes):</strong> Use chat for questions, unmute for discussion. Monitor chat for incoming questions.</li>
<li><strong>Closing (3 minutes):</strong> Summarize key points, provide resources, share next steps.</li>
</ol>

<h3>Screen Sharing Best Practices</h3>
<ul>
<li><strong>Close unnecessary tabs:</strong> Before sharing, close email, messaging apps, and browser tabs. You do not want notifications popping up.</li>
<li><strong>Share specific windows:</strong> Share specific applications, not your entire screen. This prevents accidental exposure of personal content.</li>
<li><strong>Use full screen:</strong> Maximize the application you are sharing for better visibility.</li>
<li><strong>Annotate:</strong> Use drawing tools to highlight key areas on your screen. This guides audience attention.</li>
</ul>

<h3>Managing Virtual Fatigue</h3>
<ul>
<li><strong>Keep it shorter:</strong> Virtual presentations should be 30-45 minutes max, not 60-90 minutes.</li>
<li><strong>Build in breaks:</strong> For longer sessions, include 5-minute breaks every 30 minutes.</li>
<li><strong>Vary the format:</strong> Alternate between presentation, discussion, polls, and activities. Monologue kills virtual engagement.</li>
<li><strong>Turn on your camera:</strong> Seeing the speaker's face increases engagement by 300%. Encourage (but do not require) participants to turn on cameras.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Virtual presenting requires different skills — compensate for lack of physical presence.</li>
<li>Audio quality is the #1 factor — invest in a good microphone.</li>
<li>Engage every 5-7 minutes with polls, chat prompts, or questions.</li>
<li>Look at the camera lens for eye contact effect.</li>
<li>Keep virtual presentations shorter than in-person — 30-45 minutes max.</li>
<li>Close unnecessary applications before screen sharing.</li>
</ul>
`;

const LESSON_EI_1_CONTENT = `
<h2>What is Emotional Intelligence</h2>

<h3>Understanding Emotional Intelligence</h3>
<p>Emotional Intelligence (EI or EQ) is the ability to recognize, understand, manage, and effectively use emotions — both your own and those of others. While IQ (Intelligence Quotient) measures cognitive ability, EQ measures your ability to navigate social situations, make empathetic decisions, and manage emotional responses. Research consistently shows that EQ is a stronger predictor of success than IQ — in careers, relationships, and life satisfaction.</p>

<p>For African youth, emotional intelligence is particularly valuable. In cultures that emphasize community, respect, and relationships, the ability to understand and manage emotions is essential for leadership, teamwork, conflict resolution, and building strong personal and professional networks.</p>

<h3>The Four Components of EI</h3>
<p>Psychologist Daniel Goleman identified four core components of emotional intelligence:</p>

<ul>
<li><strong>Self-Awareness:</strong> The ability to recognize your own emotions, strengths, weaknesses, values, and motivations. Self-aware people understand how their feelings affect them, other people, and their job performance. They know their strengths and limitations and have a realistic self-assessment.</li>
<li><strong>Self-Regulation:</strong> The ability to control or redirect disruptive impulses and moods. It includes thinking before acting, suspending judgment, and adapting to changing situations. Self-regulated people do not make emotional decisions — they reason through them.</li>
<li><strong>Social Awareness (Empathy):</strong> The ability to understand the emotional makeup of other people and treat them according to their emotional reactions. Empathetic people understand power dynamics, read social cues, and respond appropriately to others' needs.</li>
<li><strong>Relationship Management:</strong> The ability to develop and maintain good relationships, communicate clearly, inspire and influence others, work well in a team, and manage conflict. This is where all other EI components come together.</li>
</ul>

<h3>Why EQ Matters More Than IQ</h3>
<p>Studies reveal compelling evidence for EQ's importance:</p>
<ul>
<li>90% of top performers in the workplace have high emotional intelligence.</li>
<li>EQ accounts for 58% of job performance across all types of jobs.</li>
<li>People with high EQ earn an average of $29,000 more per year than those with low EQ.</li>
<li>EQ is responsible for 54% of variance in success across life domains.</li>
<li>EQ can be developed and improved throughout life — unlike IQ, which is relatively fixed.</li>
</ul>

<h3>EQ in the African Context</h3>
<p>African cultures often emphasize collective values that naturally develop certain EQ components:</p>
<ul>
<li><strong>Ubuntu philosophy:</strong> "I am because we are" — this philosophy inherently develops empathy and social awareness.</li>
<li><strong>Respect for elders:</strong> Learning to read and respond to authority figures develops social awareness.</li>
<li><strong>Community decision-making:</strong> Participating in communal discussions develops relationship management.</li>
<li><strong>Conflict resolution traditions:</strong> Many African cultures have formal conflict resolution processes that model emotional regulation.</li>
</ul>
<p>However, fast-paced modern workplaces may require more explicit emotional intelligence skills — particularly self-regulation in high-stress environments and assertive communication in hierarchical organizations.</p>

<h3>Assessing Your EQ</h3>
<p>Self-assessment is the first step to improving your emotional intelligence:</p>
<ol>
<li><strong>Self-awareness check:</strong> Can you name your emotions as you experience them? Do you understand why you feel a certain way? Do you know how your emotions affect others?</li>
<li><strong>Self-regulation check:</strong> Do you think before acting? Can you control impulsive reactions? Do you adapt well to change?</li>
<li><strong>Empathy check:</strong> Can you read other people's emotions? Do you consider others' perspectives before acting? Do people feel understood by you?</li>
<li><strong>Relationship management check:</strong> Do you communicate clearly? Can you resolve conflicts peacefully? Do you inspire and influence others positively?</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Emotional Intelligence is the ability to recognize, understand, and manage emotions — both yours and others'.</li>
<li>Four components: Self-Awareness, Self-Regulation, Empathy, and Relationship Management.</li>
<li>EQ is a stronger predictor of success than IQ — and it can be developed.</li>
<li>African cultural values (Ubuntu, respect, community) naturally develop some EQ components.</li>
<li>Self-assessment is the first step to improving your emotional intelligence.</li>
</ul>
`;

const LESSON_EI_2_CONTENT = `
<h2>Self-Awareness &amp; Self-Regulation</h2>

<h3>Self-Awareness: The Foundation</h3>
<p>Self-awareness is the ability to see yourself clearly — understanding your emotions, strengths, weaknesses, values, and motivations. It is the foundation of emotional intelligence because you cannot manage what you do not recognize. Self-aware people have realistic self-assessments, understand how their emotions affect their behavior, and are open to feedback.</p>

<h3>Developing Self-Awareness</h3>
<ul>
<li><strong>Emotional labeling:</strong> Practice naming your emotions as they occur. Instead of "I feel bad," identify whether you feel frustrated, disappointed, anxious, or angry. Research shows that labeling emotions reduces their intensity by up to 50% — a phenomenon called "name it to tame it."</li>
<li><strong>Journaling:</strong> Write about your emotional experiences daily. Record what happened, how you felt, why you think you felt that way, and how you responded. Patterns emerge over time that reveal your emotional triggers and tendencies.</li>
<li><strong>Feedback seeking:</strong> Ask trusted friends, family, or colleagues for honest feedback about your emotional patterns. "How do I come across when I am stressed?" "What is my biggest blind spot?" Be open to what you hear.</li>
<li><strong>Mindfulness meditation:</strong> Regular meditation practice increases self-awareness by training you to observe your thoughts and feelings without judgment. Start with 5 minutes daily and increase gradually.</li>
<li><strong>Values clarification:</strong> Identify your core values — what matters most to you? When your actions align with your values, you feel authentic and fulfilled. When they conflict, you feel anxious or dissatisfied.</li>
</ul>

<h3>Self-Regulation: Managing Your Emotions</h3>
<p>Self-regulation is the ability to control or redirect disruptive impulses and moods. It does not mean suppressing emotions — it means managing them effectively. Self-regulated people do not become prisoners of their feelings. They can choose how to respond rather than reacting automatically.</p>

<h3>Techniques for Self-Regulation</h3>
<ul>
<li><strong>The 6-second pause:</strong> When you feel a strong emotion, pause for 6 seconds before responding. This allows the emotional brain (amygdala) to calm down and the rational brain (prefrontal cortex) to engage. Count to six, breathe deeply, then respond.</li>
<li><strong>Cognitive reframing:</strong> Change how you think about a situation to change how you feel about it. Instead of "This is a disaster," try "This is a challenge I can handle." The situation has not changed — your interpretation has.</li>
<li><strong>Emotional regulation strategies:</strong>
<ul>
<li><strong>Deep breathing:</strong> Activates parasympathetic nervous system, calming the body.</li>
<li><strong>Physical exercise:</strong> Releases endorphins, reduces stress hormones, improves mood.</li>
<li><strong>Progressive muscle relaxation:</strong> Tense and release muscle groups to reduce physical tension.</li>
<li><strong>Grounding techniques:</strong> Focus on physical sensations (5 things you see, 4 you hear, 3 you touch) to anchor in the present.</li>
</ul></li>
<li><strong>Trigger identification:</strong> Identify situations, people, or events that consistently trigger strong emotional reactions. Once identified, you can prepare strategies for managing those triggers.</li>
<li><strong>Stress management:</strong> Develop regular stress management practices — exercise, sleep, social connection, hobbies. Chronic stress depletes self-regulation capacity.</li>
</ul>

<h3>The Connection Between Self-Awareness and Self-Regulation</h3>
<p>These two components work together: self-awareness helps you recognize emotions as they occur, and self-regulation helps you manage them effectively. Without self-awareness, you cannot regulate — you do not know what needs regulating. Without self-regulation, self-awareness alone is insufficient — knowing you are angry does not help if you cannot manage the anger.</p>

<h3>Practical Exercises</h3>
<ol>
<li><strong>Emotion diary:</strong> For one week, record every strong emotion you experience. Note the trigger, the emotion, its intensity (1-10), and your response. Review for patterns.</li>
<li><strong>Trigger mapping:</strong> List your top 5 emotional triggers. For each, describe what happens physically, emotionally, and behaviorally. Develop a regulation strategy for each.</li>
<li><strong>Mindfulness practice:</strong> Meditate for 5 minutes daily, focusing on breath. When thoughts arise, notice them without judgment and return to breath. This builds the self-awareness muscle.</li>
<li><strong>Pause practice:</strong> For one week, pause for 6 seconds before responding to any emotionally charged situation. Notice how this changes your responses.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Self-awareness is the foundation — you cannot manage what you do not recognize.</li>
<li>Label emotions, journal, seek feedback, and practice mindfulness to build self-awareness.</li>
<li>Self-regulation means managing emotions, not suppressing them.</li>
<li>The 6-second pause allows rational brain to engage before emotional brain takes over.</li>
<li>Cognitive reframing changes how you feel by changing how you think.</li>
<li>Practice regularly — these are skills that improve with use.</li>
</ul>
`;

const LESSON_EI_3_CONTENT = `
<h2>Empathy &amp; Social Skills</h2>

<h3>Understanding Empathy</h3>
<p>Empathy is the ability to understand and share the feelings of another person. It is not about feeling sorry for someone — it is about feeling with them. Empathy allows you to understand someone's perspective, predict their reactions, and respond appropriately. It is the foundation of effective communication, teamwork, and leadership.</p>

<h3>Types of Empathy</h3>
<ul>
<li><strong>Cognitive empathy:</strong> Understanding someone's perspective intellectually. "I understand why you feel that way." This helps in negotiations and problem-solving.</li>
<li><strong>Emotional empathy:</strong> Feeling what another person feels. When someone is sad, you feel sadness. When someone is excited, you feel excitement. This creates deep connection.</li>
<li><strong>Compassionate empathy:</strong> Understanding and feeling, plus being moved to help. This combines cognitive and emotional empathy with action.</li>
</ul>

<h3>Developing Empathy</h3>
<ul>
<li><strong>Active listening:</strong> Give full attention to the speaker. Do not interrupt, plan your response, or check your phone. Listen to understand, not to reply. Reflect back what you hear: "It sounds like you are feeling..."</li>
<li><strong>Perspective-taking:</strong> Before judging someone's behavior, ask yourself: "What might they be experiencing? What pressures are they under? What would I do in their situation?" This builds cognitive empathy.</li>
<li><strong>Read emotional cues:</strong> Pay attention to facial expressions, body language, tone of voice, and word choice. These nonverbal signals reveal emotions that words may not express.</li>
<li><strong>Read diverse stories:</strong> Reading fiction, watching films, and engaging with different perspectives builds empathy by exposing you to experiences different from your own.</li>
<li><strong>Volunteer and serve:</strong> Working with people from different backgrounds and circumstances builds empathy through direct experience.</li>
</ul>

<h3>Social Skills: Putting EQ Into Action</h3>
<p>Social skills are the practical application of emotional intelligence — how you manage relationships, communicate, influence, and work with others. People with strong social skills are effective communicators, natural leaders, and skilled at managing conflict.</p>

<h3>Key Social Skills</h3>
<ul>
<li><strong>Communication:</strong> Expressing yourself clearly, listening actively, and adapting your style to different audiences. This includes both verbal and nonverbal communication.</li>
<li><strong>Influence:</strong> Persuading and inspiring others through empathy and understanding, not manipulation. Effective influence builds on genuine connection.</li>
<li><strong>Conflict management:</strong> Finding mutually acceptable solutions to disagreements. This requires empathy (understanding both sides), self-regulation (staying calm), and communication (expressing needs clearly).</li>
<li><strong>Leadership:</strong> Inspiring and guiding others toward a common vision. Effective leaders combine empathy with clear communication and decisive action.</li>
<li><strong>Teamwork:</strong> Collaborating effectively with others, contributing your strengths while supporting the team's goals.</li>
<li><strong>Change management:</strong> Helping others navigate change through empathy, clear communication, and support.</li>
</ul>

<h3>Empathy in African Cultures</h3>
<p>Many African cultural practices naturally develop empathy:</p>
<ul>
<li><strong>Ubuntu:</strong> "I am because we are" — this philosophy recognizes the interconnectedness of all people and inherently develops empathetic thinking.</li>
<li><strong>Community gatherings:</strong> Participating in communal discussions, celebrations, and mourning develops the ability to share and understand collective emotions.</li>
<li><strong>Oral storytelling:</strong> Stories that explore characters' feelings and motivations build empathetic imagination.</li>
<li><strong>Respect for elders:</strong> Learning to read and respond to authority figures develops social awareness.</li>
</ul>

<h3>Practical Exercises</h3>
<ol>
<li><strong>Listening practice:</strong> For one week, practice active listening in every conversation. Do not interrupt. Reflect back what you hear. Notice how this changes your relationships.</li>
<li><strong>Perspective exercise:</strong> When you disagree with someone, write down three reasons they might be right. This builds cognitive empathy.</li>
<li><strong>Emotional mirroring:</strong> In conversations, subtly match the other person's body language and tone. This creates rapport and demonstrates empathy.</li>
<li><strong>Empathy journal:</strong> Record moments when you successfully understood someone else's perspective. What did you notice? How did it help?</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Empathy is understanding and sharing others' feelings — not just feeling sorry for them.</li>
<li>Three types: cognitive (understanding), emotional (feeling), compassionate (helping).</li>
<li>Active listening, perspective-taking, and reading emotional cues develop empathy.</li>
<li>Social skills are the practical application of EQ — communication, influence, conflict management, leadership.</li>
<li>African cultural values (Ubuntu, community) naturally develop empathy.</li>
</ul>
`;

const LESSON_EI_4_CONTENT = `
<h2>Managing Stress &amp; Conflict</h2>

<h3>Understanding Stress</h3>
<p>Stress is the body's response to demands or threats. In small doses, stress can be motivating — it helps you meet deadlines and perform under pressure. But chronic stress depletes your physical health, emotional wellbeing, and cognitive performance. Understanding and managing stress is essential for emotional intelligence and career success.</p>

<h3>Sources of Workplace Stress</h3>
<ul>
<li><strong>Workload:</strong> Too much work, too little time, unrealistic expectations.</li>
<li><strong>Role ambiguity:</strong> Unclear expectations, conflicting responsibilities.</li>
<li><strong>Poor relationships:</strong> Difficult colleagues, toxic management, isolation.</li>
<li><strong>Lack of control:</strong> No say in decisions that affect your work.</li>
<li><strong>Insecurity:</strong> Job instability, fear of failure, imposter syndrome.</li>
<li><strong>Work-life imbalance:</strong> Long hours, inability to disconnect, family pressure.</li>
</ul>

<h3>Stress Management Techniques</h3>
<ul>
<li><strong>Physical exercise:</strong> The most effective stress reducer. Even 20 minutes of walking reduces cortisol levels. Aim for 30 minutes of moderate exercise most days.</li>
<li><strong>Deep breathing:</strong> Diaphragmatic breathing (belly breathing) activates the relaxation response. Practice 4-7-8 breathing: inhale for 4, hold for 7, exhale for 8.</li>
<li><strong>Progressive muscle relaxation:</strong> Tense and release each muscle group for 5 seconds. Start with toes, work up to face. Releases physical tension.</li>
<li><strong>Time management:</strong> Prioritize tasks, break large projects into smaller steps, say no to non-essential commitments. Use the Eisenhower Matrix: urgent/important, important/not urgent, urgent/not important, neither.</li>
<li><strong>Social support:</strong> Talk to trusted friends, family, or mentors. Social connection buffers against stress. Do not isolate.</li>
<li><strong>Sleep:</strong> 7-9 hours of quality sleep is essential for stress recovery. Sleep deprivation amplifies stress responses.</li>
<li><strong>Mindfulness:</strong> Regular meditation practice reduces stress reactivity. Start with 5 minutes daily.</li>
</ul>

<h3>Understanding Conflict</h3>
<p>Conflict is inevitable in any workplace. It arises from differences in opinions, values, interests, or communication styles. Conflict is not inherently bad — it can lead to better decisions, stronger relationships, and innovation when managed constructively. The problem is not conflict itself but how it is handled.</p>

<h3>Conflict Resolution Styles</h3>
<ul>
<li><strong>Competing:</strong> Assertive and uncooperative. Pursuing your own concerns at others' expense. Useful in emergencies but damages relationships if used habitually.</li>
<li><strong>Accommodating:</strong> Unassertive and cooperative. Neglecting your own concerns to satisfy others. Useful when the issue matters more to the other party but leads to resentment if overused.</li>
<li><strong>Avoiding:</strong> Unassertive and uncooperative. Not addressing the conflict. Useful for trivial issues but harmful when important issues are ignored.</li>
<li><strong>Compromising:</strong> Moderate assertiveness and cooperativeness. Finding a middle ground where both parties give up something. Quick but may not produce optimal solutions.</li>
<li><strong>Collaborating:</strong> Assertive and cooperative. Working together to find a solution that fully satisfies both parties. Takes time but produces the best outcomes and strengthens relationships.</li>
</ul>

<h3>Managing Difficult Conversations</h3>
<ol>
<li><strong>Prepare:</strong> Clarify your objectives, understand the other person's perspective, and plan your approach.</li>
<li><strong>Start with shared goals:</strong> "We both want this project to succeed. Let us figure out how to make that happen."</li>
<li><strong>Use "I" statements:</strong> "I feel frustrated when deadlines are missed" instead of "You always miss deadlines."</li>
<li><strong>Listen actively:</strong> Understand the other person's perspective before defending your own.</li>
<li><strong>Find common ground:</strong> Identify areas of agreement and build from there.</li>
<li><strong>Focus on interests, not positions:</strong> Positions are what people say they want. Interests are why they want it. Interests are more flexible and open to creative solutions.</li>
<li><strong>Agree on action:</strong> End with specific, agreed-upon actions. Who will do what by when?</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Stress is the body's response to demands — small doses motivate, chronic stress depletes.</li>
<li>Exercise, deep breathing, time management, social support, and sleep are essential stress reducers.</li>
<li>Conflict is inevitable — it can be constructive when managed well.</li>
<li>Collaborating (win-win) produces the best outcomes but takes time.</li>
<li>Use "I" statements, listen actively, focus on interests not positions, and agree on action.</li>
</ul>
`;

const LESSON_EI_5_CONTENT = `
<h2>Building Strong Relationships</h2>

<h3>Why Relationships Matter</h3>
<p>Research consistently shows that the quality of your relationships is the single strongest predictor of happiness, health, and success. People with strong relationships live longer, earn more, and report higher life satisfaction. In the professional world, relationships are everything — your network determines your access to opportunities, information, and support.</p>

<p>In African cultures, relationships are particularly valued. The concept of Ubuntu — "I am because we are" — recognizes that human identity and success are fundamentally relational. Building strong relationships is not just a professional strategy — it is a cultural value.</p>

<h3>The Pillars of Strong Relationships</h3>
<ul>
<li><strong>Trust:</strong> The foundation of all strong relationships. Trust is built through consistency, honesty, and reliability. It takes time to build and seconds to destroy. Be someone whose word means something.</li>
<li><strong>Respect:</strong> Valuing others' opinions, time, and boundaries even when you disagree. Respect does not require agreement — it requires acknowledging the other person's dignity and worth.</li>
<li><strong>Communication:</strong> Open, honest, and clear exchange of thoughts and feelings. Strong relationships require difficult conversations handled with care. Avoid assumptions — ask and clarify.</li>
<li><strong>Reciprocity:</strong> Relationships must be two-way. If you only reach out when you need something, the relationship will wither. Give as much as you take — and give without expecting immediate return.</li>
<li><strong>Support:</strong> Being there during difficult times, not just celebratory ones. The true measure of a relationship is how it functions under stress.</li>
</ul>

<h3>Building Professional Relationships</h3>
<ul>
<li><strong>Be genuinely interested:</strong> Ask about others, listen to their stories, remember details. People appreciate those who show genuine interest in them.</li>
<li><strong>Add value first:</strong> Before asking for help, offer it. Share useful information, make introductions, provide assistance. People remember those who helped them.</li>
<li><strong>Follow up:</strong> After meeting someone, follow up within 48 hours with a message referencing your conversation. This shows professionalism and genuine interest.</li>
<li><strong>Maintain regular contact:</strong> Do not only reach out when you need something. Share interesting articles, congratulate achievements, check in periodically.</li>
<li><strong>Attend events:</strong> Industry events, community gatherings, and professional meetups provide opportunities to meet new people and strengthen existing relationships.</li>
</ul>

<h3>Maintaining Relationships Over Time</h3>
<ul>
<li><strong>Schedule check-ins:</strong> Set regular reminders to reach out to important contacts. A simple "How are you doing?" keeps relationships alive.</li>
<li><strong>Celebrate others' wins:</strong> Congratulate colleagues, friends, and contacts on their achievements. This builds goodwill and strengthens bonds.</li>
<li><strong>Be reliable:</strong> When you promise something, deliver. Consistency builds trust over time.</li>
<li><strong>Handle conflicts gracefully:</strong> Disagreements are inevitable. Handle them with respect, empathy, and a focus on resolution rather than winning.</li>
<li><strong>Be authentic:</strong> Do not pretend to be someone you are not. Authentic relationships are stronger than performative ones.</li>
</ul>

<h3>Relationship Banking</h3>
<p>Think of relationships as bank accounts. Every positive interaction is a deposit; every negative interaction is a withdrawal. You need to make many deposits before making withdrawals. Here is how to build relationship capital:</p>
<ul>
<li><strong>Deposits:</strong> Helping others, sharing knowledge, making introductions, showing appreciation, being reliable, celebrating others' success.</li>
<li><strong>Withdrawals:</strong> Asking for favors, criticizing, being unreliable, taking credit, gossiping, breaking confidence.</li>
<li><strong>The rule:</strong> Make at least 5 deposits for every withdrawal. This ensures your relationship account stays positive.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Relationship quality predicts happiness, health, and success more than almost any other factor.</li>
<li>Trust, respect, communication, reciprocity, and support are the pillars of strong relationships.</li>
<li>Be genuinely interested, add value first, follow up, and maintain regular contact.</li>
<li>Think of relationships as bank accounts — make deposits before withdrawals.</li>
<li>Handle conflicts with respect and focus on resolution rather than winning.</li>
</ul>
`;

const LESSON_EI_6_CONTENT = `
<h2>EI in Leadership</h2>

<h3>Why Leaders Need Emotional Intelligence</h3>
<p>Technical skills and intelligence get you hired; emotional intelligence gets you promoted. Leaders with high EI inspire trust, motivate teams, navigate change, and create positive work environments. They make better decisions because they understand both the rational and emotional dimensions of every situation.</p>

<p>Research shows that leaders with high emotional intelligence have teams with 20% higher performance, 30% higher employee engagement, and 40% lower turnover. In African workplaces, where leadership often operates in complex cultural and social contexts, EI is particularly valuable.</p>

<h3>Self-Awareness in Leadership</h3>
<ul>
<li><strong>Know your leadership style:</strong> Are you authoritative, democratic, coaching, affiliative, or pacesetting? Each has strengths and weaknesses. Self-aware leaders know their default style and adapt to the situation.</li>
<li><strong>Understand your impact:</strong> Your mood affects your entire team. Self-aware leaders recognize when their stress, frustration, or excitement is influencing the team's morale.</li>
<li><strong>Know your triggers:</strong> What situations provoke strong emotional reactions? Self-aware leaders prepare for these situations.</li>
<li><strong>Seek feedback regularly:</strong> Ask team members, peers, and supervisors for honest feedback about your leadership. Use 360-degree feedback tools for comprehensive assessment.</li>
</ul>

<h3>Self-Regulation in Leadership</h3>
<ul>
<li><strong>Stay calm under pressure:</strong> Teams look to leaders for emotional cues. A calm leader creates a calm team. Practice deep breathing and emotional regulation before high-stakes situations.</li>
<li><strong>Make thoughtful decisions:</strong> Avoid reactive decisions driven by emotion. Pause, gather information, consider perspectives, then decide.</li>
<li><strong>Admit mistakes:</strong> Leaders who acknowledge errors build trust and model accountability. "I made a mistake. Here is what I learned. Here is what we will do differently."</li>
<li><strong>Manage energy, not just time:</strong> High-EI leaders manage their physical, emotional, and mental energy. They take breaks, delegate, and protect time for recovery.</li>
</ul>

<h3>Empathy in Leadership</h3>
<ul>
<li><strong>Understand your team:</strong> Each team member has unique motivations, challenges, and communication styles. Take time to understand individuals, not just roles.</li>
<li><strong>Read the room:</strong> Notice when team members are stressed, disengaged, or struggling. Address these issues before they escalate.</li>
<li><strong>Diverse perspectives:</strong> Seek input from team members with different backgrounds and viewpoints. This leads to better decisions and stronger buy-in.</li>
<li><strong>Compassionate accountability:</strong> Hold people accountable while showing genuine concern for their wellbeing. "I need this done by Friday. Is there anything blocking you? How can I help?"</li>
</ul>

<h3>Relationship Management in Leadership</h3>
<ul>
<li><strong>Inspire through vision:</strong> Connect daily work to a larger purpose. People are motivated by meaning, not just money.</li>
<li><strong>Communicate clearly:</strong> Over-communicate expectations, provide regular feedback, and be transparent about challenges.</li>
<li><strong>Develop others:</strong> Invest in your team's growth. Coaching, mentoring, and development opportunities build loyalty and capability.</li>
<li><strong>Manage conflict constructively:</strong> Address conflicts early, facilitate difficult conversations, and find win-win solutions.</li>
<li><strong>Celebrate success:</strong> Recognize and celebrate achievements publicly. Recognition is one of the most powerful motivators.</li>
</ul>

<h3>African Leadership and EI</h3>
<p>African leadership traditions often emphasize communal values that align with high EI:</p>
<ul>
<li><strong>Consultative leadership:</strong> Many African cultures value consensus-building, which develops empathy and relationship management.</li>
<li><strong>Ubuntu-based leadership:</strong> "I am because we are" — leaders who embrace Ubuntu prioritize team wellbeing and collective success.</li>
<li><strong>Elder wisdom:</strong> Traditional leadership models emphasize listening, patience, and thoughtful decision-making.</li>
<li><strong>Community service:</strong> Leadership as service, not power — this aligns with empathetic, relationship-focused leadership.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Technical skills get you hired; emotional intelligence gets you promoted.</li>
<li>Self-aware leaders know their style, impact, triggers, and seek feedback.</li>
<li>Self-regulation means staying calm under pressure and making thoughtful decisions.</li>
<li>Empathetic leaders understand their team, read the room, and practice compassionate accountability.</li>
<li>African leadership traditions (Ubuntu, consultative, service-oriented) naturally align with high EI.</li>
</ul>
`;

const LESSON_EI_7_CONTENT = `
<h2>EI in Teamwork</h2>

<h3>Why Teams Need Emotional Intelligence</h3>
<p>Teams are the building blocks of organizations. A team of emotionally intelligent individuals will outperform a team of individually talented but emotionally unaware people. EI in teamwork means communicating effectively, managing conflict constructively, supporting teammates, and working toward shared goals with mutual respect.</p>

<h3>Communication in Teams</h3>
<ul>
<li><strong>Active listening:</strong> Give full attention to teammates. Do not interrupt, plan your response, or multitask. Listen to understand, not to reply.</li>
<li><strong>Clear expression:</strong> Express your ideas, needs, and concerns clearly and respectfully. Avoid ambiguity that leads to misunderstandings.</li>
<li><strong>Constructive feedback:</strong> Give feedback that is specific, actionable, and delivered with empathy. "Your presentation was strong. One area for improvement: the data section could use more context."</li>
<li><strong>Receiving feedback:</strong> Accept feedback gracefully, without defensiveness. Thank the person, ask clarifying questions, and implement improvements.</li>
<li><strong>Nonverbal awareness:</strong> Pay attention to body language, tone of voice, and facial expressions — both yours and your teammates'. These often communicate more than words.</li>
</ul>

<h3>Collaboration and Cooperation</h3>
<ul>
<li><strong>Shared goals:</strong> Ensure everyone understands and is committed to the team's objectives. When goals are unclear, conflict and confusion follow.</li>
<li><strong>Role clarity:</strong> Each team member should understand their role, responsibilities, and how their work contributes to the team's success.</li>
<li><strong>Mutual support:</strong> Help teammates when they need it, even if it is not your responsibility. Team success is everyone's success.</li>
<li><strong>Respect diversity:</strong> Different backgrounds, perspectives, and working styles strengthen teams. Value differences rather than viewing them as obstacles.</li>
<li><strong>Accountability:</strong> Hold yourself and teammates accountable for commitments. Reliable follow-through builds trust.</li>
</ul>

<h3>Managing Team Conflict</h3>
<p>Conflict in teams is natural and can be productive if managed well:</p>
<ul>
<li><strong>Address early:</strong> Small disagreements escalate when ignored. Address issues while they are still manageable.</li>
<li><strong>Focus on issues, not people:</strong> "This approach has challenges" is better than "You are wrong."</li>
<li><strong>Seek understanding:</strong> Before defending your position, understand the other person's perspective.</li>
<li><strong>Find common ground:</strong> Identify areas of agreement and build from there.</li>
<li><strong>Use a neutral facilitator:</strong> If conflict is stuck, involve a neutral third party to mediate.</li>
</ul>

<h3>Emotional Contagion in Teams</h3>
<p>Emotions are contagious. One person's negativity can spread through a team like a virus. Similarly, one person's enthusiasm can lift the entire team. Emotionally intelligent team members:</p>
<ul>
<li><strong>Model positive behavior:</strong> Bring energy, optimism, and solution-focused attitudes to the team.</li>
<li><strong>Recognize negative patterns:</strong> Notice when team morale is declining and address the causes.</li>
<li><strong>Support struggling teammates:</strong> Offer help, encouragement, and understanding to teammates who are struggling.</li>
<li><strong>Celebrate together:</strong> Shared celebrations strengthen team bonds and positive emotional culture.</li>
</ul>

<h3>Building Trust in Teams</h3>
<ul>
<li><strong>Vulnerability:</strong> Share your mistakes, challenges, and uncertainties. Vulnerability builds trust and encourages others to be open.</li>
<li><strong>Consistency:</strong> Be reliable. Do what you say you will do. Consistency builds trust over time.</li>
<li><strong>Confidentiality:</strong> Keep team discussions private. Breaking confidence destroys trust instantly.</li>
<li><strong>Fairness:</strong> Treat all team members equitably. Perceived favoritism erodes trust quickly.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Emotionally intelligent teams outperform individually talented but emotionally unaware teams.</li>
<li>Active listening, clear expression, and constructive feedback are essential team communication skills.</li>
<li>Conflict is natural — address early, focus on issues not people, seek common ground.</li>
<li>Emotions are contagious — model positivity and support struggling teammates.</li>
<li>Trust is built through vulnerability, consistency, confidentiality, and fairness.</li>
</ul>
`;

const LESSON_EI_8_CONTENT = `
<h2>Developing Your EI Practice</h2>

<h3>EI Is a Lifelong Practice</h3>
<p>Emotional intelligence is not a destination — it is a lifelong practice. Unlike IQ, which is relatively fixed, EQ can be continuously developed throughout your life. The key is consistent, intentional practice. Like physical fitness, emotional fitness requires regular exercise to maintain and improve.</p>

<h3>Creating Your EI Development Plan</h3>
<ol>
<li><strong>Assess your current level:</strong> Identify your strongest and weakest EI components. Use self-assessment tools, feedback from others, and reflection to understand where you are.</li>
<li><strong>Set specific goals:</strong> Choose 1-2 areas to focus on. Specific goals like "I will practice active listening in every conversation this week" are more effective than vague goals like "I will be more empathetic."</li>
<li><strong>Choose development activities:</strong> Select specific practices for each goal. Active listening practice, journaling, mindfulness meditation, feedback seeking — choose activities that fit your life and learning style.</li>
<li><strong>Track your progress:</strong> Keep a journal or log of your EI practice. Record what you did, what you learned, and how you improved. Review weekly and monthly.</li>
<li><strong>Seek accountability:</strong> Share your goals with a trusted friend, mentor, or coach. Regular check-ins keep you committed and provide external perspective.</li>
</ol>

<h3>Daily EI Practices</h3>
<ul>
<li><strong>Morning intention:</strong> Start each day with an EI intention. "Today I will listen more than I speak" or "Today I will pause before reacting."</li>
<li><strong>Emotional check-ins:</strong> Three times daily (morning, midday, evening), pause and ask: "What am I feeling right now? Why? How is it affecting my behavior?"</li>
<li><strong>Mindfulness meditation:</strong> 5-10 minutes daily. Focus on breath, observe thoughts without judgment. Builds self-awareness and self-regulation.</li>
<li><strong>Active listening practice:</strong> In one conversation per day, practice full active listening. Do not interrupt, reflect back what you hear, ask clarifying questions.</li>
<li><strong>Gratitude reflection:</strong> Before bed, write down three things you are grateful for and one relationship you appreciate. This builds positive emotional patterns.</li>
</ul>

<h3>Weekly EI Practices</h3>
<ul>
<li><strong>Journaling:</strong> Write about emotional experiences from the week. What triggered strong emotions? How did you respond? What could you do differently?</li>
<li><strong>Feedback seeking:</strong> Ask one person for feedback on your emotional intelligence. "How did I handle that meeting?" "Was I clear in my communication?"</li>
<li><strong>Relationship investment:</strong> Spend quality time with someone important to you. Invest in relationships without agenda or expectation.</li>
<li><strong>Reflection:</strong> Review the week's interactions. Where did you demonstrate high EI? Where did you struggle? What patterns do you notice?</li>
</ul>

<h3>Overcoming EI Development Challenges</h3>
<ul>
<li><strong>Resistance to feedback:</strong> Feedback can be uncomfortable but is essential for growth. Approach feedback with curiosity, not defensiveness. "Thank you for telling me this. Can you give me an example?"</li>
<li><strong>Consistency:</strong> EI practice requires regular effort. Set reminders, link practices to existing habits, and be patient with yourself.</li>
<li><strong>Setbacks:</strong> You will have bad days. You will react poorly sometimes. This is normal. The goal is progress, not perfection. Learn from setbacks and continue.</li>
<li><strong>Cultural resistance:</strong> Some workplace cultures undervalue emotional skills. Lead by example — demonstrate the value of EI through your leadership and interactions.</li>
</ul>

<h3>EI Resources for Continued Learning</h3>
<ul>
<li><strong>Books:</strong> "Emotional Intelligence" by Daniel Goleman, "Dare to Lead" by Brené Brown, "Crucial Conversations" by Patterson et al.</li>
<li><strong>Podcasts:</strong> "The Tim Ferriss Show," "WorkLife with Adam Grant," "Unlocking Us with Brené Brown."</li>
<li><strong>Courses:</strong> Coursera's "Inspiring Leadership Through Emotional Intelligence," LinkedIn Learning EI courses.</li>
<li><strong>Practice communities:</strong> Toastmasters (public speaking and leadership), Toastmasters (communication), Mastermind groups.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>EI is a lifelong practice — it can be continuously developed.</li>
<li>Create a specific development plan with goals, activities, and accountability.</li>
<li>Daily practices: morning intention, emotional check-ins, mindfulness, active listening, gratitude.</li>
<li>Weekly practices: journaling, feedback seeking, relationship investment, reflection.</li>
<li>Approach feedback with curiosity, not defensiveness. Progress, not perfection.</li>
</ul>
`;

const LESSON_CC_1_CONTENT = `
<h2>What is Cloud Computing</h2>

<h3>The Cloud Revolution</h3>
<p>Cloud computing has transformed how businesses and individuals use technology. Instead of owning physical servers and infrastructure, you can access computing resources — servers, storage, databases, networking, software — over the internet on a pay-as-you-go basis. This shift has democratized technology access, enabling startups and small businesses in Africa to compete with global corporations without massive upfront investment.</p>

<p>For African youth, cloud computing represents both a career opportunity and a tool for innovation. Understanding cloud concepts opens doors to high-paying careers in IT, enables you to build scalable applications, and provides access to enterprise-grade technology at minimal cost.</p>

<h3>How Cloud Computing Works</h3>
<p>Think of cloud computing like electricity. Before the electrical grid, every building needed its own generator — expensive, inefficient, and hard to maintain. The electrical grid made electricity a utility — you plug in and pay for what you use. Cloud computing does the same for computing resources. Instead of buying and maintaining servers, you rent them from cloud providers and pay only for what you use.</p>

<p>When you use Gmail, Google Drive, Dropbox, or Netflix, you are using cloud computing. Your data and applications are not on your phone or computer — they are on servers in data centers managed by cloud providers. You access them through the internet.</p>

<h3>Types of Cloud Computing</h3>
<ul>
<li><strong>Public Cloud:</strong> Resources are shared among multiple users over the internet. Owned and operated by third-party providers (AWS, Google Cloud, Microsoft Azure). Most affordable and accessible option.</li>
<li><strong>Private Cloud:</strong> Resources are dedicated to a single organization. More secure and customizable but more expensive. Used by large enterprises with strict security requirements.</li>
<li><strong>Hybrid Cloud:</strong> Combines public and private clouds, allowing data and applications to move between them. Offers flexibility and optimization.</li>
</ul>

<h3>Benefits of Cloud Computing</h3>
<ul>
<li><strong>Cost savings:</strong> No upfront hardware costs. Pay only for what you use. This is particularly valuable for African startups with limited capital.</li>
<li><strong>Scalability:</strong> Scale resources up or down instantly based on demand. Handle traffic spikes without investing in permanent infrastructure.</li>
<li><strong>Accessibility:</strong> Access your data and applications from anywhere with an internet connection. Critical for remote work and distributed teams.</li>
<li><strong>Reliability:</strong> Cloud providers offer redundancy and backup across multiple data centers. Your data is safer in the cloud than on a single hard drive.</li>
<li><strong>Security:</strong> Major cloud providers invest billions in security — far more than most organizations can afford independently.</li>
<li><strong>Innovation:</strong> Access to cutting-edge technologies like AI, machine learning, and big data analytics without building infrastructure.</li>
</ul>

<h3>Cloud Computing in Africa</h3>
<p>Cloud adoption is growing rapidly across Africa:</p>
<ul>
<li><strong>Local data centers:</strong> AWS, Microsoft Azure, and Google Cloud are establishing data centers in Africa (Cape Town, Lagos, Nairobi). This reduces latency and improves performance for African users.</li>
<li><strong>SME adoption:</strong> Small and medium enterprises are increasingly using cloud services to reduce costs and improve efficiency.</li>
<li><strong>Government digitization:</strong> African governments are moving services to the cloud to improve access and efficiency.</li>
<li><strong>Startup ecosystem:</strong> African startups are building on cloud platforms, benefiting from scalability and low upfront costs.</li>
<li><strong>Mobile-first cloud:</strong> Africa's mobile-first approach means cloud services optimized for mobile access are particularly valuable.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cloud computing provides computing resources over the internet on a pay-as-you-go basis.</li>
<li>Three types: public (shared), private (dedicated), hybrid (combined).</li>
<li>Benefits: cost savings, scalability, accessibility, reliability, security, innovation.</li>
<li>Cloud adoption is growing rapidly in Africa with local data centers and increasing SME adoption.</li>
<li>Understanding cloud computing opens doors to high-paying careers and enables innovation.</li>
</ul>
`;

const LESSON_CC_2_CONTENT = `
<h2>Cloud Service Models (IaaS, PaaS, SaaS)</h2>

<h3>Understanding Service Models</h3>
<p>Cloud computing is delivered through three main service models, each offering different levels of control, flexibility, and management. Understanding these models helps you choose the right approach for your needs and opens up different career specializations.</p>

<h3>Infrastructure as a Service (IaaS)</h3>
<p>IaaS provides virtualized computing resources over the internet. You rent IT infrastructure — servers, virtual machines, storage, networks, operating systems — from a cloud provider on a pay-as-you-go basis.</p>
<ul>
<li><strong>What you manage:</strong> Applications, data, runtime, middleware, operating systems.</li>
<li><strong>Provider manages:</strong> Virtualization, servers, storage, networking.</li>
<li><strong>Examples:</strong> AWS EC2, Google Compute Engine, Microsoft Azure Virtual Machines.</li>
<li><strong>Use cases:</strong> Website hosting, development environments, data storage and processing, testing environments.</li>
<li><strong>Analogy:</strong> Renting an empty office space. You bring your furniture, equipment, and staff. The landlord provides the building, utilities, and maintenance.</li>
</ul>
<p>IaaS is ideal when you need maximum control and flexibility. You decide the operating system, middleware, and applications. African startups often start with IaaS because it provides the most control at the lowest cost.</p>

<h3>Platform as a Service (PaaS)</h3>
<p>PaaS provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining infrastructure.</p>
<ul>
<li><strong>What you manage:</strong> Applications and data.</li>
<li><strong>Provider manages:</strong> Runtime, middleware, OS, virtualization, servers, storage, networking.</li>
<li><strong>Examples:</strong> Google App Engine, Heroku, AWS Elastic Beanstalk, Microsoft Azure App Service.</li>
<li><strong>Use cases:</strong> Web application development, API development, mobile app backends, business analytics.</li>
<li><strong>Analogy:</strong> Renting a fully equipped office. Furniture, internet, and utilities are included. You just bring your work and your team.</li>
</ul>
<p>PaaS is ideal for developers who want to focus on writing code without managing infrastructure. It accelerates development and reduces operational complexity.</p>

<h3>Software as a Service (SaaS)</h3>
<p>SaaS delivers software applications over the internet, on a subscription basis. Cloud providers host and manage the software application and underlying infrastructure.</p>
<ul>
<li><strong>What you manage:</strong> Your data and how you use the software.</li>
<li><strong>Provider manages:</strong> Everything else — application, data, runtime, middleware, OS, infrastructure.</li>
<li><strong>Examples:</strong> Gmail, Google Workspace, Microsoft 365, Salesforce, Slack, Zoom, Canva.</li>
<li><strong>Use cases:</strong> Email, collaboration, CRM, accounting, project management, design.</li>
<li><strong>Analogy:</strong> Staying at a hotel. Everything is provided — room, bed, utilities, cleaning. You just use the services.</li>
</ul>
<p>SaaS is the most common cloud model most people interact with daily. Every time you use Gmail, Dropbox, or Netflix, you are using SaaS.</p>

<h3>Choosing the Right Model</h3>
<ul>
<li><strong>Use IaaS when:</strong> You need maximum control, have specific configuration requirements, or are building custom applications.</li>
<li><strong>Use PaaS when:</strong> You want to focus on application development without managing infrastructure.</li>
<li><strong>Use SaaS when:</strong> You need ready-to-use software for common business functions.</li>
</ul>

<h3>Serverless Computing</h3>
<p>A newer model that extends PaaS — you write code and the cloud provider automatically manages the infrastructure. You pay only for the compute time your code actually uses, not for idle servers. AWS Lambda, Google Cloud Functions, and Azure Functions are popular serverless platforms.</p>

<h3>Key Takeaways</h3>
<ul>
<li>IaaS provides virtualized infrastructure — maximum control, you manage applications and data.</li>
<li>PaaS provides development platforms — focus on code, provider manages infrastructure.</li>
<li>SaaS provides ready-to-use software — just use it, provider manages everything.</li>
<li>Choose based on your need for control, development focus, or ready-to-use functionality.</li>
<li>Serverless computing extends PaaS — pay only for actual compute time used.</li>
</ul>
`;

const LESSON_CC_3_CONTENT = `
<h2>Major Cloud Providers Overview</h2>

<h3>The Big Three</h3>
<p>Three companies dominate the cloud computing market, collectively holding over 65% of global market share. Understanding each provider's strengths helps you choose the right platform for your projects and career.</p>

<h3>Amazon Web Services (AWS)</h3>
<p>AWS is the market leader with the largest share (around 31%) and most comprehensive service offering. Launched in 2006, it pioneered the cloud computing industry.</p>
<ul>
<li><strong>Strengths:</strong> Most services (200+), largest global infrastructure, most mature platform, extensive documentation and community.</li>
<li><strong>Key services:</strong> EC2 (virtual machines), S3 (storage), Lambda (serverless), RDS (databases), DynamoDB (NoSQL), CloudFront (CDN).</li>
<li><strong>Free tier:</strong> 12 months of free usage for many services, plus always-free tier for some services.</li>
<li><strong>Africa presence:</strong> Cape Town region launched in 2020. CloudFront edge locations across Africa.</li>
<li><strong>Best for:</strong> Enterprises, startups needing scalability, complex architectures, wide range of services.</li>
<li><strong>Certifications:</strong> AWS Certified Cloud Practitioner, Solutions Architect, Developer, SysOps Administrator.</li>
</ul>

<h3>Google Cloud Platform (GCP)</h3>
<p>GCP is the fastest-growing major cloud provider, known for its strength in data analytics, machine learning, and open-source technologies. Market share around 10%.</p>
<ul>
<li><strong>Strengths:</strong> Data analytics and AI/ML, open-source friendly, Kubernetes (created by Google), competitive pricing, strong in containerization.</li>
<li><strong>Key services:</strong> Compute Engine (VMs), Cloud Storage, Cloud Functions (serverless), BigQuery (analytics), TensorFlow, Vertex AI (ML).</li>
<li><strong>Free tier:</strong> $300 free credits for 90 days, plus always-free tier for basic usage.</li>
<li><strong>Africa presence:</strong> Johannesburg region, with CDN edge locations across Africa.</li>
<li><strong>Best for:</strong> Data analytics, machine learning, Kubernetes workloads, cost-conscious startups.</li>
<li><strong>Certifications:</strong> Google Cloud Digital Leader, Associate Cloud Engineer, Professional Cloud Architect.</li>
</ul>

<h3>Microsoft Azure</h3>
<p>Azure is the second-largest cloud provider (around 23%), strong in enterprise environments and hybrid cloud. Deep integration with Microsoft products makes it popular in organizations already using Windows, Office 365, and Active Directory.</p>
<ul>
<li><strong>Strengths:</strong> Enterprise integration, hybrid cloud, Microsoft ecosystem (Office 365, Active Directory), .NET and Windows workloads.</li>
<li><strong>Key services:</strong> Virtual Machines, Blob Storage, Azure Functions, Azure SQL, Cosmos DB, Azure DevOps.</li>
<li><strong>Free tier:</strong> $200 free credits for 30 days, plus always-free tier for many services.</li>
<li><strong>Africa presence:</strong> South Africa regions (Johannesburg, Cape Town).</li>
<li><strong>Best for:</strong> Enterprise environments, Microsoft-heavy organizations, hybrid cloud, Windows workloads.</li>
<li><strong>Certifications:</strong> Azure Fundamentals, Azure Administrator, Azure Developer, Azure Solutions Architect.</li>
</ul>

<h3>Choosing a Provider</h3>
<ul>
<li><strong>For beginners:</strong> Start with any — the fundamentals transfer between providers. AWS has the most learning resources.</li>
<li><strong>For startups:</strong> GCP often offers the most generous free tiers and competitive pricing.</li>
<li><strong>For enterprise:</strong> AWS or Azure, depending on existing Microsoft investment.</li>
<li><strong>For data/ML:</strong> GCP has the strongest data analytics and machine learning offerings.</li>
<li><strong>For career:</strong> AWS certifications are most widely recognized, but all three are valuable.</li>
</ul>

<h3>Other Notable Providers</h3>
<ul>
<li><strong>DigitalOcean:</strong> Simple, developer-friendly cloud platform. Good for small projects and learning.</li>
<li><strong>Linode (Akamai):</strong> Affordable VPS hosting. Popular with developers and small businesses.</li>
<li><strong>Alibaba Cloud:</strong> Growing in Africa, particularly for businesses with Asian market connections.</li>
<li><strong>Huawei Cloud:</strong> Expanding in Africa with local data centers and partnerships.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>AWS is the market leader with most services and largest global infrastructure.</li>
<li>GCP excels in data analytics, machine learning, and Kubernetes. Fastest-growing.</li>
<li>Azure is strong in enterprise environments and Microsoft ecosystem integration.</li>
<li>All three have free tiers — start learning with no cost.</li>
<li>Certifications from any provider are valuable for career advancement.</li>
</ul>
`;

const LESSON_CC_4_CONTENT = `
<h2>Getting Started with AWS/GCP Free Tier</h2>

<h3>Learning by Doing</h3>
<p>The best way to learn cloud computing is by actually using cloud services. Both AWS and GCP offer free tiers that let you experiment with real cloud infrastructure at no cost. This lesson walks you through setting up accounts and launching your first cloud resources.</p>

<h3>Setting Up AWS Free Tier</h3>
<ol>
<li><strong>Create an AWS account:</strong> Go to aws.amazon.com and click "Create an AWS Account." You will need an email address, password, and payment method (credit or debit card). You will not be charged during the free tier period.</li>
<li><strong>Complete verification:</strong> AWS requires phone verification and payment method verification. This is standard security practice.</li>
<li><strong>Choose the Basic Support plan:</strong> Free support is sufficient for learning. Upgrade later if needed.</li>
<li><strong>Access the AWS Management Console:</strong> This is your web-based interface for managing AWS services. Bookmark it for easy access.</li>
<li><strong>Set up billing alerts:</strong> Go to Billing Dashboard and set up a budget alert to notify you if charges exceed a threshold (e.g., $5). This prevents unexpected charges.</li>
</ol>

<h3>Your First AWS Project: Host a Website</h3>
<ol>
<li><strong>Launch an EC2 instance:</strong> Go to EC2 dashboard, click "Launch Instance." Choose Amazon Linux 2 or Ubuntu (free tier eligible). Select t2.micro instance type. Create a key pair for SSH access. Configure security group to allow HTTP and SSH.</li>
<li><strong>Connect to your instance:</strong> Use SSH with your key pair to connect to the running instance.</li>
<li><strong>Install a web server:</strong> Install Apache or Nginx on the instance. Upload a simple HTML page.</li>
<li><strong>Access your website:</strong> Use the public IP address of your EC2 instance to view your website in a browser.</li>
<li><strong>Stop your instance:</strong> When done, stop the instance to avoid charges beyond free tier. Instances in stopped state do not incur compute charges.</li>
</ol>

<h3>Setting Up GCP Free Tier</h3>
<ol>
<li><strong>Create a GCP account:</strong> Go to cloud.google.com and sign in with your Google account. New users receive $300 in free credits for 90 days.</li>
<li><strong>Complete billing setup:</strong> Add a payment method for verification. You will not be charged unless you explicitly upgrade to a paid plan.</li>
<li><strong>Access the GCP Console:</strong> console.cloud.google.com is your management interface.</li>
<li><strong>Enable billing alerts:</strong> Set up budget alerts in the Billing section.</li>
</ol>

<h3>Your First GCP Project: Deploy a Web App</h3>
<ol>
<li><strong>Create a new project:</strong> In the GCP Console, create a new project with a descriptive name.</li>
<li><strong>Deploy to App Engine:</strong> Use the Cloud Shell (browser-based terminal) to deploy a simple web application. Google provides sample apps in Python, Node.js, Java, and other languages.</li>
<li><strong>Access your app:</strong> Once deployed, your app is accessible via a public URL.</li>
<li><strong>Explore other services:</strong> Try Cloud Storage (upload files), Cloud Functions (serverless code), or BigQuery (data analysis).</li>
</ol>

<h3>Free Tier Best Practices</h3>
<ul>
<li><strong>Always set billing alerts:</strong> Get notified before you exceed free tier limits.</li>
<li><strong>Monitor usage:</strong> Check your billing dashboard regularly to understand your usage patterns.</li>
<li><strong>Stop unused resources:</strong> Running instances incur charges. Stop or delete resources when not in use.</li>
<li><strong>Read free tier limits:</strong> Each service has specific free tier limits (hours, storage, data transfer). Understand these to avoid surprises.</li>
<li><strong>Use free tier eligible services:</strong> Look for the "Free Tier Eligible" badge when selecting services.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Both AWS and GCP offer free tiers for hands-on learning at no cost.</li>
<li>Always set billing alerts to prevent unexpected charges.</li>
<li>Start with simple projects: hosting a website, deploying a web app, storing files.</li>
<li>Stop unused resources to stay within free tier limits.</li>
<li>Learning by doing is the most effective way to build cloud skills.</li>
</ul>
`;

const LESSON_CC_5_CONTENT = `
<h2>Cloud Storage &amp; Databases</h2>

<h3>Cloud Storage</h3>
<p>Cloud storage lets you store and access data over the internet instead of on local hard drives. This provides accessibility from anywhere, automatic backup, scalability, and durability. Cloud storage is the foundation of modern applications.</p>

<h3>Types of Cloud Storage</h3>
<ul>
<li><strong>Object storage:</strong> Stores data as objects (files) in buckets (containers). Best for unstructured data — images, videos, documents, backups. Examples: AWS S3, Google Cloud Storage, Azure Blob Storage.</li>
<li><strong>Block storage:</strong> Stores data in fixed-size blocks, like a hard drive. Best for databases and operating systems that need fast, random access. Examples: AWS EBS, Google Persistent Disk.</li>
<li><strong>File storage:</strong> Stores data in a file system hierarchy (folders and files). Best for shared file systems and content management. Examples: AWS EFS, Google Filestore.</li>
</ul>

<h3>Using AWS S3</h3>
<ol>
<li>Create a bucket (container for objects) in the S3 console.</li>
<li>Upload files by dragging and dropping or using the upload wizard.</li>
<li>Set permissions to control who can access your files.</li>
<li>Access files via the AWS console, SDK, or API.</li>
<li>Configure lifecycle policies to automatically move old data to cheaper storage or delete it.</li>
</ol>
<p>S3 is one of the most widely used cloud services. It stores trillions of objects and handles millions of requests per second. Free tier includes 5GB of storage for 12 months.</p>

<h3>Cloud Databases</h3>
<p>Cloud databases provide all the benefits of cloud computing — scalability, availability, managed operations — for structured data.</p>

<h3>Types of Cloud Databases</h3>
<ul>
<li><strong>Relational (SQL):</strong> Structured data in tables with rows and columns. ACID compliant. Best for transactional data, reporting, and complex queries. Examples: AWS RDS (MySQL, PostgreSQL, SQL Server), Google Cloud SQL, Azure SQL Database.</li>
<li><strong>NoSQL:</strong> Flexible data models (key-value, document, column-family, graph). Best for unstructured data, real-time applications, and massive scale. Examples: AWS DynamoDB, Google Firestore, MongoDB Atlas.</li>
<li><strong>Data warehouses:</strong> Optimized for analytics and reporting on large datasets. Examples: Google BigQuery, AWS Redshift, Azure Synapse Analytics.</li>
</ul>

<h3>Choosing the Right Database</h3>
<ul>
<li><strong>Use relational (SQL) when:</strong> Data is structured, you need ACID compliance, complex queries, or joins between tables.</li>
<li><strong>Use NoSQL when:</strong> Data is unstructured, you need high scalability, flexible schemas, or low-latency access.</li>
<li><strong>Use data warehouse when:</strong> You need to analyze large datasets for business intelligence and reporting.</li>
</ul>

<h3>Database Best Practices</h3>
<ul>
<li><strong>Back up regularly:</strong> Configure automated backups. Test restoration procedures.</li>
<li><strong>Secure access:</strong> Use strong passwords, encrypt connections, restrict IP access.</li>
<li><strong>Optimize queries:</strong> Poor queries cause performance issues and higher costs. Use indexes and query optimization.</li>
<li><strong>Monitor performance:</strong> Use built-in monitoring tools to track database health and performance.</li>
<li><strong>Right-size:</strong> Start small and scale up as needed. Do not over-provision database resources.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cloud storage provides accessible, scalable, durable data storage over the internet.</li>
<li>Three types: object (S3), block (EBS), file (EFS) — choose based on access pattern.</li>
<li>Cloud databases come in relational (SQL), NoSQL, and data warehouse varieties.</li>
<li>Choose based on data structure, query patterns, and scalability needs.</li>
<li>Always secure, back up, and monitor your databases.</li>
</ul>
`;

const LESSON_CC_6_CONTENT = `
<h2>Serverless Computing</h2>

<h3>What is Serverless?</h3>
<p>Serverless computing is a cloud model where you write code and the cloud provider automatically manages the infrastructure. You do not provision, scale, or maintain servers — you just deploy your code and it runs. The name "serverless" is a misnomer — there are still servers — but you do not manage them.</p>

<p>Serverless is revolutionary because it eliminates infrastructure management, scales automatically, and charges only for actual compute time. This makes it ideal for startups, event-driven applications, and developers who want to focus on code, not operations.</p>

<h3>How Serverless Works</h3>
<ol>
<li><strong>Write your function:</strong> Write code for a specific task (e.g., process an image, send an email, handle an API request).</li>
<li><strong>Deploy to cloud:</strong> Upload your function to the cloud provider. It sits idle, waiting for triggers.</li>
<li><strong>Trigger executes:</strong> When an event occurs (HTTP request, database change, file upload), the function runs automatically.</li>
<li><strong>Pay per execution:</strong> You pay only for the compute time your function actually uses. No charge when idle.</li>
</ol>

<h3>Serverless Platforms</h3>
<ul>
<li><strong>AWS Lambda:</strong> The original serverless platform. Supports Python, Node.js, Java, Go, .NET, and more. Free tier includes 1 million requests per month.</li>
<li><strong>Google Cloud Functions:</strong> Google's serverless offering. Integrates well with other GCP services. Free tier includes 2 million invocations per month.</li>
<li><strong>Azure Functions:</strong> Microsoft's serverless platform. Strong integration with Azure services and .NET ecosystem.</li>
<li><strong>Vercel/Netlify Functions:</strong> Serverless functions optimized for web applications and JAMstack.</li>
</ul>

<h3>Use Cases for Serverless</h3>
<ul>
<li><strong>API backends:</strong> Build REST APIs that scale automatically with traffic.</li>
<li><strong>Data processing:</strong> Process uploaded files, transform data, or generate reports.</li>
<li><strong>Real-time file processing:</strong> Automatically resize images, convert formats, or extract metadata when files are uploaded.</li>
<li><strong>Scheduled tasks:</strong> Run code on a schedule — daily reports, cleanup tasks, backups.</li>
<li><strong>Chatbots:</strong> Build conversational interfaces that respond to user messages.</li>
<li><strong>IoT backends:</strong> Process data from IoT devices at scale.</li>
</ul>

<h3>Serverless vs. Traditional</h3>
<ul>
<li><strong>Traditional (EC2/VMs):</strong> You manage servers 24/7, pay for idle time, scale manually, handle updates and security patches. Best for long-running applications, stateful workloads, or when you need specific OS configurations.</li>
<li><strong>Serverless (Lambda/Functions):</strong> Provider manages servers, pay only when code runs, scales automatically, provider handles updates. Best for event-driven, short-lived tasks, APIs, and microservices.</li>
</ul>

<h3>Serverless Limitations</h3>
<ul>
<li><strong>Cold starts:</strong> First invocation may have latency as the provider spins up the function.</li>
<li><strong>Execution limits:</strong> Functions have time limits (typically 5-15 minutes). Not suitable for long-running processes.</li>
<li><strong>Vendor lock-in:</strong> Serverless code often uses provider-specific APIs, making migration difficult.</li>
<li><strong>Debugging complexity:</strong> Distributed serverless architectures can be harder to debug than monolithic applications.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Serverless eliminates infrastructure management — write code, deploy, run.</li>
<li>Pay only for actual compute time — no charge when idle.</li>
<li>AWS Lambda, Google Cloud Functions, and Azure Functions are the major platforms.</li>
<li>Best for event-driven tasks, APIs, data processing, and scheduled jobs.</li>
<li>Consider limitations: cold starts, execution limits, and vendor lock-in.</li>
</ul>
`;

const LESSON_CC_7_CONTENT = `
<h2>Cloud Security Basics</h2>

<h3>Cloud Security Shared Responsibility</h3>
<p>Cloud security follows a shared responsibility model. The cloud provider secures the infrastructure (data centers, hardware, networking). You secure what you put in the cloud (data, applications, access management). Understanding this division is critical — many security incidents result from customers misunderstanding their responsibilities.</p>

<h3>Key Cloud Security Concepts</h3>
<ul>
<li><strong>Identity and Access Management (IAM):</strong> Controls who can access what. Use strong passwords, multi-factor authentication (MFA), and principle of least privilege (give minimum necessary access).</li>
<li><strong>Encryption:</strong> Scrambles data so only authorized parties can read it. Encrypt data at rest (stored data) and in transit (moving data). Most cloud providers offer encryption by default.</li>
<li><strong>Network security:</strong> Use security groups (firewall rules) to control inbound and outbound traffic. Restrict access to known IP addresses. Use VPN for sensitive access.</li>
<li><strong>Data backup:</strong> Regularly back up data to separate locations. Test restoration procedures. Automate backups where possible.</li>
<li><strong>Monitoring and logging:</strong> Enable logging for all cloud services. Monitor for unusual activity. Set up alerts for security events.</li>
</ul>

<h3>Common Cloud Security Threats</h3>
<ul>
<li><strong>Misconfigured storage:</strong> Publicly exposed data buckets (S3, Cloud Storage) are the most common cloud security issue. Always check permissions.</li>
<li><strong>Weak credentials:</strong> Default passwords, weak passwords, and no MFA make accounts vulnerable. Use strong, unique passwords and enable MFA.</li>
<li><strong>Insecure APIs:</strong> APIs without authentication or with weak authentication expose data and functionality.</li>
<li><strong>Insider threats:</strong> Employees or contractors with excessive access can accidentally or intentionally cause damage.</li>
<li><strong>Account compromise:</strong> Phishing, credential theft, or social engineering can give attackers access to your cloud account.</li>
</ul>

<h3>Security Best Practices</h3>
<ol>
<li><strong>Enable MFA everywhere:</strong> Multi-factor authentication is the single most effective security measure. Enable it on all accounts.</li>
<li><strong>Use strong passwords:</strong> Minimum 12 characters, mix of letters, numbers, symbols. Use a password manager.</li>
<li><strong>Apply least privilege:</strong> Give users and services only the minimum permissions they need. Review permissions regularly.</li>
<li><strong>Encrypt everything:</strong> Enable encryption at rest and in transit. Use provider-managed encryption for simplicity.</li>
<li><strong>Monitor and log:</strong> Enable CloudTrail (AWS), Cloud Audit Logs (GCP), or Activity Log (Azure). Review logs regularly.</li>
<li><strong>Keep software updated:</strong> Apply security patches promptly. Use managed services that handle updates automatically.</li>
<li><strong>Backup regularly:</strong> Automate backups and test restoration. Follow the 3-2-1 rule: 3 copies, 2 different media, 1 offsite.</li>
</ol>

<h3>Cloud Security in Africa</h3>
<ul>
<li><strong>Data sovereignty:</strong> Some African countries require data to be stored within national borders. Choose providers with local data centers.</li>
<li><strong>Compliance:</strong> Understand local data protection regulations (POPIA in South Africa, NDPR in Nigeria, Kenya Data Protection Act).</li>
<li><strong>Cost-effective security:</strong> Cloud providers offer security tools that would be expensive to build independently. Take advantage of built-in security features.</li>
<li><strong>Security awareness:</strong> Invest in security training for all team members. Humans are the weakest link in security.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cloud security is a shared responsibility — provider secures infrastructure, you secure your data and access.</li>
<li>Enable MFA, use strong passwords, apply least privilege, encrypt everything.</li>
<li>Common threats: misconfigured storage, weak credentials, insecure APIs, insider threats.</li>
<li>Monitor and log all activity, keep software updated, backup regularly.</li>
<li>Understand local data protection regulations and choose providers with local data centers.</li>
</ul>
`;

const LESSON_CC_8_CONTENT = `
<h2>Cloud Career Pathways</h2>

<h3>Cloud Computing Careers</h3>
<p>Cloud computing is one of the fastest-growing and highest-paying sectors in technology. The demand for cloud professionals far exceeds supply, creating abundant opportunities for African youth with cloud skills. Cloud careers span technical, architectural, and business roles.</p>

<h3>Entry-Level Cloud Careers</h3>
<ul>
<li><strong>Cloud Support Associate:</strong> Help customers troubleshoot cloud issues. Requires basic cloud knowledge and communication skills. Starting salary: $40,000-$60,000 globally, competitive locally.</li>
<li><strong>Junior Cloud Engineer:</strong> Deploy, manage, and monitor cloud infrastructure. Requires hands-on experience with one major cloud provider.</li>
<li><strong>Cloud Sales Associate:</strong> Sell cloud solutions to businesses. Combines technical knowledge with sales skills.</li>
<li><strong>DevOps Junior:</strong> Automate deployment and infrastructure. Requires basic scripting and cloud knowledge.</li>
</ul>

<h3>Mid-Level Cloud Careers</h3>
<ul>
<li><strong>Cloud Engineer:</strong> Design, implement, and manage cloud infrastructure. Requires 2-5 years of experience and cloud certifications.</li>
<li><strong>Solutions Architect:</strong> Design cloud solutions that meet business requirements. Requires deep technical knowledge and business understanding.</li>
<li><strong>DevOps Engineer:</strong> Build and maintain CI/CD pipelines, automate infrastructure, improve development workflows.</li>
<li><strong>Cloud Security Engineer:</strong> Implement and manage cloud security controls, conduct audits, respond to incidents.</li>
<li><strong>Data Engineer (Cloud):</strong> Build data pipelines and analytics platforms on cloud infrastructure.</li>
</ul>

<h3>Senior Cloud Careers</h3>
<ul>
<li><strong>Senior Solutions Architect:</strong> Lead complex cloud architecture projects and mentor junior architects.</li>
<li><strong>Cloud Platform Lead:</strong> Manage cloud teams and strategy for organizations.</li>
<li><strong>Cloud Consultant:</strong> Advise organizations on cloud strategy, migration, and optimization. Can be independent or with a consulting firm.</li>
<li><strong>Cloud Product Manager:</strong> Define and manage cloud product roadmaps. Combines technical knowledge with product management skills.</li>
</ul>

<h3>Certification Pathways</h3>
<ul>
<li><strong>Start with fundamentals:</strong> AWS Cloud Practitioner, Google Cloud Digital Leader, or Azure Fundamentals. These provide broad cloud knowledge without deep technical specialization.</li>
<li><strong>Choose a specialty:</strong> After fundamentals, specialize based on your interests:
<ul>
<li><strong>Architecture:</strong> AWS Solutions Architect, Google Professional Cloud Architect</li>
<li><strong>DevOps:</strong> AWS DevOps Engineer, Google Professional DevOps Engineer</li>
<li><strong>Security:</strong> AWS Security Specialty, Google Professional Cloud Security Engineer</li>
<li><strong>Data:</strong> AWS Data Analytics, Google Professional Data Engineer</li>
</ul></li>
<li><strong>Certification value:</strong> Certifications demonstrate competence to employers and increase earning potential. Certified professionals earn 20-30% more than non-certified peers.</li>
</ul>

<h3>Building Cloud Skills</h3>
<ul>
<li><strong>Free tier labs:</strong> Use AWS and GCP free tiers to practice hands-on. Build projects, experiment with services, and document your learning.</li>
<li><strong>Online courses:</strong> A Cloud Guru, Linux Academy, Coursera, and YouTube offer comprehensive cloud training.</li>
<li><strong>Personal projects:</strong> Build real applications on cloud platforms. Deploy a website, build an API, create a data pipeline. Real projects demonstrate skills better than certifications alone.</li>
<li><strong>Open source contributions:</strong> Contribute to open-source cloud projects. This builds skills, creates portfolio pieces, and connects you with the community.</li>
<li><strong>Cloud communities:</strong> Join local and online cloud communities. Attend meetups, participate in forums, and connect with other learners.</li>
</ul>

<h3>African Cloud Opportunities</h3>
<ul>
<li><strong>Local cloud providers:</strong> Companies like Africa Data Centres, MainOne, and others are building cloud infrastructure across Africa.</li>
<li><strong>Government digitization:</strong> African governments are moving services to the cloud, creating demand for cloud professionals.</li>
<li><strong>Startup ecosystem:</strong> African startups are building on cloud platforms, creating opportunities for cloud-native development.</li>
<li><strong>Remote work:</strong> Cloud skills enable remote work for international companies, providing access to global salaries while living in Africa.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cloud computing is one of the fastest-growing and highest-paying technology sectors.</li>
<li>Entry-level careers: cloud support, junior engineer, cloud sales.</li>
<li>Start with fundamentals certifications, then specialize based on interests.</li>
<li>Build skills through free tier labs, online courses, and personal projects.</li>
<li>African cloud opportunities include local providers, government digitization, and remote work.</li>
</ul>
`;

const LESSON_DP_1_CONTENT = `
<h2>Why Data Privacy Matters</h2>

<h3>Your Data Has Value</h3>
<p>Every click, search, purchase, location check-in, and social media post generates data. This data has enormous value — to you, to companies, and to criminals. Understanding data privacy is essential for protecting yourself in the digital age. Data privacy is not about having something to hide — it is about maintaining control over your personal information.</p>

<p>In Africa, data privacy is increasingly important as digital adoption accelerates. Mobile money transactions, social media usage, and online services generate vast amounts of personal data. Without proper protection, this data can be exploited for identity theft, financial fraud, manipulation, and discrimination.</p>

<h3>What is Personal Data?</h3>
<p>Personal data is any information that can identify you directly or indirectly:</p>
<ul>
<li><strong>Direct identifiers:</strong> Name, email, phone number, national ID number, biometric data (fingerprints, face).</li>
<li><strong>Indirect identifiers:</strong> IP address, device ID, location data, browsing history, purchase history.</li>
<li><strong>Sensitive data:</strong> Health records, financial information, political opinions, religious beliefs, sexual orientation. This requires extra protection.</li>
</ul>

<h3>Why Data Privacy Matters</h3>
<ul>
<li><strong>Identity theft:</strong> Stolen personal data can be used to open bank accounts, take loans, or commit fraud in your name. In Africa, identity theft cases are growing rapidly as digital services expand.</li>
<li><strong>Financial loss:</strong> Stolen financial data (bank details, mobile money PINs) leads to direct financial theft.</li>
<li><strong>Reputation damage:</strong> Private information exposed publicly can damage personal and professional reputation.</li>
<li><strong>Discrimination:</strong> Data about your health, ethnicity, or beliefs could be used to deny opportunities.</li>
<li><strong>Manipulation:</strong> Detailed personal data enables targeted manipulation through advertising, propaganda, and social engineering.</li>
<li><strong>Loss of autonomy:</strong> When others know everything about you, they can influence your decisions without your awareness.</li>
</ul>

<h3>African Data Protection Landscape</h3>
<p>African countries are developing data protection frameworks:</p>
<ul>
<li><strong>South Africa:</strong> POPIA (Protection of Personal Information Act) — comprehensive data protection law.</li>
<li><strong>Nigeria:</strong> NDPR (Nigeria Data Protection Regulation) — requires data protection officers and impact assessments.</li>
<li><strong>Kenya:</strong> Data Protection Act 2019 — aligns with GDPR principles.</li>
<li><strong>Ghana:</strong> Data Protection Act 2012 — establishes data protection commission.</li>
<li><strong>AU Convention:</strong> The African Union Convention on Cyber Security and Personal Data Protection provides a continental framework.</li>
</ul>

<h3>Data Privacy Principles</h3>
<ol>
<li><strong>Consent:</strong> Organizations must obtain your permission before collecting your data. You have the right to say no.</li>
<li><strong>Purpose limitation:</strong> Data should only be collected for specific, legitimate purposes — not used for unrelated purposes.</li>
<li><strong>Data minimization:</strong> Only collect data that is necessary for the stated purpose. Do not collect more than needed.</li>
<li><strong>Accuracy:</strong> Organizations must keep your data accurate and up to date.</li>
<li><strong>Storage limitation:</strong> Data should not be kept longer than necessary for its purpose.</li>
<li><strong>Security:</strong> Organizations must protect your data from unauthorized access, loss, or damage.</li>
<li><strong>Accountability:</strong> Organizations are responsible for demonstrating compliance with these principles.</li>
</ol>

<h3>Your Data Privacy Rights</h3>
<ul>
<li><strong>Right to know:</strong> You have the right to know what data is collected about you and how it is used.</li>
<li><strong>Right to access:</strong> You can request a copy of all data an organization holds about you.</li>
<li><strong>Right to rectification:</strong> You can request correction of inaccurate data.</li>
<li><strong>Right to deletion:</strong> You can request that your data be deleted (with some exceptions).</li>
<li><strong>Right to object:</strong> You can object to certain processing of your data, including direct marketing.</li>
<li><strong>Right to portability:</strong> You can request your data in a format that allows transfer to another service.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Data privacy is about maintaining control over your personal information.</li>
<li>Personal data includes direct identifiers, indirect identifiers, and sensitive information.</li>
<li>Risks include identity theft, financial loss, reputation damage, and manipulation.</li>
<li>African countries are developing comprehensive data protection frameworks.</li>
<li>You have rights: know, access, rectify, delete, object, and port your data.</li>
</ul>
`;

const LESSON_DP_2_CONTENT = `
<h2>Common Cyber Threats</h2>

<h3>Understanding Cyber Threats</h3>
<p>Cyber threats are malicious attempts to access, damage, or disrupt computer systems, networks, and data. Understanding these threats is the first step to protecting yourself. Cybercriminals use increasingly sophisticated methods, but many attacks rely on human error — meaning awareness and good habits are your strongest defenses.</p>

<h3>Phishing</h3>
<p>Phishing is the most common cyber attack. Attackers send fraudulent emails, messages, or calls that appear to be from legitimate sources, tricking victims into revealing personal information or clicking malicious links.</p>
<ul>
<li><strong>Email phishing:</strong> Mass emails impersonating banks, social media, or government agencies. "Your account has been compromised — click here to verify."</li>
<li><strong>Spear phishing:</strong> Targeted attacks using personal information to make the message more convincing. "Hi [Your Name], I saw your post about [topic] — here is a relevant resource."</li>
<li><strong>Smishing:</strong> Phishing via SMS/text messages. "You have won a prize! Click this link to claim."</li>
<li><strong>Vishing:</strong> Phishing via phone calls. Caller ID can be spoofed to appear legitimate.</li>
</ul>
<p><strong>How to identify:</strong> Check sender email addresses carefully, look for urgency and threats, do not click suspicious links, verify by contacting the organization directly.</p>

<h3>Malware</h3>
<p>Malware (malicious software) is designed to damage or gain unauthorized access to systems:</p>
<ul>
<li><strong>Viruses:</strong> Attach to files or programs and spread when executed. Can corrupt data and damage systems.</li>
<li><strong>Ransomware:</strong> Encrypts your files and demands payment for the decryption key. Particularly devastating for businesses and individuals.</li>
<li><strong>Spyware:</strong> Secretly monitors your activity, collecting passwords, browsing habits, and personal information.</li>
<li><strong>Trojans:</strong> Disguised as legitimate software but contains hidden malicious code.</li>
<li><strong>Keyloggers:</strong> Record every keystroke, capturing passwords and sensitive information as you type.</li>
</ul>
<p><strong>Protection:</strong> Keep software updated, use antivirus, do not download from untrusted sources, do not click suspicious links.</p>

<h3>Identity Theft</h3>
<p>Identity thieves use stolen personal information to impersonate victims:</p>
<ul>
<li><strong>Financial identity theft:</strong> Opening bank accounts, credit cards, or taking loans in your name.</li>
<li><strong>Criminal identity theft:</strong> Providing your information when arrested, creating a criminal record in your name.</li>
<li><strong>Medical identity theft:</strong> Using your health insurance for medical services, corrupting your medical records.</li>
<li><strong>Synthetic identity theft:</strong> Combining real and fake information to create new identities.</li>
</ul>

<h3>Social Engineering</h3>
<p>Social engineering manipulates people into breaking security practices:</p>
<ul>
<li><strong>Pretexting:</strong> Creating a false scenario to extract information. "I am from IT support — I need your password to fix an issue."</li>
<li><strong>Baiting:</strong> Leaving infected USB drives in public places. Curious victims plug them in, installing malware.</li>
<li><strong>Quid pro quo:</strong> Offering something in exchange for information. "Complete this survey for a free airtime voucher."</li>
<li><strong>Tailgating:</strong> Following authorized people into secure areas without credentials.</li>
</ul>

<h3>Data Breaches</h3>
<p>Data breaches occur when organizations fail to protect your data:</p>
<ul>
<li><strong>What happens:</strong> Criminals gain access to databases containing personal information — names, emails, passwords, financial data.</li>
<li><strong>Your risk:</strong> If your data was in a breach, it can be used for identity theft, phishing, or sold on dark web markets.</li>
<li><strong>Check breaches:</strong> Use haveibeenpwned.com to check if your email was in known breaches.</li>
<li><strong>Response:</strong> Change passwords immediately, monitor accounts, enable MFA, watch for phishing attempts.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Phishing is the most common attack — verify sender addresses and do not click suspicious links.</li>
<li>Malware includes viruses, ransomware, spyware, and trojans — keep software updated and use antivirus.</li>
<li>Identity theft uses stolen information to impersonate you — monitor accounts and credit reports.</li>
<li>Social engineering manipulates people — be skeptical of unsolicited requests for information.</li>
<li>Data breaches expose personal information — check haveibeenpwned.com and change compromised passwords.</li>
</ul>
`;

const LESSON_DP_3_CONTENT = `
<h2>Password &amp; Authentication Security</h2>

<h3>Why Passwords Still Matter</h3>
<p>Despite advances in biometrics and passkeys, passwords remain the primary authentication method for most services. A weak password is like leaving your front door unlocked — it invites unauthorized access. Understanding how to create and manage strong passwords is fundamental to digital security.</p>

<h3>Creating Strong Passwords</h3>
<ul>
<li><strong>Length over complexity:</strong> A 16-character passphrase is stronger than a complex 8-character password. "I-love-Lagos-mornings-2026" is both strong and memorable.</li>
<li><strong>Use passphrases:</strong> Combine unrelated words with spaces or separators. "correct-horse-battery-staple" is easy to remember but extremely difficult to crack.</li>
<li><strong>Avoid predictable patterns:</strong> Do not use "password," "123456," your name, birthdate, or common words. These are the first things attackers try.</li>
<li><strong>Unique for every account:</strong> Never reuse passwords across accounts. If one account is compromised, all accounts with the same password are at risk.</li>
<li><strong>Mix character types:</strong> Include uppercase, lowercase, numbers, and symbols. But length matters more than complexity.</li>
</ul>

<h3>Password Managers</h3>
<p>A password manager is the single most important security tool you can use. It generates, stores, and auto-fills unique, strong passwords for every account.</p>
<ul>
<li><strong>How they work:</strong> You remember one master password. The manager generates and stores unique passwords for all your accounts. Auto-fill means you never have to type passwords.</li>
<li><strong>Recommended options:</strong> Bitwarden (free, open-source), 1Password, LastPass, Dashlane. Start with Bitwarden — it is free and excellent.</li>
<li><strong>Benefits:</strong> Unique passwords for every account, no need to remember multiple passwords, auto-fill on all devices, secure password sharing.</li>
<li><strong>Security:</strong> Your vault is encrypted with your master password. Even the password manager company cannot see your passwords. Choose a strong, memorable master password.</li>
</ul>

<h3>Multi-Factor Authentication (MFA)</h3>
<p>MFA adds a second layer of security beyond your password. Even if someone steals your password, they cannot access your account without the second factor.</p>
<ul>
<li><strong>SMS codes:</strong> A code sent to your phone via text message. Better than nothing but vulnerable to SIM swapping attacks.</li>
<li><strong>Authenticator apps:</strong> Google Authenticator, Authy, or Microsoft Authenticator generate time-based codes. More secure than SMS. Free and easy to set up.</li>
<li><strong>Hardware keys:</strong> Physical devices (YubiKey, Google Titan) that provide the strongest security. Plug into USB or tap on NFC. Most secure but cost $20-50.</li>
<li><strong>Biometrics:</strong> Fingerprint, face recognition, or iris scan. Convenient but cannot be changed if compromised.</li>
</ul>

<h3>MFA Best Practices</h3>
<ul>
<li><strong>Enable MFA on all important accounts:</strong> Email, banking, social media, cloud storage, password manager. This is non-negotiable.</li>
<li><strong>Prefer authenticator apps over SMS:</strong> SMS is vulnerable to SIM swapping attacks. Authenticator apps are more secure.</li>
<li><strong>Save backup codes:</strong> When setting up MFA, save backup codes in a secure location. These let you access your account if you lose your device.</li>
<li><strong>Consider a hardware key:</strong> For your most important accounts (email, password manager), a hardware key provides the strongest protection.</li>
</ul>

<h3>Passkeys: The Future of Authentication</h3>
<p>Passkeys are a newer authentication method replacing passwords with cryptographic key pairs:</p>
<ul>
<li><strong>How they work:</strong> Your device generates a unique key pair for each service. The private key stays on your device; the public key goes to the service. Authentication uses your device's biometric (fingerprint/face) instead of a password.</li>
<li><strong>Benefits:</strong> Phishing-resistant (keys are tied to specific websites), no passwords to remember, more secure than passwords.</li>
<li><strong>Availability:</strong> Apple, Google, and Microsoft are rolling out passkey support. More services adopting every month.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Use a password manager to generate and store unique, strong passwords for every account.</li>
<li>Passphrases (long, memorable phrases) are stronger than complex short passwords.</li>
<li>Enable MFA on all important accounts — prefer authenticator apps over SMS.</li>
<li>Save MFA backup codes in a secure location.</li>
<li>Passkeys are the future of authentication — phishing-resistant and password-free.</li>
</ul>
`;

const LESSON_DP_4_CONTENT = `
<h2>Safe Browsing &amp; Email Practices</h2>

<h3>Safe Browsing Habits</h3>
<p>Your browser is your gateway to the internet — and to potential threats. Safe browsing practices protect you from malware, phishing, and data theft.</p>

<h3>Browser Security</h3>
<ul>
<li><strong>Keep your browser updated:</strong> Browser updates include critical security patches. Enable automatic updates.</li>
<li><strong>Use a secure browser:</strong> Chrome, Firefox, and Edge all have strong security features. Firefox offers enhanced privacy protections.</li>
<li><strong>Enable HTTPS:</strong> Look for the padlock icon and "https://" in the URL. HTTPS encrypts data between your browser and the website. Most modern browsers warn about insecure sites.</li>
<li><strong>Review extensions:</strong> Browser extensions can access your browsing data. Only install trusted extensions from official stores. Remove unused extensions.</li>
<li><strong>Clear cookies regularly:</strong> Cookies track your browsing across sites. Clear them regularly or use private browsing for sensitive activities.</li>
<li><strong>Use private browsing:</strong> Private/Incognito mode does not save browsing history, cookies, or form data. Useful for sensitive searches on shared devices.</li>
</ul>

<h3>Identifying Phishing Websites</h3>
<ul>
<li><strong>Check the URL:</strong> Phishing sites use URLs similar to legitimate sites but with subtle differences. "amaz0n.com" instead of "amazon.com" or "paypa1.com" instead of "paypal.com."</li>
<li><strong>Look for HTTPS:</strong> Legitimate banking and shopping sites use HTTPS. But HTTPS alone does not guarantee a site is safe — phishing sites also use HTTPS.</li>
<li><strong>Check for poor design:</strong> Phishing sites often have spelling errors, broken links, or low-quality design. However, sophisticated phishing sites can look identical to the real thing.</li>
<li><strong>Verify through official channels:</strong> If you receive an email about your account, do not click the link. Go directly to the official website by typing the URL in your browser.</li>
</ul>

<h3>Email Security</h3>
<ul>
<li><strong>Be skeptical of unsolicited emails:</strong> If you did not expect an email, treat it with caution — especially if it asks for personal information, has urgent language, or contains links.</li>
<li><strong>Verify sender addresses:</strong> Check the actual email address, not just the display name. "support@bank.com" is different from "support@b4nk-security.com."</li>
<li><strong>Do not click suspicious links:</strong> Hover over links to see the actual URL before clicking. If it looks wrong, do not click.</li>
<li><strong>Do not open unexpected attachments:</strong> Attachments can contain malware. Only open attachments you were expecting from known senders.</li>
<li><strong>Use email filtering:</strong> Most email providers have spam and phishing filters. Enable them and mark suspicious emails as spam.</li>
<li><strong>Separate emails:</strong> Use different email accounts for important services (banking, primary accounts) and for general use (newsletters, signups). This limits exposure if one account is compromised.</li>
</ul>

<h3>Safe Download Practices</h3>
<ul>
<li><strong>Download from official sources:</strong> Only download software from official websites or app stores. Avoid third-party download sites.</li>
<li><strong>Verify file types:</strong> Be cautious of executable files (.exe, .bat, .cmd, .scr). These can contain malware.</li>
<li><strong>Scan downloads:</strong> Use antivirus software to scan downloads before opening them.</li>
<li><strong>Be cautious of pirated content:</strong> Pirated software, movies, and music often contain malware. The "free" content may cost you your data.</li>
</ul>

<h3>VPN Usage</h3>
<p>A Virtual Private Network (VPN) encrypts your internet traffic and masks your IP address:</p>
<ul>
<li><strong>When to use:</strong> On public WiFi (cafes, airports, hotels), when accessing sensitive information, when you want privacy from your ISP.</li>
<li><strong>VPN limitations:</strong> A VPN does not make you anonymous — it encrypts your traffic between you and the VPN server. The VPN provider can still see your traffic.</li>
<li><strong>Recommended providers:</strong> Mullvad, ProtonVPN, ExpressVPN. Avoid free VPNs — they often sell your data.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Keep browsers updated, enable HTTPS, and review extensions regularly.</li>
<li>Check URLs carefully for phishing — verify through official channels, not email links.</li>
<li>Be skeptical of unsolicited emails — do not click suspicious links or open unexpected attachments.</li>
<li>Use separate email accounts for important and general services.</li>
<li>Download only from official sources and scan files before opening.</li>
</ul>
`;

const LESSON_DP_5_CONTENT = `
<h2>Mobile Device Security</h2>

<h3>Your Phone is Your Digital Identity</h3>
<p>For most Africans, the smartphone is the primary computing device — it is your bank, office, social hub, camera, and identity document all in one. Protecting your phone is protecting your entire digital life. Mobile device security requires specific practices because phones have unique vulnerabilities.</p>

<h3>Physical Security</h3>
<ul>
<li><strong>Screen lock:</strong> Use a strong PIN (6+ digits), pattern, or biometric lock (fingerprint/face). Never leave your phone unlocked. A simple 4-digit PIN can be cracked in minutes.</li>
<li><strong>Auto-lock timeout:</strong> Set your phone to lock automatically after 30-60 seconds of inactivity.</li>
<li><strong>Find My Device:</strong> Enable "Find My iPhone" (iOS) or "Find My Device" (Android). This lets you locate, lock, or erase your phone if it is lost or stolen.</li>
<li><strong>Physical awareness:</strong> Do not leave your phone unattended in public. Be aware of pickpockets in crowded areas.</li>
<li><strong>Case and screen protector:</strong> Protect against physical damage. A broken screen can expose data.</li>
</ul>

<h3>Software Security</h3>
<ul>
<li><strong>Keep OS updated:</strong> Operating system updates include critical security patches. Enable automatic updates.</li>
<li><strong>Update apps regularly:</strong> App updates often include security fixes. Update apps promptly.</li>
<li><strong>Download from official stores:</strong> Only install apps from Google Play Store or Apple App Store. Avoid sideloading APKs from unknown sources.</li>
<li><strong>Review app permissions:</strong> Check what data and features each app accesses. Does a flashlight app really need access to your contacts? Deny unnecessary permissions.</li>
<li><strong>Use built-in security features:</strong> Android and iOS both include built-in malware scanning, encryption, and security features. Keep them enabled.</li>
</ul>

<h3>App Privacy</h3>
<ul>
<li><strong>Read privacy policies:</strong> Understand what data apps collect and how they use it. If a free app's privacy policy says they sell your data, consider alternatives.</li>
<li><strong>Limit location sharing:</strong> Only grant location access when necessary. Set to "While using the app" rather than "Always" when possible.</li>
<li><strong>Social media privacy:</strong> Review privacy settings on social media apps. Limit who can see your posts, profile, and location. Disable location tagging on posts.</li>
<li><strong>Messaging apps:</strong> Use encrypted messaging apps (Signal, WhatsApp) for sensitive conversations. These provide end-to-end encryption.</li>
</ul>

<h3>Mobile Payment Security</h3>
<p>Mobile money is Africa's financial lifeline. Protect it:</p>
<ul>
<li><strong>PIN security:</strong> Never share your mobile money PIN. Do not write it down where others can see it.</li>
<li><strong>Transaction verification:</strong> Always verify the recipient and amount before confirming transactions.</li>
<li><strong>USSD security:</strong> When using USSD codes, ensure no one is watching over your shoulder.</li>
<li><strong>Device loss:</strong> If your phone is lost or stolen, immediately contact your mobile money provider to freeze your account.</li>
<li><strong>Fraud awareness:</strong> Be skeptical of messages asking you to "reverse" or "confirm" transactions. Contact your provider directly through official channels.</li>
</ul>

<h3>Public WiFi Risks</h3>
<ul>
<li><strong>Man-in-the-middle attacks:</strong> Attackers on public WiFi can intercept your data. Avoid accessing sensitive accounts on public WiFi without a VPN.</li>
<li><strong>Fake hotspots:</strong> Attackers create fake WiFi networks with names similar to legitimate ones. Verify the network name with the establishment.</li>
<li><strong>Auto-connect:</strong> Disable auto-connect to WiFi networks. Manually select and connect to trusted networks only.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Use strong screen locks (6+ digit PIN, biometric) and enable Find My Device.</li>
<li>Keep OS and apps updated — updates include critical security patches.</li>
<li>Review app permissions — deny unnecessary access to camera, microphone, location, contacts.</li>
<li>Protect mobile money: never share PIN, verify transactions, freeze account if phone is lost.</li>
<li>Avoid sensitive activities on public WiFi without a VPN.</li>
</ul>
`;

const LESSON_DP_6_CONTENT = `
<h2>Data Protection Regulations</h2>

<h3>Why Regulations Matter</h3>
<p>Data protection regulations set legal standards for how organizations collect, use, store, and share personal data. They exist to protect individuals' privacy rights and hold organizations accountable. Understanding these regulations helps you know your rights and advocate for their protection.</p>

<h3>Global Frameworks</h3>
<ul>
<li><strong>GDPR (General Data Protection Regulation):</strong> The European Union's comprehensive data protection law. The gold standard for data privacy. Applies to any organization processing EU residents' data, regardless of where the organization is based. Key principles: consent, purpose limitation, data minimization, accuracy, storage limitation, integrity, accountability.</li>
<li><strong>CCPA (California Consumer Privacy Act):</strong> US state law giving California residents rights over their personal data. Right to know, delete, and opt out of data sales.</li>
</ul>

<h3>African Data Protection Laws</h3>
<ul>
<li><strong>South Africa — POPIA:</strong> Protection of Personal Information Act. Requires organizations to appoint Information Officers, conduct impact assessments, and report data breaches. Individuals have rights to access, correct, and delete their data.</li>
<li><strong>Nigeria — NDPR:</strong> Nigeria Data Protection Regulation. Requires data protection officers, impact assessments, and breach notifications. Organizations must obtain consent before processing personal data.</li>
<li><strong>Kenya — Data Protection Act 2019:</strong> Aligns with GDPR principles. Establishes the Office of the Data Protection Commissioner. Requires consent, purpose limitation, and data minimization.</li>
<li><strong>Ghana — Data Protection Act 2012:</strong> Establishes the Data Protection Commission. Requires registration of data controllers and processors.</li>
<li><strong>Rwanda — Law Relating to the Protection of Personal Data:</strong> Comprehensive data protection law requiring consent, purpose limitation, and security measures.</li>
<li><strong>AU Convention:</strong> The African Union Convention on Cyber Security and Personal Data Protection provides a continental framework for data protection.</li>
</ul>

<h3>Your Rights Under Data Protection Laws</h3>
<p>Most data protection laws grant similar rights:</p>
<ol>
<li><strong>Right to be informed:</strong> Organizations must tell you what data they collect, why, and how they use it.</li>
<li><strong>Right of access:</strong> You can request a copy of all data an organization holds about you.</li>
<li><strong>Right to rectification:</strong> You can request correction of inaccurate data.</li>
<li><strong>Right to deletion:</strong> You can request that your data be deleted (the "right to be forgotten").</li>
<li><strong>Right to restrict processing:</strong> You can limit how your data is used in certain circumstances.</li>
<li><strong>Right to data portability:</strong> You can request your data in a machine-readable format for transfer.</li>
<li><strong>Right to object:</strong> You can object to certain processing, including direct marketing.</li>
<li><strong>Rights related to automated decision-making:</strong> You have the right not to be subject to decisions based solely on automated processing.</li>
</ol>

<h3>How to Exercise Your Rights</h3>
<ul>
<li><strong>Submit a data subject access request (DSAR):</strong> Contact the organization's privacy office or Data Protection Officer. Be specific about what data you want.</li>
<li><strong>Use template letters:</strong> Many privacy organizations provide free template letters for exercising your rights.</li>
<li><strong>Document everything:</strong> Keep records of your requests and the organization's responses.</li>
<li><strong>Escalate if necessary:</strong> If an organization does not respond, you can file a complaint with the relevant data protection authority.</li>
</ul>

<h3>Organizational Responsibilities</h3>
<ul>
<li><strong>Lawful basis:</strong> Organizations must have a legal basis for processing your data (consent, contract, legal obligation, legitimate interests).</li>
<li><strong>Data Protection Impact Assessments:</strong> For high-risk processing, organizations must assess and mitigate risks.</li>
<li><strong>Breach notification:</strong> Organizations must notify authorities and affected individuals within 72 hours of discovering a data breach.</li>
<li><strong>Data Protection Officers:</strong> Many laws require organizations to appoint a Data Protection Officer responsible for compliance.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Data protection regulations set legal standards for how organizations handle personal data.</li>
<li>African countries are developing comprehensive data protection frameworks (POPIA, NDPR, DPA).</li>
<li>You have rights: access, rectify, delete, restrict, port, and object to processing of your data.</li>
<li>Exercise your rights through data subject access requests to organizations.</li>
<li>Organizations must have lawful basis, conduct impact assessments, and report breaches.</li>
</ul>
`;

const LESSON_DP_7_CONTENT = `
<h2>Privacy in Social Media</h2>

<h3>The Social Media Privacy Paradox</h3>
<p>Social media platforms offer incredible benefits — connection, community, expression, opportunity. But they also collect enormous amounts of personal data and can expose you to privacy risks. Understanding how to use social media while protecting your privacy is essential for digital citizenship.</p>

<h3>What Social Media Platforms Collect</h3>
<ul>
<li><strong>Profile information:</strong> Name, email, phone, birthday, location, education, work history.</li>
<li><strong>Content:</strong> Posts, photos, videos, messages, stories — everything you share.</li>
<li><strong>Behavioral data:</strong> What you like, share, comment on, search for, and how long you view content.</li>
<li><strong>Location data:</strong> Where you are, where you have been, places you tag.</li>
<li><strong>Device data:</strong> Device type, operating system, browser, IP address.</li>
<li><strong>Third-party data:</strong> Information from other apps and websites that use social media login or tracking.</li>
</ul>

<h3>Privacy Settings You Must Configure</h3>
<ul>
<li><strong>Profile visibility:</strong> Set your profile to private or friends-only if you do not want strangers seeing your posts and information.</li>
<li><strong>Post audience:</strong> Control who sees each post — public, friends, specific groups, or only you.</li>
<li><strong>Location sharing:</strong> Disable location tagging on posts. Do not check in at your home, workplace, or real-time location.</li>
<li><strong>Tagging permissions:</strong> Require your approval before others can tag you in posts or photos.</li>
<li><strong>Search engine indexing:</strong> Disable search engines from indexing your profile if you want privacy.</li>
<li><strong>Data sharing:</strong> Opt out of data sharing with third parties and advertisers where possible.</li>
<li><strong>Ad preferences:</strong> Review and limit how your data is used for targeted advertising.</li>
</ul>

<h3>Social Media Privacy Risks</h3>
<ul>
<li><strong>Oversharing:</strong> Posting personal information (address, phone, workplace, daily routines) that can be used for identity theft, stalking, or burglary.</li>
<li><strong>Location tracking:</strong> Real-time location sharing can put you at physical risk. Delay posting about locations until after you have left.</li>
<li><strong>Social engineering:</strong> Information from your social media can be used to craft convincing phishing attacks or guess passwords.</li>
<li><strong>Reputation damage:</strong> Old posts, photos, or comments can be discovered by employers, partners, or institutions years later.</li>
<li><strong>Data harvesting:</strong> Third-party apps and quizzes collect your data when you grant them access to your social media profile.</li>
</ul>

<h3>Protecting Your Privacy</h3>
<ol>
<li><strong>Audit your privacy settings:</strong> Review and configure privacy settings on every platform you use. Do this at least quarterly.</li>
<li><strong>Limit personal information:</strong> Do not share your full birthdate, address, phone number, or workplace publicly.</li>
<li><strong>Be selective with friend requests:</strong> Do not accept requests from people you do not know. Fake accounts are common.</li>
<li><strong>Review tagged content:</strong> Check and remove tags from posts that reveal personal information.</li>
<li><strong>Remove old posts:</strong> Periodically review and delete posts that reveal too much personal information.</li>
<li><strong>Be cautious with quizzes:</strong> Social media quizzes often collect data for marketing or security questions. "What was your first pet's name?" is a common security question.</li>
<li><strong>Use two-factor authentication:</strong> Enable MFA on all social media accounts.</li>
</ol>

<h3>Children and Social Media Privacy</h3>
<ul>
<li><strong>Educate children:</strong> Teach children about privacy risks and safe social media use from an early age.</li>
<li><strong>Monitor activity:</strong> For younger children, monitor their social media activity and friends lists.</li>
<li><strong>Set boundaries:</strong> Establish rules about what can and cannot be shared online.</li>
<li><strong>Lead by example:</strong> Model good privacy behavior in your own social media use.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Social media platforms collect extensive personal data — profile, content, behavior, location.</li>
<li>Configure privacy settings: profile visibility, post audience, location sharing, tagging permissions.</li>
<li>Risks include oversharing, location tracking, social engineering, and reputation damage.</li>
<li>Audit privacy settings quarterly, limit personal information, and be selective with connections.</li>
<li>Use two-factor authentication on all social media accounts.</li>
</ul>
`;

const LESSON_DP_8_CONTENT = `
<h2>Building a Personal Security Practice</h2>

<h3>Security Is a Habit, Not a Product</h3>
<p>The best security tools are useless without consistent habits. Building a personal security practice means developing routines and behaviors that protect your digital life automatically. Like brushing your teeth, these practices should become second nature — not something you think about, but something you do.</p>

<h3>Daily Security Habits</h3>
<ul>
<li><strong>Lock your devices:</strong> Always use screen locks. Never leave devices unattended in public.</li>
<li><strong>Verify before clicking:</strong> Before clicking links or opening attachments, verify the sender and context.</li>
<li><strong>Be skeptical:</strong> Treat unsolicited messages, calls, and offers with suspicion. If it seems too good to be true, it probably is.</li>
<li><strong>Use strong authentication:</strong> Use MFA on important accounts. Use password manager for unique passwords.</li>
</ul>

<h3>Weekly Security Habits</h3>
<ul>
<li><strong>Review accounts:</strong> Check bank, email, and social media accounts for unusual activity.</li>
<li><strong>Update software:</strong> Install available updates for OS, apps, and browser.</li>
<li><strong>Back up data:</strong> Ensure important files are backed up to cloud or external drive.</li>
<li><strong>Review permissions:</strong> Check app permissions and revoke unnecessary access.</li>
</ul>

<h3>Monthly Security Habits</h3>
<ul>
<li><strong>Change compromised passwords:</strong> Check haveibeenpwned.com and change any compromised passwords.</li>
<li><strong>Review privacy settings:</strong> Audit social media and online account privacy settings.</li>
<li><strong>Check financial statements:</strong> Review bank and mobile money statements for unauthorized transactions.</li>
<li><strong>Review connected apps:</strong> Remove apps and services you no longer use that have access to your accounts.</li>
<li><strong>Update emergency contacts:</strong> Ensure your phone has updated emergency contacts and medical information.</li>
</ul>

<h3>Annual Security Habits</h3>
<ul>
<li><strong>Full security audit:</strong> Review all accounts, passwords, MFA settings, and privacy configurations.</li>
<li><strong>Review data protection:</strong> Check what data organizations hold about you and exercise your rights.</li>
<li><strong>Update backup strategy:</strong> Ensure your backup system is working and covers all important data.</li>
<li><strong>Review insurance:</strong> If you have device or cyber insurance, review coverage and update as needed.</li>
<li><strong>Security education:</strong> Stay updated on new threats and security practices through reputable sources.</li>
</ul>

<h3>Emergency Response Plan</h3>
<p>What to do when something goes wrong:</p>
<ol>
<li><strong>Phone lost or stolen:</strong> Immediately lock/erase device remotely, freeze mobile money accounts, change passwords for important accounts, report to police and carrier.</li>
<li><strong>Account compromised:</strong> Change password immediately, enable MFA, check for unauthorized changes, notify contacts that your account was compromised, report to platform.</li>
<li><strong>Data breach:</strong> Change passwords for affected accounts, monitor financial statements, enable MFA, watch for phishing attempts using breached data.</li>
<li><strong>Identity theft:</strong> Report to police, contact banks and credit bureaus, freeze credit reports, file fraud reports with relevant authorities.</li>
<li><strong>Malware infection:</strong> Disconnect from internet, run antivirus scan, change passwords from a clean device, check for unauthorized access.</li>
</ol>

<h3>Building a Security Mindset</h3>
<ul>
<li><strong>Assume breach:</strong> Assume that some systems will be compromised. Design your security to limit damage when breaches occur.</li>
<li><strong>Defense in depth:</strong> Use multiple layers of security — password + MFA + encryption + backups. No single measure is perfect.</li>
<li><strong>Least privilege:</strong> Give apps, services, and people only the minimum access they need.</li>
<li><strong>Verify, then trust:</strong> Verify requests for information or access, even from seemingly legitimate sources.</li>
<li><strong>Stay informed:</strong> Follow cybersecurity news from reputable sources. Threats evolve, and your defenses must evolve too.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Security is a habit — daily, weekly, monthly, and annual routines protect your digital life.</li>
<li>Daily: lock devices, verify before clicking, be skeptical, use strong authentication.</li>
<li>Weekly: review accounts, update software, back up data, review permissions.</li>
<li>Have an emergency response plan for lost phones, compromised accounts, and data breaches.</li>
<li>Build a security mindset: assume breach, defense in depth, least privilege, verify then trust.</li>
</ul>
`;

const LESSON_LDR_1_CONTENT = `
<h2>Leadership vs Management</h2>

<h3>Understanding the Distinction</h3>
<p>Leadership and management are often used interchangeably, but they are fundamentally different. Management is about handling complexity — planning, budgeting, organizing, staffing, and solving problems. Leadership is about handling change — setting direction, aligning people, motivating, and inspiring. Both are essential, but they serve different purposes.</p>

<p>In African contexts, this distinction is particularly important. Traditional African leadership often emphasized vision, community, and inspiration — leadership qualities. Modern organizational structures demand management skills — planning, execution, and accountability. The best leaders combine both.</p>

<h3>What Managers Do</h3>
<ul>
<li><strong>Planning and budgeting:</strong> Setting targets, establishing detailed steps, allocating resources.</li>
<li><strong>Organizing and staffing:</strong> Creating structures, filling jobs, delegating responsibility, monitoring results.</li>
<li><strong>Controlling and problem solving:</strong> Monitoring results, comparing with goals, identifying deviations, solving problems.</li>
<li><strong>Producing consistency:</strong> Creating order and consistency through processes, systems, and procedures.</li>
</ul>

<h3>What Leaders Do</h3>
<ul>
<li><strong>Setting direction:</strong> Establishing a vision, developing strategies, and creating the roadmap for change.</li>
<li><strong>Aligning people:</strong> Communicating the vision to everyone who needs to understand it, building coalitions and teams.</li>
<li><strong>Motivating and inspiring:</strong> Keeping people moving in the right direction despite obstacles and resistance. Satisfying fundamental human needs for achievement, belonging, and purpose.</li>
<li><strong>Producing change:</strong> Producing useful change and mobilizing people to make difficult things happen.</li>
</ul>

<h3>Why You Need Both</h3>
<p>Management without leadership produces order without change. Leadership without management produces vision without execution. The best organizations — and the best individuals — develop both capabilities. A startup founder needs leadership vision and management discipline. A project manager needs management processes and leadership inspiration.</p>

<h3>Self-Assessment</h3>
<p>Ask yourself these questions to identify your current strengths:</p>
<ul>
<li><strong>Management:</strong> Am I organized? Do I meet deadlines? Do I follow through on commitments? Do I track progress systematically?</li>
<li><strong>Leadership:</strong> Do I have a clear vision? Can I inspire others? Do I communicate compellingly? Am I comfortable with change and ambiguity?</li>
</ul>
<p>Most people are stronger in one area than the other. Identify your weaker area and focus on developing it.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Management handles complexity; leadership handles change.</li>
<li>Managers plan, organize, control, and produce consistency.</li>
<li>Leaders set direction, align people, motivate, and produce change.</li>
<li>Both are essential — the best combine management discipline with leadership vision.</li>
<li>Assess your strengths and develop your weaker area.</li>
</ul>
`;

const LESSON_LDR_2_CONTENT = `
<h2>Leadership Styles &amp; When to Use Them</h2>

<h3>There Is No Single Best Style</h3>
<p>Different situations demand different leadership approaches. A style that works in one context may fail in another. Effective leaders develop multiple styles and adapt based on the situation, the team, and the challenge.</p>

<h3>The Six Leadership Styles</h3>
<ul>
<li><strong>Commanding:</strong> Direct, decisive, and demanding. Used in crises, with underperforming teams, or when immediate compliance is needed. Strengths: fast decisions, clear direction. Weaknesses: can demotivate, reduce creativity, create dependency.</li>
<li><strong>Visionary:</strong> Mobilizes people toward a vision. Articulates where the team is going and why it matters. Used when change requires a new direction or when clarity of purpose is needed. Strengths: inspires, motivates, provides direction. Weaknesses: can overlook short-term details.</li>
<li><strong>Affiliative:</strong> Creates harmony and builds emotional bonds. Used to heal rifts, motivate during stressful times, or strengthen connections. Strengths: builds trust, improves communication, creates loyalty. Weaknesses: can produce mediocrity if overused.</li>
<li><strong>Democratic:</strong> Forges consensus through participation. Used to build buy-in, get input from knowledgeable employees, or foster ownership. Strengths: increases commitment, generates ideas, builds teams. Weaknesses: slow, can produce weak decisions.</li>
<li><strong>Pacesetting:</strong> Sets high performance standards and exemplifies them. Used to get quick results from highly motivated teams. Strengths: pushes for excellence, raises performance bar. Weaknesses: can exhaust team, reduce creativity, create fear of failure.</li>
<li><strong>Coaching:</strong> Develops people for the future. Used to improve long-term performance, build skills, and prepare for future roles. Strengths: builds capacity, improves performance, shows care. Weaknesses: requires time, does not work if people are not receptive.</li>
</ul>

<h3>Matching Style to Situation</h3>
<ul>
<li><strong>Crisis or turnaround:</strong> Commanding. Speed and decisiveness are critical.</li>
<li><strong>Setting new direction:</strong> Visionary. People need to understand the why.</li>
<li><strong>Building team trust:</strong> Affiliative. Create harmony and connection.</li>
<li><strong>Complex decisions:</strong> Democratic. Gather input from knowledgeable people.</li>
<li><strong>Quick results from skilled team:</strong> Pacesetting. High standards, fast execution.</li>
<li><strong>Developing people:</strong> Coaching. Invest in long-term growth.</li>
</ul>

<h3>African Leadership Styles</h3>
<p>African cultural traditions offer unique leadership perspectives:</p>
<ul>
<li><strong>Ubuntu leadership:</strong> "I am because we are" — leading with empathy, community focus, and shared responsibility.</li>
<li><strong>Consultative leadership:</strong> Many African cultures value consensus-building and elder consultation in decision-making.</li>
<li><strong>Service leadership:</strong> Leadership as service to the community, not personal power or prestige.</li>
<li><strong>Storytelling leadership:</strong> Using stories to teach, inspire, and build shared values.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>No single leadership style works in all situations.</li>
<li>Six styles: Commanding, Visionary, Affiliative, Democratic, Pacesetting, Coaching.</li>
<li>Match style to situation — crisis needs command, change needs vision, development needs coaching.</li>
<li>African traditions offer valuable leadership perspectives: Ubuntu, consultative, service, storytelling.</li>
<li>Develop multiple styles and adapt based on context.</li>
</ul>
`;

const LESSON_LDR_3_CONTENT = `
<h2>Building &amp; Leading Teams</h2>

<h3>The Power of Teams</h3>
<p>Great leaders do not work alone — they build and lead teams that achieve extraordinary results. The best teams combine diverse skills, shared purpose, mutual trust, and effective communication. Building and leading teams is one of the most important leadership competencies.</p>

<h3>Building a Team</h3>
<ul>
<li><strong>Hire for skills and culture:</strong> Technical skills matter, but attitudes and values matter more. You can teach skills; you cannot teach character. Look for people who share your values and complement your team's existing skills.</li>
<li><strong>Diversity strengthens teams:</strong> Teams with diverse backgrounds, perspectives, and skills make better decisions. Actively seek diversity in gender, background, experience, and thinking style.</li>
<li><strong>Clarify roles and expectations:</strong> Every team member should understand their role, responsibilities, and how their work contributes to the team's goals. Ambiguity causes conflict.</li>
<li><strong>Start with trust:</strong> Trust is the foundation of effective teams. Build trust through vulnerability, consistency, and reliability.</li>
</ul>

<h3>Leading a Team</h3>
<ul>
<li><strong>Create psychological safety:</strong> Team members must feel safe to speak up, ask questions, admit mistakes, and challenge ideas without fear of punishment. Google's Project Aristotle found that psychological safety is the #1 predictor of team effectiveness.</li>
<li><strong>Set clear goals:</strong> Use SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound). Ensure everyone understands and commits to the goals.</li>
<li><strong>Communicate the vision:</strong> Connect daily work to the bigger picture. People are motivated by purpose, not just tasks.</li>
<li><strong>Provide regular feedback:</strong> Do not save feedback for annual reviews. Give feedback in real-time — both positive and constructive.</li>
<li><strong>Delegate effectively:</strong> Trust your team with important tasks. Do not micromanage. Provide guidance, not control.</li>
<li><strong>Resolve conflicts:</strong> Address conflicts early. Facilitate difficult conversations. Focus on issues, not personalities.</li>
</ul>

<h3>Team Communication</h3>
<ul>
<li><strong>Regular check-ins:</strong> Weekly team meetings to align on priorities, share updates, and address blockers.</li>
<li><strong>Transparent communication:</strong> Share information openly and honestly. Information hoarding destroys trust.</li>
<li><strong>Active listening:</strong> Listen to understand, not to reply. Reflect back what you hear.</li>
<li><strong>Constructive feedback:</strong> Give feedback that is specific, actionable, and delivered with empathy.</li>
<li><strong>Celebrate together:</strong> Celebrate wins as a team. Recognition builds morale and strengthens bonds.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Build teams with diverse skills, shared purpose, and mutual trust.</li>
<li>Create psychological safety — the #1 predictor of team effectiveness.</li>
<li>Set clear goals, communicate the vision, and provide regular feedback.</li>
<li>Delegate effectively — trust your team with important tasks.</li>
<li>Address conflicts early and celebrate wins together.</li>
</ul>
`;

const LESSON_LDR_4_CONTENT = `
<h2>Delegation &amp; Empowerment</h2>

<h3>Why Delegation Matters</h3>
<p>Many new leaders struggle with delegation. They believe no one can do the task as well as they can, or they fear losing control. But delegation is essential for leadership effectiveness. Without delegation, you become a bottleneck, burn out, and fail to develop your team.</p>

<p>Delegation is not just assigning tasks — it is entrusting responsibility and authority to others. It develops your team's capabilities, frees you for higher-level work, and builds trust throughout the organization.</p>

<h3>What to Delegate</h3>
<ul>
<li><strong>Tasks others can do:</strong> If someone on your team can do the task 70% as well as you, delegate it. The 30% gap is the cost of developing your team's capabilities.</li>
<li><strong>Repetitive tasks:</strong> Tasks you do regularly but that do not require your specific expertise. Document the process and delegate.</li>
<li><strong>Development opportunities:</strong> Assign tasks that stretch your team members' skills and prepare them for greater responsibility.</li>
<li><strong>Time-consuming tasks:</strong> Tasks that consume your time but do not require your decision-making authority.</li>
</ul>

<h3>What Not to Delegate</h3>
<ul>
<li><strong>Strategic decisions:</strong> Major organizational decisions that require your authority and judgment.</li>
<li><strong>Confidential matters:</strong> Sensitive information that should not be shared more widely.</li>
<li><strong>Personal responsibilities:</strong> Performance reviews, disciplinary actions, and other people-management tasks that are your direct responsibility.</li>
<li><strong>Crisis management:</strong> Situations requiring immediate, decisive leadership.</li>
</ul>

<h3>The Delegation Process</h3>
<ol>
<li><strong>Define the outcome:</strong> Clearly communicate what success looks like. What needs to be delivered? By when? What standards apply?</li>
<li><strong>Grant authority:</strong> Give the person the authority needed to complete the task — access to resources, information, decision-making power.</li>
<li><strong>Set boundaries:</strong> Clarify what decisions they can make independently and what needs your approval.</li>
<li><strong>Provide support:</strong> Make yourself available for questions and guidance, but resist the urge to take over.</li>
<li><strong>Monitor progress:</strong> Check in regularly without micromanaging. Ask "How is it going?" not "Let me see what you have done."</li>
<li><strong>Give feedback:</strong> When the task is complete, provide constructive feedback on both the outcome and the process.</li>
</ol>

<h3>Empowerment Beyond Delegation</h3>
<p>Empowerment goes beyond task delegation — it means giving people the confidence, authority, and resources to take initiative and make decisions:</p>
<ul>
<li><strong>Encourage initiative:</strong> Tell team members to "run with it" without checking with you first on every small decision.</li>
<li><strong>Share information:</strong> Give team members the context they need to make good decisions — company strategy, customer feedback, financial performance.</li>
<li><strong>Celebrate decision-making:</strong> When team members make good decisions independently, recognize and celebrate this.</li>
<li><strong>Tolerate mistakes:</strong> Mistakes are part of learning. When delegation leads to mistakes, use them as coaching opportunities, not punishment.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Delegation develops your team, frees you for higher-level work, and builds trust.</li>
<li>Delegate tasks others can do 70% as well as you — the gap is development cost.</li>
<li>Define outcomes, grant authority, set boundaries, provide support, monitor progress.</li>
<li>Empowerment goes beyond delegation — encourage initiative, share information, tolerate mistakes.</li>
</ul>
`;

const LESSON_LDR_5_CONTENT = `
<h2>Decision Making &amp; Problem Solving</h2>

<h3>The Leader's Core Responsibility</h3>
<p>Decision making and problem solving are at the heart of leadership. Leaders are paid to make decisions — sometimes with incomplete information, under time pressure, and with significant consequences. The ability to make sound decisions consistently is what separates effective leaders from ineffective ones.</p>

<h3>Decision-Making Frameworks</h3>
<ul>
<li><strong>The 70% rule:</strong> Jeff Bezos's decision-making principle: if you have 70% of the information you wish you had, make the decision. Waiting for 90% means you are too slow. Most decisions are reversible — make them quickly.</li>
<li><strong>Reversible vs. irreversible decisions:</strong> Classify decisions as "one-way doors" (irreversible, require careful deliberation) or "two-way doors" (reversible, can be changed if wrong). Most decisions are two-way doors — make them quickly.</li>
<li><strong>The pros and cons list:</strong> Simple but effective for straightforward decisions. List advantages and disadvantages, weigh them, and choose the option with the most advantages.</li>
<li><strong>Decision matrix:</strong> For complex decisions with multiple criteria, create a matrix. List options as rows, criteria as columns, score each option, and calculate weighted scores.</li>
<li><strong>Consult before deciding:</strong> Gather input from knowledgeable people before deciding. This improves decision quality and builds buy-in.</li>
</ul>

<h3>Problem-Solving Process</h3>
<ol>
<li><strong>Define the problem:</strong> Clearly articulate what the problem is — and what it is not. The right problem definition is half the solution.</li>
<li><strong>Gather information:</strong> Collect relevant data, perspectives, and context. Do not rush to solutions before understanding the problem.</li>
<li><strong>Generate alternatives:</strong> Brainstorm multiple possible solutions. Do not settle for the first idea. Encourage creative thinking.</li>
<li><strong>Evaluate alternatives:</strong> Assess each option against criteria — feasibility, impact, cost, risk, alignment with goals.</li>
<li><strong>Choose and implement:</strong> Select the best option and create an implementation plan with clear actions, owners, and timelines.</li>
<li><strong>Monitor and adjust:</strong> Track results, learn from outcomes, and adjust the approach as needed.</li>
</ol>

<h3>Avoiding Decision-Making Traps</h3>
<ul>
<li><strong>Analysis paralysis:</strong> Over-analyzing until the opportunity passes. Set deadlines for decisions.</li>
<li><strong>Confirmation bias:</strong> Seeking information that confirms your existing belief. Actively seek dissenting opinions.</li>
<li><strong>Anchoring:</strong> Being overly influenced by the first piece of information. Consider multiple reference points.</li>
<li><strong>Sunk cost fallacy:</strong> Continuing a failing approach because you have already invested in it. Evaluate based on future value, not past investment.</li>
<li><strong>Groupthink:</strong> Teams agreeing too quickly to avoid conflict. Assign a devil's advocate to challenge assumptions.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Leaders are paid to make decisions — do it quickly with 70% of information.</li>
<li>Classify decisions as reversible (make quickly) or irreversible (deliberate carefully).</li>
<li>Problem-solving: define problem, gather info, generate alternatives, evaluate, choose, implement, monitor.</li>
<li>Avoid traps: analysis paralysis, confirmation bias, anchoring, sunk cost, groupthink.</li>
<li>Gather input before deciding — it improves quality and builds buy-in.</li>
</ul>
`;

const LESSON_LDR_6_CONTENT = `
<h2>Motivating &amp; Inspiring Others</h2>

<h3>The Motivation Challenge</h3>
<p>Motivation is the force that drives people to act. As a leader, your ability to motivate others determines your team's performance, engagement, and retention. Motivated teams accomplish extraordinary things; unmotivated teams do the minimum. Understanding what drives people and how to provide it is essential for leadership.</p>

<h3>Understanding Motivation</h3>
<ul>
<li><strong>Intrinsic motivation:</strong> Internal drives — purpose, mastery, autonomy, curiosity, achievement. Intrinsic motivation produces the highest quality work and longest-lasting commitment.</li>
<li><strong>Extrinsic motivation:</strong> External rewards — salary, bonuses, recognition, promotions. Extrinsic motivation is effective for short-term tasks but less powerful for creative or complex work.</li>
<li><strong>The balance:</strong> Most people need both. Extrinsic rewards get people in the door; intrinsic motivation keeps them engaged and performing at their best.</li>
</ul>

<h3>What People Need from Work</h3>
<p>According to research by Daniel Pink, three factors drive intrinsic motivation:</p>
<ul>
<li><strong>Autonomy:</strong> The desire to direct our own lives. Give people control over how they do their work, not just what they do. Flexible schedules, choice of projects, and decision-making authority satisfy this need.</li>
<li><strong>Mastery:</strong> The desire to get better at something that matters. Provide learning opportunities, challenging work, and feedback. People are motivated by progress and improvement.</li>
<li><strong>Purpose:</strong> The desire to do what we do in the service of something larger than ourselves. Connect daily work to a meaningful mission. Show how individual contributions impact the bigger picture.</li>
</ul>

<h3>Motivational Techniques</h3>
<ul>
<li><strong>Recognize and celebrate:</strong> Public recognition of achievements satisfies the need for appreciation. Be specific: "Your analysis of the market data was excellent — it directly influenced our strategy" is better than "Good job."</li>
<li><strong>Set meaningful goals:</strong> Goals that are challenging but achievable create motivation. Goals that are too easy bore; goals that are too hard demotivate.</li>
<li><strong>Provide growth opportunities:</strong> Assign stretch projects, send people to training, create mentoring relationships. People stay where they grow.</li>
<li><strong>Show genuine care:</strong> Ask about people's lives, interests, and goals. Show empathy. People are motivated by leaders who care about them as humans, not just workers.</li>
<li><strong>Share the vision:</strong> Regularly articulate where the team is going and why it matters. Vision provides purpose and direction.</li>
<li><strong>Empower decision-making:</strong> Let people make decisions about their work. Autonomy is a powerful motivator.</li>
</ul>

<h3>Motivation in African Context</h3>
<ul>
<li><strong>Community recognition:</strong> In many African cultures, public recognition by the community is deeply meaningful. Celebrate achievements in ways that honor community values.</li>
<li><strong>Family impact:</strong> Show how work success benefits not just the individual but their family. "Your work here supports your family's future" is powerful motivation.</li>
<li><strong>Shared purpose:</strong> Many African cultures emphasize collective goals over individual achievement. Frame motivation around team and community impact.</li>
<li><strong>Mentorship:</strong> Mentoring relationships are highly valued. Pair less experienced team members with senior leaders.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Intrinsic motivation (purpose, mastery, autonomy) is more powerful than extrinsic rewards.</li>
<li>People need autonomy (control over work), mastery (getting better), and purpose (meaningful work).</li>
<li>Recognize specifically, set meaningful goals, provide growth opportunities, show genuine care.</li>
<li>Share the vision regularly — people are motivated by purpose and direction.</li>
<li>African context: community recognition, family impact, shared purpose, and mentorship are powerful motivators.</li>
</ul>
`;

const LESSON_LDR_7_CONTENT = `
<h2>Managing Difficult Conversations</h2>

<h3>Why Difficult Conversations Are Essential</h3>
<p>Avoiding difficult conversations is one of the most common leadership failures. Unaddressed performance issues, unresolved conflicts, and unspoken concerns erode team effectiveness, damage relationships, and create toxic work environments. Managing difficult conversations with empathy and clarity is a core leadership skill.</p>

<h3>Preparing for Difficult Conversations</h3>
<ol>
<li><strong>Clarify your purpose:</strong> What outcome do you want? What do you need the other person to understand, do, or change?</li>
<li><strong>Gather facts:</strong> Base the conversation on facts, not feelings or assumptions. What specific behaviors or outcomes are you addressing?</li>
<li><strong>Consider their perspective:</strong> What might they be thinking, feeling, or experiencing? What obstacles might they face?</li>
<li><strong>Plan your approach:</strong> How will you open the conversation? What specific feedback will you provide? What questions will you ask?</li>
<li><strong>Choose the right time and place:</strong> Private setting, adequate time, minimal distractions. Do not have difficult conversations in front of others.</li>
</ol>

<h3>The Feedback Framework</h3>
<p>Use the SBI (Situation-Behavior-Impact) model for constructive feedback:</p>
<ul>
<li><strong>Situation:</strong> Describe the specific situation. "In yesterday's team meeting..."</li>
<li><strong>Behavior:</strong> Describe the observable behavior. "You interrupted three colleagues while they were speaking..."</li>
<li><strong>Impact:</strong> Describe the impact on you, the team, or the work. "This made it difficult for others to share their ideas and reduced the quality of our discussion."</li>
</ul>
<p>This framework focuses on specific, observable facts rather than judgments or personality traits. "You interrupted" is better than "You are disrespectful."</p>

<h3>Having the Conversation</h3>
<ol>
<li><strong>Open directly:</strong> Do not beat around the bush. "I want to talk about something important..." or "I have some feedback to share..."</li>
<li><strong>Use SBI:</strong> Deliver feedback using Situation-Behavior-Impact. Be specific and factual.</li>
<li><strong>Listen:</strong> After delivering feedback, stop talking. Listen to their perspective. There may be context you do not have.</li>
<li><strong>Explore together:</strong> "What are your thoughts?" "How do you see it?" "What obstacles are you facing?"</li>
<li><strong>Agree on action:</strong> End with specific, agreed-upon actions. "Going forward, what will you do differently?"</li>
<li><strong>Follow up:</strong> Schedule a follow-up to check progress and provide support.</li>
</ol>

<h3>Handling Emotional Reactions</h3>
<ul>
<li><strong>If they become defensive:</strong> Acknowledge their feelings. "I understand this is hard to hear." Stay calm and focused on facts.</li>
<li><strong>If they become angry:</strong> Do not match their anger. Stay calm. "I can see you are upset. Let us take a moment."</li>
<li><strong>If they cry:</strong> Offer a moment. "Take your time." Do not minimize their feelings. Resume when they are ready.</li>
<li><strong>If they deny the problem:</strong> Provide specific examples. "On Monday you missed the deadline, and on Wednesday you submitted incomplete work."</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Avoiding difficult conversations erodes team effectiveness and creates toxic environments.</li>
<li>Prepare: clarify purpose, gather facts, consider their perspective, plan your approach.</li>
<li>Use SBI framework: Situation-Behavior-Impact for specific, factual feedback.</li>
<li>Listen after delivering feedback — there may be context you do not have.</li>
<li>Handle emotional reactions with empathy and stay focused on facts and solutions.</li>
</ul>
`;

const LESSON_LDR_8_CONTENT = `
<h2>Leading Through Change</h2>

<h3>Why Change Is Hard</h3>
<p>Change is inevitable in any organization — new strategies, technologies, markets, and regulations require people to adopt new behaviors. But humans are wired to prefer the familiar. Leading change requires understanding why people resist, how to build support, and how to sustain momentum through the inevitable difficulties.</p>

<h3>Why People Resist Change</h3>
<ul>
<li><strong>Fear of the unknown:</strong> Change creates uncertainty. People worry about what will happen to their roles, relationships, and security.</li>
<li><strong>Loss of competence:</strong> Current skills may become obsolete. People fear being seen as incompetent in the new environment.</li>
<li><strong>Loss of control:</strong> Change often reduces individual autonomy. People feel decisions are being made about them, not with them.</li>
<li><strong>Past negative experiences:</strong> Previous poorly managed changes create cynicism about new change efforts.</li>
<li><strong>Different priorities:</strong> People have their own goals and concerns that may conflict with the change.</li>
</ul>

<h3>The Change Curve</h3>
<p>People typically go through stages when facing change:</p>
<ol>
<li><strong>Denial:</strong> "This will not really happen." Minimizing the change and its impact.</li>
<li><strong>Resistance:</strong> "I do not want this." Active or passive opposition to the change.</li>
<li><strong>Exploration:</strong> "Maybe this could work." Beginning to engage with the change and its possibilities.</li>
<li><strong>Commitment:</strong> "I am making this work." Embracing the change and taking ownership.</li>
</ol>
<p>Leaders must recognize where people are on the curve and respond appropriately. Do not demand commitment from people who are still in denial or resistance.</p>

<h3>Leading Change Effectively</h3>
<ul>
<li><strong>Create urgency:</strong> Help people understand why change is necessary. Use data, customer feedback, competitive analysis, or market trends to show the need for change.</li>
<li><strong>Build a coalition:</strong> Identify and engage key influencers who support the change. Build a team of change champions who can influence others.</li>
<li><strong>Communicate the vision:</strong> Clearly articulate what the change is, why it matters, and what success looks like. Repeat the message through multiple channels.</li>
<li><strong>Empower action:</strong> Remove obstacles, provide resources, and give people the authority to act on the change vision.</li>
<li><strong>Generate short-term wins:</strong> Identify and celebrate early successes. Short-term wins build confidence and momentum.</li>
<li><strong>Consolidate gains:</strong> Use the credibility from short-term wins to tackle bigger challenges. Do not declare victory too soon.</li>
<li><strong>Anchor in culture:</strong> Embed the change in organizational values, processes, and norms so it becomes "the way we do things."</li>
</ul>

<h3>Communication During Change</h3>
<ul>
<li><strong>Over-communicate:</strong> During change, people need more information than usual. Communicate early, often, and through multiple channels.</li>
<li><strong>Be honest:</strong> Acknowledge challenges and uncertainties. People trust honest leaders more than optimistic ones.</li>
<li><strong>Listen:</strong> Create channels for feedback and concerns. Address questions and rumors quickly.</li>
<li><strong>Share progress:</strong> Regularly update on how the change is progressing. Celebrate milestones and acknowledge challenges.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>People resist change due to fear, loss of competence, loss of control, and past experiences.</li>
<li>The change curve: denial, resistance, exploration, commitment — meet people where they are.</li>
<li>Create urgency, build coalition, communicate vision, empower action, generate wins, consolidate, anchor.</li>
<li>Over-communicate, be honest, listen, and share progress during change.</li>
<li>Do not declare victory too soon — anchor change in culture for lasting impact.</li>
</ul>
`;

const LESSON_TW_1_CONTENT = `
<h2>What is Technical Writing</h2>

<h3>Defining Technical Writing</h3>
<p>Technical writing is the practice of documenting complex information in a clear, concise, and accessible way. It transforms technical concepts into language that users, developers, and stakeholders can understand and act upon. Technical writers bridge the gap between experts and users — making technology accessible to everyone.</p>

<p>In Africa's growing tech ecosystem, technical writing is an increasingly valuable skill. Startups need documentation, open-source projects need contributors, and companies need user guides, API documentation, and knowledge bases. Technical writing offers remote work opportunities, freelance income, and career growth in the technology sector.</p>

<h3>What Technical Writers Do</h3>
<ul>
<li><strong>User guides and manuals:</strong> Step-by-step instructions for using products, software, or services.</li>
<li><strong>API documentation:</strong> Technical reference for developers integrating with your product or service.</li>
<li><strong>Knowledge bases:</strong> Internal and external articles that help users solve problems and find information.</li>
<li><strong>Release notes:</strong> Summaries of new features, changes, and bug fixes in software updates.</li>
<li><strong>Policy documents:</strong> Clear documentation of organizational policies, procedures, and standards.</li>
<li><strong>Training materials:</strong> Course content, tutorials, and learning resources for new employees or users.</li>
<li><strong>Technical specifications:</strong> Detailed descriptions of product requirements, architecture, and design decisions.</li>
</ul>

<h3>Skills of Effective Technical Writers</h3>
<ul>
<li><strong>Clear communication:</strong> The ability to explain complex concepts in simple, understandable language.</li>
<li><strong>Empathy for users:</strong> Understanding what users need to know and how they look for information.</li>
<li><strong>Research skills:</strong> Ability to understand technical concepts by talking to engineers, reading code, and studying documentation.</li>
<li><strong>Organization:</strong> Structuring information logically so users can find what they need quickly.</li>
<li><strong>Attention to detail:</strong> Accuracy is critical in technical documentation. Errors erode trust and cause problems.</li>
<li><strong>Visual communication:</strong> Using diagrams, screenshots, and formatting to make information easier to understand.</li>
</ul>

<h3>Why Technical Writing Matters</h3>
<ul>
<li><strong>Reduces support costs:</strong> Good documentation reduces the number of support tickets and calls. Users who can find answers independently are less likely to contact support.</li>
<li><strong>Accelerates onboarding:</strong> New employees and users learn faster with clear documentation.</li>
<li><strong>Builds trust:</strong> Professional documentation signals quality and reliability. Users trust products with good documentation.</li>
<li><strong>Enables scale:</strong> Documentation scales better than human support. One well-written guide can help thousands of users.</li>
<li><strong>Supports sales:</strong> Good documentation helps potential customers evaluate your product. Poor documentation drives them to competitors.</li>
</ul>

<h3>Technical Writing in Africa</h3>
<p>Africa's tech ecosystem creates unique opportunities for technical writers:</p>
<ul>
<li><strong>Startup documentation:</strong> African startups need documentation for their products, APIs, and internal processes.</li>
<li><strong>Open-source contribution:</strong> Contributing documentation to open-source projects builds portfolio and reputation.</li>
<li><strong>Remote work:</strong> Technical writing is highly remote-friendly, enabling work for international companies while living in Africa.</li>
<li><strong>Multilingual documentation:</strong> Africa's linguistic diversity creates demand for documentation in local languages.</li>
<li><strong>Government digitization:</strong> African governments digitizing services need clear user documentation.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Technical writing transforms complex information into clear, accessible documentation.</li>
<li>Roles include user guides, API docs, knowledge bases, release notes, and training materials.</li>
<li>Key skills: clear communication, user empathy, research, organization, attention to detail.</li>
<li>Good documentation reduces support costs, accelerates onboarding, and builds trust.</li>
<li>Africa's tech ecosystem creates unique opportunities for technical writers.</li>
</ul>
`;

const LESSON_TW_2_CONTENT = `
<h2>Understanding Your Audience</h2>

<h3>Why Audience Matters</h3>
<p>The most common mistake in technical writing is writing for yourself instead of your audience. You understand the technical concepts — your readers may not. Effective technical writing starts with understanding who your readers are, what they need to know, and how they will use the information.</p>

<h3>Identifying Your Audience</h3>
<ul>
<li><strong>End users:</strong> People who use your product or service daily. They need clear, step-by-step instructions. Avoid technical jargon. Focus on tasks and outcomes.</li>
<li><strong>Developers:</strong> Technical professionals who integrate with your product. They need accurate technical details, code examples, and reference documentation.</li>
<li><strong>System administrators:</strong> Professionals who manage and deploy systems. They need installation guides, configuration details, and troubleshooting information.</li>
<li><strong>Managers and stakeholders:</strong> Decision-makers who need high-level overviews, summaries, and business context. Avoid technical details.</li>
<li><strong>New employees:</strong> People joining your organization who need onboarding documentation, policies, and procedures.</li>
</ul>

<h3>Audience Analysis Framework</h3>
<ol>
<li><strong>Technical level:</strong> How technical is your audience? Beginners need explanations of basic concepts. Experts need advanced details without unnecessary explanation.</li>
<li><strong>Task orientation:</strong> What are they trying to accomplish? Focus on the tasks they need to perform and the outcomes they want to achieve.</li>
<li><strong>Prior knowledge:</strong> What do they already know? Do not explain things they already understand, but do not assume knowledge they may not have.</li>
<li><strong>Context of use:</strong> Where and how will they read this documentation? At a desk? On a phone? During an emergency? This affects format, length, and detail.</li>
<li><strong>Pain points:</strong> What problems are they trying to solve? What frustrations do they have? Address these directly.</li>
</ol>

<h3>Writing for Different Audiences</h3>
<ul>
<li><strong>Non-technical users:</strong> Use simple language, avoid jargon, provide step-by-step instructions with screenshots, explain the "why" before the "how."</li>
<li><strong>Technical users:</strong> Use precise technical language, provide code examples, include API references, assume familiarity with basic concepts.</li>
<li><strong>Mixed audiences:</strong> Layer information — provide high-level overviews for general readers with links to technical details for those who need them.</li>
</ul>

<h3>Persona Development</h3>
<p>Create detailed personas for your primary audiences:</p>
<ul>
<li><strong>Name and role:</strong> "Amara, 28, Frontend Developer at a Nairobi startup."</li>
<li><strong>Goals:</strong> "Wants to integrate the payment API into her e-commerce app."</li>
<li><strong>Pain points:</strong> "Previous API documentation was confusing and lacked code examples."</li>
<li><strong>Technical level:</strong> "Experienced developer, familiar with REST APIs and JavaScript."</li>
<li><strong>How she finds information:</strong> "Searches by task, scans code examples first, reads reference docs for details."</li>
</ul>
<p>Write your documentation with this persona in mind. Ask: "Would Amara find this useful? Would she understand this? Does this help her accomplish her goal?"</p>

<h3>Key Takeaways</h3>
<ul>
<li>Write for your audience, not for yourself — understand their technical level, tasks, and context.</li>
<li>Identify audience segments: end users, developers, admins, managers, new employees.</li>
<li>Analyze technical level, task orientation, prior knowledge, context of use, and pain points.</li>
<li>Create personas to keep your audience in mind while writing.</li>
<li>Layer information for mixed audiences — overview for general, details for technical readers.</li>
</ul>
`;

const LESSON_TW_3_CONTENT = `
<h2>Writing Clear Instructions</h2>

<h3>The Art of Step-by-Step</h3>
<p>Clear instructions are the foundation of technical writing. Whether you are writing a user guide, installation manual, or troubleshooting article, the ability to break complex processes into simple, sequential steps is essential. Poor instructions lead to frustrated users, support tickets, and product abandonment.</p>

<h3>Principles of Clear Instructions</h3>
<ul>
<li><strong>One step, one action:</strong> Each step should contain one clear action. Do not combine multiple actions in one step. "Click Save, then close the window, and open the file" should be three separate steps.</li>
<li><strong>Start with verbs:</strong> Begin each step with an action verb. "Click," "Enter," "Select," "Open," "Navigate to." This makes instructions direct and actionable.</li>
<li><strong>Be specific:</strong> "Click the blue Save button in the top-right corner" is better than "Save your work." Specificity reduces confusion.</li>
<li><strong>Include expected outcomes:</strong> Tell users what should happen after each step. "Click Submit. You will see a confirmation message." This helps users verify they are on the right track.</li>
<li><strong>Use consistent terminology:</strong> Use the same term for the same thing throughout. If you call it a "dashboard" on page 5, do not call it a "control panel" on page 8.</li>
</ul>

<h3>Writing Effective Steps</h3>
<ol>
<li><strong>Provide context:</strong> Before the steps, explain what the user will accomplish and any prerequisites. "Before you begin, make sure you have your login credentials and a stable internet connection."</li>
<li><strong>Number sequentially:</strong> Use numbered lists for steps that must be performed in order. Use bullet lists for steps that can be performed in any order.</li>
<li><strong>Include screenshots:</strong> Visual aids clarify complex steps. Capture screenshots at key points and annotate them with arrows or highlights.</li>
<li><strong>Anticipate errors:</strong> Include common mistakes and how to avoid them. "Note: Make sure you select the correct region from the dropdown, or the installation will fail."</li>
<li><strong>Provide troubleshooting:</strong> Include a troubleshooting section for common issues. "If you see Error 404, check that the file path is correct."</li>
</ol>

<h3>Formatting Instructions</h3>
<ul>
<li><strong>Headings and subheadings:</strong> Break long instructions into sections with clear headings. Users scan for the section they need.</li>
<li><strong>Bold key terms:</strong> Bold important terms, buttons, and menu items. "Click <strong>Settings</strong> > <strong>Account</strong> > <strong>Privacy</strong>."</li>
<li><strong>Use numbered lists</strong> for sequential steps, <strong>bullet lists</strong> for non-sequential items.</li>
<li><strong>Indent sub-steps:</strong> When a step has sub-steps, indent them visually to show the hierarchy.</li>
<li><strong>White space:</strong> Do not crowd instructions. White space improves readability and reduces cognitive load.</li>
</ul>

<h3>Common Instruction-Writing Mistakes</h3>
<ul>
<li><strong>Assuming knowledge:</strong> "Configure the server" assumes the reader knows how. Provide specifics or link to prerequisites.</li>
<li><strong>Using passive voice:</strong> "The file should be saved" is weaker than "Click Save." Use active voice.</li>
<li><strong>Ambiguous pronouns:</strong> "Click it" — click what? Always name the specific element.</li>
<li><strong>Missing steps:</strong> Writers who are experts often skip "obvious" steps that are not obvious to beginners.</li>
<li><strong>No error handling:</strong> Instructions that do not address what can go wrong leave users stranded.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>One step, one action — start with verbs and be specific.</li>
<li>Provide context, expected outcomes, and common errors in instructions.</li>
<li>Use numbered lists for sequential steps, screenshots for visual clarity.</li>
<li>Format with headings, bold key terms, and use white space effectively.</li>
<li>Avoid assuming knowledge, using passive voice, and skipping steps.</li>
</ul>
`;

const LESSON_TW_4_CONTENT = `
<h2>API Documentation</h2>

<h3>What is API Documentation?</h3>
<p>API documentation is technical reference material that describes how to use an Application Programming Interface (API). It tells developers what endpoints are available, what parameters they accept, what data they return, and how to authenticate. Good API documentation is the difference between developers successfully integrating with your product and giving up in frustration.</p>

<h3>Essential Elements of API Documentation</h3>
<ul>
<li><strong>Getting Started guide:</strong> A quick-start guide that gets developers making their first API call in under 5 minutes. Include authentication, base URL, and a simple example.</li>
<li><strong>Authentication:</strong> How to obtain and use API keys, tokens, or other credentials. Include examples of authentication headers.</li>
<li><strong>Endpoints reference:</strong> Complete list of all API endpoints with:
<ul>
<li>HTTP method (GET, POST, PUT, DELETE)</li>
<li>Endpoint URL</li>
<li>Description of what it does</li>
<li>Request parameters (path, query, body)</li>
<li>Response format with examples</li>
<li>Error codes and descriptions</li>
</ul></li>
<li><strong>Code examples:</strong> Working code examples in popular programming languages (Python, JavaScript, cURL, etc.). Developers learn by example.</li>
<li><strong>Error handling:</strong> List of error codes, their meanings, and how to handle them programmatically.</li>
<li><strong>Rate limiting:</strong> How many requests are allowed per time period and what happens when limits are exceeded.</li>
<li><strong>Changelog:</strong> Record of API changes, additions, and deprecations with dates and migration guides.</li>
</ul>

<h3>API Documentation Best Practices</h3>
<ul>
<li><strong>Keep it current:</strong> Outdated documentation is worse than no documentation. Update docs with every API change.</li>
<li><strong>Test your examples:</strong> Every code example should be tested and working. Broken examples destroy developer trust.</li>
<li><strong>Use consistent format:</strong> Same structure for every endpoint. Consistency helps developers find information quickly.</li>
<li><strong>Include copy-paste code:</strong> Developers should be able to copy examples and run them with minimal modification.</li>
<li><strong>Provide sandbox/test environment:</strong> Let developers test API calls without affecting production data.</li>
<li><strong>Search functionality:</strong> Include search so developers can find specific endpoints or concepts quickly.</li>
</ul>

<h3>API Documentation Tools</h3>
<ul>
<li><strong>Swagger/OpenAPI:</strong> Industry standard for REST API documentation. Interactive "Try it out" feature lets developers make API calls directly from the docs.</li>
<li><strong>Postman:</strong> API development tool with documentation capabilities. Collections of API calls can be shared as documentation.</li>
<li><strong>ReadMe:</strong> Beautiful, interactive API documentation platform. Customizable themes and analytics.</li>
<li><strong>GitBook:</strong> Documentation platform with API reference capabilities. Version control and collaboration features.</li>
<li><strong>Markdown:</strong> Simple, version-controllable format. Many static site generators (Docusaurus, MkDocs) render Markdown into beautiful documentation sites.</li>
</ul>

<h3>Writing for Developers</h3>
<ul>
<li><strong>Be precise:</strong> Developers need exact specifications. "Returns a list of users" is not enough. What fields? What format? What are the default values?</li>
<li><strong>Provide context:</strong> Explain why an endpoint exists and when to use it, not just what it does.</li>
<li><strong>Show, do not just tell:</strong> Code examples are more valuable than prose descriptions. Lead with examples.</li>
<li><strong>Anticipate questions:</strong> What would you ask if you were using this API for the first time? Answer those questions in the docs.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>API documentation tells developers how to use your API — endpoints, parameters, responses, authentication.</li>
<li>Essential elements: getting started guide, authentication, endpoints reference, code examples, error handling.</li>
<li>Keep docs current, test all examples, and provide working code in multiple languages.</li>
<li>Use tools like Swagger/OpenAPI, Postman, or ReadMe for professional documentation.</li>
<li>Write for developers: be precise, provide context, lead with examples, anticipate questions.</li>
</ul>
`;

const LESSON_TW_5_CONTENT = `
<h2>User Guides &amp; Manuals</h2>

<h3>Purpose of User Guides</h3>
<p>User guides and manuals help people use products, software, and services effectively. They are the most common form of technical documentation and often the first resource users consult when they need help. A well-written user guide reduces support requests, increases user satisfaction, and accelerates adoption.</p>

<h3>Types of User Documentation</h3>
<ul>
<li><strong>Quick start guides:</strong> Get users up and running in the shortest time possible. Focus on essential tasks only. 1-3 pages maximum.</li>
<li><strong>User manuals:</strong> Comprehensive guides covering all features and functionality. Reference-style document users consult as needed.</li>
<li><strong>How-to guides:</strong> Task-focused documents that walk users through specific workflows. "How to set up your account," "How to create a report," "How to export data."</li>
<li><strong>Troubleshooting guides:</strong> Help users diagnose and solve common problems. Organized by error message, symptom, or problem type.</li>
<li><strong>FAQ documents:</strong> Answers to commonly asked questions. Easy to scan and search.</li>
<li><strong>Video tutorials:</strong> Step-by-step video walkthroughs for visual learners. Growing in popularity for software products.</li>
</ul>

<h3>Writing Effective User Guides</h3>
<ul>
<li><strong>Start with the task, not the feature:</strong> Users do not care about features — they care about what they can do. "How to send an invoice" is better than "Invoice module overview."</li>
<li><strong>Use plain language:</strong> Avoid jargon and technical terms when possible. If technical terms are necessary, define them.</li>
<li><strong>Include visual aids:</strong> Screenshots, diagrams, and videos clarify instructions. Annotate screenshots with arrows and highlights.</li>
<li><strong>Provide examples:</strong> Concrete examples make abstract concepts clear. Show completed forms, sample outputs, and realistic scenarios.</li>
<li><strong>Address common tasks first:</strong> Prioritize documentation for the tasks users perform most frequently.</li>
</ul>

<h3>Structure of a User Guide</h3>
<ol>
<li><strong>Introduction:</strong> What the product does, who it is for, what you will learn.</li>
<li><strong>Getting started:</strong> Installation, setup, account creation, first steps.</li>
<li><strong>Core features:</strong> The main tasks users need to perform, organized by workflow.</li>
<li><strong>Advanced features:</strong> Less common but powerful features for experienced users.</li>
<li><strong>Troubleshooting:</strong> Common problems and their solutions.</li>
<li><strong>Reference:</strong> Complete lists of settings, options, and technical details.</li>
<li><strong>Glossary:</strong> Definitions of technical terms used in the documentation.</li>
<li><strong>Index:</strong> Alphabetical list of topics with page numbers (for printed or PDF docs).</li>
</ol>

<h3>Writing Style for User Guides</h3>
<ul>
<li><strong>Active voice:</strong> "Click Save" not "The Save button should be clicked."</li>
<li><strong>Present tense:</strong> "The dialog box opens" not "The dialog box will open."</li>
<li><strong>Second person:</strong> "You can configure..." not "The user can configure..."</li>
<li><strong>Short sentences:</strong> Keep sentences under 20 words when possible.</li>
<li><strong>Consistent terminology:</strong> Use the same word for the same thing throughout.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>User guides help people use products effectively — they reduce support and increase satisfaction.</li>
<li>Types: quick start, user manual, how-to, troubleshooting, FAQ, video tutorial.</li>
<li>Start with tasks, not features. Use plain language and include visual aids.</li>
<li>Structure: introduction, getting started, core features, advanced, troubleshooting, reference.</li>
<li>Write in active voice, present tense, second person, with short sentences.</li>
</ul>
`;

const LESSON_TW_6_CONTENT = `
<h2>Writing for the Web</h2>

<h3>Web Writing Is Different</h3>
<p>Writing for the web is fundamentally different from writing for print. Web readers scan rather than read, have short attention spans, and are often searching for specific information. Technical writing for the web must be scannable, concise, and structured for easy navigation.</p>

<h3>Web Writing Principles</h3>
<ul>
<li><strong>Inverted pyramid:</strong> Put the most important information first. Web readers often do not scroll past the first screen. Lead with the answer, then provide details.</li>
<li><strong>Scannable structure:</strong> Use headings, subheadings, bullet lists, and bold text to make content scannable. 80% of web readers scan rather than read word-for-word.</li>
<li><strong>Short paragraphs:</strong> Keep paragraphs to 2-4 sentences. Long blocks of text deter web readers.</li>
<li><strong>Descriptive headings:</strong> Headings should clearly describe the section content. Users scan headings to find relevant sections.</li>
<li><strong>Bullet points:</strong> Use bullets for lists of items, features, or steps. Bullets are easier to scan than paragraphs.</li>
</ul>

<h3>SEO for Technical Documentation</h3>
<p>Search Engine Optimization (SEO) helps users find your documentation through search engines:</p>
<ul>
<li><strong>Keywords:</strong> Include terms users search for. "How to reset password" not "Credential restoration procedure."</li>
<li><strong>Title tags:</strong> Descriptive, keyword-rich titles for each page. "API Authentication Guide | YourProduct Documentation."</li>
<li><strong>Meta descriptions:</strong> Brief summaries that appear in search results. Include primary keywords.</li>
<li><strong>Internal linking:</strong> Link between related documentation pages. This helps users and search engines discover content.</li>
<li><strong>URL structure:</strong> Use descriptive URLs: /docs/api/authentication not /docs/page123.</li>
</ul>

<h3>Content Design for the Web</h3>
<ul>
<li><strong>Mobile-first:</strong> Most web traffic is mobile. Test your documentation on phone screens.</li>
<li><strong>Progressive disclosure:</strong> Show summary information first, with expandable sections for details. This reduces cognitive overload.</li>
<li><strong>Search prominently:</strong> Include a search bar at the top of every page. Users expect to search, not navigate hierarchies.</li>
<li><strong>Breadcrumbs:</strong> Show users where they are in the documentation hierarchy. Helps navigation and orientation.</li>
<li><strong>Table of contents:</strong> For long pages, include a clickable table of contents that lets users jump to sections.</li>
</ul>

<h3>Writing Style for Web</h3>
<ul>
<li><strong>Concise:</strong> Cut unnecessary words. Every word should earn its place.</li>
<li><strong>Active voice:</strong> "Configure the setting" not "The setting can be configured."</li>
<li><strong>Concrete language:</strong> Specific terms and examples, not abstract concepts.</li>
<li><strong>Consistent tone:</strong> Professional but approachable. Technical but not intimidating.</li>
<li><strong>Parallel structure:</strong> Use consistent grammatical patterns in lists and headings.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Web readers scan — use inverted pyramid, scannable structure, short paragraphs.</li>
<li>SEO helps users find your docs — use keywords, descriptive titles, and internal linking.</li>
<li>Design for mobile, use progressive disclosure, include search and table of contents.</li>
<li>Write concisely, in active voice, with concrete language and consistent tone.</li>
</ul>
`;

const LESSON_TW_7_CONTENT = `
<h2>Tools &amp; Templates</h2>

<h3>Documentation Tools</h3>
<p>The right tools streamline documentation creation, collaboration, and publishing. Here are the essential tools for technical writers:</p>

<h3>Writing and Editing</h3>
<ul>
<li><strong>Markdown:</strong> Lightweight markup language for formatting text. Simple syntax, version-controllable, converts to HTML/PDF. The standard for technical documentation. Learn Markdown in 30 minutes.</li>
<li><strong>Visual Studio Code:</strong> Free code editor with Markdown preview, spell checking, and documentation extensions.</li>
<li><strong>Grammarly:</strong> AI-powered writing assistant that checks grammar, spelling, and clarity. Free tier available.</li>
<li><strong>Hemingway Editor:</strong> Highlights complex sentences and passive voice. Helps improve readability.</li>
</ul>

<h3>Documentation Platforms</h3>
<ul>
<li><strong>GitBook:</strong> Beautiful documentation platform with Markdown support, version control, and collaboration features. Free for open-source projects.</li>
<li><strong>Docusaurus:</strong> Open-source documentation framework by Facebook. Generates fast, SEO-friendly documentation sites from Markdown files.</li>
<li><strong>MkDocs:</strong> Python-based static site generator for documentation. Simple setup, many themes available.</li>
<li><strong>Confluence:</strong> Team collaboration platform with documentation capabilities. Good for internal documentation.</li>
<li><strong>Notion:</strong> All-in-one workspace with documentation, databases, and collaboration features. Growing in popularity for technical documentation.</li>
</ul>

<h3>API Documentation Tools</h3>
<ul>
<li><strong>Swagger/OpenAPI:</strong> Industry standard for REST API documentation with interactive testing.</li>
<li><strong>Postman:</strong> API development tool with documentation and collaboration features.</li>
<li><strong>ReadMe:</strong> Beautiful API documentation platform with analytics and customization.</li>
</ul>

<h3>Visual Communication Tools</h3>
<ul>
<li><strong>Canva:</strong> Create diagrams, screenshots, and visual guides.</li>
<li><strong>Draw.io:</strong> Free diagramming tool for flowcharts, architecture diagrams, and wireframes.</li>
<li><strong>Snagit/Screenshot tools:</strong> Capture and annotate screenshots for documentation.</li>
<li><strong>Loom:</strong> Record video tutorials and walkthroughs with screen sharing.</li>
</ul>

<h3>Documentation Templates</h3>
<p>Templates ensure consistency and save time. Create templates for:</p>
<ul>
<li><strong>API reference:</strong> Endpoint, method, parameters, response, errors, example.</li>
<li><strong>How-to guide:</strong> Title, introduction, prerequisites, steps, troubleshooting, next steps.</li>
<li><strong>Troubleshooting article:</strong> Problem description, symptoms, causes, solutions, prevention.</li>
<li><strong>Release notes:</strong> Version, date, new features, improvements, bug fixes, known issues.</li>
<li><strong>README file:</strong> Project description, installation, usage, contributing, license.</li>
</ul>

<h3>Version Control for Documentation</h3>
<p>Use Git to version-control your documentation alongside your code:</p>
<ul>
<li><strong>Track changes:</strong> Git records every change to documentation, who made it, and when.</li>
<li><strong>Collaborate:</strong> Multiple writers can work on documentation simultaneously using branches and pull requests.</li>
<li><strong>Review:</strong> Pull requests enable review workflows where team members approve changes before publishing.</li>
<li><strong>Rollback:</strong> If a documentation change introduces errors, Git allows easy rollback to previous versions.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Markdown is the standard format for technical documentation — learn it first.</li>
<li>Documentation platforms: GitBook, Docusaurus, MkDocs, Confluence, Notion.</li>
<li>Create templates for common documentation types to ensure consistency and save time.</li>
<li>Use Git for version control — track changes, collaborate, review, and rollback.</li>
</ul>
`;

const LESSON_TW_8_CONTENT = `
<h2>Building a Technical Writing Portfolio</h2>

<h3>Why You Need a Portfolio</h3>
<p>A technical writing portfolio showcases your skills, experience, and writing style to potential employers or clients. In technical writing, your portfolio is more important than your resume — it proves you can produce quality documentation, not just claim you can.</p>

<h3>What to Include</h3>
<ul>
<li><strong>8-12 diverse samples:</strong> Show range — user guides, API documentation, how-to articles, troubleshooting guides, release notes. Each sample should demonstrate different skills and audiences.</li>
<li><strong>Different formats:</strong> Include Markdown files, published documentation sites, PDFs, and video tutorials. This shows versatility.</li>
<li><strong>Before/after examples:</strong> Show how you improved existing documentation. Before/after comparisons demonstrate your editing and improvement skills.</li>
<li><strong>Case studies:</strong> For each major project, explain the problem, your approach, and the results. "Reduced support tickets by 40% by rewriting the onboarding documentation."</li>
<li><strong>Technical depth:</strong> Include samples that show you understand technical concepts — API docs, architecture documentation, or technical specifications.</li>
</ul>

<h3>Building Your Portfolio from Scratch</h3>
<p>If you lack professional documentation samples, create them:</p>
<ul>
<li><strong>Document open-source projects:</strong> Contribute documentation to open-source projects on GitHub. This builds your portfolio while contributing to the community.</li>
<li><strong>Create personal projects:</strong> Write documentation for your own projects, side projects, or learning exercises.</li>
<li><strong>Rewrite existing documentation:</strong> Find poor documentation online and rewrite it. Include the original and your improved version in your portfolio.</li>
<li><strong>Write tutorials:</strong> Create step-by-step tutorials for technologies you know. Publish on your blog, Dev.to, or Medium.</li>
<li><strong>Volunteer:</strong> Offer documentation services to nonprofits, startups, or community organizations. This provides real-world samples and references.</li>
</ul>

<h3>Portfolio Platforms</h3>
<ul>
<li><strong>Personal website:</strong> Most professional option. Use GitHub Pages, Netlify, or a simple website builder. Include samples, case studies, and contact information.</li>
<li><strong>GitHub:</strong> Host documentation repositories with clean README files. Your GitHub profile demonstrates your writing and technical skills.</li>
<li><strong>Medium/Dev.to:</strong> Publish articles and tutorials. These platforms have built-in audiences and can attract attention from recruiters.</li>
<li><strong>LinkedIn:</strong> Share documentation samples as posts or articles. LinkedIn is increasingly used by recruiters to find technical writers.</li>
<li><strong>Notion:</strong> Create a clean, professional portfolio using Notion's templates and sharing features.</li>
</ul>

<h3>Portfolio Tips</h3>
<ul>
<li><strong>Lead with your best work:</strong> The first sample visitors see determines whether they stay or leave.</li>
<li><strong>Show process:</strong> Explain your documentation process — how you analyzed the audience, organized content, and made design decisions.</li>
<li><strong>Keep it current:</strong> Remove older work that no longer represents your skill level. Add new samples regularly.</li>
<li><strong>Make it scannable:</strong> Use headings, brief descriptions, and clear organization. Help visitors find relevant samples quickly.</li>
<li><strong>Include metrics:</strong> If possible, quantify impact. "Reduced onboarding time by 30%" or "Decreased support tickets by 50%."</li>
<li><strong>Contact information:</strong> Make it easy for potential employers or clients to reach you.</li>
</ul>

<h3>Finding Technical Writing Work</h3>
<ul>
<li><strong>Job boards:</strong> LinkedIn, Indeed, Glassdoor, We Work Remotely, Remote.co. Search for "technical writer," "documentation specialist," or "content designer."</li>
<li><strong>Freelance platforms:</strong> Upwork, Fiverr, Toptal. Start with competitive pricing to build reviews, then increase rates.</li>
<li><strong>Open-source contribution:</strong> Contributing to open-source documentation can lead to paid opportunities through sponsorship or employment.</li>
<li><strong>Networking:</strong> Join technical writing communities (Write the Docs, LinkedIn groups). Attend meetups and conferences.</li>
<li><strong>Direct outreach:</strong> Identify companies with poor documentation and propose your services. Include specific examples of how you could improve their docs.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Your portfolio proves your skills — include 8-12 diverse samples with case studies.</li>
<li>Build samples through open-source contribution, personal projects, and rewriting existing docs.</li>
<li>Personal website is most professional; GitHub and Medium provide built-in audiences.</li>
<li>Show process, keep it current, include metrics, and make it scannable.</li>
<li>Find work through job boards, freelance platforms, open-source contribution, and direct outreach.</li>
</ul>
`;

async function main() {
  console.log('Seeding Courses 17-24...');

  const courses = [
    { title: 'Graphic Design with Canva', slug: 'graphic-design-canva', category: 'DigitalSkills', hours: 16, img: 'graphic-design-canva', lessons: [
      { title: 'Getting Started with Canva', content: LESSON_GDC_1_CONTENT },
      { title: 'Templates & Design Basics', content: LESSON_GDC_2_CONTENT },
      { title: 'Social Media Post Design', content: LESSON_GDC_3_CONTENT },
      { title: 'Logo & Brand Kit Creation', content: LESSON_GDC_4_CONTENT },
      { title: 'Presentation Design', content: LESSON_GDC_5_CONTENT },
      { title: 'Video & Animation in Canva', content: LESSON_GDC_6_CONTENT },
      { title: 'Print Design & Marketing Materials', content: LESSON_GDC_7_CONTENT },
      { title: 'Building a Canva Design Business', content: LESSON_GDC_8_CONTENT },
    ]},
    { title: 'Photography & Video Production', slug: 'photography-video', category: 'DigitalSkills', hours: 20, img: 'photography-video', lessons: [
      { title: 'Camera Basics & Composition', content: LESSON_PHV_1_CONTENT },
      { title: 'Lighting & Exposure', content: LESSON_PHV_2_CONTENT },
      { title: 'Portrait & Product Photography', content: LESSON_PHV_3_CONTENT },
      { title: 'Video Shooting Fundamentals', content: LESSON_PHV_4_CONTENT },
      { title: 'Editing with Free Tools', content: LESSON_PHV_5_CONTENT },
      { title: 'Content Creation for Social Media', content: LESSON_PHV_6_CONTENT },
      { title: 'Building a Photography Portfolio', content: LESSON_PHV_7_CONTENT },
      { title: 'Monetizing Photography Skills', content: LESSON_PHV_8_CONTENT },
    ]},
    { title: 'Public Speaking & Presentation', slug: 'public-speaking', category: 'ProfessionalSkills', hours: 16, img: 'public-speaking', lessons: [
      { title: 'Overcoming Speaking Anxiety', content: LESSON_PS_1_CONTENT },
      { title: 'Structuring a Presentation', content: LESSON_PS_2_CONTENT },
      { title: 'Voice Control & Delivery', content: LESSON_PS_3_CONTENT },
      { title: 'Body Language & Stage Presence', content: LESSON_PS_4_CONTENT },
      { title: 'Visual Aids & Slide Design', content: LESSON_PS_5_CONTENT },
      { title: 'Storytelling in Presentations', content: LESSON_PS_6_CONTENT },
      { title: 'Handling Q&A and Difficult Audiences', content: LESSON_PS_7_CONTENT },
      { title: 'Virtual Presentations & Webinars', content: LESSON_PS_8_CONTENT },
    ]},
    { title: 'Emotional Intelligence at Work', slug: 'emotional-intelligence', category: 'ProfessionalSkills', hours: 16, img: 'emotional-intelligence', lessons: [
      { title: 'What is Emotional Intelligence', content: LESSON_EI_1_CONTENT },
      { title: 'Self-Awareness & Self-Regulation', content: LESSON_EI_2_CONTENT },
      { title: 'Empathy & Social Skills', content: LESSON_EI_3_CONTENT },
      { title: 'Managing Stress & Conflict', content: LESSON_EI_4_CONTENT },
      { title: 'Building Strong Relationships', content: LESSON_EI_5_CONTENT },
      { title: 'EI in Leadership', content: LESSON_EI_6_CONTENT },
      { title: 'EI in Teamwork', content: LESSON_EI_7_CONTENT },
      { title: 'Developing Your EI Practice', content: LESSON_EI_8_CONTENT },
    ]},
    { title: 'Cloud Computing Basics', slug: 'cloud-computing', category: 'DigitalSkills', hours: 20, img: 'cloud-computing', lessons: [
      { title: 'What is Cloud Computing', content: LESSON_CC_1_CONTENT },
      { title: 'Cloud Service Models (IaaS, PaaS, SaaS)', content: LESSON_CC_2_CONTENT },
      { title: 'Major Cloud Providers Overview', content: LESSON_CC_3_CONTENT },
      { title: 'Getting Started with AWS/GCP Free Tier', content: LESSON_CC_4_CONTENT },
      { title: 'Cloud Storage & Databases', content: LESSON_CC_5_CONTENT },
      { title: 'Serverless Computing', content: LESSON_CC_6_CONTENT },
      { title: 'Cloud Security Basics', content: LESSON_CC_7_CONTENT },
      { title: 'Cloud Career Pathways', content: LESSON_CC_8_CONTENT },
    ]},
    { title: 'Data Privacy & Security', slug: 'data-privacy', category: 'Cybersecurity', hours: 16, img: 'data-privacy', lessons: [
      { title: 'Why Data Privacy Matters', content: LESSON_DP_1_CONTENT },
      { title: 'Common Cyber Threats', content: LESSON_DP_2_CONTENT },
      { title: 'Password & Authentication Security', content: LESSON_DP_3_CONTENT },
      { title: 'Safe Browsing & Email Practices', content: LESSON_DP_4_CONTENT },
      { title: 'Mobile Device Security', content: LESSON_DP_5_CONTENT },
      { title: 'Data Protection Regulations', content: LESSON_DP_6_CONTENT },
      { title: 'Privacy in Social Media', content: LESSON_DP_7_CONTENT },
      { title: 'Building a Personal Security Practice', content: LESSON_DP_8_CONTENT },
    ]},
    { title: 'Leadership & Team Management', slug: 'leadership', category: 'ProfessionalSkills', hours: 16, img: 'leadership', lessons: [
      { title: 'Leadership vs Management', content: LESSON_LDR_1_CONTENT },
      { title: 'Leadership Styles & When to Use Them', content: LESSON_LDR_2_CONTENT },
      { title: 'Building & Leading Teams', content: LESSON_LDR_3_CONTENT },
      { title: 'Delegation & Empowerment', content: LESSON_LDR_4_CONTENT },
      { title: 'Decision Making & Problem Solving', content: LESSON_LDR_5_CONTENT },
      { title: 'Motivating & Inspiring Others', content: LESSON_LDR_6_CONTENT },
      { title: 'Managing Difficult Conversations', content: LESSON_LDR_7_CONTENT },
      { title: 'Leading Through Change', content: LESSON_LDR_8_CONTENT },
    ]},
    { title: 'Technical Writing & Documentation', slug: 'technical-writing', category: 'DigitalSkills', hours: 16, img: 'technical-writing', lessons: [
      { title: 'What is Technical Writing', content: LESSON_TW_1_CONTENT },
      { title: 'Understanding Your Audience', content: LESSON_TW_2_CONTENT },
      { title: 'Writing Clear Instructions', content: LESSON_TW_3_CONTENT },
      { title: 'API Documentation', content: LESSON_TW_4_CONTENT },
      { title: 'User Guides & Manuals', content: LESSON_TW_5_CONTENT },
      { title: 'Writing for the Web', content: LESSON_TW_6_CONTENT },
      { title: 'Tools & Templates', content: LESSON_TW_7_CONTENT },
      { title: 'Building a Technical Writing Portfolio', content: LESSON_TW_8_CONTENT },
    ]},
  ];

  const seededCourses = [];

  for (const courseData of courses) {
    console.log(`Seeding: ${courseData.title}...`);
    let course;
    try {
      course = await prisma.course.create({
        data: {
          title: courseData.title,
          slug: courseData.slug,
          description: `A comprehensive course on ${courseData.title.toLowerCase()} covering fundamentals, practical strategies, and real-world applications relevant to African youth.`,
          category: courseData.category,
          provider: 'Job AI Technologies',
          durationHours: courseData.hours,
          level: 'Beginner',
          certificateType: 'Free Certificate',
          imageUrl: `/images/courses/${courseData.img}.jpg`,
          lessons: {
            create: courseData.lessons.map((lesson, index) => ({
              title: lesson.title,
              order: index + 1,
              durationMinutes: 90,
              content: lesson.content,
              contentSw: '',
            })),
          },
        },
      });
    } catch (e) {
      course = await prisma.course.findUnique({ where: { slug: courseData.slug } });
      if (!course) throw e;
      console.log(`  Found existing course from concurrent execution, continuing...`);
    }
    console.log(`  ✓ ${course.title} (${course.id})`);
    seededCourses.push(course);
  }

  console.log('\n✅ All 8 courses (17-24) seeded successfully!');
  seededCourses.forEach((c, i) => {
    console.log(`   Course ${i + 17}: ${c.title} (${c.id})`);
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
