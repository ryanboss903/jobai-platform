import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const LESSON_MAD_1_CONTENT = `
<h2>How Mobile Apps Work</h2>

<h3>The Mobile Revolution in Africa</h3>
<p>Africa is the fastest-growing mobile market in the world. With over 600 million smartphone users projected by 2025, mobile phones are the primary computing device for most Africans. From mobile money platforms like M-Pesa in Kenya to health apps like mPedigree in Ghana, mobile applications are transforming how Africans access services, conduct business, and communicate. Understanding how mobile apps work is the first step toward building solutions that can reach millions of people across the continent.</p>

<p>Mobile apps are software applications designed to run on smartphones and tablets. Unlike websites, which run in a browser, apps are installed directly on the device and can access hardware features like the camera, GPS, accelerometer, and contacts. This access to device capabilities makes mobile apps more powerful and engaging than mobile websites for many use cases.</p>

<p>For African youth, understanding mobile app development opens doors to one of the most in-demand career paths globally. Companies, startups, NGOs, and governments all need mobile apps, and there is a significant shortage of skilled mobile developers across the continent.</p>

<h3>Native Apps vs. Hybrid Apps vs. Progressive Web Apps</h3>
<p>There are three main approaches to building mobile apps, each with distinct characteristics:</p>

<ul>
<li><strong>Native Apps:</strong> Built specifically for one platform — iOS (using Swift or Objective-C) or Android (using Kotlin or Java). Native apps offer the best performance, access to all device features, and the smoothest user experience. However, you need separate codebases for each platform, which means roughly double the development effort. Companies like Jumia and Flutterwave use native development for their flagship apps where performance is critical.</li>
<li><strong>Hybrid Apps:</strong> Built using web technologies (HTML, CSS, JavaScript) wrapped in a native container. Frameworks like React Native, Flutter, and Ionic allow you to write code once and deploy to both iOS and Android. Hybrid apps sacrifice some performance compared to native apps but offer significant development speed advantages. Most African startups choose hybrid development because it reaches both platforms with a single team.</li>
<li><strong>Progressive Web Apps (PWAs):</strong> Websites that behave like mobile apps. They run in the browser but can be installed on the home screen, work offline, and send push notifications. PWAs are built entirely with web technologies and require no app store approval. For African users with limited data and storage, PWAs are particularly attractive because they are lightweight and work on low-end devices. Twitter Lite and Pinterest are successful PWAs.</li>
</ul>

<h3>How Apps Communicate with Servers</h3>
<p>Most modern apps are not self-contained — they communicate with backend servers to fetch data, authenticate users, and sync information. This communication happens through APIs (Application Programming Interfaces), which are standardized ways for apps and servers to exchange data.</p>

<p>The most common API architecture is REST (Representational State Transfer), which uses HTTP requests (GET, POST, PUT, DELETE) to interact with server resources. When you open a social media app and see your feed, the app is making a GET request to a server, which returns your feed data in JSON format. When you post a photo, the app sends a POST request with the image data to the server.</p>

<p>GraphQL is a newer API technology that allows clients to request exactly the data they need, reducing bandwidth usage — an important consideration in African markets where data costs are relatively high. Companies like Shopify and GitHub have adopted GraphQL for their APIs.</p>

<h3>The App Development Lifecycle</h3>
<p>Building a mobile app follows a structured process:</p>

<ol>
<li><strong>Planning:</strong> Define the app's purpose, target audience, key features, and technical requirements. For African apps, consider offline functionality, low-bandwidth performance, and local language support.</li>
<li><strong>Design:</strong> Create wireframes (basic layouts) and mockups (visual designs) of every screen. Tools like Figma and Adobe XD are free and widely used by mobile designers.</li>
<li><strong>Development:</strong> Write the code that brings the design to life. This involves setting up the project structure, building user interfaces, implementing business logic, and integrating with backend services.</li>
<li><strong>Testing:</strong> Verify the app works correctly on different devices, screen sizes, and network conditions. Test on low-end Android devices common in African markets.</li>
<li><strong>Deployment:</strong> Publish the app to the Google Play Store and Apple App Store. Each platform has review guidelines and fees.</li>
<li><strong>Maintenance:</strong> Fix bugs, release updates, and add new features based on user feedback.</li>
</ol>

<h3>Understanding App Store Ecosystems</h3>
<p>Getting your app to users requires understanding the two major app stores:</p>

<ul>
<li><strong>Google Play Store:</strong> Android's primary app store. Publishing requires a one-time $25 developer fee. Google has less stringent review processes than Apple, meaning apps are published faster. Android dominates African smartphone markets with over 80% market share, making Play Store visibility critical for African developers.</li>
<li><strong>Apple App Store:</strong> iOS's exclusive app store. Publishing requires a $99 annual developer fee. Apple's review process is thorough and can take days to weeks. iPhones represent a smaller but more affluent segment of African smartphone users.</li>
<li><strong>Alternative Stores:</strong> Huawei AppGallery, Samsung Galaxy Store, and regional African stores like Airtel Africa's platform provide additional distribution channels. These are particularly important for reaching users without Google Play access.</li>
</ul>

<h3>Mobile App Revenue Models</h3>
<p>Understanding how apps make money helps you build sustainable businesses:</p>

<ul>
<li><strong>Free with ads:</strong> The app is free to download and use, with revenue generated from advertisements. Popular in African markets where users are price-sensitive. Requires large user bases to generate meaningful revenue.</li>
<li><strong>Freemium:</strong> Basic features are free, with premium features available for purchase. This model works well for productivity apps, games, and content platforms.</li>
<li><strong>Subscription:</strong> Users pay recurring fees for access to content or features. Common for streaming services, news apps, and SaaS tools.</li>
<li><strong>In-app purchases:</strong> Virtual goods, additional features, or content sold within the app. Dominant in gaming apps.</li>
<li><strong>Paid apps:</strong> Users pay to download the app. Less common in African markets where free alternatives are widely available.</li>
</ul>

<h3>African Success Stories</h3>
<p>Understanding successful African mobile apps provides inspiration and practical insights:</p>

<ul>
<li><strong>M-Pesa (Kenya):</strong> Mobile money platform that revolutionized financial services across East Africa. Demonstrates the power of solving local problems with mobile technology.</li>
<li><strong>Flutterwave:</strong> Payment processing platform enabling businesses across Africa to accept payments. Built with strong mobile-first design principles.</li>
<li><strong>Twiga Foods:</strong> B2B platform connecting farmers to vendors via mobile ordering. Shows how mobile apps can transform supply chains.</li>
<li><strong>uLesson (Nigeria):</strong> Educational app providing curriculum-aligned content for African students. Demonstrates the EdTech opportunity.</li>
<li><strong>YoGPS (Ghana):</strong> Navigation app designed specifically for African cities with limited mapping data.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Mobile apps are the primary computing platform for most Africans — understanding them is essential.</li>
<li>Native, hybrid, and PWA approaches each have trade-offs — hybrid development offers the best balance for most African startups.</li>
<li>APIs enable apps to communicate with servers — REST and GraphQL are the dominant technologies.</li>
<li>The app lifecycle includes planning, design, development, testing, deployment, and maintenance.</li>
<li>Google Play Store dominates African markets — Android expertise is most valuable.</li>
<li>African apps succeed by solving local problems — financial inclusion, education, agriculture, and logistics.</li>
</ul>
`;

const LESSON_MAD_2_CONTENT = `
<h2>Choosing a Development Approach</h2>

<h3>Why Your Technology Choice Matters</h3>
<p>Choosing the right development approach is one of the most consequential decisions you will make when building a mobile app. The wrong choice can result in wasted months of development, poor performance, inability to hire developers, or reaching only a fraction of your target audience. The right choice aligns your technical approach with your business goals, target users, team capabilities, and budget constraints.</p>

<p>For African developers and entrepreneurs, this decision carries additional considerations. Device diversity is extreme — your app must run well on flagship Samsung phones and $50 Android devices alike. Network conditions vary from 4G in major cities to 2G in rural areas. Data costs are significant for your users. These realities must influence your technology choices.</p>

<h3>Native Development: When and Why</h3>
<p>Native development means building separate apps for each platform using platform-specific languages and tools:</p>

<ul>
<li><strong>iOS:</strong> Swift (modern) or Objective-C (legacy), using Xcode as the development environment.</li>
<li><strong>Android:</strong> Kotlin (modern) or Java (legacy), using Android Studio as the development environment.</li>
</ul>

<p><strong>Choose native development when:</strong></p>
<ul>
<li>Your app requires maximum performance — games, video editing, AR/VR applications.</li>
<li>You need deep integration with device features — custom camera functionality, Bluetooth, NFC.</li>
<li>You are targeting only one platform initially to validate the concept.</li>
<li>You have separate iOS and Android teams with platform expertise.</li>
<li>Platform-specific design guidelines are important — Apple's Human Interface Guidelines and Google's Material Design.</li>
</ul>

<p><strong>Advantages of native development:</strong></p>
<ul>
<li>Best possible performance and responsiveness.</li>
<li>Full access to all platform APIs and features.</li>
<li>Platform-specific UI/UX that feels natural to users.</li>
<li>Better tooling for debugging and optimization.</li>
<li>Easier to find platform-specific documentation and community support.</li>
</ul>

<p><strong>Disadvantages:</strong></p>
<ul>
<li>Two separate codebases to maintain — roughly double the development effort.</li>
<li>Requires platform-specific expertise — harder to hire for in many African markets.</li>
<li>Feature parity requires implementing everything twice.</li>
<li>Longer development timelines and higher costs.</li>
</ul>

<h3>Cross-Platform Development: The Practical Choice</h3>
<p>Cross-platform frameworks allow you to write one codebase that runs on both iOS and Android. The major frameworks are:</p>

<p><strong>React Native:</strong> Developed by Meta (Facebook), React Native uses JavaScript and React to build mobile apps. It is the most popular cross-platform framework globally and has the largest developer community. React Native renders native UI components, providing near-native performance. Many successful African apps, including parts of the Jumia platform, use React Native.</p>

<p><strong>Flutter:</strong> Developed by Google, Flutter uses Dart programming language and renders its own UI components using the Skia graphics engine. Flutter offers excellent performance and consistent UI across platforms. Its "hot reload" feature significantly speeds up development. Flutter is growing rapidly in African developer communities.</p>

<p><strong>Ionic:</strong> Uses standard web technologies (HTML, CSS, JavaScript) with frameworks like Angular, React, or Vue. Apps run inside a WebView, making them essentially web apps with native wrapping. Easiest to learn but least performant for complex applications.</p>

<p><strong>Choose cross-platform when:</strong></p>
<ul>
<li>You need to reach both iOS and Android users with limited resources.</li>
<li>Your app is content-driven rather than performance-critical — social media, e-commerce, news, productivity.</li>
<li>You have a smaller development team (1-3 developers).</li>
<li>Time-to-market is important — you need to launch quickly.</li>
<li>You want to share code between mobile and web applications.</li>
</ul>

<h3>Progressive Web Apps: The Inclusive Choice</h3>
<p>PWAs are websites that provide app-like experiences through the browser. They are built entirely with web technologies and offer several advantages for African markets:</p>

<ul>
<li><strong>No installation required:</strong> Users access the app through their browser — no app store download needed.</li>
<li><strong>Small file size:</strong> PWAs are typically under 1MB, compared to 50-200MB for native apps.</li>
<li><strong>Offline functionality:</strong> Service workers cache essential content for offline access.</li>
<li><strong>Works on any device:</strong> No platform restrictions — runs on any device with a modern browser.</li>
<li><strong>Instant updates:</strong> No app store approval process — updates are live immediately.</li>
<li><strong>Lower data usage:</strong> Caching and efficient loading reduce data consumption.</li>
</ul>

<p><strong>Choose PWAs when:</strong></p>
<ul>
<li>Your audience primarily uses low-end devices with limited storage.</li>
<li>Data costs are a significant concern for your users.</li>
<li>You want to avoid app store fees and review processes.</li>
<li>Your app is content-focused — news, information, simple transactions.</li>
<li>You need to reach the widest possible audience with minimal development effort.</li>
</ul>

<h3>Decision Framework for African Developers</h3>
<p>Use this framework to make your decision:</p>

<ol>
<li><strong>Define your primary audience:</strong> If targeting Android-only (most African markets), native Android or React Native/Flutter are ideal. If targeting both platforms, cross-platform is more practical.</li>
<li><strong>Assess your team:</strong> JavaScript developers? Choose React Native. Dart enthusiasts? Choose Flutter. Web developers? Consider PWAs or Ionic.</li>
<li><strong>Evaluate performance needs:</strong> Simple content apps? PWAs work well. Complex interactive apps? React Native or Flutter. High-performance games? Native.</li>
<li><strong>Consider your budget:</strong> Limited budget favors cross-platform or PWA development. Larger budgets can support native development.</li>
<li><strong>Plan for offline:</strong> If offline access is critical, native apps and PWAs with service workers handle this best.</li>
<li><strong>Think about maintenance:</strong> One codebase is easier to maintain than two. Cross-platform and PWAs offer maintenance advantages.</li>
</ol>

<h3>Real-World Recommendations</h3>
<ul>
<li><strong>Startups building MVPs:</strong> React Native or Flutter for fastest development and broadest reach.</li>
<li><strong>Content platforms:</strong> PWAs for reach and low data usage, with React Native for more interactive features.</li>
<li><strong>Enterprise applications:</strong> React Native or Flutter for consistent cross-platform experience.</li>
<li><strong>Games:</strong> Native development with Unity or platform-specific tools.</li>
<li><strong>E-commerce:</strong> React Native or Flutter with PWA fallback for web users.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Native development offers best performance but requires separate codebases for iOS and Android.</li>
<li>Cross-platform (React Native, Flutter) offers the best balance of reach, performance, and development speed.</li>
<li>PWAs are ideal for African markets — small file sizes, offline capability, low data usage.</li>
<li>Choose based on your audience, team skills, performance needs, and budget.</li>
<li>Most African startups should start with React Native or Flutter and add native capabilities as needed.</li>
<li>Consider your users' device capabilities and data constraints as primary decision factors.</li>
</ul>
`;

const LESSON_MAD_3_CONTENT = `
<h2>Building Your First App (No-Code)</h2>

<h3>No-Code Development Is Real Development</h3>
<p>No-code platforms allow you to build functional mobile applications without writing traditional programming code. They use visual interfaces, drag-and-drop components, and configuration instead of code. While some dismiss no-code as "not real development," the reality is that no-code platforms have created millions of apps, launched successful businesses, and enabled non-technical entrepreneurs to build digital products. For African youth with limited access to formal programming education, no-code tools are a powerful entry point into the app economy.</p>

<p>The no-code movement has grown rapidly because it addresses a real problem: the global shortage of software developers. In Africa, where the developer shortage is particularly acute, no-code tools enable a broader range of people to build digital solutions. Many successful African startups began as no-code projects before transitioning to custom code as they scaled.</p>

<h3>Adalo: Mobile App Building Made Simple</h3>
<p>Adalo is one of the most beginner-friendly no-code platforms for building mobile apps. It allows you to create native iOS and Android apps entirely in your browser.</p>

<p><strong>Getting started with Adalo:</strong></p>
<ol>
<li><strong>Create an account:</strong> Visit adalo.com and sign up for a free account. The free tier allows you to build and publish apps with Adalo branding.</li>
<li><strong>Choose a template:</strong> Start with a pre-built template for common app types — directory, marketplace, social network, or internal tools. Templates save significant time.</li>
<li><strong>Design your screens:</strong> Use the visual editor to add and arrange components — buttons, text fields, images, lists, and forms. Drag and drop to position elements.</li>
<li><strong>Set up data:</strong> Define your data collections (like database tables) — users, products, orders, reviews. Each collection has fields (name, email, price, description).</li>
<li><strong>Create actions:</strong> Connect buttons to actions — navigate to screen, create record, update record, send email, make API call. No coding required.</li>
<li><strong>Test your app:</strong> Use Adalo's preview mode to test your app in the browser or on your phone.</li>
<li><strong>Publish:</strong> Publish to the App Store and Google Play directly from Adalo.</li>
</ol>

<h3>Glide: From Spreadsheet to App</h3>
<p>Glide takes a unique approach — it builds apps directly from Google Sheets. If you can create a spreadsheet, you can build an app with Glide.</p>

<p><strong>How Glide works:</strong></p>
<ol>
<li><strong>Prepare your data:</strong> Create a Google Sheet with your app's data — products, events, directory listings, or any structured information.</li>
<li><strong>Connect to Glide:</strong> Glide reads your spreadsheet and automatically generates an app with screens, navigation, and search.</li>
<li><strong>Customize:</strong> Use Glide's editor to modify layouts, add features (maps, forms, chat), and change colors and fonts.</li>
<li><strong>Add functionality:</strong> Enable features like user accounts, push notifications, payments, and barcode scanning.</li>
<li><strong>Publish:</strong> Glide apps are web-based — users access them through a link. You can also wrap them as native apps.</li>
</ol>

<h3>FlutterFlow: Visual Flutter Development</h3>
<p>FlutterFlow bridges the gap between no-code and traditional development. It generates actual Flutter (Dart) code from a visual interface, giving you the power of Flutter development without writing code manually.</p>

<p><strong>Key advantages:</strong></p>
<ul>
<li>Generates production-quality Flutter code you can export and modify.</li>
<li>Integrates with Firebase for backend services.</li>
<li>Supports custom code injection for advanced features.</li>
<li>Builds genuine native apps with Flutter's performance.</li>
</ul>

<h3>Building a Practical App: Community Marketplace</h3>
<p>Let us walk through building a simple marketplace app for a local community using Adalo:</p>

<ol>
<li><strong>Define the concept:</strong> A marketplace where community members can list and buy used items — electronics, furniture, clothing, books.</li>
<li><strong>Design screens:</strong>
<ul>
<li>Home screen with featured items and categories</li>
<li>Item listing screen with photo, price, description, and seller info</li>
<li>Search and filter screen</li>
<li>Post item screen with photo upload and details form</li>
<li>User profile screen with listings and contact information</li>
</ul></li>
<li><strong>Set up data:</strong>
<ul>
<li>Users collection: name, email, phone, profile photo, location</li>
<li>Items collection: title, description, price, photos, category, condition, seller (linked to Users)</li>
<li>Messages collection: sender, receiver, item, message text, timestamp</li>
</ul></li>
<li><strong>Create actions:</strong> Connect buttons to navigation, data creation, and search functionality.</li>
<li><strong>Test thoroughly:</strong> Test on different screen sizes, test with sample data, test edge cases.</li>
<li><strong>Launch:</strong> Publish and share with your community.</li>
</ol>

<h3>Limitations of No-Code</h3>
<p>Understanding no-code limitations helps you make informed decisions:</p>

<ul>
<li><strong>Performance:</strong> No-code apps are generally slower than custom-coded apps. Complex animations, large datasets, and heavy processing may be sluggish.</li>
<li><strong>Customization:</strong> You are limited to the components and features the platform provides. Custom functionality may not be possible.</li>
<li><strong>Scalability:</strong> Most no-code platforms struggle with large user bases (millions of users) or complex business logic.</li>
<li><strong>Vendor lock-in:</strong> Your app depends on the no-code platform. If the platform changes pricing, features, or shuts down, your app is affected.</li>
<li><strong>Data ownership:</strong> Understand where your data is stored and who controls it.</li>
<li><strong>Cost at scale:</strong> No-code platforms often become expensive as your app grows — monthly fees can exceed the cost of custom development.</li>
</ul>

<h3>When to Transition from No-Code</h3>
<p>No-code is an excellent starting point, but you may need to transition to custom development when:</p>

<ul>
<li>Your user base grows beyond what the platform handles efficiently.</li>
<li>You need custom functionality the platform does not support.</li>
<li>Performance becomes a significant issue.</li>
<li>You want full control over your code and data.</li>
<li>Your business model justifies the investment in custom development.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>No-code platforms enable non-technical people to build functional mobile apps.</li>
<li>Adalo, Glide, and FlutterFlow are beginner-friendly options with different approaches.</li>
<li>No-code is ideal for MVPs, prototypes, and small-scale applications.</li>
<li>Understand limitations: performance, customization, scalability, and vendor lock-in.</li>
<li>Plan your transition path from no-code to custom development as your app grows.</li>
<li>No-code skills combined with business knowledge create real value in African markets.</li>
</ul>
`;

const LESSON_MAD_4_CONTENT = `
<h2>Introduction to React Native</h2>

<h3>Why React Native Matters</h3>
<p>React Native is the most popular cross-platform mobile development framework in the world. Created by Meta (Facebook) in 2015, it allows developers to build native iOS and Android applications using JavaScript and React — the same technology that powers most of the web. With React Native, you write one codebase and deploy to both platforms, saving significant time and resources.</p>

<p>For African developers, React Native is particularly valuable because JavaScript is the most widely taught programming language, the React Native community is massive and supportive, and job opportunities for React Native developers are abundant both locally and remotely. Companies like Shopify, Discord, Bloomberg, and many African startups use React Native for their mobile applications.</p>

<h3>Setting Up Your Development Environment</h3>
<p>Before writing code, you need to set up your development tools:</p>

<ol>
<li><strong>Install Node.js:</strong> React Native requires Node.js (version 18 or higher). Download from nodejs.org or use a version manager like nvm.</li>
<li><strong>Install the React Native CLI:</strong> Run npm install -g react-native-cli in your terminal. Alternatively, use Expo for a simpler setup.</li>
<li><strong>Set up Android Studio:</strong> For Android development, install Android Studio from developer.android.com. It includes the Android SDK, emulator, and build tools.</li>
<li><strong>Set up Xcode:</strong> For iOS development (Mac only), install Xcode from the Mac App Store. Note: iOS development requires a Mac.</li>
<li><strong>Install Expo (recommended for beginners):</strong> Expo is a platform built on top of React Native that simplifies setup and development. Run npx create-expo-app MyApp to start.</li>
</ol>

<h3>Expo vs. Bare React Native</h3>
<p>When starting with React Native, you will choose between Expo and bare workflow:</p>

<ul>
<li><strong>Expo:</strong> A managed environment that handles build configuration, native dependencies, and app publishing for you. You write JavaScript and Expo handles the native code. Ideal for beginners and most apps. Limitations arise when you need custom native modules.</li>
<li><strong>Bare React Native:</strong> Full access to native code (iOS and Android). More complex setup but maximum flexibility. Choose this when you need custom native functionality from the start.</li>
</ul>

<p><strong>Recommendation:</strong> Start with Expo. It gets you building immediately without configuration headaches. You can eject to bare workflow later if needed.</p>

<h3>Understanding the Component Model</h3>
<p>React Native uses a component-based architecture similar to web development:</p>

<ul>
<li><strong>Components:</strong> Reusable building blocks that define pieces of your UI. Every screen is composed of nested components.</li>
<li><strong>JSX:</strong> A syntax extension that lets you write HTML-like code in JavaScript. For example, &lt;View&gt;&lt;Text&gt;Hello&lt;/Text&gt;&lt;/View&gt;.</li>
<li><strong>Core Components:</strong> React Native provides platform-specific components:
<ul>
<li>View — like a div (container)</li>
<li>Text — displays text</li>
<li>Image — shows images</li>
<li>ScrollView — scrollable container</li>
<li>TextInput — text input field</li>
<li>TouchableOpacity — touchable button</li>
</ul></li>
<li><strong>Platform-specific code:</strong> Use Platform.OS to apply different styles or components for iOS and Android.</li>
</ul>

<h3>Styling in React Native</h3>
<p>React Native uses a CSS-like styling system with some differences:</p>

<ul>
<li><strong>StyleSheet.create:</strong> Styles are defined as JavaScript objects using StyleSheet.create(). This provides validation and optimization.</li>
<li><strong>No CSS files:</strong> Styles are co-located with components, not in separate CSS files.</li>
<li><strong>Flexbox by default:</strong> All components use Flexbox layout with column direction (unlike web's row).</li>
<li><strong>Platform-specific styles:</strong> Use Platform.select() to apply different styles per platform.</li>
<li><strong>Responsive design:</strong> Use Dimensions API or percentage-based dimensions for responsive layouts.</li>
</ul>

<h3>Navigation Between Screens</h3>
<p>Most apps have multiple screens. React Navigation is the standard library for screen navigation:</p>

<ol>
<li><strong>Install React Navigation:</strong> Follow the official setup guide for your platform.</li>
<li><strong>Create a Stack Navigator:</strong> Define screens and their navigation order.</li>
<li><strong>Navigate between screens:</strong> Use navigation.navigate('ScreenName') to move between screens.</li>
<li><strong>Pass data:</strong> Send data between screens using navigation parameters.</li>
</ol>

<h3>Working with Data</h3>
<p>React Native apps typically work with data from APIs or local storage:</p>

<ul>
<li><strong>Fetch API:</strong> Use JavaScript's built-in fetch() to make HTTP requests to APIs.</li>
<li><strong>Axios:</strong> A popular HTTP client with additional features like request cancellation and automatic JSON parsing.</li>
<li><strong>AsyncStorage:</strong> Simple key-value storage for persisting data locally on the device.</li>
<li><strong>State management:</strong> For complex apps, use Context API, Redux, or Zustand for managing application state.</li>
</ul>

<h3>Debugging React Native Apps</h3>
<ul>
<li><strong>React Native Debugger:</strong> A standalone debugging tool with network inspection, Redux support, and React DevTools.</li>
<li><strong>Flipper:</strong> Meta's mobile debugging platform with network inspection, layout preview, and custom plugins.</li>
<li><strong>Console.log:</strong> Simple but effective — add console.log() statements and view output in the terminal.</li>
<li><strong>Error overlays:</strong> React Native shows red error screens in development with stack traces and suggestions.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>React Native uses JavaScript and React to build native mobile apps for iOS and Android.</li>
<li>Expo simplifies setup and development — start with Expo and transition to bare workflow if needed.</li>
<li>Core components (View, Text, Image) map to native UI elements on each platform.</li>
<li>React Navigation handles screen-to-screen navigation.</li>
<li>Flexbox layout and StyleSheet.create provide styling capabilities similar to web development.</li>
<li>The React Native community is massive — leverage documentation, tutorials, and community packages.</li>
</ul>
`;

const LESSON_MAD_5_CONTENT = `
<h2>UI/UX for Mobile Apps</h2>

<h3>Why Design Matters More on Mobile</h3>
<p>Mobile app design is fundamentally different from web design. Users interact with apps on small screens using touch, often while distracted or on the move. You have seconds to make a good impression — 88% of users are less likely to return to an app after a bad experience. For African users, design considerations include varying device capabilities, different literacy levels, multiple languages, and cultural preferences that influence how people interact with technology.</p>

<p>UI (User Interface) refers to the visual elements users interact with — buttons, screens, icons, typography, and color. UX (User Experience) refers to the overall experience of using the app — how easy it is, how logical it feels, and how satisfied users are after using it. Great apps excel at both.</p>

<h3>Mobile Design Principles</h3>
<ul>
<li><strong>Thumb-friendly design:</strong> Most users operate phones with one hand. Place primary actions within thumb reach — the bottom half of the screen. Avoid placing important buttons at the top corners.</li>
<li><strong>One primary action per screen:</strong> Each screen should have one clear purpose. Too many options create decision paralysis. Guide users through a sequence of simple steps.</li>
<li><strong>Minimal navigation:</strong> Use 3-5 bottom navigation tabs maximum. More options belong in menus or secondary screens. The bottom navigation bar is the most accessible navigation pattern on mobile.</li>
<li><strong>Progressive disclosure:</strong> Show only what users need at each moment. Advanced options and details should be accessible but not overwhelming. This reduces cognitive load.</li>
<li><strong>Consistent patterns:</strong> Use standard navigation patterns, button styles, and interactions. Users bring expectations from other apps — meeting those expectations reduces learning curves.</li>
</ul>

<h3>Designing for African Users</h3>
<p>African mobile users have specific needs that should influence your design decisions:</p>

<ul>
<li><strong>Low-end device optimization:</strong> Many users have devices with limited processing power and small screens (5 inches or less). Test your design on budget Android devices.</li>
<li><strong>Data sensitivity:</strong> Users are conscious of data usage. Design lightweight screens with compressed images and minimal auto-loading content.</li>
<li><strong>Offline capability:</strong> Design for intermittent connectivity. Show cached content when offline, queue actions for when connectivity returns.</li>
<li><strong>Multilingual support:</strong> Many Africans are multilingual. Design interfaces that accommodate right-to-left languages (Arabic, Hausa) and varying text lengths.</li>
<li><strong>Cultural color meaning:</strong> Colors carry cultural significance. Green often represents growth and nature across Africa. Gold represents wealth and prestige.</li>
<li><strong>Low literacy considerations:</strong> Use icons alongside text, visual indicators instead of text descriptions, and simple language where possible.</li>
</ul>

<h3>Wireframing Your App</h3>
<p>Wireframes are low-fidelity layouts that define your app's structure before visual design begins:</p>

<ol>
<li><strong>Start with paper:</strong> Sketch your screens on paper first. This is the fastest way to explore ideas without getting caught up in tools.</li>
<li><strong>Define user flows:</strong> Map the path users take to complete key tasks. How many steps to sign up? How many taps to make a purchase?</li>
<li><strong>Create wireframes:</strong> Use Figma (free) to create digital wireframes. Focus on layout and hierarchy, not colors or fonts.</li>
<li><strong>Get feedback:</strong> Share wireframes with potential users. Ask them to walk through tasks. Observe where they get confused.</li>
<li><strong>Iterate:</strong> Modify your wireframes based on feedback before investing in visual design.</li>
</ol>

<h3>Visual Design for Mobile</h3>
<p>Once wireframes are approved, add visual design:</p>

<ul>
<li><strong>Color palette:</strong> Choose 2-3 primary colors and 1-2 accent colors. Use color consistently — primary for navigation, accent for calls-to-action.</li>
<li><strong>Typography:</strong> Use system fonts (San Francisco on iOS, Roboto on Android) for best performance and readability. Limit to 2 font weights.</li>
<li><strong>Iconography:</strong> Use consistent icon style throughout. Popular icon libraries: Ionicons, Material Icons, Feather Icons.</li>
<li><strong>Spacing and layout:</strong> Use consistent spacing (8px grid system). Leave ample whitespace between elements.</li>
<li><strong>Visual hierarchy:</strong> The most important element should be visually dominant — largest, most colorful, or most prominently placed.</li>
</ul>

<h3>Prototyping and User Testing</h3>
<p>Before development, validate your design:</p>

<ul>
<li><strong>Interactive prototypes:</strong> Use Figma, InVision, or Marvel to create clickable prototypes that simulate app interactions.</li>
<li><strong>User testing:</strong> Watch 5-10 people use your prototype. Five users typically reveal 85% of usability problems.</li>
<li><strong>African user testing:</strong> Test with your actual target audience. Cultural assumptions about design may not hold across different markets.</li>
<li><strong>Accessibility testing:</strong> Ensure your app is usable by people with visual, motor, or cognitive impairments.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Mobile design prioritizes thumb-friendly interaction, minimal navigation, and one action per screen.</li>
<li>African users need offline capability, data efficiency, low-end device optimization, and multilingual support.</li>
<li>Wireframe on paper first, then use Figma for digital wireframes and prototypes.</li>
<li>User testing with 5-10 real users reveals most usability problems before development.</li>
<li>Design systems ensure consistency and speed as your app scales.</li>
<li>Color, typography, and spacing should be intentional and consistent throughout the app.</li>
</ul>
`;

const LESSON_MAD_6_CONTENT = `
<h2>Testing &amp; Debugging</h2>

<h3>Why Testing Is Non-Negotiable</h3>
<p>Testing is the process of verifying that your app works correctly, while debugging is finding and fixing problems when it does not. Skipping testing saves time in the short term but creates devastating costs later. A bug in production can crash your app, lose user data, damage your reputation, and cost real money. In African markets where word-of-mouth spreads quickly, a buggy app can permanently damage trust.</p>

<p>For mobile apps, testing is especially critical because of device fragmentation. Your app must work across hundreds of different Android devices with varying screen sizes, processing power, memory, and operating system versions. Unlike web apps where you can update instantly, mobile app updates require app store approval and user downloads.</p>

<h3>Types of Mobile App Testing</h3>
<ul>
<li><strong>Functional testing:</strong> Verify that each feature works as intended. Does the login work? Can users create an account? Does the search return correct results?</li>
<li><strong>Usability testing:</strong> Observe real users completing tasks. Can they figure out how to navigate? Do they understand the interface?</li>
<li><strong>Performance testing:</strong> Measure app speed, memory usage, battery consumption, and network efficiency. Test on low-end devices.</li>
<li><strong>Compatibility testing:</strong> Test on different devices, screen sizes, and operating system versions. Use both physical devices and emulators.</li>
<li><strong>Security testing:</strong> Identify vulnerabilities — data exposure, authentication flaws, insecure communications.</li>
<li><strong>Offline testing:</strong> Verify app behavior without network connectivity. Does it handle gracefully? Does it show appropriate messages?</li>
</ul>

<h3>Manual Testing Strategies</h3>
<ol>
<li><strong>Create test cases:</strong> Document specific scenarios to test. For each feature, write: the action to perform, the expected result, and the actual result.</li>
<li><strong>Test on real devices:</strong> Emulators are useful but cannot replicate all real-world conditions. Test on at least 2-3 physical devices.</li>
<li><strong>Test edge cases:</strong> What happens with no data? With maximum data? With invalid input? With very long text? Edge cases reveal most bugs.</li>
<li><strong>Test interruptions:</strong> What happens when a call comes in mid-action? When the app goes to background? When battery dies?</li>
<li><strong>Cross-platform testing:</strong> Test on both iOS and Android. Behavior may differ between platforms even with shared code.</li>
</ol>

<h3>Introduction to Automated Testing</h3>
<p>Automated testing uses code to test code. While it requires upfront investment, automated tests save time long-term and catch regressions.</p>

<p><strong>Types of automated tests for React Native:</strong></p>
<ul>
<li><strong>Unit tests:</strong> Test individual functions and components in isolation. Fast to run and easy to write. Use Jest (included with React Native) and React Native Testing Library.</li>
<li><strong>Integration tests:</strong> Test how components work together. For example, test that a form submission correctly sends data to an API and updates the display.</li>
<li><strong>End-to-end (E2E) tests:</strong> Test the complete user journey through the app. Tools like Detox and Appium are popular for React Native E2E testing.</li>
</ul>

<h3>Debugging Techniques</h3>
<ul>
<li><strong>Read the error message:</strong> Most errors provide specific information about what went wrong and where. Read the full error message carefully.</li>
<li><strong>Use console.log strategically:</strong> Add logging statements to trace data flow and identify where values become unexpected.</li>
<li><strong>React Native Debugger:</strong> A standalone debugging tool that provides breakpoints, variable inspection, and network request monitoring.</li>
<li><strong>Flipper:</strong> Meta's debugging platform with network inspection, layout preview, and custom plugins for React Native.</li>
<li><strong>Binary search debugging:</strong> When you cannot find a bug, comment out half the code. If the bug disappears, it is in the commented half. Repeat until you isolate the problem.</li>
</ul>

<h3>Testing on African Devices and Networks</h3>
<ul>
<li><strong>Budget Android devices:</strong> Test on devices with 2GB RAM or less, small screens (5-5.5 inches), and older Android versions. Popular budget brands: Tecno, Infinix, Itel.</li>
<li><strong>Slow networks:</strong> Test on 2G and 3G connections. Use network throttling tools to simulate slow connections.</li>
<li><strong>Data saving:</strong> Measure and optimize data usage. African users are data-conscious and will abandon apps that consume excessive data.</li>
<li><strong>Power saving mode:</strong> Test with battery saver enabled. Many users keep this on to extend battery life.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Testing is non-negotiable — bugs in production damage reputation and lose users.</li>
<li>Test on real African devices (Tecno, Infinix) and slow networks (2G, 3G).</li>
<li>Manual testing finds usability issues; automated testing catches regressions.</li>
<li>Systematic debugging (read errors, console.log, binary search) saves time.</li>
<li>Integrate testing into your workflow with CI/CD and pre-commit hooks.</li>
<li>Test edge cases, interruptions, and offline scenarios — not just happy paths.</li>
</ul>
`;

const LESSON_MAD_7_CONTENT = `
<h2>Publishing to App Stores</h2>

<h3>The Gateway to Users</h3>
<p>Building an amazing app means nothing if users cannot find and install it. Publishing to app stores is the final step that puts your creation in the hands of millions. However, the process involves more than uploading a file — each platform has specific requirements, review processes, and optimization strategies.</p>

<h3>Google Play Store Publishing</h3>
<p>The Google Play Store is the primary distribution channel for Android apps in Africa, where Android holds over 80% market share.</p>

<p><strong>Requirements and setup:</strong></p>
<ol>
<li><strong>Developer account:</strong> Create a Google Play Developer account at play.google.com/console. One-time fee of $25.</li>
<li><strong>App listing:</strong> Prepare your store listing — app title (up to 30 characters), short description (up to 80 characters), full description (up to 4000 characters), screenshots, feature graphic, and app icon.</li>
<li><strong>Content rating:</strong> Complete the content rating questionnaire. Google assigns age ratings based on your responses.</li>
<li><strong>Data safety:</strong> Declare what data your app collects, how it is used, and whether it is shared.</li>
<li><strong>Privacy policy:</strong> Required for all apps that collect user data. Host a privacy policy page and provide the URL.</li>
</ol>

<p><strong>App Bundle format:</strong> Google now requires Android App Bundles (AAB) instead of APK files. AAB is a publishing format that includes all your app's compiled code and resources. Google Play uses it to generate optimized APKs for each user's device configuration, reducing download size by an average of 15%. This is particularly valuable for African users with limited storage and data.</p>

<h3>Apple App Store Publishing</h3>
<ol>
<li><strong>Developer account:</strong> Enroll in the Apple Developer Program at developer.apple.com. Annual fee of $99.</li>
<li><strong>App Store Connect:</strong> Create your app listing with similar information to Google Play but with stricter guidelines.</li>
<li><strong>App Review:</strong> Apple reviews every app before publication. Review typically takes 24-48 hours. Common rejection reasons: crashes, broken features, placeholder content, privacy violations.</li>
<li><strong>Screenshots:</strong> Required for multiple device sizes. Use actual screenshots, not mockups.</li>
</ol>

<h3>Optimizing Your Store Listing (ASO)</h3>
<p>App Store Optimization (ASO) is how users discover your app through search:</p>

<ul>
<li><strong>Keywords:</strong> Include relevant keywords in your title and description. Think about what users search for.</li>
<li><strong>Compelling screenshots:</strong> Your screenshots are your storefront. Show the most impressive screens first. Add captions explaining features.</li>
<li><strong>App preview video:</strong> A 15-30 second video showing your app in action significantly increases conversion rates.</li>
<li><strong>Ratings and reviews:</strong> Encourage satisfied users to leave reviews. Respond to reviews professionally. High ratings improve search ranking.</li>
<li><strong>Localization:</strong> Translate your store listing into languages spoken by your target audience.</li>
<li><strong>Regular updates:</strong> Apps that receive regular updates rank higher in search results.</li>
</ul>

<h3>Handling App Rejections</h3>
<ul>
<li><strong>Crashes or bugs:</strong> Test thoroughly before submission. Use crash reporting tools like Firebase Crashlytics.</li>
<li><strong>Incomplete metadata:</strong> Fill out all required fields completely. Include working demo accounts if your app requires login.</li>
<li><strong>Privacy policy issues:</strong> Ensure your privacy policy covers all data you collect and is easily accessible.</li>
<li><strong>Guideline violations:</strong> Read the platform guidelines carefully before submission.</li>
<li><strong>Placeholder content:</strong> Remove all Lorem Ipsum text and placeholder images. Your app must appear complete and functional.</li>
</ul>

<h3>Post-Launch Strategy</h3>
<ul>
<li><strong>Monitor analytics:</strong> Track downloads, active users, retention rates, and crash reports using Firebase Analytics.</li>
<li><strong>Collect user feedback:</strong> Monitor reviews and respond promptly. Use feedback to prioritize feature development.</li>
<li><strong>Release updates regularly:</strong> Fix bugs, add features, and improve performance.</li>
<li><strong>Marketing:</strong> Combine app store presence with social media marketing, content marketing, and community engagement.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Google Play requires a one-time $25 fee; Apple requires $99 annually.</li>
<li>App Bundles (AAB) reduce download size — important for African users with limited data.</li>
<li>ASO (App Store Optimization) improves discoverability — keywords, screenshots, and reviews matter.</li>
<li>App rejections are common — read guidelines carefully and test thoroughly before submission.</li>
<li>Post-launch requires monitoring, updates, marketing, and user engagement.</li>
<li>Consider alternative distribution channels for African users without Play Store access.</li>
</ul>
`;

const LESSON_MAD_8_CONTENT = `
<h2>Monetizing Mobile Apps</h2>

<h3>Building Apps That Earn</h3>
<p>A mobile app that reaches users is valuable. A mobile app that generates revenue is a business. For African developers and entrepreneurs, understanding app monetization is essential for building sustainable digital products. The African app market is projected to generate over $6 billion in revenue by 2025, and there are multiple paths to capturing a share of this growth.</p>

<h3>Advertising-Based Monetization</h3>
<p>Showing ads within your app is the most common monetization approach for free apps.</p>

<p><strong>Ad formats:</strong></p>
<ul>
<li><strong>Banner ads:</strong> Small rectangular ads displayed at the top or bottom of the screen. Low engagement but consistent revenue.</li>
<li><strong>Interstitial ads:</strong> Full-screen ads displayed between screens. Higher engagement but can be intrusive if overused.</li>
<li><strong>Rewarded video ads:</strong> Users watch a voluntary video ad in exchange for in-app rewards. Highest engagement and user satisfaction.</li>
<li><strong>Native ads:</strong> Ads that match the look and feel of your app content. Less intrusive but require more integration work.</li>
</ul>

<p><strong>Ad networks for African markets:</strong></p>
<ul>
<li><strong>Google AdMob:</strong> The largest ad network with global reach. Best fill rates for African traffic.</li>
<li><strong>Facebook Audience Network:</strong> Leverages Facebook's targeting capabilities. Good eCPM for African users.</li>
<li><strong>Unity Ads:</strong> Specialized in gaming ads. Good for game developers.</li>
<li><strong>AppLovin:</strong> Growing network with competitive rates for African markets.</li>
</ul>

<h3>In-App Purchases</h3>
<ul>
<li><strong>Consumable purchases:</strong> Items that are used once and can be purchased again — virtual currency, extra lives, premium content credits.</li>
<li><strong>Non-consumable purchases:</strong> Permanent features or content — ad removal, additional functionality, premium themes.</li>
<li><strong>Subscriptions:</strong> Recurring access to premium content or features. Provides predictable recurring revenue.</li>
</ul>

<p><strong>Best practices for African markets:</strong></p>
<ul>
<li>Offer low-price options ($0.50-$2) alongside premium options.</li>
<li>Provide clear value — users need to understand exactly what they are getting.</li>
<li>Use local currency pricing where possible.</li>
<li>Offer free trial periods for subscriptions to reduce purchase anxiety.</li>
</ul>

<h3>Subscription Models</h3>
<ul>
<li><strong>Content subscriptions:</strong> Access to premium content — news, education, entertainment.</li>
<li><strong>Service subscriptions:</strong> Access to premium features — advanced analytics, additional storage, priority support.</li>
<li><strong>Freemium-to-premium:</strong> Free basic tier with paid premium tier.</li>
</ul>

<p><strong>Subscription pricing strategies:</strong></p>
<ul>
<li><strong>Local pricing:</strong> Adjust prices for purchasing power. $1/month may be appropriate in some African markets.</li>
<li><strong>Annual discounts:</strong> Offer 20-30% discount for annual billing to increase retention.</li>
<li><strong>Family plans:</strong> Allow multiple users under one subscription — culturally relevant in communal African societies.</li>
</ul>

<h3>Sponsorship and Partnerships</h3>
<ul>
<li><strong>Sponsored content:</strong> Brands pay to have their content featured within your app.</li>
<li><strong>White-label apps:</strong> Build apps for businesses that want their own branded mobile presence.</li>
<li><strong>Affiliate partnerships:</strong> Promote other businesses' products or services and earn commissions on conversions.</li>
</ul>

<h3>E-Commerce and Marketplace Apps</h3>
<ul>
<li><strong>Commission per transaction:</strong> Take a percentage of each sale. Common for marketplaces — 5-15% per transaction.</li>
<li><strong>Listings fees:</strong> Charge sellers to list products or services.</li>
<li><strong>Payment processing fees:</strong> Earn a small margin on each transaction through integrated payment processing.</li>
</ul>

<h3>Hybrid Monetization Strategies</h3>
<ul>
<li><strong>Free tier with ads + premium ad-free subscription:</strong> Users who tolerate ads get the app free; others pay for ad-free experience.</li>
<li><strong>Basic features free + premium features paid:</strong> Core functionality is free; advanced features require payment.</li>
<li><strong>App as funnel:</strong> The free app drives users to paid services — consulting, courses, physical products.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Multiple monetization strategies exist — advertising, in-app purchases, subscriptions, sponsorships, and transaction fees.</li>
<li>Ad networks like AdMob and Facebook Audience Network have good fill rates for African traffic.</li>
<li>Price sensitivity in African markets requires lower price points and local currency pricing.</li>
<li>Subscriptions provide predictable recurring revenue — adjust pricing for local purchasing power.</li>
<li>Hybrid monetization strategies combining multiple revenue streams are most effective.</li>
<li>Understand tax obligations and app store revenue sharing before launching.</li>
</ul>
`;

const LESSON_ECM_1_CONTENT = `
<h2>E-commerce Business Models</h2>

<h3>The African E-commerce Opportunity</h3>
<p>African e-commerce is experiencing explosive growth. The continent's online retail market is projected to reach $75 billion by 2025, driven by increasing internet penetration, growing smartphone adoption, and a young, tech-savvy population. Yet e-commerce penetration remains below 5% in most African countries, compared to over 25% in China and 15% in the United States. This gap represents an enormous opportunity for entrepreneurs who understand the unique dynamics of African markets.</p>

<p>For African youth, e-commerce is particularly accessible because it requires relatively low startup capital, can be operated from anywhere with internet access, and leverages skills that are increasingly available — digital marketing, social media management, and basic technology use. Unlike traditional retail, e-commerce eliminates the need for expensive physical storefronts and allows you to reach customers across cities, states, and even countries.</p>

<h3>Business-to-Consumer (B2C)</h3>
<p>The most common e-commerce model where businesses sell directly to individual consumers through online stores.</p>

<ul>
<li><strong>How it works:</strong> You create an online store, list products, market to consumers, process orders, and ship directly to customers.</li>
<li><strong>Examples:</strong> Jumia, Konga, Takealot, and thousands of independent online stores.</li>
<li><strong>Best for:</strong> Physical products (fashion, electronics, beauty, home goods), digital products (e-books, courses, templates), and services booked online.</li>
<li><strong>Advantages:</strong> Direct customer relationships, control over branding and pricing, access to customer data for marketing.</li>
<li><strong>Challenges:</strong> High competition, customer acquisition costs, logistics complexity, returns management.</li>
</ul>

<h3>Business-to-Business (B2B)</h3>
<p>Businesses selling products or services to other businesses through online platforms.</p>

<ul>
<li><strong>How it works:</strong> You supply products or services to other businesses — wholesalers, retailers, or companies needing specific solutions.</li>
<li><strong>Examples:</strong> Twiga Foods (wholesale produce), Aella (business loans), Farmcrowdy (agricultural supply chain).</li>
<li><strong>Best for:</strong> Bulk products, industrial supplies, raw materials, business services, and wholesale distribution.</li>
<li><strong>Advantages:</strong> Larger order values, more predictable demand, longer customer relationships, less price sensitivity.</li>
<li><strong>Challenges:</strong> Longer sales cycles, relationship-dependent, payment terms may be extended.</li>
</ul>

<h3>Marketplace Model</h3>
<p>A platform that connects buyers and sellers, taking a commission on transactions without holding inventory.</p>

<ul>
<li><strong>How it works:</strong> You create a platform where third-party sellers list products. You facilitate transactions and take a commission (typically 10-20%).</li>
<li><strong>Examples:</strong> Jumia Marketplace, Etsy, Shopify stores on marketplace platforms.</li>
<li><strong>Best for:</strong> Entrepreneurs who want to build platforms rather than sell products directly.</li>
<li><strong>Advantages:</strong> No inventory risk, scalable, network effects (more sellers attract more buyers and vice versa).</li>
<li><strong>Challenges:</strong> Requires significant marketing to attract both sides, quality control, customer service complexity.</li>
</ul>

<h3>Dropshipping</h3>
<p>A retail model where you sell products without holding inventory. When a customer orders, you purchase from a supplier who ships directly to the customer.</p>

<ul>
<li><strong>How it works:</strong> You create an online store, list products from suppliers, and when orders come in, the supplier fulfills them.</li>
<li><strong>Advantages:</strong> No inventory investment, low startup costs, wide product selection, location independence.</li>
<li><strong>Challenges:</strong> Lower margins, less control over quality and shipping times, dependent on supplier reliability.</li>
<li><strong>African considerations:</strong> International dropshipping (from China to Africa) faces long shipping times and customs issues. Local dropshipping with African suppliers is more practical but has fewer options.</li>
</ul>

<h3>Subscription and Recurring Revenue</h3>
<ul>
<li><strong>Subscription boxes:</strong> Curated products delivered regularly — beauty products, snacks, books, or niche items.</li>
<li><strong>Membership stores:</strong> Exclusive access to products, discounts, or content for paying members.</li>
<li><strong>Replenishment services:</strong> Automated reordering of consumable products — water, household supplies, personal care.</li>
</ul>

<h3>Social Commerce</h3>
<p>Selling directly through social media platforms — particularly relevant in Africa where social media usage is high:</p>

<ul>
<li><strong>Instagram Shopping:</strong> Tag products in posts and stories, enabling direct purchases.</li>
<li><strong>Facebook Marketplace:</strong> List products for local sale with integrated messaging for negotiations.</li>
<li><strong>WhatsApp Business:</strong> Use catalogs, automated responses, and status updates to sell to contacts.</li>
<li><strong>TikTok Shop:</strong> Sell products through short-form video content with integrated checkout.</li>
</ul>

<h3>Choosing Your Model</h3>
<ol>
<li><strong>Startup capital:</strong> Dropshipping and social commerce require minimal investment. B2C with inventory requires more capital. Marketplace models require marketing investment.</li>
<li><strong>Skills:</strong> Social commerce requires content creation and social media skills. B2C requires operations and marketing skills. B2B requires relationship-building skills.</li>
<li><strong>Market opportunity:</strong> Identify gaps in your local market. What products or services are underserved?</li>
<li><strong>Scalability:</strong> Marketplace models scale fastest. B2C with inventory scales more slowly.</li>
<li><strong>Control:</strong> B2C gives you most control over quality and experience. Marketplace models give you less control but more scale.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>African e-commerce is growing rapidly with less than 5% penetration — enormous opportunity exists.</li>
<li>B2C, B2B, marketplace, dropshipping, subscription, and social commerce are the main models.</li>
<li>Social commerce is particularly powerful in Africa due to high social media usage.</li>
<li>Choose your model based on capital, skills, market opportunity, and scalability goals.</li>
<li>Start with one model and expand as you learn and grow.</li>
<li>African consumers increasingly expect online purchasing options — meet them where they are.</li>
</ul>
`;

const LESSON_ECM_2_CONTENT = `
<h2>Setting Up an Online Store</h2>

<h3>From Idea to Live Store</h3>
<p>Setting up an online store has never been easier. Modern e-commerce platforms handle the complex technical aspects — hosting, security, payment processing, and mobile optimization — so you can focus on products, marketing, and customers. For African entrepreneurs, the key is choosing a platform that supports your payment methods, shipping options, and growth plans.</p>

<h3>Choosing Your E-commerce Platform</h3>
<ul>
<li><strong>Shopify:</strong> The most popular e-commerce platform globally. Offers beautiful templates, integrated payment processing, inventory management, and marketing tools. Starts at $29/month. Excellent for businesses planning to scale.</li>
<li><strong>WooCommerce:</strong> A free plugin for WordPress websites. Highly customizable with thousands of plugins. Requires a WordPress site and hosting ($5-20/month).</li>
<li><strong>Gumroad:</strong> Ideal for selling digital products — e-books, courses, templates, software. Simple setup, handles payments and delivery.</li>
<li><strong>Etsy:</strong> Marketplace for handmade, vintage, and craft supplies. Built-in audience of buyers.</li>
<li><strong>Paystack Storefront:</strong> Built specifically for African businesses. Integrates with Paystack for payment processing.</li>
<li><strong>Flutterwave Store:</strong> Another Africa-focused option with integrated payment processing and simple store setup.</li>
</ul>

<h3>Setting Up Shopify (Step by Step)</h3>
<ol>
<li><strong>Create your account:</strong> Visit shopify.com and start a free trial (14 days).</li>
<li><strong>Add your store details:</strong> Enter your store name, address, and currency.</li>
<li><strong>Choose a theme:</strong> Browse Shopify's theme store. Free themes (Debut, Brooklyn) are excellent starting points.</li>
<li><strong>Customize your theme:</strong> Use the theme editor to modify colors, fonts, layout, and imagery. Preview on mobile.</li>
<li><strong>Add products:</strong> For each product, add: title, description, price, photos (at least 3 angles), variants, inventory quantity, and shipping weight.</li>
<li><strong>Configure payments:</strong> Set up payment processing with Paystack, Flutterwave, or other local payment gateways.</li>
<li><strong>Set up shipping:</strong> Define shipping zones and rates. Consider free shipping thresholds.</li>
<li><strong>Create essential pages:</strong> About Us, Contact, Shipping Policy, Return Policy, Privacy Policy, Terms of Service.</li>
<li><strong>Launch:</strong> Remove password protection, connect your domain, and announce your launch on social media.</li>
</ol>

<h3>Product Pages That Convert</h3>
<ul>
<li><strong>Compelling titles:</strong> Clear, descriptive, keyword-rich. Include product name, key feature, and relevant details.</li>
<li><strong>Detailed descriptions:</strong> Explain features, benefits, materials, dimensions, and care instructions.</li>
<li><strong>High-quality photos:</strong> Minimum 3 photos per product — main image, detail shot, and lifestyle/in-use shot.</li>
<li><strong>Clear pricing:</strong> Show price prominently. If you offer payment plans, show the installment amount.</li>
<li><strong>Social proof:</strong> Display customer reviews and ratings. Even a few reviews significantly increase conversion rates.</li>
<li><strong>Stock indicators:</strong> "Only 3 left" creates urgency. "In Stock" provides reassurance.</li>
</ul>

<h3>Payment Integration for African Markets</h3>
<ul>
<li><strong>Mobile money:</strong> M-Pesa, MTN Mobile Money, Airtel Money — essential for East and West African markets.</li>
<li><strong>Card payments:</strong> Visa and Mastercard are widely used in urban areas. Paystack and Flutterwave provide card processing.</li>
<li><strong>Bank transfers:</strong> Many African consumers prefer bank transfers for larger purchases.</li>
<li><strong>Cash on delivery:</strong> Still preferred in many African markets. Requires logistics infrastructure to collect payments at delivery.</li>
<li><strong>Buy Now Pay Later:</strong> Services like PayJust, CDcare allow customers to pay in installments.</li>
</ul>

<h3>Building Trust</h3>
<ul>
<li><strong>Professional design:</strong> A well-designed store signals legitimacy.</li>
<li><strong>Contact information:</strong> Display phone number, email, and physical address prominently.</li>
<li><strong>Customer reviews:</strong> Encourage and display reviews. Negative reviews handled professionally build more trust.</li>
<li><strong>Secure payment badges:</strong> Display security certifications and payment provider logos.</li>
<li><strong>Clear policies:</strong> Transparent shipping, return, and refund policies reduce purchase anxiety.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Shopify, WooCommerce, Gumroad, and Africa-focused platforms (Paystack, Flutterwave) are the main options.</li>
<li>Product pages need compelling descriptions, high-quality photos, clear pricing, and social proof.</li>
<li>Payment integration must support mobile money, card payments, and bank transfers.</li>
<li>Trust-building elements (contact info, reviews, policies, professional design) are essential.</li>
<li>Optimize for mobile — most African e-commerce traffic comes from smartphones.</li>
</ul>
`;

const LESSON_ECM_3_CONTENT = `
<h2>Product Photography &amp; Listings</h2>

<h3>Why Product Photos Sell</h3>
<p>Online shoppers cannot touch, feel, or try products before buying. Your product photos are the only visual information they have to make a purchase decision. Studies show that 93% of consumers consider visual appearance the key deciding factor in a purchase. Poor product photography is the number one reason shoppers abandon online purchases. For African e-commerce, where consumers are already cautious about online buying, professional product photography is essential.</p>

<h3>Equipment You Need</h3>
<ul>
<li><strong>Smartphone:</strong> Any phone from the last 3-4 years with a 12MP+ camera works well.</li>
<li><strong>Natural light:</strong> A large window with indirect sunlight is the best light source. Free and effective.</li>
<li><strong>White background:</strong> White poster board ($1-2) curved to create a seamless backdrop.</li>
<li><strong>Reflector:</strong> White foam board or aluminum foil on cardboard. Bounces light to fill shadows.</li>
<li><strong>Tripod or stable surface:</strong> A small phone tripod ($10-15) ensures sharp, consistent shots.</li>
</ul>

<h3>Photography Techniques for Products</h3>
<ol>
<li><strong>Clean your product:</strong> Remove dust, fingerprints, and tags. Products should look brand new.</li>
<li><strong>Multiple angles:</strong> Shoot front, back, side, top, and detail shots. Customers want to see every angle.</li>
<li><strong>Scale reference:</strong> Include something that shows size — a hand holding the product, a ruler, or common objects.</li>
<li><strong>Lifestyle shots:</strong> Show the product in use or in context. A necklace on a person. A bag being carried.</li>
<li><strong>Consistent style:</strong> Use the same background, lighting, and editing style for all products.</li>
<li><strong>High resolution:</strong> Shoot at the highest resolution your phone allows.</li>
</ol>

<h3>Editing Product Photos</h3>
<ul>
<li><strong>Adjust exposure:</strong> Ensure the product is well-lit and details are visible.</li>
<li><strong>Correct white balance:</strong> Ensure colors are accurate — critical for products where color matters.</li>
<li><strong>Crop and straighten:</strong> Center the product and ensure the image is level.</li>
<li><strong>Remove background:</strong> Use tools like remove.bg (free) or Canva's background remover.</li>
<li><strong>Consistent editing:</strong> Apply the same adjustments to all photos for visual consistency.</li>
</ul>

<p><strong>Free editing tools:</strong> Snapseed (mobile), Lightroom Mobile (mobile/desktop), Canva (web/mobile), GIMP (desktop).</p>

<h3>Writing Product Listings That Sell</h3>
<ul>
<li><strong>Title:</strong> Include the product name, key feature, and relevant keywords.</li>
<li><strong>Opening line:</strong> The first sentence should hook the reader with a compelling story or benefit.</li>
<li><strong>Features and benefits:</strong> List key features but explain the benefit of each.</li>
<li><strong>Specifications:</strong> Include dimensions, materials, weight, colors, and care instructions.</li>
<li><strong>Story:</strong> Share the story behind the product — who made it, where, and what makes it special.</li>
<li><strong>Social proof:</strong> Include customer quotes or review snippets in your description.</li>
</ul>

<h3>SEO for Product Listings</h3>
<ul>
<li><strong>Keywords:</strong> Research what customers search for. Use Google Keyword Planner or observe auto-suggest on e-commerce platforms.</li>
<li><strong>Title optimization:</strong> Include primary keywords naturally in your product title.</li>
<li><strong>Description keywords:</strong> Use relevant keywords throughout your description.</li>
<li><strong>Image alt text:</strong> Describe your images with keywords for accessibility and SEO.</li>
<li><strong>Category selection:</strong> Choose the most specific category for your product.</li>
</ul>

<h3>Pricing Strategy for Listings</h3>
<ul>
<li><strong>Cost-plus pricing:</strong> Calculate all costs and add your desired profit margin.</li>
<li><strong>Competitive pricing:</strong> Research competitor pricing and position yours accordingly.</li>
<li><strong>Psychological pricing:</strong> Prices ending in 9 or 5 ($19.99 instead of $20) feel like better deals.</li>
<li><strong>Bundle pricing:</strong> Offer related products together at a discount.</li>
<li><strong>Free shipping threshold:</strong> "Free shipping on orders over $50" encourages larger orders.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Product photography is the most important factor in online purchase decisions.</li>
<li>Smartphones with natural light and a white background produce professional results.</li>
<li>Shoot multiple angles, lifestyle shots, and scale references for every product.</li>
<li>Product listings should tell a story, highlight benefits, and include detailed specifications.</li>
<li>SEO optimization helps customers discover your products through search.</li>
<li>Consistent photography style across your catalog creates a professional, trustworthy store.</li>
</ul>
`;

const LESSON_ECM_4_CONTENT = `
<h2>Payment Processing in Africa</h2>

<h3>The Payment Challenge</h3>
<p>Payment processing is the backbone of e-commerce, and Africa presents unique challenges and opportunities. Credit card penetration is below 10% in most African countries, while mobile money accounts exceed 500 million across the continent. Cash-on-delivery remains popular due to trust concerns. Cross-border payments face regulatory complexity and high fees. Understanding these dynamics is essential for any African e-commerce business.</p>

<p>The good news is that Africa's payment infrastructure has improved dramatically. Fintech companies like Paystack (acquired by Stripe for $200M), Flutterwave (valued at $3 billion), and M-Pesa have created payment solutions specifically designed for African markets.</p>

<h3>Mobile Money Integration</h3>
<p>Mobile money is the dominant payment method across East and West Africa:</p>

<ul>
<li><strong>M-Pesa (Kenya, Tanzania, DRC, Mozambique):</strong> The most successful mobile money platform globally with over 50 million active users. Integration is essential for Kenyan e-commerce.</li>
<li><strong>MTN Mobile Money (Ghana, Uganda, Cameroon, etc.):</strong> Available in 16 African countries with over 60 million users.</li>
<li><strong>Airtel Money (Multiple countries):</strong> Growing platform with strong presence in East and Central Africa.</li>
<li><strong>Opay (Nigeria):</strong> Rapidly growing mobile payment platform popular among Nigerian consumers.</li>
</ul>

<p><strong>How to integrate mobile money:</strong></p>
<ol>
<li>Register as a merchant with the mobile money provider or through an aggregator (Paystack, Flutterwave).</li>
<li>Get API credentials and integration documentation.</li>
<li>Implement the payment flow — customer enters phone number, receives confirmation prompt, approves payment.</li>
<li>Handle callbacks to confirm payment status and fulfill orders.</li>
</ol>

<h3>Card Payment Processing</h3>
<ul>
<li><strong>Paystack:</strong> Nigeria-founded, now part of Stripe. Supports Visa, Mastercard, and Verve cards across multiple African countries.</li>
<li><strong>Flutterwave:</strong> Pan-African payment processor supporting 150+ payment methods across 30+ countries.</li>
<li><strong>Interswitch:</strong> Nigeria's largest payment processing company. Supports Verve cards widely used in Nigeria.</li>
</ul>

<h3>Bank Transfer Payments</h3>
<ul>
<li><strong>Manual transfers:</strong> Display your bank account details and ask customers to transfer and send proof of payment.</li>
<li><strong>Automated bank transfers:</strong> Services like Paystack and Flutterwave provide account numbers that auto-verify payments.</li>
<li><strong>Virtual accounts:</strong> Generate unique virtual account numbers for each transaction, enabling automatic matching.</li>
</ul>

<h3>Cash on Delivery (COD)</h3>
<ul>
<li><strong>How it works:</strong> Customer orders online, receives the product, and pays cash to the delivery person.</li>
<li><strong>Advantages:</strong> Builds trust with skeptical customers, no payment processing fees, accessible to all customers.</li>
<li><strong>Challenges:</strong> Higher risk of order rejection, requires logistics infrastructure for cash collection, delayed revenue.</li>
<li><strong>Best practices:</strong> Require partial payment or deposit for COD orders. Use reliable delivery partners.</li>
</ul>

<h3>Buy Now Pay Later (BNPL)</h3>
<ul>
<li><strong>CDcare (Nigeria):</strong> Allows customers to pay in installments over 2-12 months. Merchants receive full payment upfront.</li>
<li><strong>PayJust (Ghana):</strong> Similar BNPL service for Ghanaian consumers.</li>
<li><strong>Flexpay (Kenya):</strong> Installment payment option for Kenyan consumers.</li>
<li><strong>How BNPL works for merchants:</strong> Customer selects BNPL at checkout, gets approved instantly, pays in installments. You receive full payment immediately minus BNPL provider fees (typically 5-10%).</li>
</ul>

<h3>Security and Compliance</h3>
<ul>
<li><strong>PCI DSS compliance:</strong> If you handle card data, you must comply with Payment Card Industry Data Security Standards. Using Paystack or Flutterwave handles this for you.</li>
<li><strong>Data protection:</strong> Comply with local data protection regulations (Nigeria's NDPR, Kenya's Data Protection Act).</li>
<li><strong>Fraud prevention:</strong> Implement fraud detection — address verification, velocity checks, manual review for high-risk transactions.</li>
<li><strong>Encryption:</strong> Use HTTPS for all payment pages. Never store card details on your own servers.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Mobile money is the dominant payment method across most of Africa — integration is essential.</li>
<li>Paystack and Flutterwave are the leading pan-African payment processors.</li>
<li>Cash on delivery remains important for building trust — plan for it in your logistics.</li>
<li>BNPL services increase conversion rates for higher-priced products.</li>
<li>Security and compliance are non-negotiable — use established payment processors.</li>
<li>Offer multiple payment methods to maximize conversion.</li>
</ul>
`;

const LESSON_ECM_5_CONTENT = `
<h2>Order Fulfillment &amp; Shipping</h2>

<h3>Getting Products to Customers</h3>
<p>Order fulfillment — the process from order placement to delivery — is often the most challenging aspect of e-commerce in Africa. Last-mile delivery infrastructure varies dramatically across the continent, from sophisticated networks in major cities to virtually nonexistent services in rural areas. How you handle fulfillment directly impacts customer satisfaction, repeat business, and scalability.</p>

<h3>Fulfillment Models</h3>
<ul>
<li><strong>Self-fulfillment:</strong> You handle storage, packing, and shipping yourself. Most common for small businesses starting out. Gives you full control but limits scalability.</li>
<li><strong>Third-party logistics (3PL):</strong> A company handles storage, packing, and shipping on your behalf. Examples in Africa: Kobo360, Sendy, Africa Courier Express.</li>
<li><strong>Dropship fulfillment:</strong> Your supplier ships directly to your customer. Lower margins but no inventory risk.</li>
<li><strong>Hybrid model:</strong> Self-fulfill some orders (local), outsource others (long-distance).</li>
</ul>

<h3>Local Delivery Options</h3>
<ul>
<li><strong>Ride-hailing delivery:</strong> Bolt, Uber, and SafeBoda offer package delivery through their driver networks. Cost-effective for same-day local deliveries.</li>
<li><strong>Dedicated delivery services:</strong> Gokada (Nigeria), Sendy (Kenya), Glovo (multiple countries) offer dedicated delivery services with tracking.</li>
<li><strong>Courier companies:</strong> DHL, FedEx, and local courier companies (GIG Logistics, Kwik Delivery) offer reliable but more expensive delivery.</li>
<li><strong>Postal services:</strong> National postal services offer affordable but slower delivery options.</li>
<li><strong>Bus delivery:</strong> In many African cities, inter-city buses carry packages between cities. Affordable but requires coordination.</li>
</ul>

<h3>Packaging Best Practices</h3>
<ul>
<li><strong>Product protection:</strong> Use appropriate padding — bubble wrap, tissue paper, foam. The product should arrive in perfect condition.</li>
<li><strong>Branded packaging:</strong> Use custom stickers, tissue paper, or printed boxes with your brand. Unboxing experience matters.</li>
<li><strong>Size appropriately:</strong> Use the smallest box that fits the product. Oversized packaging increases shipping costs.</li>
<li><strong>Include extras:</strong> Thank you cards, care instructions, discount codes for next purchase.</li>
<li><strong>Secure closure:</strong> Use strong tape or stickers. Packages go through rough handling during transit.</li>
<li><strong>Weather protection:</strong> In regions with heavy rain, use waterproof packaging.</li>
</ul>

<h3>Shipping Rate Strategies</h3>
<ul>
<li><strong>Free shipping:</strong> Build shipping costs into product prices. "Free shipping on orders over $X" encourages larger orders.</li>
<li><strong>Flat rate shipping:</strong> Charge a fixed rate regardless of order size. Simple and predictable.</li>
<li><strong>Real-time carrier rates:</strong> Show actual shipping costs based on destination and package size.</li>
<li><strong>Local vs. national pricing:</strong> Different rates for same-city delivery versus inter-state shipping.</li>
</ul>

<h3>Managing Customer Expectations</h3>
<ul>
<li><strong>Delivery timeframes:</strong> Provide realistic estimates. Better to promise 5-7 days and deliver in 3 than promise 2 days and deliver in 5.</li>
<li><strong>Order tracking:</strong> Provide tracking numbers and status updates.</li>
<li><strong>Proactive communication:</strong> Send automated updates at each stage — order confirmed, shipped, out for delivery, delivered.</li>
<li><strong>Delivery issues:</strong> Have a clear process for failed deliveries and incorrect addresses.</li>
</ul>

<h3>Returns and Exchanges</h3>
<ul>
<li><strong>Clear policy:</strong> Define return window (7-30 days), condition requirements, refund method, and who pays return shipping.</li>
<li><strong>Easy process:</strong> Make returns as easy as possible. Provide return shipping labels or pickup options.</li>
<li><strong>Refund speed:</strong> Process refunds promptly. Slow refunds destroy trust.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Fulfillment is often the hardest part of African e-commerce — plan carefully.</li>
<li>Self-fulfillment works for small businesses; 3PL scales better for growing operations.</li>
<li>Ride-hailing delivery (Bolt, Uber) provides affordable local delivery options.</li>
<li>Branded packaging and extras build loyalty and word-of-mouth.</li>
<li>Clear communication about delivery times and proactive tracking prevent dissatisfaction.</li>
</ul>
`;

const LESSON_ECM_6_CONTENT = `
<h2>Digital Marketing for E-commerce</h2>

<h3>Getting Customers to Your Store</h3>
<p>Building an online store is only half the battle. The other half is driving traffic and converting visitors into buyers. Digital marketing for e-commerce is about reaching the right people, with the right message, at the right time. For African e-commerce businesses, digital marketing is particularly effective because your customers are already online — they just need to find you.</p>

<h3>Social Media Marketing</h3>
<ul>
<li><strong>Instagram:</strong> Visual platform ideal for fashion, beauty, food, and lifestyle products. Use high-quality product photos, Reels for short-form video, and Stories for daily engagement.</li>
<li><strong>Facebook:</strong> Largest social platform in Africa. Facebook Marketplace for local sales, Facebook Groups for community selling, and Facebook Ads for targeted advertising.</li>
<li><strong>TikTok:</strong> Fast-growing platform with high engagement. Product demonstrations, behind-the-scenes content, and user-generated content perform well.</li>
<li><strong>WhatsApp:</strong> Not just messaging — WhatsApp Business provides catalogs, automated responses, and broadcast lists. Many African consumers prefer buying through WhatsApp.</li>
<li><strong>LinkedIn:</strong> For B2B e-commerce, LinkedIn is valuable for reaching business buyers.</li>
</ul>

<h3>Content Marketing</h3>
<ul>
<li><strong>Blog:</strong> Write articles related to your products — buying guides, how-to content, trend reports.</li>
<li><strong>Video content:</strong> Product demonstrations, tutorials, behind-the-scenes, customer stories. Video gets 5x more engagement.</li>
<li><strong>User-generated content:</strong> Encourage customers to share photos with your products. Repost with credit.</li>
<li><strong>Seasonal content:</strong> Create content around holidays, festivals, and seasonal events.</li>
</ul>

<h3>Email Marketing</h3>
<p>Email marketing has the highest ROI of any digital marketing channel — $36 for every $1 spent on average:</p>

<ul>
<li><strong>Build your list:</strong> Offer incentives for email signup — discount code, free guide, exclusive access.</li>
<li><strong>Welcome series:</strong> Automatically send a sequence of emails to new subscribers.</li>
<li><strong>Abandoned cart recovery:</strong> Automatically email customers who add items to cart but do not complete purchase. Recover 10-15% of abandoned carts.</li>
<li><strong>Regular newsletters:</strong> Send weekly or bi-weekly emails with new products, promotions, and valuable content.</li>
<li><strong>Personalized recommendations:</strong> Use purchase history to suggest related products.</li>
</ul>

<p><strong>Email marketing tools:</strong> Mailchimp (free tier available), Brevo (formerly Sendinblue), ConvertKit, and MailerLite all offer free tiers.</p>

<h3>WhatsApp Marketing</h3>
<ul>
<li><strong>WhatsApp Business catalog:</strong> Create a product catalog within WhatsApp.</li>
<li><strong>Broadcast lists:</strong> Send promotions and updates to opted-in customers.</li>
<li><strong>Status updates:</strong> Share product photos, behind-the-scenes content, and promotions on your WhatsApp Status.</li>
<li><strong>Customer service:</strong> Provide responsive customer support via WhatsApp.</li>
<li><strong>Group marketing:</strong> Create VIP customer groups for exclusive offers.</li>
</ul>

<h3>Search Engine Marketing</h3>
<ul>
<li><strong>SEO (Search Engine Optimization):</strong> Optimize your product pages and content to rank in Google search results.</li>
<li><strong>Google Shopping:</strong> List your products directly in Google search results with images and prices.</li>
<li><strong>Google Ads:</strong> Pay-per-click advertising on Google search results. Start with small budgets ($5-10/day).</li>
</ul>

<h3>Measuring Marketing Performance</h3>
<ul>
<li><strong>Traffic sources:</strong> Where are your visitors coming from? Social media, search, email, direct?</li>
<li><strong>Conversion rate:</strong> What percentage of visitors make a purchase? Industry average is 2-3%.</li>
<li><strong>Customer acquisition cost (CAC):</strong> How much do you spend to acquire one customer?</li>
<li><strong>Return on ad spend (ROAS):</strong> Revenue generated per dollar spent on advertising. Aim for 3:1 or higher.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Social media (Instagram, Facebook, TikTok, WhatsApp) is where African consumers discover products.</li>
<li>Email marketing has the highest ROI — build your list and send regular, valuable emails.</li>
<li>WhatsApp marketing is uniquely powerful in Africa — use catalogs, broadcasts, and status updates.</li>
<li>Measure everything — traffic sources, conversion rates, CAC, and ROAS.</li>
<li>Start with one or two channels, master them, then expand.</li>
</ul>
`;

const LESSON_ECM_7_CONTENT = `
<h2>Customer Service Excellence</h2>

<h3>Customer Service Is Your Competitive Advantage</h3>
<p>In African e-commerce, where product quality and pricing are increasingly similar across competitors, customer service becomes the primary differentiator. Studies show that 86% of customers are willing to pay more for a better customer experience. In markets where trust in online shopping is still developing, exceptional customer service builds the confidence that turns first-time buyers into loyal, repeat customers.</p>

<h3>Multi-Channel Customer Support</h3>
<ul>
<li><strong>WhatsApp:</strong> The most preferred support channel across Africa. Customers expect fast responses (within minutes to hours). Use WhatsApp Business for automated greetings and quick replies.</li>
<li><strong>Phone support:</strong> Many African customers prefer speaking to a person. Provide a dedicated phone number during business hours.</li>
<li><strong>Social media:</strong> Customers often reach out through Instagram DMs, Facebook messages, or Twitter mentions.</li>
<li><strong>Email:</strong> For formal inquiries, detailed complaints, and documentation. Respond within 24 hours maximum.</li>
<li><strong>In-app chat:</strong> Live chat on your website provides immediate support during business hours.</li>
</ul>

<h3>Response Time Standards</h3>
<ul>
<li><strong>WhatsApp/Social media:</strong> Within 1 hour during business hours.</li>
<li><strong>Phone:</strong> Answer within 3 rings. If unavailable, call back within 30 minutes.</li>
<li><strong>Email:</strong> Acknowledge within 4 hours. Resolve within 24 hours.</li>
<li><strong>Complaints:</strong> Acknowledge immediately. Provide resolution timeline within 24 hours.</li>
</ul>

<h3>Handling Complaints</h3>
<ol>
<li><strong>Listen fully:</strong> Let the customer explain their issue without interruption.</li>
<li><strong>Apologize sincerely:</strong> Even if the issue is not entirely your fault, apologize for the inconvenience.</li>
<li><strong>Take ownership:</strong> Do not blame other departments, delivery partners, or the customer.</li>
<li><strong>Offer solutions:</strong> Provide options when possible — refund, replacement, exchange, store credit.</li>
<li><strong>Follow up:</strong> After resolving the issue, follow up to ensure the customer is satisfied.</li>
</ol>

<h3>Building a Knowledge Base</h3>
<ul>
<li><strong>FAQ page:</strong> Address the 20 most common questions — shipping times, return policy, payment methods, sizing.</li>
<li><strong>Order tracking:</strong> Provide self-service order tracking so customers can check status without contacting support.</li>
<li><strong>Product guides:</strong> Detailed product information, sizing charts, care instructions, and usage guides.</li>
</ul>

<h3>Turn Complaints Into Opportunities</h3>
<ul>
<li><strong>Service recovery paradox:</strong> Customers who experience a problem that is resolved exceptionally well become more loyal than customers who never had a problem.</li>
<li><strong>Public responses:</strong> When complaints are made publicly, your response is visible to everyone. A professional response builds trust.</li>
<li><strong>Feedback loop:</strong> Use complaint data to improve products, processes, and policies.</li>
</ul>

<h3>Measuring Customer Service Quality</h3>
<ul>
<li><strong>Customer Satisfaction Score (CSAT):</strong> Ask customers to rate their satisfaction after each interaction. Target: 80%+.</li>
<li><strong>Net Promoter Score (NPS):</strong> Ask "How likely are you to recommend us?" on a 0-10 scale.</li>
<li><strong>Response time:</strong> Track average response time across all channels.</li>
<li><strong>Resolution rate:</strong> What percentage of issues are resolved on first contact? Aim for 70%+.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Customer service is your competitive advantage in African e-commerce.</li>
<li>WhatsApp is the most preferred support channel — respond quickly and professionally.</li>
<li>Handle complaints with empathy, ownership, and genuine resolution.</li>
<li>Build a knowledge base to answer common questions proactively.</li>
<li>Measure CSAT, NPS, response times, and resolution rates.</li>
<li>Start handling customer service yourself, then hire for attitude and train for skill.</li>
</ul>
`;

const LESSON_ECM_8_CONTENT = `
<h2>Scaling Your E-commerce Business</h2>

<h3>From Side Hustle to Full Business</h3>
<p>Scaling an e-commerce business means growing revenue and operations sustainably without proportionally increasing costs or complexity. Many African e-commerce businesses start as side hustles — selling a few products on WhatsApp or Instagram. The transition from side hustle to full business requires systematic growth across operations, marketing, technology, and team.</p>

<h3>Signs You Are Ready to Scale</h3>
<ul>
<li><strong>Consistent demand:</strong> You are regularly selling out of products or running low on inventory.</li>
<li><strong>Repeat customers:</strong> A significant percentage of your revenue comes from repeat buyers.</li>
<li><strong>Positive unit economics:</strong> Your customer acquisition cost is lower than customer lifetime value.</li>
<li><strong>Operational systems:</strong> You have documented processes for order fulfillment and customer service.</li>
<li><strong>Cash flow:</strong> You have sufficient cash to invest in growth.</li>
</ul>

<h3>Scaling Product Operations</h3>
<ul>
<li><strong>Expand product range:</strong> Add complementary products based on customer demand and purchasing patterns.</li>
<li><strong>Negotiate better supplier terms:</strong> As order volumes increase, negotiate lower prices with suppliers.</li>
<li><strong>Diversify suppliers:</strong> Reduce risk by working with multiple suppliers.</li>
<li><strong>Quality control:</strong> Implement quality checks at receiving and before shipping.</li>
<li><strong>Inventory management:</strong> Use inventory management software to track stock levels and predict demand.</li>
</ul>

<h3>Scaling Marketing</h3>
<ul>
<li><strong>Automate marketing:</strong> Use email automation, social media scheduling, and ad automation.</li>
<li><strong>Invest in paid advertising:</strong> Once you have proven what works organically, invest in Facebook Ads, Google Ads, and influencer partnerships.</li>
<li><strong>Build an ambassador program:</strong> Recruit loyal customers as brand ambassadors with commission or perks.</li>
<li><strong>Expand channels:</strong> Add new sales channels — your own website, Jumia, WhatsApp, physical pop-ups.</li>
</ul>

<h3>Scaling Operations</h3>
<ul>
<li><strong>Outsource fulfillment:</strong> Move from self-fulfillment to a third-party logistics provider.</li>
<li><strong>Hire strategically:</strong> Hire for your weakest area first — usually customer service or operations.</li>
<li><strong>Build systems and SOPs:</strong> Document every process — from order processing to returns handling.</li>
<li><strong>Invest in technology:</strong> Implement order management systems, CRM, and analytics tools.</li>
<li><strong>Automate repetitive tasks:</strong> Use tools to automate order confirmations, shipping notifications, and review requests.</li>
</ul>

<h3>Scaling Financially</h3>
<ul>
<li><strong>Reinvest profits:</strong> Allocate a percentage of profits to growth activities.</li>
<li><strong>Manage cash flow:</strong> Maintain reserves for slow periods and unexpected expenses.</li>
<li><strong>Access funding:</strong> Explore options — microfinance, angel investors, accelerators, or revenue-based financing.</li>
<li><strong>Optimize pricing:</strong> Regularly review pricing based on costs, competition, and value delivered.</li>
<li><strong>Track unit economics:</strong> Know your customer acquisition cost, average order value, profit margin, and customer lifetime value.</li>
</ul>

<h3>Expanding Geographically</h3>
<ul>
<li><strong>Neighboring markets:</strong> Expand to countries with similar languages, cultures, and payment systems.</li>
<li><strong>Payment integration:</strong> Ensure your payment processor supports the new market's preferred payment methods.</li>
<li><strong>Logistics partnerships:</strong> Establish delivery partnerships in new markets before launching.</li>
<li><strong>Localization:</strong> Translate content, adjust pricing, and adapt marketing to local culture.</li>
</ul>

<h3>Common Scaling Mistakes</h3>
<ul>
<li><strong>Growing too fast:</strong> Taking on too much inventory or hiring too quickly before systems are in place.</li>
<li><strong>Neglecting existing customers:</strong> Focusing on new customer acquisition while existing customers receive poor service.</li>
<li><strong>Ignoring unit economics:</strong> Growing revenue without profitability creates a cash crisis.</li>
<li><strong>Under-investing in technology:</strong> Manual processes that work at small scale become bottlenecks at larger scale.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Scale deliberately — ensure demand, repeat customers, positive unit economics, and operational systems.</li>
<li>Scale operations by outsourcing fulfillment, hiring strategically, and building documented processes.</li>
<li>Scale marketing through automation, paid advertising, and channel expansion.</li>
<li>Manage cash flow carefully and reinvest profits strategically.</li>
<li>Expand geographically to similar markets with proper payment and logistics infrastructure.</li>
<li>Avoid growing too fast, neglecting existing customers, and ignoring unit economics.</li>
</ul>
`;

const LESSON_PMT_1_CONTENT = `
<h2>Project Management Fundamentals</h2>

<h3>Why Project Management Matters</h3>
<p>Every goal you want to achieve — launching a product, organizing an event, building a website, running a marketing campaign — is a project. Project management is the discipline of planning, organizing, and executing work to achieve specific goals within defined constraints. Without project management, even simple projects descend into chaos: missed deadlines, exceeded budgets, confused team members, and poor results.</p>

<p>For African youth, project management skills are increasingly valuable. Whether you are managing a community development project, coordinating a startup launch, organizing a conference, or leading a team at work, the ability to plan, execute, and deliver results systematically sets you apart. Good project managers are among the most in-demand professionals across industries.</p>

<h3>Core Project Management Concepts</h3>
<ul>
<li><strong>Scope:</strong> What the project will deliver. Clearly defined scope prevents "scope creep" — the gradual expansion of requirements that leads to missed deadlines and budget overruns.</li>
<li><strong>Timeline:</strong> When deliverables are due. A realistic timeline accounts for dependencies, reviews, and unexpected delays.</li>
<li><strong>Budget:</strong> How much the project costs. Includes labor, materials, tools, and contingency reserves.</li>
<li><strong>Quality:</strong> How well deliverables must perform. Quality standards define what "done" means.</li>
<li><strong>Resources:</strong> People, tools, and materials needed to complete the project.</li>
<li><strong>Risk:</strong> What could go wrong. Risk management identifies potential problems and plans responses before they occur.</li>
</ul>

<h3>The Project Lifecycle</h3>
<ol>
<li><strong>Initiation:</strong> Define the project's purpose, objectives, stakeholders, and high-level scope. Create a project charter.</li>
<li><strong>Planning:</strong> Develop detailed plans — scope breakdown, schedule, budget, resource allocation, communication plan, and risk management plan. This is the most critical phase.</li>
<li><strong>Execution:</strong> Carry out the plan — assign tasks, manage team members, coordinate activities, and produce deliverables.</li>
<li><strong>Monitoring and Controlling:</strong> Track progress against the plan. Measure performance, manage changes, identify issues.</li>
<li><strong>Closure:</strong> Complete all deliverables, obtain acceptance, document lessons learned, release resources, and celebrate success.</li>
</ol>

<h3>Work Breakdown Structure (WBS)</h3>
<p>A WBS breaks a project into manageable pieces:</p>
<ul>
<li><strong>Project:</strong> The overall goal (Launch Online Store)</li>
<li><strong>Phase:</strong> Major stages (Design, Development, Marketing, Launch)</li>
<li><strong>Deliverable:</strong> Specific outputs (Logo, Website, Product Listings)</li>
<li><strong>Task:</strong> Individual work items (Design Logo Concept, Create Variations, Get Feedback)</li>
</ul>

<h3>Gantt Charts and Scheduling</h3>
<p>Gantt charts visualize your project timeline: tasks listed vertically, timeline displayed horizontally, bars representing duration, and dependencies showing relationships. Free tools include Trello (with timeline power-up), Asana, Notion, and Google Sheets with Gantt chart templates.</p>

<h3>Critical Path Method</h3>
<p>The critical path is the longest sequence of dependent tasks — it determines the minimum project duration. Any delay on the critical path delays the entire project. Identifying the critical path helps you focus attention on the most time-sensitive tasks.</p>

<h3>Stakeholder Management</h3>
<ul>
<li><strong>Identify all stakeholders:</strong> Sponsors, team members, customers, suppliers, community members.</li>
<li><strong>Understand their interests:</strong> What do they want from the project? What are their concerns?</li>
<li><strong>Communicate appropriately:</strong> Different stakeholders need different information at different frequencies.</li>
<li><strong>Manage expectations:</strong> Under-promise and over-deliver. Be transparent about challenges.</li>
</ul>

<h3>Risk Management Basics</h3>
<ol>
<li><strong>Identify risks:</strong> What could go wrong? Brainstorm potential problems with your team.</li>
<li><strong>Assess probability and impact:</strong> How likely is each risk? How severe would the impact be?</li>
<li><strong>Plan responses:</strong> For high-probability, high-impact risks, plan specific responses — avoid, mitigate, transfer, or accept.</li>
<li><strong>Monitor risks:</strong> Review risks regularly and trigger response plans when needed.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Project management is the discipline of planning, executing, and delivering results within constraints.</li>
<li>The project lifecycle: initiation, planning, execution, monitoring, closure.</li>
<li>Work Breakdown Structure breaks projects into manageable tasks.</li>
<li>Gantt charts visualize timelines and dependencies — use free tools.</li>
<li>Most project failures result from poor planning, not poor execution.</li>
</ul>
`;

const LESSON_PMT_2_CONTENT = `
<h2>Using Trello for Project Management</h2>

<h3>Why Trello Works</h3>
<p>Trello is a visual project management tool based on the Kanban methodology. It uses boards, lists, and cards to organize work in a way that is intuitive, flexible, and easy to understand. Unlike complex project management tools, Trello can be learned in minutes but scales to manage projects of any complexity. For African teams, Trello's simplicity and free tier make it an excellent starting point for project management.</p>

<p>Trello was created by Fog Creek Software in 2011 and acquired by Atlassian in 2017. It is used by millions of teams worldwide, from small startups to large enterprises. Its visual nature makes it particularly effective for teams that prefer seeing work organized spatially rather than in spreadsheets.</p>

<h3>Setting Up Your Trello Account</h3>
<ol>
<li><strong>Visit trello.com</strong> and sign up for free using your email or Google account.</li>
<li><strong>Create your first board:</strong> Click "Create new board" and give it a name relevant to your project.</li>
<li><strong>Choose a background:</strong> Select a background color or image that helps you visually identify different boards.</li>
<li><strong>Invite team members:</strong> Click "Invite" and add team members by email. Free tier allows unlimited team members.</li>
</ol>

<h3>Understanding Trello Components</h3>
<ul>
<li><strong>Board:</strong> The overall project space. Each board represents a project or workflow.</li>
<li><strong>List:</strong> Columns within a board that represent stages of work. Common lists: To Do, In Progress, Review, Done.</li>
<li><strong>Card:</strong> Individual tasks or items within a list. Each card represents one unit of work.</li>
<li><strong>Labels:</strong> Color-coded tags that categorize cards — priority levels, task types, team members.</li>
<li><strong>Due dates:</strong> Set deadlines for cards. Trello shows overdue cards prominently.</li>
<li><strong>Checklists:</strong> Break cards into subtasks. Track progress within individual cards.</li>
<li><strong>Attachments:</strong> Add files, images, and links directly to cards.</li>
<li><strong>Comments:</strong> Discuss tasks within cards. Keep conversations attached to the relevant task.</li>
</ul>

<h3>Creating Effective Trello Workflows</h3>
<p><strong>Example: Content Creation Workflow</strong></p>
<ul>
<li><strong>Content Ideas:</strong> New ideas waiting to be developed</li>
<li><strong>In Progress:</strong> Content currently being created</li>
<li><strong>Review:</strong> Content awaiting feedback or approval</li>
<li><strong>Scheduled:</strong> Approved content waiting to be published</li>
<li><strong>Published:</strong> Live content</li>
</ul>

<p><strong>Example: Event Planning Workflow</strong></p>
<ul>
<li><strong>Tasks To Do:</strong> Unstarted tasks organized by category (Venue, Marketing, Catering)</li>
<li><strong>Assigned:</strong> Tasks assigned to specific team members</li>
<li><strong>In Progress:</strong> Active tasks</li>
<li><strong>Waiting On:</strong> Tasks blocked by external dependencies</li>
<li><strong>Complete:</strong> Finished tasks</li>
</ul>

<h3>Trello Power-Ups</h3>
<ul>
<li><strong>Calendar:</strong> View cards with due dates on a calendar. Essential for time-sensitive projects.</li>
<li><strong>Timeline:</strong> Gantt chart view of your cards. See task dependencies and project duration.</li>
<li><strong>Butler:</strong> Built-in automation. Create rules like "When a card is moved to Done, assign the next card."</li>
<li><strong>Custom Fields:</strong> Add additional data fields to cards — priority, estimated hours, cost.</li>
<li><strong>Card Repeater:</strong> Automatically create recurring cards — daily standup meetings, weekly reports.</li>
</ul>

<h3>Trello Best Practices</h3>
<ul>
<li><strong>Keep cards small:</strong> Each card should represent work completable in 1-3 days.</li>
<li><strong>Use labels consistently:</strong> Create a label system and stick to it.</li>
<li><strong>Assign one owner:</strong> Each card should have one primary owner responsible for completion.</li>
<li><strong>Set due dates:</strong> Every card should have a due date. Undated tasks tend to stay undone.</li>
<li><strong>Archive completed work:</strong> Move completed cards to an "Archive" list. Keep your board clean.</li>
<li><strong>Regular board reviews:</strong> Weekly, review the entire board with your team. Identify bottlenecks.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Trello is a visual, intuitive project management tool based on Kanban boards, lists, and cards.</li>
<li>Free tier is generous — unlimited boards, members, and basic power-ups.</li>
<li>Design boards to match your team's workflow — customize lists for your process.</li>
<li>Use labels, due dates, checklists, and assignments for organization.</li>
<li>Keep cards small, assign owners, set due dates, and review regularly.</li>
</ul>
`;

const LESSON_PMT_3_CONTENT = `
<h2>Asana &amp; Notion for Teams</h2>

<h3>Two Powerful Tools for Different Needs</h3>
<p>While Trello excels at visual task management, Asana and Notion offer more comprehensive project management capabilities. Asana is a dedicated project management tool designed for team coordination. Notion is an all-in-one workspace that combines notes, databases, wikis, and project management. Understanding when to use each tool helps you choose the right solution for your team.</p>

<h3>Asana: Structured Project Management</h3>
<p>Asana is purpose-built for managing team work with more structure than Trello:</p>

<ul>
<li><strong>Projects:</strong> Organize work into projects with multiple views — list, board, timeline, and calendar.</li>
<li><strong>Tasks and subtasks:</strong> Break work into tasks with assignees, due dates, descriptions, and subtasks.</li>
<li><strong>Sections:</strong> Group tasks within projects into phases or categories.</li>
<li><strong>Dependencies:</strong> Define which tasks must complete before others can start.</li>
<li><strong>Portfolios:</strong> Track multiple projects at a high level with status updates.</li>
<li><strong>Goals:</strong> Set team or company goals and track how projects contribute to them.</li>
</ul>

<p><strong>Asana's free tier includes:</strong> Unlimited tasks and projects, up to 15 team members, list and board views, basic dashboards, and mobile apps.</p>

<h3>Notion: All-in-One Workspace</h3>
<p>Notion combines multiple tools into one platform — notes, documents, databases, wikis, and project management:</p>

<ul>
<li><strong>Pages:</strong> Create documents with rich text, images, embeds, and code blocks.</li>
<li><strong>Databases:</strong> Structured data collections with multiple views — table, board, timeline, calendar, gallery.</li>
<li><strong>Templates:</strong> Pre-built page and database templates for common use cases.</li>
<li><strong>Relations:</strong> Link databases together — connect tasks to projects, people to departments.</li>
<li><strong>Formulas:</strong> Calculate values within databases — progress percentages, status indicators.</li>
</ul>

<h3>When to Use Asana vs. Notion</h3>
<ul>
<li><strong>Choose Asana when:</strong> Your primary need is task and project management. You want structured workflows with dependencies and timeline views.</li>
<li><strong>Choose Notion when:</strong> You need more than project management — documentation, knowledge base, wikis, and flexible data organization.</li>
<li><strong>Use both:</strong> Many teams use Notion for documentation and knowledge management while using Asana for task tracking.</li>
</ul>

<h3>Notion for Team Documentation</h3>
<ul>
<li><strong>Company wiki:</strong> Centralize all team knowledge — processes, policies, contacts, and resources.</li>
<li><strong>Meeting notes:</strong> Standardize meeting documentation with templates for agenda, notes, and action items.</li>
<li><strong>Project documentation:</strong> Store project briefs, requirements, decisions, and status updates.</li>
<li><strong>Onboarding guides:</strong> Create comprehensive onboarding documentation for new team members.</li>
</ul>

<h3>Asana for Workflow Automation</h3>
<ul>
<li><strong>Auto-assign tasks:</strong> When a task is created in a specific section, automatically assign it to the responsible team member.</li>
<li><strong>Status updates:</strong> When all subtasks are complete, automatically change the parent task status.</li>
<li><strong>Notifications:</strong> Send Slack messages or emails when tasks are completed or overdue.</li>
</ul>

<h3>Collaboration Best Practices</h3>
<ul>
<li><strong>Single source of truth:</strong> Choose one tool as your team's primary project management system.</li>
<li><strong>Regular updates:</strong> Require team members to update task status regularly.</li>
<li><strong>Clear ownership:</strong> Every task should have one owner.</li>
<li><strong>Templates:</strong> Create templates for recurring workflows — new project setup, weekly reports.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Asana is purpose-built for structured project management with tasks, timelines, and dependencies.</li>
<li>Notion is an all-in-one workspace combining documents, databases, and project management.</li>
<li>Choose Asana for team task management; choose Notion for documentation and flexible organization.</li>
<li>Establish clear ownership, regular updates, and single-source-of-truth practices.</li>
</ul>
`;

const LESSON_PMT_4_CONTENT = `
<h2>Gantt Charts &amp; Timelines</h2>

<h3>Why Visual Timelines Matter</h3>
<p>A Gantt chart is a horizontal bar chart that visualizes a project schedule. Each bar represents a task, positioned along a timeline to show when it starts, how long it lasts, and when it ends. Gantt charts reveal task dependencies, identify the critical path, and help teams understand the big picture of complex projects. They transform abstract schedules into visual representations that anyone can understand at a glance.</p>

<p>For African project managers, Gantt charts are particularly valuable because they communicate timelines clearly to diverse stakeholders — from team members to sponsors to community members.</p>

<h3>Understanding Gantt Chart Components</h3>
<ul>
<li><strong>Task list:</strong> All project tasks listed on the left side, organized by phase or category.</li>
<li><strong>Timeline:</strong> Dates displayed across the top — days, weeks, or months.</li>
<li><strong>Bars:</strong> Horizontal bars showing each task's duration and position on the timeline.</li>
<li><strong>Dependencies:</strong> Lines or arrows connecting tasks that depend on each other.</li>
<li><strong>Milestones:</strong> Diamond or star symbols marking key checkpoints.</li>
<li><strong>Progress indicators:</strong> Shaded portions of bars showing how much of each task is complete.</li>
</ul>

<h3>Creating Gantt Charts with Free Tools</h3>
<p><strong>Google Sheets Gantt Chart:</strong></p>
<ol>
<li>Create a spreadsheet with columns: Task Name, Start Date, End Date, Duration, Dependencies, Status.</li>
<li>Enter all project tasks with their dates.</li>
<li>Use conditional formatting to create horizontal bars based on start and end dates.</li>
</ol>

<p><strong>Asana Timeline View:</strong></p>
<ol>
<li>Create a project in Asana with tasks and due dates.</li>
<li>Switch to Timeline view to see tasks displayed on a Gantt-style chart.</li>
<li>Drag tasks to adjust dates and create dependencies.</li>
</ol>

<p><strong>Notion Timeline View:</strong></p>
<ol>
<li>Create a database in Notion with start and end date properties.</li>
<li>Switch to Timeline view to visualize tasks on a Gantt-style chart.</li>
</ol>

<h3>Building a Gantt Chart Step by Step</h3>
<ol>
<li><strong>List all tasks:</strong> Break the project into individual tasks using a Work Breakdown Structure.</li>
<li><strong>Estimate durations:</strong> How long will each task take? Be realistic — add buffer for uncertainty.</li>
<li><strong>Identify dependencies:</strong> Which tasks must complete before others can start?</li>
<li><strong>Sequence tasks:</strong> Arrange tasks in logical order based on dependencies.</li>
<li><strong>Assign resources:</strong> Who is responsible for each task?</li>
<li><strong>Set dates:</strong> Assign start and end dates based on dependencies and resource availability.</li>
<li><strong>Build the chart:</strong> Enter all information into your chosen tool.</li>
<li><strong>Review and adjust:</strong> Check for conflicts, over-allocated resources, and unrealistic dates.</li>
</ol>

<h3>Common Gantt Chart Mistakes</h3>
<ul>
<li><strong>Too much detail:</strong> Showing every small task makes the chart unreadable.</li>
<li><strong>Ignoring dependencies:</strong> Tasks without defined dependencies create confusion.</li>
<li><strong>Not updating:</strong> A Gantt chart that is not regularly updated becomes misleading.</li>
<li><strong>Unrealistic durations:</strong> Underestimating task duration creates false schedules.</li>
<li><strong>Ignoring resource constraints:</strong> One person cannot do everything at once.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Gantt charts visualize project schedules with tasks displayed on a timeline.</li>
<li>Free tools (Google Sheets, Asana, Notion) provide Gantt chart capabilities.</li>
<li>Identify the critical path — tasks that determine minimum project duration.</li>
<li>Dependencies, milestones, and progress indicators are essential elements.</li>
<li>Keep charts at appropriate detail level and update regularly.</li>
</ul>
`;

const LESSON_PMT_5_CONTENT = `
<h2>Agile with Free Tools</h2>

<h3>What is Agile?</h3>
<p>Agile is an approach to project management that emphasizes iterative development, collaboration, and adaptability. Instead of planning everything upfront and executing linearly, Agile breaks work into short cycles called sprints (typically 1-4 weeks), delivers working results at the end of each cycle, and adapts based on feedback. Agile originated in software development but has been adopted across industries.</p>

<p>For African teams, Agile is particularly valuable because it reduces risk — instead of investing months in a plan that may be wrong, you deliver small increments, get feedback, and adjust. This approach is especially useful in rapidly changing African markets.</p>

<h3>Agile Principles</h3>
<ul>
<li><strong>Individuals and interactions over processes and tools:</strong> Communication and collaboration matter more than rigid processes.</li>
<li><strong>Working results over comprehensive documentation:</strong> Deliver something useful rather than spending months documenting plans.</li>
<li><strong>Customer collaboration over contract negotiation:</strong> Work with customers to understand their needs.</li>
<li><strong>Responding to change over following a plan:</strong> Adapt to new information rather than rigidly following an original plan.</li>
</ul>

<h3>Scrum: The Most Popular Agile Framework</h3>
<p><strong>Roles:</strong></p>
<ul>
<li><strong>Product Owner:</strong> Defines what to build and prioritizes the work.</li>
<li><strong>Scrum Master:</strong> Facilitates the process, removes obstacles, and ensures the team follows Scrum practices.</li>
<li><strong>Development Team:</strong> Cross-functional team that does the work — typically 3-7 people.</li>
</ul>

<p><strong>Ceremonies (Events):</strong></p>
<ul>
<li><strong>Sprint Planning:</strong> Team selects tasks from the backlog for the upcoming sprint.</li>
<li><strong>Daily Standup:</strong> 15-minute daily meeting where each team member shares: what they did yesterday, what they will do today, and any blockers.</li>
<li><strong>Sprint Review:</strong> At sprint end, demonstrate completed work to stakeholders and gather feedback.</li>
<li><strong>Sprint Retrospective:</strong> Team reflects on the sprint — what went well, what could improve.</li>
</ul>

<p><strong>Artifacts:</strong></p>
<ul>
<li><strong>Product Backlog:</strong> Prioritized list of all features and tasks needed for the project.</li>
<li><strong>Sprint Backlog:</strong> Tasks selected for the current sprint.</li>
<li><strong>Increment:</strong> The working product or deliverable produced by the sprint.</li>
</ul>

<h3>Kanban: Continuous Flow</h3>
<p>Kanban is a simpler Agile approach focused on visualizing work and limiting work in progress:</p>

<ul>
<li><strong>Visualize workflow:</strong> Use a board with columns representing workflow stages (To Do, In Progress, Done).</li>
<li><strong>Limit work in progress (WIP):</strong> Set maximum number of tasks in each column. This prevents overloading and focuses completion.</li>
<li><strong>Manage flow:</strong> Monitor how work moves through the board. Identify and resolve bottlenecks.</li>
<li><strong>Make policies explicit:</strong> Define clear rules for when tasks move between columns.</li>
<li><strong>Continuous improvement:</strong> Regularly review and optimize your workflow.</li>
</ul>

<h3>Implementing Agile with Free Tools</h3>
<p><strong>Trello for Agile:</strong></p>
<ul>
<li>Create a board with lists for your workflow stages.</li>
<li>Use labels for task types and priorities.</li>
<li>Butler automation for workflow rules.</li>
<li>Power-ups for burndown charts and time tracking.</li>
</ul>

<p><strong>Notion for Agile:</strong></p>
<ul>
<li>Create a sprint database with views for current sprint, backlog, and completed.</li>
<li>Use relations to link tasks to user stories and epics.</li>
<li>Build burndown charts with formulas.</li>
</ul>

<h3>User Stories and Backlog Management</h3>
<p>User stories describe features from the user's perspective:</p>
<p><strong>Format:</strong> "As a [type of user], I want [some goal] so that [some reason]."</p>
<p><strong>Example:</strong> "As a customer, I want to filter products by price so that I can find items within my budget."</p>

<p><strong>Story points:</strong> Estimate effort using relative sizing (1, 2, 3, 5, 8, 13) rather than hours. This accounts for uncertainty and complexity.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Agile emphasizes iterative development, collaboration, and adaptability.</li>
<li>Scrum provides structured sprints, roles, and ceremonies.</li>
<li>Kanban focuses on visualizing work and limiting work in progress.</li>
<li>Trello and Notion can implement Agile workflows with free tools.</li>
<li>User stories describe features from the user's perspective.</li>
<li>Regular retrospectives drive continuous improvement.</li>
</ul>
`;

const LESSON_PMT_6_CONTENT = `
<h2>Collaboration &amp; Communication</h2>

<h3>Why Communication Is the Backbone of Projects</h3>
<p>Poor communication is the number one cause of project failure. Projects fail not because of technical problems, but because of misaligned expectations, unclear instructions, missed updates, and unresolved conflicts. For African teams, communication challenges are amplified by time zone differences, language diversity, and varying levels of internet connectivity.</p>

<h3>Communication Channels and When to Use Them</h3>
<ul>
<li><strong>Instant messaging (WhatsApp, Slack):</strong> Quick questions, informal updates, team chat. Best for real-time communication but can be distracting. Establish response time expectations.</li>
<li><strong>Email:</strong> Formal communications, external stakeholders, documentation. Best for messages that need a record. Respond within 24 hours.</li>
<li><strong>Video calls (Zoom, Google Meet, Microsoft Teams):</strong> Complex discussions, brainstorming, team meetings, client presentations. Best when nuance and face-to-face interaction matter.</li>
<li><strong>Project management tools (Trello, Asana, Notion):</strong> Task-related discussions, status updates, decisions. Best for keeping conversations attached to specific tasks.</li>
<li><strong>Shared documents (Google Docs, Notion):</strong> Collaborative editing, meeting notes, project documentation. Best for content that multiple people need to access and edit.</li>
</ul>

<h3>Establishing Communication Norms</h3>
<ul>
<li><strong>Response time expectations:</strong> Define how quickly team members should respond on each channel. WhatsApp: 2 hours. Email: 24 hours. Project management: 4 hours.</li>
<li><strong>Meeting cadence:</strong> Weekly team meetings, daily standups (for Agile teams), monthly all-hands. Keep meetings focused and time-boxed.</li>
<li><strong>Documentation standards:</strong> How are decisions documented? Where are meeting notes stored? What gets written down vs. discussed verbally?</li>
<li><strong>Escalation paths:</strong> When should team members escalate issues? Who makes final decisions?</li>
</ul>

<h3>Running Effective Meetings</h3>
<ol>
<li><strong>Set an agenda:</strong> Every meeting needs a clear purpose and agenda shared in advance.</li>
<li><strong>Invite only necessary people:</strong> Smaller meetings are more productive. Decision-makers and contributors only.</li>
<li><strong>Start and end on time:</strong> Respect everyone's time. Start on time regardless of who is late.</li>
<li><strong>Assign a note-taker:</strong> Document decisions, action items, and owners.</li>
<li><strong>End with action items:</strong> Every meeting should result in clear next steps with owners and deadlines.</li>
<li><strong>Follow up:</strong> Send meeting notes and action items within 24 hours.</li>
</ol>

<h3>Async Communication for Distributed Teams</h3>
<p>Many African teams work across time zones or have members with limited connectivity. Async communication is essential:</p>

<ul>
<li><strong>Record video updates:</strong> Instead of scheduling a call, record a short video update that team members can watch when available.</li>
<li><strong>Write detailed updates:</strong> In project management tools, provide comprehensive updates that don't require follow-up questions.</li>
<li><strong>Use threads:</strong> Keep discussions organized in Slack threads or Trello card comments.</li>
<li><strong>Document decisions:</strong> When decisions are made async, document them clearly so everyone is aligned.</li>
</ul>

<h3>Conflict Resolution in Teams</h3>
<ul>
<li><strong>Address conflicts early:</strong> Small misunderstandings become big problems if ignored.</li>
<li><strong>Private conversations:</strong> Handle interpersonal conflicts privately, not in group channels.</li>
<li><strong>Focus on interests, not positions:</strong> Understand why someone holds a view, not just what they want.</li>
<li><strong>Find common ground:</strong> Start with areas of agreement and build from there.</li>
<li><strong>Involve a neutral party:</strong> If direct resolution fails, involve a team lead or mediator.</li>
</ul>

<h3>Tools for African Teams</h3>
<ul>
<li><strong>WhatsApp Groups:</strong> Most accessible for African teams. Create separate groups for different projects or topics.</li>
<li><strong>Slack:</strong> More structured than WhatsApp. Channels, threads, integrations. Free tier available.</li>
<li><strong>Zoom:</strong: Video conferencing with screen sharing. Free tier allows 40-minute meetings.</li>
<li><strong>Google Workspace:</strong> Collaborative documents, spreadsheets, and presentations. Free for personal use.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Poor communication is the number one cause of project failure.</li>
<li>Use different channels for different purposes — instant messaging, email, video, project tools.</li>
<li>Establish clear communication norms — response times, meeting cadence, documentation standards.</li>
<li>Async communication is essential for distributed teams across time zones.</li>
<li>Address conflicts early, focus on interests, and find common ground.</li>
</ul>
`;

const LESSON_PMT_7_CONTENT = `
<h2>Reporting &amp; Dashboards</h2>

<h3>Why Reporting Matters</h3>
<p>Project reporting transforms raw data into actionable insights. Without reporting, you are flying blind — making decisions based on gut feeling rather than evidence. Good reporting helps you identify problems early, demonstrate progress to stakeholders, justify resource requests, and continuously improve your processes.</p>

<h3>Key Project Metrics</h3>
<ul>
<li><strong>Planned vs. Actual:</strong> Compare planned timelines and budgets against actual performance. Are you on schedule? On budget?</li>
<li><strong>Task completion rate:</strong> What percentage of tasks are completed on time? This indicates team velocity and planning accuracy.</li>
<li><strong>Burndown chart:</strong> Shows remaining work over time. A healthy burndown shows steady progress toward zero remaining tasks.</li>
<li><strong>Velocity:</strong> In Agile, the average number of story points completed per sprint. Helps predict future sprint capacity.</li>
<li><strong>Blocker count:</strong> How many tasks are blocked? What is blocking them? This identifies systemic issues.</li>
<li><strong>Stakeholder satisfaction:</strong> Regular check-ins with stakeholders about their satisfaction with project progress.</li>
</ul>

<h3>Building Dashboards with Free Tools</h3>
<p><strong>Trello Dashboards:</strong></p>
<ul>
<li>Use the Dashboard power-up for visual summaries of board activity.</li>
<li>Track cards by label, member, and due date.</li>
<li>Export data to Google Sheets for custom analysis.</li>
</ul>

<p><strong>Notion Dashboards:</strong></p>
<ul>
<li>Create a dashboard page with linked databases showing different views of your project data.</li>
<li>Use formulas to calculate metrics — completion percentage, overdue tasks, budget utilization.</li>
<li>Embed charts using third-party integrations or create visual progress indicators.</li>
</ul>

<p><strong>Google Sheets Dashboards:</strong></p>
<ul>
<li>Import data from project management tools using APIs or exports.</li>
<li>Create charts and graphs using Google Sheets' built-in charting tools.</li>
<li>Use conditional formatting for visual indicators — red for overdue, yellow for at-risk, green for on-track.</li>
</ul>

<h3>Report Types and Frequency</h3>
<ul>
<li><strong>Daily standup reports:</strong> Quick status updates from each team member. What did I do? What will I do? Any blockers?</li>
<li><strong>Weekly status reports:</strong> Summary of progress, upcoming milestones, risks, and issues. Sent to team and stakeholders.</li>
<li><strong>Sprint reviews:</strong> At the end of each sprint, demonstrate completed work and gather feedback.</li>
<li><strong>Monthly executive summaries:</strong> High-level progress, budget status, key risks, and decisions needed. For senior leadership.</li>
<li><strong>Project closure reports:</strong> Final summary of project outcomes, lessons learned, and recommendations for future projects.</li>
</ul>

<h3>Creating Effective Status Reports</h3>
<p>A good status report answers three questions:</p>
<ol>
<li><strong>Where are we?</strong> Current status of tasks, milestones, budget, and risks.</li>
<li><strong>Where are we going?</strong> Next steps, upcoming milestones, and planned activities.</li>
<li><strong>What is blocking us?</strong> Issues that need attention, decisions that need to be made, resources that are needed.</li>
</ol>

<p><strong>Report format:</strong></p>
<ul>
<li><strong>Executive summary (2-3 sentences):</strong> Overall project health — green (on track), yellow (at risk), red (behind schedule).</li>
<li><strong>Key accomplishments:</strong> What was completed since the last report.</li>
<li><strong>Upcoming activities:</strong> What is planned for the next period.</li>
<li><strong>Risks and issues:</strong> Current blockers and mitigation plans.</li>
<li><strong>Decisions needed:</strong> Items requiring stakeholder input.</li>
</ul>

<h3>Data Visualization Best Practices</h3>
<ul>
<li><strong>Keep it simple:</strong> One chart per insight. Avoid cluttered, hard-to-read visualizations.</li>
<li><strong>Use appropriate chart types:</strong> Bar charts for comparison, line charts for trends, pie charts for proportions.</li>
<li><strong>Highlight key information:</strong> Use color, annotations, or callouts to draw attention to important data points.</li>
<li><strong>Provide context:</strong> Include benchmarks, targets, or historical data to help readers interpret the information.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Project reporting transforms raw data into actionable insights.</li>
<li>Key metrics: planned vs. actual, task completion rate, burndown, velocity, blocker count.</li>
<li>Free tools (Trello, Notion, Google Sheets) can build effective dashboards.</li>
<li>Reports should answer: Where are we? Where are we going? What is blocking us?</li>
<li>Keep visualizations simple and highlight key information.</li>
<li>Match report frequency and detail to the audience — daily for teams, monthly for executives.</li>
</ul>
`;

const LESSON_PMT_8_CONTENT = `
<h2>Managing Remote Projects</h2>

<h3>The Rise of Remote Work in Africa</h3>
<p>Remote work has transformed the African job market. Companies across the continent now hire talent regardless of location, and international companies regularly employ African developers, designers, marketers, and managers. For project managers, this shift presents new challenges: coordinating across time zones, maintaining team cohesion without face-to-face interaction, ensuring accountability without micromanagement, and building culture in distributed teams.</p>

<p>Remote project management is not just about using the right tools — it requires a fundamental shift in how you think about communication, trust, accountability, and team building. The skills that make a good in-person project manager are necessary but not sufficient for remote management.</p>

<h3>Setting Up Remote Team Infrastructure</h3>
<ul>
<li><strong>Communication tools:</strong> Slack or WhatsApp for instant messaging, Zoom or Google Meet for video calls, email for formal communication.</li>
<li><strong>Project management:</strong> Trello, Asana, or Notion for task tracking and project visibility.</li>
<li><strong>Documentation:</strong> Notion, Google Docs, or Confluence for shared knowledge base and project documentation.</li>
<li><strong>File sharing:</strong> Google Drive, Dropbox, or OneDrive for centralized file storage and collaboration.</li>
<li><strong>Time zone management:</strong> World Time Buddy or similar tools for scheduling across time zones.</li>
</ul>

<h3>Building Trust Remotely</h3>
<ul>
<li><strong>Default to trust:</strong> Assume team members are working unless evidence suggests otherwise. Micromanagement destroys remote team morale.</li>
<li><strong>Results-based accountability:</strong> Focus on outcomes, not hours worked. Did the task get done well and on time? That is what matters.</li>
<li><strong>Regular check-ins:</strong> Weekly 1-on-1s with each team member. Not to micromanage, but to support, unblock, and maintain connection.</li>
<li><strong>Transparency:</strong> Share project status, challenges, and decisions openly. Remote teams need more context, not less.</li>
<li><strong>Celebrate wins:</strong> Publicly recognize achievements. Remote workers often feel invisible — recognition counteracts this.</li>
</ul>

<h3>Managing Across Time Zones</h3>
<ul>
<li><strong>Find overlap hours:</strong> Identify 2-4 hours where all team members are available. Use this time for meetings and collaboration.</li>
<li><strong>Async-first approach:</strong> Default to async communication (messages, documents) and use sync communication (calls, meetings) only when necessary.</li>
<li><strong>Record meetings:</strong> When meetings happen outside someone's working hours, record them for later viewing.</li>
<li><strong>Clear deadlines with time zones:</strong> Always specify time zones in deadlines. "End of day Friday" means different things in Lagos and London.</li>
<li><strong>Flexible schedules:</strong> Allow team members to work during their most productive hours, not just standard 9-5.</li>
</ul>

<h3>Keeping Remote Teams Engaged</h3>
<ul>
<li><strong>Virtual social events:</strong> Online game sessions, virtual coffee chats, team lunch videos. Maintain social bonds.</li>
<li><strong>Pair programming or collaboration:</strong> Assign two people to work together on tasks. Builds relationships and improves quality.</li>
<li><strong>Regular team retrospectives:</strong> Discuss what is working and what is not. Give everyone a voice.</li>
<li><strong>Clear career paths:</strong> Remote workers need to see growth opportunities. Discuss career development regularly.</li>
<li><strong>Professional development:</strong> Invest in training and learning opportunities. Show team members you are invested in their growth.</li>
</ul>

<h3>Productivity and Accountability</h3>
<ul>
<li><strong>Daily standups:</strong> Async standups via Slack or Trello keep everyone aligned without mandatory synchronous meetings.</li>
<li><strong>Weekly demos:</strong> Team members demonstrate completed work. Creates accountability and celebrates progress.</li>
<li><strong>OKRs (Objectives and Key Results):</strong> Set clear quarterly objectives with measurable key results. Align individual work with team and company goals.</li>
<li><strong>Time tracking (optional):</strong> For some teams, time tracking tools (Toggl, Harvest) provide visibility. Use transparently and collaboratively, not punitively.</li>
</ul>

<h3>Remote Team Challenges and Solutions</h3>
<ul>
<li><strong>Isolation:</strong> Regular 1-on-1s, social events, and pair work combat loneliness.</li>
<li><strong>Communication gaps:</strong> Over-communicate rather than under-communicate. Document everything.</li>
<li><strong>Distractions at home:</strong> Help team members set up dedicated workspaces. Be understanding of home environment challenges.</li>
<li><strong>Internet reliability:</strong> Common in African markets. Have backup plans — mobile hotspot, co-working spaces, flexible deadlines for connectivity issues.</li>
<li><strong>Cultural differences:</strong> Diverse remote teams may have different communication styles and work norms. Discuss and respect these differences.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Remote project management requires trust, async communication, and results-based accountability.</li>
<li>Set up proper infrastructure — communication, project management, documentation, and file sharing tools.</li>
<li>Find overlap hours for synchronous work; default to async for everything else.</li>
<li>Build trust through transparency, regular check-ins, and celebrating wins.</li>
<li>Keep remote teams engaged with social events, pair work, and career development.</li>
<li>Plan for African-specific challenges — internet reliability, time zones, and cultural diversity.</li>
</ul>
`;

const LESSON_ACT_1_CONTENT = `
<h2>Accounting Principles</h2>

<h3>Why Every Business Owner Needs Accounting</h3>
<p>Accounting is the language of business. It is the system of recording, summarizing, and analyzing financial transactions that tell you whether your business is healthy, struggling, or growing. Without accounting, you are guessing — and guessing with money is dangerous. Whether you run a small market stall, a freelance practice, or a growing startup, understanding accounting principles is essential for making informed decisions, attracting investors, paying the right taxes, and building a sustainable business.</p>

<p>For African youth, accounting skills are particularly valuable because many small businesses fail not from lack of customers, but from poor financial management. Understanding accounting gives you an immediate advantage over competitors who track money informally or not at all.</p>

<h3>Core Accounting Principles</h3>
<ul>
<li><strong>Going Concern:</strong> The business will continue operating indefinitely. This assumption underlies how we value assets and liabilities — we do not plan to liquidate everything tomorrow.</li>
<li><strong>Revenue Recognition:</strong> Revenue is recorded when earned, not when cash is received. If you deliver a product in January but receive payment in February, the revenue belongs to January.</li>
<li><strong>Matching Principle:</strong> Expenses are recorded in the same period as the revenue they helped generate. If you buy materials in January to make a product sold in February, the cost matches February's revenue.</li>
<li><strong>Cost Principle:</strong> Assets are recorded at their original purchase cost, not their current market value. Your office equipment is recorded at what you paid, not what it is worth today.</li>
<li><strong>Full Disclosure:</strong> Financial statements must include all information that could affect a reader's understanding. Do not hide debts, liabilities, or important details.</li>
<li><strong>Consistency:</strong> Use the same accounting methods from period to period. If you use cash-basis accounting this year, use it next year too.</li>
</ul>

<h3>Accrual vs. Cash Basis Accounting</h3>
<p>Understanding the difference between these two methods is fundamental:</p>

<ul>
<li><strong>Cash basis:</strong> Record transactions when cash changes hands. You receive money — record revenue. You pay money — record expense. Simple and intuitive. Used by most small businesses and sole proprietors.</li>
<li><strong>Accrual basis:</strong> Record transactions when they occur, regardless of when cash changes hands. Revenue is recorded when earned (invoice sent). Expenses are recorded when incurred (bill received). More accurate but more complex. Required for larger businesses and publicly traded companies.</li>
</ul>

<p><strong>Example:</strong> You deliver services worth $500 in March and receive payment in April. Under cash basis, the revenue is recorded in April. Under accrual basis, it is recorded in March. The matching principle says accrual is more accurate because it reflects when the work was done.</p>

<p><strong>Recommendation for African small businesses:</strong> Start with cash basis — it is simpler and gives you an accurate picture of cash available. Switch to accrual as your business grows and accounting needs become more complex.</p>

<h3>The Accounting Equation</h3>
<p>Every financial transaction affects the fundamental accounting equation:</p>
<p><strong>Assets = Liabilities + Owner's Equity</strong></p>

<ul>
<li><strong>Assets:</strong> What the business owns — cash, inventory, equipment, accounts receivable (money owed to you), property.</li>
<li><strong>Liabilities:</strong> What the business owes — loans, accounts payable (money you owe), taxes payable.</li>
<li><strong>Owner's Equity:</strong> The owner's claim on assets — the net worth of the business. Equals assets minus liabilities.</li>
</ul>

<p>This equation must always balance. Every transaction affects at least two accounts. If you buy equipment with cash, one asset increases (equipment) and another decreases (cash). The equation stays balanced.</p>

<h3>The Double-Entry System</h3>
<p>Double-entry bookkeeping means every transaction is recorded in at least two accounts — a debit and a credit. This system provides built-in error checking because total debits must always equal total credits.</p>

<ul>
<li><strong>Debit:</strong> An entry on the left side of an account. Increases assets and expenses. Decreases revenue, liabilities, and equity.</li>
<li><strong>Credit:</strong> An entry on the right side of an account. Increases revenue, liabilities, and equity. Decreases assets and expenses.</li>
</ul>

<p><strong>Example:</strong> You receive $1,000 cash from a customer for services. Debit Cash (asset increases) $1,000. Credit Service Revenue (revenue increases) $1,000. Both sides increase by $1,000, so the equation stays balanced.</p>

<h3>Financial Statements Overview</h3>
<p>Accounting produces three primary financial statements:</p>

<ul>
<li><strong>Income Statement (Profit & Loss):</strong> Shows revenue, expenses, and net profit or loss over a period. Answers: "Did we make money?"</li>
<li><strong>Balance Sheet:</strong> Shows assets, liabilities, and equity at a specific point in time. Answers: "What do we own and owe?"</li>
<li><strong>Cash Flow Statement:</strong> Shows cash inflows and outflows over a period. Answers: "Do we have enough cash to operate?"</li>
</ul>

<h3>Chart of Accounts</h3>
<p>A chart of accounts is a list of all accounts used in your accounting system. Organized by category:</p>

<ul>
<li><strong>Assets:</strong> Cash, Bank Accounts, Accounts Receivable, Inventory, Equipment, Vehicles</li>
<li><strong>Liabilities:</strong> Accounts Payable, Loans Payable, Credit Card Balances, Tax Liabilities</li>
<li><strong>Equity:</strong> Owner's Capital, Owner's Drawings, Retained Earnings</li>
<li><strong>Revenue:</strong> Sales Revenue, Service Revenue, Interest Income</li>
<li><strong>Expenses:</strong> Rent, Utilities, Salaries, Marketing, Office Supplies, Insurance</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Accounting is the language of business — essential for informed decision-making.</li>
<li>Core principles (going concern, revenue recognition, matching) guide financial recording.</li>
<li>Cash basis is simpler for small businesses; accrual basis is more accurate.</li>
<li>The accounting equation (Assets = Liabilities + Equity) must always balance.</li>
<li>Double-entry bookkeeping provides built-in error checking.</li>
<li>Three primary financial statements: Income Statement, Balance Sheet, Cash Flow Statement.</li>
</ul>
`;

const LESSON_ACT_2_CONTENT = `
<h2>Bookkeeping Fundamentals</h2>

<h3>Bookkeeping vs. Accounting</h3>
<p>Bookkeeping is the day-to-day recording of financial transactions — the foundation upon which accounting is built. While accounting involves analysis, interpretation, and strategy, bookkeeping is about accurate, consistent record-keeping. Good bookkeeping produces the data that accounting transforms into insights. For African small business owners, bookkeeping is the skill that keeps your business financially organized and tax-compliant.</p>

<h3>Setting Up Your Bookkeeping System</h3>
<ol>
<li><strong>Choose your method:</strong> Single-entry (simple, like a checkbook register) or double-entry (more comprehensive, records debits and credits). Most small businesses start with single-entry and upgrade as they grow.</li>
<li><strong>Set up accounts:</strong> Create your chart of accounts — the categories for recording transactions.</li>
<li><strong>Choose your tools:</strong> Spreadsheet (Google Sheets, Excel), accounting software (Wave, QuickBooks, Xero), or even a physical ledger book.</li>
<li><strong>Establish a routine:</strong> Set aside time daily or weekly to record transactions. Consistency is critical.</li>
<li><strong>Separate business and personal finances:</strong> Open a dedicated business bank account. Never mix personal and business transactions.</li>
</ol>

<h3>Recording Daily Transactions</h3>
<p>Every financial transaction should be recorded with these details:</p>

<ul>
<li><strong>Date:</strong> When the transaction occurred.</li>
<li><strong>Description:</strong> What happened — who, what, why.</li>
<li><strong>Amount:</strong> How much money was involved.</li>
<li><strong>Category:</strong> Which account does this belong to (rent, sales, supplies).</li>
<li><strong>Payment method:</strong> Cash, bank transfer, mobile money, card.</li>
<li><strong>Receipt/invoice:</strong> Attach or reference supporting documentation.</li>
</ul>

<h3>Managing Receipts and Invoices</h3>
<ul>
<li><strong>Keep every receipt:</strong> Physical receipts fade and disappear. Photograph them immediately and store digitally.</li>
<li><strong>Organize digitally:</strong> Create folders by month and category. Name files clearly — "2024-03-15_Rent_March.pdf."</li>
<li><strong>Invoice promptly:</strong> Send invoices immediately after delivering products or services. The longer you wait, the longer you wait to get paid.</li>
<li><strong>Track payments:</strong> Record when invoices are paid. Follow up on overdue payments consistently.</li>
</ul>

<h3>Bank Reconciliation</h3>
<p>Bank reconciliation is comparing your bookkeeping records against your bank statement to ensure they match. This critical process catches errors, identifies missing transactions, and confirms your records are accurate.</p>

<ol>
<li><strong>Get your bank statement:</strong> Download or access your bank statement for the period.</li>
<li><strong>Compare transactions:</strong> Go through each transaction in your records and check it against the bank statement.</li>
<li><strong>Mark matches:</strong> Check off transactions that appear in both your records and the bank statement.</li>
<li><strong>Identify discrepancies:</strong> Transactions in your records but not in the bank (outstanding checks, deposits in transit). Transactions in the bank but not in your records (bank fees, interest, direct deposits).</li>
<li><strong>Adjust and reconcile:</strong> Update your records for missing transactions. The ending balances should match after adjustments.</li>
</ol>

<h3>Managing Accounts Receivable</h3>
<p>Money owed to you by customers:</p>

<ul>
<li><strong>Invoice clearly:</strong> Include your business name, customer name, invoice number, date, items/services, amounts, payment terms, and payment methods.</li>
<li><strong>Set payment terms:</strong> Net 15 (pay within 15 days) or Net 30 (pay within 30 days). Be specific.</li>
<li><strong>Track aging:</strong> Create an accounts receivable aging report showing which invoices are current, 30 days overdue, 60 days overdue, and 90+ days overdue.</li>
<li><strong>Follow up systematically:</strong> Send reminders at 7 days before due, on due date, 7 days overdue, 14 days overdue, and 30 days overdue.</li>
<li><strong>Offer incentives:</strong> Early payment discounts (2% discount if paid within 10 days) encourage prompt payment.</li>
</ul>

<h3>Managing Accounts Payable</h3>
<p>Money you owe to suppliers and vendors:</p>

<ul>
<li><strong>Record all bills:</strong> Enter every bill you receive into your bookkeeping system immediately.</li>
<li><strong>Schedule payments:</strong> Pay bills on time but not early unless you receive early payment discounts. Keep your cash as long as possible.</li>
<li><strong>Track due dates:</strong> Know which bills are due when. Avoid late payment fees and damaged supplier relationships.</li>
<li><strong>Maintain good relationships:</strong> Pay suppliers on time. If you cannot, communicate early and negotiate payment plans.</li>
</ul>

<h3>Common Bookkeeping Mistakes</h3>
<ul>
<li><strong>Mixing personal and business finances:</strong> This is the most common and damaging mistake. Always keep separate accounts.</li>
<li><strong>Inconsistent recording:</strong> Recording transactions sporadically leads to errors and forgotten transactions.</li>
<li><strong>Not keeping receipts:</strong> Without documentation, you cannot prove expenses to tax authorities.</li>
<li><strong>Ignoring small transactions:</strong> Small amounts add up. Record everything, no matter how small.</li>
<li><strong>Not reconciling regularly:</strong> Monthly reconciliation catches errors before they become serious problems.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Bookkeeping is the day-to-day recording of financial transactions — the foundation of accounting.</li>
<li>Set up a consistent system and record transactions daily or weekly.</li>
<li>Keep every receipt — photograph and store digitally immediately.</li>
<li>Reconcile bank statements monthly to catch errors and confirm accuracy.</li>
<li>Manage accounts receivable proactively — invoice promptly and follow up on overdue payments.</li>
<li>Never mix personal and business finances — always use separate accounts.</li>
</ul>
`;

const LESSON_ACT_3_CONTENT = `
<h2>Financial Statements</h2>

<h3>The Three Pillars of Financial Reporting</h3>
<p>Financial statements are structured reports that communicate your business's financial health. They are used by owners, investors, lenders, tax authorities, and partners to understand how your business is performing. Learning to read and create financial statements is essential for any business owner or aspiring accountant.</p>

<h3>Income Statement (Profit & Loss Statement)</h3>
<p>The income statement shows your business's financial performance over a period — typically a month, quarter, or year. It answers the fundamental question: "Did we make money?"</p>

<p><strong>Structure:</strong></p>
<ul>
<li><strong>Revenue:</strong> Money earned from sales of products or services. Also called sales, turnover, or income.</li>
<li><strong>Cost of Goods Sold (COGS):</strong> Direct costs of producing the products you sold — materials, manufacturing, packaging.</li>
<li><strong>Gross Profit:</strong> Revenue minus COGS. Shows how profitable your core business is before overhead costs.</li>
<li><strong>Operating Expenses:</strong> Costs of running the business — rent, salaries, utilities, marketing, insurance, office supplies.</li>
<li><strong>Operating Income:</strong> Gross profit minus operating expenses. Shows profit from core business operations.</li>
<li><strong>Other Income/Expenses:</strong> Interest income, interest expense, gains or losses from asset sales.</li>
<li><strong>Net Income (Loss):</strong> The bottom line. Total revenue minus all expenses. This is your profit or loss.</li>
</ul>

<p><strong>Example Income Statement:</strong></p>
<ul>
<li>Revenue: $50,000</li>
<li>COGS: $20,000</li>
<li>Gross Profit: $30,000</li>
<li>Operating Expenses: $18,000</li>
<li>Operating Income: $12,000</li>
<li>Other Expenses: $1,000</li>
<li><strong>Net Income: $11,000</strong></li>
</ul>

<h3>Balance Sheet</h3>
<p>The balance sheet shows your business's financial position at a specific point in time. It lists what you own (assets), what you owe (liabilities), and what is left for the owners (equity).</p>

<p><strong>Structure:</strong></p>
<ul>
<li><strong>Assets:</strong>
<ul>
<li>Current Assets: Cash, accounts receivable, inventory (expected to be converted to cash within one year)</li>
<li>Non-Current Assets: Equipment, vehicles, property, furniture (long-term assets)</li>
</ul></li>
<li><strong>Liabilities:</strong>
<ul>
<li>Current Liabilities: Accounts payable, short-term loans, accrued expenses (due within one year)</li>
<li>Non-Current Liabilities: Long-term loans, mortgages (due after one year)</li>
</ul></li>
<li><strong>Equity:</strong>
<ul>
<li>Owner's Capital: Money invested by owners</li>
<li>Retained Earnings: Accumulated profits not distributed to owners</li>
</ul></li>
</ul>

<p><strong>The equation must balance:</strong> Total Assets = Total Liabilities + Total Equity</p>

<h3>Cash Flow Statement</h3>
<p>The cash flow statement tracks actual cash movements — money coming in and going out. A business can be profitable on paper but run out of cash if customers do not pay on time or if too much money is tied up in inventory.</p>

<p><strong>Three sections:</strong></p>
<ul>
<li><strong>Operating Activities:</strong> Cash from core business operations — customer payments, supplier payments, salaries, rent.</li>
<li><strong>Investing Activities:</strong> Cash spent on or received from long-term assets — equipment purchases, asset sales.</li>
<li><strong>Financing Activities:</strong> Cash from or paid to owners and lenders — owner investments, loan proceeds, loan repayments, distributions to owners.</li>
</ul>

<h3>Reading Financial Statements Together</h3>
<p>Each statement tells part of the story. Together, they give a complete picture:</p>

<ul>
<li><strong>Income statement:</strong> Shows profitability over a period. Are we making money?</li>
<li><strong>Balance sheet:</strong> Shows financial position at a point in time. What do we own and owe?</li>
<li><strong>Cash flow statement:</strong> Shows cash movements. Do we have enough cash to operate?</li>
</ul>

<p>A business can be profitable (positive net income) but cash-poor (negative cash flow) if customers do not pay on time. All three statements must be reviewed together for a complete understanding.</p>

<h3>Key Financial Ratios</h3>
<ul>
<li><strong>Gross Profit Margin:</strong> (Revenue - COGS) / Revenue. Shows percentage of revenue remaining after direct costs. Higher is better.</li>
<li><strong>Net Profit Margin:</strong> Net Income / Revenue. Shows percentage of revenue remaining after all expenses. Overall profitability indicator.</li>
<li><strong>Current Ratio:</strong> Current Assets / Current Liabilities. Measures ability to pay short-term obligations. Above 1.0 is healthy.</li>
<li><strong>Debt-to-Equity Ratio:</strong> Total Liabilities / Total Equity. Shows how much debt finances the business relative to owner investment.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Three primary financial statements: Income Statement, Balance Sheet, Cash Flow Statement.</li>
<li>Income Statement shows profitability over a period — revenue minus expenses equals net income.</li>
<li>Balance Sheet shows financial position at a point — assets must equal liabilities plus equity.</li>
<li>Cash Flow Statement tracks actual cash movements — operating, investing, and financing activities.</li>
<li>Read all three statements together for a complete financial picture.</li>
<li>Key ratios (profit margins, current ratio, debt-to-equity) provide quick health indicators.</li>
</ul>
`;

const LESSON_ACT_4_CONTENT = `
<h2>Using Free Accounting Software</h2>

<h3>Why Use Accounting Software</h3>
<p>Spreadsheets work for very simple bookkeeping, but accounting software automates calculations, reduces errors, generates financial statements automatically, and saves hours of manual work. Free accounting software has made professional-grade financial management accessible to every African entrepreneur, regardless of budget.</p>

<h3>Wave: Best Free Accounting Software</h3>
<p>Wave is completely free accounting software designed for small businesses and freelancers.</p>

<p><strong>Key features:</strong></p>
<ul>
<li><strong>Unlimited income and expense tracking:</strong> Record transactions without limits.</li>
<li><strong>Financial statements:</strong> Automatic generation of income statements, balance sheets, and cash flow reports.</li>
<li><strong>Receipt scanning:</strong> Photograph receipts with your phone and attach them to transactions.</li>
<li><strong>Invoice creation:</strong> Create professional invoices and send them to customers. Track when invoices are opened and paid.</li>
<li><strong>Multi-currency support:</strong> Handle transactions in different currencies — essential for African businesses trading internationally.</li>
<li><strong>Bank connections:</strong> Connect your bank account for automatic transaction importing (available in some countries).</li>
</ul>

<p><strong>Limitations:</strong> Wave makes money through payment processing and payroll services. The accounting features are free; you pay for payment processing and payroll if you use them.</p>

<h3>Getting Started with Wave</h3>
<ol>
<li><strong>Create an account:</strong> Visit waveapps.com and sign up with your email.</li>
<li><strong>Set up your business:</strong> Enter business name, address, currency, and fiscal year.</li>
<li><strong>Configure your chart of accounts:</strong> Wave provides a default chart of accounts. Customize it for your business type.</li>
<li><strong>Connect your bank account:</strong> Link your business bank account for automatic transaction importing. If not available in your country, import CSV files from your bank.</li>
<li><strong>Record opening balances:</strong> Enter your current account balances as of your start date.</li>
<li><strong>Start recording transactions:</strong> Enter income and expenses as they occur.</li>
</ol>

<h3>Other Free Accounting Options</h3>
<ul>
<li><strong>GnuCash:</strong> Free, open-source desktop accounting software. More powerful than Wave but steeper learning curve. Good for users who prefer desktop software.</li>
<li><strong>SlickPie:</strong> Free cloud-based accounting with receipt scanning and magic number entry (type transactions in plain English).</li>
<li><strong>Zoho Books (Free Plan):</strong> Zoho's accounting software offers a free plan for businesses with revenue under $50,000/year.</li>
<li><strong>ZipBooks (Free Plan):</strong> Basic accounting features with automatic billing and time tracking.</li>
</ul>

<h3>Creating Invoices with Free Software</h3>
<p>Professional invoicing gets you paid faster:</p>

<ul>
<li><strong>Include all essentials:</strong> Your business name and logo, customer name and address, invoice number, date, itemized list of products/services with prices, total amount, payment terms, payment methods, and due date.</li>
<li><strong>Send promptly:</strong> Invoice immediately after delivering products or services.</li>
<li><strong>Follow up:</strong> Send payment reminders 3 days before due, on due date, and 7 days after.</li>
<li><strong>Accept multiple payment methods:</strong> Bank transfer, mobile money, cash, card. Make it easy to pay.</li>
</ul>

<h3>Managing Expenses with Free Software</h3>
<ul>
<li><strong>Categorize consistently:</strong> Use the same categories every time — rent, utilities, supplies, marketing, transport.</li>
<li><strong>Attach receipts:</strong> Photograph every receipt and attach it to the expense entry.</li>
<li><strong>Review monthly:</strong> At month-end, review all expenses for accuracy and completeness.</li>
<li><strong>Separate business and personal:</strong> Never record personal expenses in your business accounting.</li>
</ul>

<h3>Generating Financial Reports</h3>
<p>Free accounting software generates reports automatically:</p>

<ul>
<li><strong>Profit & Loss Report:</strong> Shows revenue and expenses for a period. Review monthly to track profitability.</li>
<li><strong>Balance Sheet:</strong> Shows assets, liabilities, and equity. Review quarterly to assess financial health.</li>
<li><strong>Cash Flow Report:</strong> Shows cash movements. Review monthly to ensure adequate cash reserves.</li>
<li><strong>Aged Receivables:</strong> Shows outstanding customer invoices by age. Use to follow up on overdue payments.</li>
<li><strong>Aged Payables:</strong> Shows bills you owe by due date. Use to schedule payments.</li>
</ul>

<h3>Tips for Success</h3>
<ul>
<li><strong>Record transactions regularly:</strong> Daily or weekly. Do not let transactions pile up.</li>
<li><strong>Reconcile monthly:</strong> Compare your software records against bank statements.</li>
<li><strong>Back up your data:</strong> Export your data regularly. Cloud-based tools handle this automatically.</li>
<li><strong>Learn the basics:</strong> Spend a few hours learning your chosen software's features. Most offer free tutorials.</li>
<li><strong>Consult a professional:</strong> For tax planning and complex transactions, consult an accountant even if you handle day-to-day bookkeeping yourself.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Free accounting software (Wave, GnuCash, Zoho Books) provides professional-grade financial management.</li>
<li>Wave is the best free option — unlimited transactions, automatic reports, receipt scanning.</li>
<li>Professional invoicing gets you paid faster — include all essentials and send promptly.</li>
<li>Record transactions regularly, categorize consistently, and attach receipts to every expense.</li>
<li>Generate and review financial reports monthly — P&L, balance sheet, cash flow.</li>
</ul>
`;

const LESSON_ACT_5_CONTENT = `
<h2>Tax Basics for Small Business</h2>

<h3>Why Tax Compliance Matters</h3>
<p>Taxes are a reality of doing business. Understanding your tax obligations helps you plan for tax payments, avoid penalties and legal issues, take advantage of legitimate deductions, and make informed business decisions. Tax evasion is illegal and can result in fines, penalties, and even imprisonment. Tax avoidance — using legal methods to minimize your tax burden — is smart business.</p>

<h3>Types of Taxes for African Businesses</h3>
<ul>
<li><strong>Income Tax:</strong> Tax on business profits. Rates vary by country and business structure. Sole proprietors pay personal income tax on business profits. Companies pay corporate income tax.</li>
<li><strong>Value Added Tax (VAT):</strong> Tax on goods and services collected from customers and remitted to the government. If your annual revenue exceeds the VAT threshold (varies by country), you must register for VAT and charge it on your sales.</li>
<li><strong>Withholding Tax:</strong> Tax deducted at source from payments made to suppliers, contractors, or employees. You may need to withhold tax when making certain payments.</li>
<li><strong>Payroll Tax:</strong> Tax on employee salaries, including income tax deductions and social security contributions.</li>
<li><strong>Import Duties:</strong> Tax on goods imported into a country. Relevant if you import products for sale.</li>
</ul>

<h3>Understanding VAT</h3>
<p>VAT is a consumption tax collected at each stage of the supply chain:</p>

<ul>
<li><strong>How it works:</strong> You charge VAT on your sales (output VAT). You pay VAT on your purchases (input VAT). The difference is remitted to the government.</li>
<li><strong>VAT registration:</strong> Required when your annual revenue exceeds the threshold (e.g., NGN 25 million in Nigeria, KES 5 million in Kenya).</li>
<li><strong>VAT returns:</strong> File periodic returns (monthly or quarterly) showing output VAT, input VAT, and the amount due.</li>
<li><strong>Exemptions:</strong> Some goods and services are VAT-exempt or zero-rated. Understand what applies to your business.</li>
</ul>

<h3>Tax Deductions and Allowances</h3>
<p>Tax deductions reduce your taxable income, lowering your tax bill:</p>

<ul>
<li><strong>Business expenses:</strong> Rent, utilities, salaries, marketing, office supplies, professional services — all deductible if they are business-related.</li>
<li><strong>Depreciation:</strong> The cost of long-term assets (equipment, vehicles, furniture) is deducted over their useful life.</li>
<li><strong>Interest expense:</strong> Interest on business loans is deductible.</li>
<li><strong>Professional development:</strong> Training, courses, and certifications related to your business.</li>
<li><strong>Insurance:</strong> Business insurance premiums are deductible.</li>
<li><strong>Home office:</strong> If you work from home, a portion of your rent, utilities, and internet may be deductible (rules vary by country).</li>
</ul>

<h3>Tax Planning Strategies</h3>
<ul>
<li><strong>Keep accurate records:</strong> Proper bookkeeping is the foundation of tax planning. You cannot claim deductions without documentation.</li>
<li><strong>Separate business and personal:</strong> Dedicated business accounts make tracking deductible expenses easier.</li>
<li><strong>Time purchases strategically:</strong> Buy equipment before year-end to claim depreciation deductions in the current tax year.</li>
<li><strong>Maximize legitimate deductions:</strong> Do not miss deductible expenses. Every legitimate deduction reduces your tax bill.</li>
<li><strong>Plan for tax payments:</strong> Set aside a percentage of revenue (15-25%) in a separate account for tax payments.</li>
<li><strong>Meet filing deadlines:</strong> Late filing penalties are expensive. Set calendar reminders for all tax deadlines.</li>
</ul>

<h3>Working with Tax Professionals</h3>
<ul>
<li><strong>When to hire:</strong> When your business grows beyond simple sole proprietorship, when you face complex tax situations, or when you want to optimize your tax position.</li>
<li><strong>What they do:</strong> Prepare tax returns, provide tax planning advice, represent you in tax audits, ensure compliance with changing tax laws.</li>
<li><strong>How to find them:</strong> Ask for referrals from other business owners, check professional accounting bodies, verify credentials and experience.</li>
<li><strong>Cost:</strong> Varies by complexity. For simple returns, costs are modest. For complex tax planning, invest in quality advice — it usually saves more than it costs.</li>
</ul>

<h3>Common Tax Mistakes</h3>
<ul>
<li><strong>Not registering for VAT:</strong> When you exceed the threshold, register promptly. Late registration results in penalties and backdated VAT liability.</li>
<li><strong>Missing filing deadlines:</strong> Late filing penalties compound quickly. Set reminders and file on time.</li>
<li><strong>Not keeping records:</strong> Without documentation, you cannot prove expenses in a tax audit.</li>
<li><strong>Claiming personal expenses as business:</strong> Tax authorities scrutinize mixed-use expenses. Only claim legitimate business portions.</li>
<li><strong>Ignoring tax notices:</strong> Respond to all tax authority communications promptly. Ignoring them makes problems worse.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Tax compliance is a legal requirement — understand your obligations and meet them.</li>
<li>Types of taxes: income tax, VAT, withholding tax, payroll tax, import duties.</li>
<li>VAT is collected from customers and remitted to government — register when you exceed the threshold.</li>
<li>Tax deductions reduce your taxable income — keep records to claim all legitimate expenses.</li>
<li>Plan for taxes by setting aside 15-25% of revenue in a separate account.</li>
<li>Work with tax professionals for complex situations — the investment usually pays for itself.</li>
</ul>
`;

const LESSON_ACT_6_CONTENT = `
<h2>Cash Flow Management</h2>

<h3>Why Cash Is King</h3>
<p>A business can be profitable on paper and still fail if it runs out of cash. Cash flow — the movement of money in and out of your business — is the lifeblood of any enterprise. Profitable businesses fail every day because customers do not pay on time, expenses arrive unexpectedly, or too much money is tied up in inventory. Managing cash flow is the single most important financial skill for any business owner.</p>

<p>In African markets, cash flow management is particularly critical because payment cycles can be long, informal credit is common, and access to emergency financing is limited. Businesses that master cash flow survive and thrive; those that do not, fail.</p>

<h3>Understanding Cash Flow</h3>
<ul>
<li><strong>Positive cash flow:</strong> More money coming in than going out. You have surplus cash to invest, save, or distribute.</li>
<li><strong>Negative cash flow:</strong> More money going out than coming in. You are losing cash and must find ways to reverse the trend.</li>
<li><strong>Cash flow timing:</strong> It is not just about how much — it is about when. Money due in 60 days does not pay bills due today.</li>
</ul>

<h3>Cash Flow Forecasting</h3>
<p>A cash flow forecast predicts future cash positions:</p>

<ol>
<li><strong>List opening cash balance:</strong> How much cash do you have right now?</li>
<li><strong>Project cash inflows:</strong> When will customers pay? When will you receive other income? Be conservative — assume late payments.</li>
<li><strong>Project cash outflows:</strong> When are bills due? When must you pay suppliers, salaries, rent, taxes?</li>
<li><strong>Calculate net cash flow:</strong> Inflows minus outflows for each period (week or month).</li>
<li><strong>Calculate closing balance:</strong> Opening balance plus net cash flow equals closing balance.</li>
<li><strong>Identify shortfalls:</strong> If any period shows a negative closing balance, you have a cash flow problem to solve.</li>
</ol>

<h3>Improving Cash Inflows</h3>
<ul>
<li><strong>Invoice promptly:</strong> Send invoices immediately after delivering products or services.</li>
<li><strong>Offer early payment discounts:</strong> "2% discount if paid within 10 days" encourages faster payment.</li>
<li><strong>Require deposits:</strong> For large orders, require 30-50% deposit upfront.</li>
<li><strong>Chase overdue payments:</strong> Follow up systematically. Do not let overdue invoices age without action.</li>
<li><strong>Diversify revenue:</strong> Multiple income streams reduce dependency on any single customer or payment.</li>
<li><strong>Pre-sell:</strong> Sell products before they are produced or purchased. This generates cash before you spend it.</li>
</ul>

<h3>Managing Cash Outflows</h3>
<ul>
<li><strong>Delay payments strategically:</strong> Pay suppliers on the due date, not before (unless you receive early payment discounts).</li>
<li><strong>Negotiate payment terms:</strong> Ask suppliers for longer payment terms — Net 30, Net 60, or Net 90.</li>
<li><strong>Control inventory:</strong> Too much inventory ties up cash. Use just-in-time ordering where possible.</li>
<li><strong>Reduce unnecessary expenses:</strong> Regularly review all expenses. Cut anything that does not directly contribute to revenue or essential operations.</li>
<li><strong>Lease instead of buy:</strong> For equipment, leasing preserves cash compared to outright purchase.</li>
<li><strong>Build emergency reserves:</strong> Set aside 3-6 months of operating expenses in a separate account.</li>
</ul>

<h3>Managing Seasonal Cash Flow</h3>
<p>Many African businesses face seasonal demand patterns:</p>

<ul>
<li><strong>Peak season preparation:</strong> During high-revenue periods, save surplus cash to cover slow periods.</li>
<li><strong>Off-season cost reduction:</strong> Reduce variable costs (temporary staff, marketing spend) during slow periods.</li>
<li><strong>Diversify offerings:</strong> Add products or services that sell during your slow season.</li>
<li><strong>Line of credit:</strong> Establish a business line of credit before you need it. Banks are more willing to lend when you do not urgently need money.</li>
</ul>

<h3>Cash Flow Tools</h3>
<ul>
<li><strong>Spreadsheet forecasting:</strong> Google Sheets or Excel templates for simple cash flow projections.</li>
<li><strong>Accounting software:</strong> Wave, QuickBooks, and Xero include cash flow reporting features.</li>
<li><strong>Cash flow apps:</strong> Float, Pulse, and Cashflow Frog integrate with accounting software for real-time forecasting.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cash flow is the lifeblood of business — profitable businesses fail without adequate cash.</li>
<li>Forecast cash flow regularly — project inflows, outflows, and identify shortfalls in advance.</li>
<li>Improve inflows: invoice promptly, offer discounts, require deposits, chase overdue payments.</li>
<li>Manage outflows: delay payments strategically, negotiate terms, control inventory, build reserves.</li>
<li>Plan for seasonal fluctuations — save during peak periods, reduce costs during slow periods.</li>
<li>Maintain 3-6 months of operating expenses as emergency cash reserves.</li>
</ul>
`;

const LESSON_ACT_7_CONTENT = `
<h2>Invoicing &amp; Receivables</h2>

<h3>Getting Paid: The Lifeblood of Your Business</h3>
<p>You can have the best product, the best team, and the best marketing — but if you do not get paid, your business will not survive. Invoicing and accounts receivable management are critical skills for every business owner. In African markets where informal credit is common and payment delays are frequent, mastering invoicing and receivables is particularly important.</p>

<h3>Creating Professional Invoices</h3>
<p>A professional invoice gets paid faster and looks more credible:</p>

<p><strong>Essential elements:</strong></p>
<ul>
<li><strong>Your business information:</strong> Business name, address, phone, email, logo, tax identification number.</li>
<li><strong>Customer information:</strong> Customer name, business name, address, email.</li>
<li><strong>Invoice details:</strong> Invoice number (sequential), invoice date, payment due date.</li>
<li><strong>Itemized list:</strong> Each product or service with description, quantity, unit price, and line total.</li>
<li><strong>Subtotal and taxes:</strong> Total before tax, applicable taxes (VAT, sales tax), and grand total.</li>
<li><strong>Payment terms:</strong> Net 15, Net 30, due on receipt, or specific date.</li>
<li><strong>Payment methods:</strong> Bank transfer details, mobile money number, check, or online payment link.</li>
<li><strong>Notes:</strong> Thank you message, late payment terms, or special instructions.</li>
</ul>

<h3>Invoicing Best Practices</h3>
<ul>
<li><strong>Invoice immediately:</strong> Send the invoice the same day you deliver the product or service.</li>
<li><strong>Use sequential numbering:</strong> Invoice numbers should be sequential (INV-001, INV-002) for tracking and legal purposes.</li>
<li><strong>Be specific:</strong> Detailed descriptions prevent disputes. "Website design — Homepage, About page, Contact page" is better than "Website work."</li>
<li><strong>Include payment methods:</strong> Make it easy to pay. Include bank details, mobile money numbers, and online payment options.</li>
<li><strong>Send reminders:</strong> Automated reminders at 7 days before due, on due date, and 7 days overdue significantly reduce late payments.</li>
</ul>

<h3>Accounts Receivable Management</h3>
<p>Accounts receivable (AR) is the money customers owe you. Managing AR effectively accelerates cash flow:</p>

<ul>
<li><strong>AR aging report:</strong> Categorize outstanding invoices by age: current, 1-30 days overdue, 31-60 days, 61-90 days, 90+ days. The older the invoice, the less likely it will be collected.</li>
<li><strong>Collection priority:</strong> Focus collection efforts on the oldest and largest invoices first.</li>
<li><strong>Collection communication:</strong> Escalate gradually — friendly reminder, firm request, formal demand, final notice, collection agency or legal action.</li>
<li><strong>Customer credit policies:</strong> For regular customers, establish credit limits and payment terms. Review creditworthiness before extending credit.</li>
</ul>

<h3>Handling Late Payments</h3>
<ol>
<li><strong>7 days before due:</strong> Friendly reminder email or message.</li>
<li><strong>On due date:</strong> "This is a reminder that invoice [number] was due today."</li>
<li><strong>7 days overdue:</strong> Firm message: "Your payment is now 7 days overdue. Please arrange payment immediately."</li>
<li><strong>14 days overdue:</strong> Phone call. Understand the reason for delay and agree on a specific payment date.</li>
<li><strong>30 days overdue:</strong> Formal demand letter. Mention late payment fees if applicable.</li>
<li><strong>60+ days overdue:</strong> Consider collection agency, legal action, or write-off depending on amount and relationship.</li>
</ol>

<h3>Dispute Resolution</h3>
<ul>
<li><strong>Listen to the customer's concern:</strong> Understand why they dispute the invoice.</li>
<li><strong>Review documentation:</strong> Check contracts, delivery confirmations, and communication records.</li>
<li><strong>Offer solutions:</strong> Partial payment, payment plan, discount for immediate payment, or correction of legitimate errors.</li>
<li><strong>Document everything:</strong> Keep records of all communications about disputed invoices.</li>
</ul>

<h3>Late Payment Fees and Penalties</h3>
<ul>
<li><strong>Include late fee terms:</strong> State in your invoice and contracts that late payments incur fees (e.g., 1.5% per month).</li>
<li><strong>Apply consistently:</strong> Apply late fees to all late payments, not just some. Consistency maintains fairness.</li>
<li><strong>Know local regulations:</strong> Some jurisdictions limit the late fees you can charge. Check local laws.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Professional invoices get paid faster — include all essential elements and send immediately.</li>
<li>Use sequential invoice numbering for tracking and legal compliance.</li>
<li>Manage accounts receivable with aging reports and systematic collection efforts.</li>
<li>Escalate collection communication gradually — reminder, firm request, formal demand.</li>
<li>Include late payment terms in contracts and apply them consistently.</li>
<li>Make it easy to pay — offer multiple payment methods including mobile money.</li>
</ul>
`;

const LESSON_ACT_8_CONTENT = `
<h2>Financial Analysis for Decision Making</h2>

<h3>From Data to Decisions</h3>
<p>Financial analysis transforms raw financial data into insights that drive business decisions. It answers critical questions: Is my business profitable? Can I afford to hire? Should I invest in new equipment? Am I pricing my products correctly? Where should I cut costs? For African business owners, financial analysis provides the evidence-based foundation for decisions that determine survival and growth.</p>

<h3>Profitability Analysis</h3>
<p>Understanding where your profit comes from:</p>

<ul>
<li><strong>Gross profit margin by product:</strong> Calculate gross profit for each product or service. Which products have the highest margins? Focus your sales efforts there.</li>
<li><strong>Customer profitability:</strong> Some customers generate high revenue but consume disproportionate resources (excessive support, late payments, returns). Calculate profit per customer, not just revenue.</li>
<li><strong>Break-even analysis:</strong> How many units must you sell to cover all costs? Break-even point = Fixed Costs / (Price per Unit - Variable Cost per Unit). Below this volume, you lose money. Above it, you profit.</li>
<li><strong>Contribution margin:</strong> Price per unit minus variable cost per unit. This is the amount each sale contributes to covering fixed costs and generating profit.</li>
</ul>

<h3>Liquidity Analysis</h3>
<p>Can you meet your short-term obligations?</p>

<ul>
<li><strong>Current ratio:</strong> Current Assets / Current Liabilities. Above 1.0 means you can cover short-term debts. Above 1.5 is comfortable.</li>
<li><strong>Quick ratio:</strong> (Current Assets - Inventory) / Current Liabilities. A stricter test — excludes inventory which may not convert to cash quickly.</li>
<li><strong>Cash ratio:</strong> Cash / Current Liabilities. The most conservative test — can you pay all short-term debts with cash on hand?</li>
</ul>

<h3>Efficiency Analysis</h3>
<p>How well do you use your resources?</p>

<ul>
<li><strong>Inventory turnover:</strong> Cost of Goods Sold / Average Inventory. How quickly do you sell through inventory? Higher turnover means less cash tied up in stock.</li>
<li><strong>Days sales outstanding (DSO):</strong> (Accounts Receivable / Revenue) x Days. How many days on average does it take to collect payment? Lower is better.</li>
<li><strong>Days payable outstanding (DPO):</strong> (Accounts Payable / COGS) x Days. How many days do you take to pay suppliers? Higher means you hold cash longer.</li>
</ul>

<h3>Ratio Analysis for Decision Making</h3>
<p><strong>Pricing decisions:</strong></p>
<ul>
<li>Calculate your gross profit margin. If it is below industry averages, your prices may be too low or your costs too high.</li>
<li>Compare your margins to competitors. Higher margins may indicate pricing power or premium positioning.</li>
</ul>

<p><strong>Hiring decisions:</strong></p>
<ul>
<li>Calculate revenue per employee. If adding an employee increases revenue by more than their cost, the hire is justified.</li>
<li>Project cash flow to ensure you can sustain the salary for at least 12 months.</li>
</ul>

<p><strong>Investment decisions:</strong></p>
<ul>
<li>Calculate return on investment (ROI) for potential purchases. ROI = (Gain from Investment - Cost of Investment) / Cost of Investment.</li>
<li>Compare ROI to your cost of capital. If ROI exceeds the cost of borrowing, the investment is worthwhile.</li>
</ul>

<h3>Benchmarking Against Industry Standards</h3>
<p>Compare your financial metrics to industry averages:</p>

<ul>
<li><strong>Industry associations:</strong> Many industry bodies publish average financial ratios for their sector.</li>
<li><strong>Government statistics:</strong> National statistics bureaus often publish industry financial data.</li>
<li><strong>Online resources:</strong> Websites like BizStats, BottomLine, and industry-specific publications provide benchmark data.</li>
<li><strong>Competitor analysis:</strong> If competitor financial data is available (public companies), compare your metrics.</li>
</ul>

<h3>Creating Financial Dashboards</h3>
<p>A financial dashboard provides at-a-glance visibility into key metrics:</p>

<ul>
<li><strong>Revenue trend:</strong> Monthly revenue over the last 12 months. Is it growing, stable, or declining?</li>
<li><strong>Cash position:</strong> Current cash balance and projected cash flow for the next 3 months.</li>
<li><strong>Profit margins:</strong> Gross and net profit margins. Are they improving or deteriorating?</li>
<li><strong>AR aging:</strong> Outstanding customer invoices by age. What percentage is overdue?</li>
<li><strong>Top customers:</strong> Who are your most valuable customers? Are you too dependent on any single customer?</li>
</ul>

<p><strong>Tools:</strong> Google Sheets with charts, Notion with linked databases, or dedicated dashboard tools like Klipfolio (free tier).</p>

<h3>Key Takeaways</h3>
<ul>
<li>Financial analysis transforms data into actionable business decisions.</li>
<li>Profitability analysis (gross margin, break-even, contribution margin) guides pricing and product decisions.</li>
<li>Liquidity analysis (current ratio, quick ratio) ensures you can meet short-term obligations.</li>
<li>Efficiency analysis (inventory turnover, DSO, DPO) optimizes resource utilization.</li>
<li>Benchmark against industry standards to understand relative performance.</li>
<li>Create financial dashboards for at-a-glance visibility into key metrics.</li>
</ul>
`;

const LESSON_NEG_1_CONTENT = `
<h2>Negotiation Fundamentals</h2>

<h3>Why Negotiation Is an Essential Life Skill</h3>
<p>Negotiation is the process of reaching agreement between parties with different interests. You negotiate every day — with employers about salary, with suppliers about prices, with colleagues about responsibilities, with family members about decisions, and with vendors at the market. Every transaction, every relationship, every career advancement involves some form of negotiation. For African youth, mastering negotiation is particularly important because informal economies, relationship-based business cultures, and limited resources make negotiation skills critical for success.</p>

<p>Research shows that effective negotiators earn higher salaries, secure better business deals, resolve conflicts more efficiently, and build stronger relationships. The good news is that negotiation is a learnable skill — not an innate talent. With practice and understanding of negotiation principles, anyone can become an effective negotiator.</p>

<h3>The Two Types of Negotiation</h3>
<ul>
<li><strong>Distributive negotiation (win-lose):</strong> Dividing a fixed resource. If I get more, you get less. Example: haggling over the price of a used item. This is the most common form of everyday negotiation but can damage relationships if handled aggressively.</li>
<li><strong>Integrative negotiation (win-win):</strong> Creating value so both parties can benefit. Example: negotiating a business partnership where both parties gain more than they would alone. This approach builds long-term relationships and is more sustainable.</li>
</ul>

<h3>The Negotiation Process</h3>
<ol>
<li><strong>Preparation:</strong> Research the other party, define your goals, identify your walk-away point, and plan your strategy. This is the most important phase — well-prepared negotiators consistently outperform unprepared ones.</li>
<li><strong>Opening:</strong> Set the tone, establish rapport, and present your initial position. Your opening sets the anchor for the negotiation.</li>
<li><strong>Information exchange:</strong> Share and gather information. Ask questions to understand the other party's needs, constraints, and interests.</li>
<li><strong>Bargaining:</strong> Make concessions, propose solutions, and move toward agreement. This is where most negotiation skill is demonstrated.</li>
<li><strong>Agreement:</strong> Finalize the terms and document the agreement. Ensure both parties understand and accept the terms.</li>
<li><strong>Follow-up:</strong> Implement the agreement and maintain the relationship. A good agreement is worthless if not implemented.</li>
</ol>

<h3>Key Negotiation Concepts</h3>
<ul>
<li><strong>BATNA (Best Alternative To a Negotiated Agreement):</strong> What you will do if the negotiation fails. Your BATNA is your source of power — the stronger your alternative, the stronger your negotiating position.</li>
<li><strong>Reservation point (walk-away point):</strong> The worst deal you are willing to accept. Never negotiate without knowing your walk-away point.</li>
<li><strong>Target point:</strong> Your ideal outcome. This is what you are aiming for.</li>
<li><strong>Anchoring:</strong> The first number put on the table influences the negotiation. If you make the first offer, you anchor the discussion around your target.</li>
<li><strong>Zone of Possible Agreement (ZOPA):</strong> The range between both parties' reservation points. If there is overlap, agreement is possible.</li>
</ul>

<h3>Principles of Effective Negotiation</h3>
<ul>
<li><strong>Separate people from the problem:</strong> Attack the issue, not the person. Maintain respect even when disagreeing.</li>
<li><strong>Focus on interests, not positions:</strong> A position is what someone says they want. An interest is why they want it. Understanding interests opens creative solutions.</li>
<li><strong>Generate options for mutual gain:</strong> Brainstorm multiple possibilities before committing to one. Creative options can expand the pie for both parties.</li>
<li><strong>Use objective criteria:</strong> Base agreements on fair standards — market value, precedent, expert opinion — rather than willpower.</li>
</ul>

<h3>Negotiation Styles</h3>
<ul>
<li><strong>Competitive:</strong> Pursue your own interests at the other party's expense. Effective when quick decisions are needed or when the relationship does not matter.</li>
<li><strong>Collaborative:</strong> Work with the other party to find solutions that fully satisfy both. Best for important relationships and complex issues.</li>
<li><strong>Compromising:</strong> Find a middle ground where both parties give up something. Useful when time is limited and both parties have equal power.</li>
<li><strong>Accommodating:</strong> Prioritize the other party's interests over your own. Useful when the issue matters more to them or when building goodwill.</li>
<li><strong>Avoiding:</strong> Postpone or withdraw from the negotiation. Appropriate when the issue is trivial or when emotions are too high.</li>
</ul>

<h3>Common Negotiation Mistakes</h3>
<ul>
<li><strong>Not preparing:</strong> Walking into a negotiation without research and planning is the biggest mistake.</li>
<li><strong>Accepting the first offer:</strong> Always negotiate — the first offer is rarely the best offer.</li>
<li><strong>Revealing your BATNA:</strong> Do not tell the other party your walk-away point unless necessary.</li>
<li><strong>Getting emotional:</strong> Emotions cloud judgment. Stay calm and rational.</li>
<li><strong>Focusing only on price:</strong> There are many dimensions to negotiate — terms, timing, quality, quantity, service, support.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Negotiation is a learnable skill essential for career and business success.</li>
<li>Distributive (win-lose) and integrative (win-win) are the two main approaches.</li>
<li>Preparation is the most important phase — research, define goals, and know your BATNA.</li>
<li>Focus on interests, not positions, and generate creative options for mutual gain.</li>
<li>Stay calm, separate people from problems, and use objective criteria.</li>
<li>Always negotiate — the first offer is rarely the best offer.</li>
</ul>
`;

const LESSON_NEG_2_CONTENT = `
<h2>Preparation &amp; Strategy</h2>

<h3>Preparation Is Everything</h3>
<p>Research consistently shows that preparation is the single strongest predictor of negotiation success. Well-prepared negotiators achieve better outcomes, feel more confident, and handle surprises more effectively. Yet most people spend more time deciding what to wear than preparing for a negotiation that could affect their income, business, or career for years.</p>

<h3>Gathering Information</h3>
<ul>
<li><strong>About the other party:</strong> What are their needs, priorities, and constraints? What is their negotiating style? Who is the decision-maker? What is their timeline?</li>
<li><strong>About the market:</strong> What are comparable deals worth? What are market rates, industry standards, and precedent agreements?</li>
<li><strong>About alternatives:</strong> What other options do you have? What are the other party's alternatives? The party with better alternatives has more power.</li>
<li><strong>About the relationship:</strong> Is this a one-time transaction or an ongoing relationship? How will this negotiation affect future interactions?</li>
</ul>

<h3>Defining Your Goals</h3>
<ol>
<li><strong>Ideal outcome:</strong> What is the best possible result? This is your target point — what you are aiming for.</li>
<li><strong>Acceptable outcome:</strong> What would you be satisfied with? This is your realistic goal.</li>
<li><strong>Walk-away point:</strong> What is the worst deal you are willing to accept? Below this, you walk away. This is your BATNA-informed reservation point.</li>
<li><strong>Non-negotiables:</strong> What terms are absolutely unacceptable? Identify these before the negotiation begins.</li>
</ol>

<h3>Developing Your Strategy</h3>
<ul>
<li><strong>Opening strategy:</strong> Will you make the first offer or let the other party go first? Research suggests making the first offer anchors the negotiation in your favor when you are well-informed about market values.</li>
<li><strong>Concession strategy:</strong> Plan your concessions in advance. Start with small concessions and increase gradually. Each concession should be accompanied by a request for something in return.</li>
<li><strong>Information strategy:</strong> What information will you share? What will you withhold? How will you gather information about the other party?</li>
<li><strong>Relationship strategy:</strong> How will you build rapport? How will you handle conflict or disagreement?</li>
</ul>

<h3>Understanding Your BATNA</h3>
<p>Your BATNA (Best Alternative To a Negotiated Agreement) is your source of power:</p>

<ul>
<li><strong>Identify all alternatives:</strong> What other options do you have? Be creative — list everything, even imperfect alternatives.</li>
<li><strong>Evaluate each alternative:</strong> Which alternative is best? What is its value? What are its limitations?</li>
<li><strong>Improve your BATNA:</strong> Before negotiating, strengthen your alternatives. Apply for other jobs. Get competing quotes. Explore other suppliers.</li>
<li><strong>Know when to walk away:</strong> If the deal is worse than your BATNA, walk away. The willingness to walk away is the ultimate source of negotiating power.</li>
</ul>

<h3>The Power of Anchoring</h3>
<p>Anchoring is the tendency to rely heavily on the first piece of information received:</p>

<ul>
<li><strong>Make the first offer when informed:</strong> If you know the market value, anchoring in your favor puts the other party on the defensive.</li>
<li><strong>Set a high anchor:</strong> Your first offer should be ambitious but reasonable. Too aggressive loses credibility; too modest leaves value on the table.</li>
<li><strong>Counter anchoring:</strong> When the other party anchors, explicitly reject the anchor and present your own frame of reference.</li>
</ul>

<h3>Pre-Negotiation Checklist</h3>
<ul>
<li>Research completed — market values, other party's situation, comparable deals.</li>
<li>Goals defined — ideal, acceptable, walk-away, non-negotiables.</li>
<li>BATNA identified and strengthened.</li>
<li>Strategy planned — opening, concessions, information, relationship.</li>
<li>Materials prepared — documents, data, contracts, supporting evidence.</li>
<li>Mindset set — confident, calm, collaborative, prepared to walk away.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Preparation is the strongest predictor of negotiation success.</li>
<li>Gather information about the other party, market, alternatives, and relationship.</li>
<li>Define ideal outcome, acceptable outcome, walk-away point, and non-negotiables.</li>
<li>Develop a clear strategy for opening, concessions, information, and relationship management.</li>
<li>Your BATNA is your power — strengthen it before negotiating.</li>
<li>Make informed first offers to anchor the negotiation in your favor.</li>
</ul>
`;

const LESSON_NEG_3_CONTENT = `
<h2>Active Listening in Negotiations</h2>

<h3>Listening Is More Powerful Than Talking</h3>
<p>In negotiations, most people focus on what they will say rather than listening to what the other party is saying. This is a critical mistake. The negotiator who listens more typically gains more information, better understands the other party's interests, builds stronger rapport, and discovers creative solutions that satisfy both parties. Studies show that effective negotiators spend 60% of their time listening and only 40% talking.</p>

<h3>Types of Listening</h3>
<ul>
<li><strong>Passive listening:</strong> Hearing the words without fully engaging. The other party talks, you nod, but you are planning your response rather than understanding their message.</li>
<li><strong>Active listening:</strong> Fully concentrating on what is being said, understanding the message, and responding thoughtfully. This is the gold standard for negotiation.</li>
<li><strong>Empathic listening:</strong> Listening not just for content but for emotion. Understanding how the other party feels, not just what they are saying. This builds deep rapport and trust.</li>
</ul>

<h3>Active Listening Techniques</h3>
<ul>
<li><strong>Paraphrasing:</strong> Repeat back what you heard in your own words. "So what you are saying is..." This confirms understanding and shows the other party they are being heard.</li>
<li><strong>Summarizing:</strong> Periodically summarize the conversation so far. "Let me make sure I understand — you need X, Y, and Z. Is that correct?"</li>
<li><strong>Asking open-ended questions:</strong> Questions that cannot be answered with yes or no. "What is most important to you in this deal?" "Can you help me understand why that timeline matters?"</li>
<li><strong>Clarifying:</strong> Ask questions to ensure you understand correctly. "When you say 'fair price,' what range are you thinking of?"</li>
<li><strong>Reflecting emotions:</strong> Acknowledge the other party's feelings. "It sounds like you are frustrated with the current situation." This validates their experience and builds trust.</li>
<li><strong>Silence:</strong> Pausing after the other party speaks. Silence encourages them to share more information and signals that you are thinking carefully about what they said.</li>
</ul>

<h3>What to Listen For</h3>
<ul>
<li><strong>Interests, not positions:</strong> A position is "I want $100." An interest is "I need to cover my costs and make a reasonable profit." Listen for the why behind the what.</li>
<li><strong>Priorities:</strong> What matters most to the other party? What are they willing to compromise on?</li>
<li><strong>Constraints:</strong> What limitations do they face? Budget constraints, time pressure, organizational politics, regulatory requirements?</li>
<li><strong>Emotions:</strong> What are they feeling? Excited, frustrated, anxious, confident? Emotional intelligence is negotiation intelligence.</li>
<li><strong>Hidden information:</strong> What are they not saying? What might they be withholding? What questions do they avoid?</li>
</ul>

<h3>Building Rapport Through Listening</h3>
<ul>
<li><strong>Show genuine interest:</strong> People can tell when you are genuinely interested versus performing active listening. Be authentic.</li>
<li><strong>Remember details:</strong> Reference things the other party mentioned earlier. This shows you were listening and value what they said.</li>
<li><strong>Validate their perspective:</strong> You do not have to agree with everything they say. But acknowledging their viewpoint builds trust. "I can see why you feel that way."</li>
<li><strong>Be patient:</strong> Let them finish their thoughts. Interrupting signals that you value your words more than theirs.</li>
</ul>

<h3>Common Listening Mistakes</h3>
<ul>
<li><strong>Planning your response:</strong> While the other party is talking, you are thinking about what you will say next. This means you miss important information.</li>
<li><strong>Selective hearing:</strong> Hearing only what confirms your existing beliefs or what you want to hear.</li>
<li><strong>Interrupting:</strong> Cutting off the other party signals disrespect and closes off information flow.</li>
<li><strong>Getting defensive:</strong> When you hear something you disagree with, your instinct is to argue. Resist this — listen first, respond later.</li>
<li><strong>Assuming you understand:</strong> Do not assume you know what the other party means. Ask clarifying questions.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Effective negotiators spend 60% of their time listening and 40% talking.</li>
<li>Active listening techniques: paraphrasing, summarizing, asking open-ended questions, reflecting emotions, using silence.</li>
<li>Listen for interests (why), priorities (what matters most), constraints (limitations), and emotions.</li>
<li>Building rapport through genuine listening is more powerful than clever arguments.</li>
<li>Avoid planning your response while the other party is talking — focus completely on understanding.</li>
<li>Silence is a powerful tool — it encourages the other party to share more information.</li>
</ul>
`;

const LESSON_NEG_4_CONTENT = `
<h2>Win-Win Approaches</h2>

<h3>The Power of Collaborative Negotiation</h3>
<p>Win-win negotiation, also known as integrative or principled negotiation, focuses on finding solutions that satisfy both parties' interests. Unlike competitive negotiation where one party wins at the other's expense, win-win approaches expand the possibilities so both parties can benefit. This approach builds stronger relationships, creates more value, and produces agreements that are more likely to be implemented and honored.</p>

<p>For African business contexts, win-win approaches are particularly important because business relationships are often long-term and community-based. A deal that leaves one party feeling exploited may generate short-term gains but destroys long-term business opportunities and reputation.</p>

<h3>Interest-Based Negotiation</h3>
<p>The foundation of win-win negotiation is understanding interests, not positions:</p>

<ul>
<li><strong>Position:</strong> What someone says they want. "I need $500 for this product."</li>
<li><strong>Interest:</strong> Why they want it. "I need to cover my production costs ($300) and make enough profit to reinvest in my business."</li>
<li><strong>Underlying interest:</strong> The deeper motivation. "I need financial security and the ability to grow my business."</li>
</ul>

<p>When you understand interests, you can find creative solutions that satisfy both parties. In the example above, if you cannot pay $500, you might offer $400 plus a commitment to buy more products in the future, or $350 plus a referral to other potential customers.</p>

<h3>Expanding the Pie</h3>
<p>Before dividing value, create more value:</p>

<ul>
<li><strong>Identify different priorities:</strong> If you value different things, there is room for trade. You value quick delivery; they value high volume. You can get quick delivery by committing to higher volume.</li>
<li><strong>Trade across issues:</strong> Concede on issues that matter less to you but more to them. Get concessions on issues that matter more to you.</li>
<li><strong>Link issues:</strong> Combine issues to create packages that are more valuable together than separately.</li>
<li><strong>Create new options:</strong> Brainstorm solutions neither party has considered. Ask "What else could we do?" and "How might we...?"</li>
</ul>

<h3>The Seven Elements of Principled Negotiation</h3>
<ol>
<li><strong>Interests:</strong> Understand both parties' underlying interests.</li>
<li><strong>Options:</strong> Generate multiple creative possibilities before choosing one.</li>
<li><strong>Alternatives (BATNA):</strong> Know your walk-away option and strengthen it.</li>
<li><strong>Legitimacy:</strong> Use objective standards and fair criteria to evaluate proposals.</li>
<li><strong>Commitment:</strong> Ensure the agreement is specific, realistic, and implementable.</li>
<li><strong>Communication:</strong> Listen actively, speak clearly, and address misunderstandings promptly.</li>
<li><strong>Relationship:</strong> Build and maintain a positive working relationship throughout the negotiation.</li>
</ol>

<h3>Creative Problem-Solving Techniques</h3>
<ul>
<li><strong>Brainstorming:</strong> Generate as many options as possible without judging them. Quantity leads to quality.</li>
<li><strong>Reframing:</strong> Change how you look at the problem. "We cannot afford this" becomes "How can we make this affordable?"</li>
<li><strong>Third-party solutions:</strong> Involve a neutral third party to help generate options or evaluate proposals.</li>
<li><strong>Contingent agreements:</strong> "If X happens, we do Y. If Z happens, we do W." This resolves disagreements about the future by creating conditional agreements.</li>
<li><strong>Post-settlement settlements:</strong> After reaching agreement, ask "Is there anything we could have done better?" This can unlock additional value both parties missed.</li>
</ul>

<h3>Building Long-Term Relationships</h3>
<ul>
<li><strong>Invest in the relationship:</strong> Time spent building rapport and understanding is not wasted — it pays dividends in future negotiations.</li>
<li><strong>Be transparent:</strong> Share relevant information openly. Transparency builds trust and enables creative problem-solving.</li>
<li><strong>Honor your commitments:</strong> Do what you say you will do. Reliability is the foundation of trust.</li>
<li><strong>Address problems early:</strong> If issues arise with the agreement, address them promptly rather than letting resentment build.</li>
</ul>

<h3>When Win-Win Is Not Possible</h3>
<p>Not every negotiation can be win-win:</p>

<ul>
<li><strong>Zero-sum situations:</strong> Some resources genuinely cannot be expanded — land, specific items, fixed budgets.</li>
<li><strong>Uncooperative parties:</strong> If the other party insists on competitive tactics, you may need to protect your interests more assertively.</li>
<li><strong>Power imbalances:</strong> When one party has significantly more power, they may not be motivated to find win-win solutions.</li>
</ul>

<p>In these cases, focus on protecting your BATNA, getting the best deal possible, and maintaining your integrity.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Win-win negotiation focuses on interests, not positions, and expands possibilities for both parties.</li>
<li>Understand why the other party wants what they want — interests are more important than positions.</li>
<li>Before dividing value, create more value by identifying different priorities and trading across issues.</li>
<li>Use brainstorming, reframing, and contingent agreements to generate creative solutions.</li>
<li>Invest in long-term relationships — they pay dividends in future negotiations.</li>
<li>When win-win is not possible, protect your interests while maintaining integrity.</li>
</ul>
`;

const LESSON_NEG_5_CONTENT = `
<h2>Handling Difficult Negotiations</h2>

<h3>When Negotiations Get Tough</h3>
<p>Not all negotiations go smoothly. Some involve aggressive tactics, emotional reactions, power imbalances, or genuinely difficult people. Learning to handle these situations is essential for maintaining your composure, protecting your interests, and achieving acceptable outcomes even under pressure.</p>

<h3>Common Difficult Tactics</h3>
<ul>
<li><strong>Good cop/bad cop:</strong> One person is aggressive; the other is reasonable. The reasonable person seems like an ally, making their proposals seem more attractive. Recognize this tactic and negotiate based on substance, not personalities.</li>
<li><strong>Lowball/highball:</strong> An extreme opening offer designed to shock or anchor. Do not react emotionally — counter with your own well-researched position.</li>
<li><strong>Silence:</strong> Extended silence creates pressure to fill the void, often leading to concessions. Resist the urge to talk — use silence strategically yourself.</li>
<li><strong>Deadlines:</strong> "This offer expires at midnight" creates urgency. Ask yourself: is the deadline real or manufactured? If real, evaluate whether you can meet your goals before the deadline.</li>
<li><strong>Take it or leave it:</strong> An ultimatum designed to force a quick decision. Ask for time to consider, or counter with your own position.</li>
<li><strong>Personal attacks:</strong> Attacks on your competence, character, or position. Do not respond in kind — redirect to the issues. "I understand your frustration. Let us focus on finding a solution."</li>
</ul>

<h3>Managing Emotions</h3>
<ul>
<li><strong>Recognize emotional triggers:</strong> Know what makes you angry, defensive, or anxious. Awareness helps you manage reactions.</li>
<li><strong>Take a break:</strong> When emotions run high, ask for a recess. "I need 15 minutes to think about this."</li>
<li><strong>Reframe insults:</strong> If the other party attacks you personally, reframe it as a reflection of their frustration, not your worth.</li>
<li><strong>Stay curious:</strong> When you feel defensive, ask questions instead of arguing. "Can you help me understand why you feel that way?"</li>
<li><strong>Breathe:</strong> Deep breathing activates your parasympathetic nervous system, reducing stress and improving thinking.</li>
</ul>

<h3>Dealing with Power Imbalances</h3>
<ul>
<li><strong>Strengthen your BATNA:</strong> The best way to counter power imbalances is to improve your alternatives.</li>
<li><strong>Build coalitions:</strong> Partner with others who have complementary interests. Collective bargaining is more powerful than individual negotiation.</li>
<li><strong>Use objective criteria:</strong> Market data, expert opinions, and industry standards can counterbalance raw power.</li>
<li><strong>Focus on what you control:</strong> You cannot control the other party's behavior, but you can control your preparation, strategy, and responses.</li>
<li><strong>Walk away:</strong> Sometimes the best response to a power imbalance is to walk away and pursue your BATNA.</li>
</ul>

<h3>Negotiating in Good Faith</h3>
<ul>
<li><strong>Be honest:</strong> Do not misrepresent facts or your position. Deception destroys trust and damages long-term relationships.</li>
<li><strong>Be transparent:</strong> Share relevant information openly. Transparency enables creative problem-solving.</li>
<li><strong>Be fair:</strong> Use objective criteria to evaluate proposals. Fairness builds trust and makes agreements more durable.</li>
<li><strong>Be respectful:</strong> Treat the other party with dignity, even when you disagree. Respectful disagreement maintains the relationship.</li>
</ul>

<h3>When to Walk Away</h3>
<p>Walking away is the most powerful negotiation tool:</p>

<ul>
<li><strong>The deal is worse than your BATNA:</strong> If your alternative is better, accept it.</li>
<li><strong>Non-negotiables are violated:</strong> If the deal crosses your red lines, walk away.</li>
<li><strong>The relationship is toxic:</strong> Some negotiation partners are not worth doing business with.</li>
<li><strong>The other party acts in bad faith:</strong> Deception, broken promises, or manipulation are red flags.</li>
<li><strong>Your instincts say no:</strong> If something feels wrong, honor your intuition.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Recognize common difficult tactics (lowball, ultimatums, personal attacks) and respond strategically.</li>
<li>Manage emotions through breaks, deep breathing, curiosity, and reframing.</li>
<li>Counter power imbalances by strengthening your BATNA, building coalitions, and using objective criteria.</li>
<li>Negotiate in good faith — honesty, transparency, fairness, and respect build trust.</li>
<li>Walking away is the ultimate source of power — know your walk-away point and honor it.</li>
</ul>
`;

const LESSON_NEG_6_CONTENT = `
<h2>Conflict Resolution in the Workplace</h2>

<h3>Conflict Is Inevitable — How You Handle It Matters</h3>
<p>Conflict in the workplace is natural and inevitable. People have different perspectives, priorities, communication styles, and work habits. When these differences clash, conflict arises. The goal is not to eliminate conflict but to manage it constructively. Well-managed conflict leads to better decisions, stronger relationships, and more innovative solutions. Poorly managed conflict destroys morale, reduces productivity, and drives talented people away.</p>

<h3>Types of Workplace Conflict</h3>
<ul>
<li><strong>Task conflict:</strong> Disagreements about what needs to be done, how to do it, or who should do it. This can be healthy — diverse perspectives on tasks lead to better solutions.</li>
<li><strong>Relationship conflict:</strong> Personal friction between individuals. Based on personality clashes, communication styles, or personal values. This is destructive and must be addressed.</li>
<li><strong>Process conflict:</strong> Disagreements about how work is organized, delegated, or managed. Often stems from unclear roles or responsibilities.</li>
<li><strong>Status conflict:</strong> Disputes about relative standing, recognition, or authority within the team.</li>
</ul>

<h3>The Thomas-Kilmann Conflict Model</h3>
<p>Five approaches to conflict, each appropriate for different situations:</p>

<ul>
<li><strong>Competing:</strong> Assertive and uncooperative. Pursuing your own concerns at the other party's expense. Use when quick action is needed, on important issues where unpopular courses must be implemented, or to protect against exploitation.</li>
<li><strong>Collaborating:</strong> Assertive and cooperative. Working with the other party to find a solution that fully satisfies both. Use when both concerns are too important to compromise, when you want to learn from the other party, or to merge perspectives.</li>
<li><strong>Compromising:</strong> Moderate assertiveness and cooperativeness. Finding a middle ground. Use when goals are important but not worth the effort of collaboration, when opponents with equal power are committed to mutually exclusive goals, or to achieve temporary settlements.</li>
<li><strong>Avoiding:</strong> Unassertive and uncooperative. Not addressing the conflict. Use when the issue is trivial, when you have no chance of winning, when potential damage outweighs benefits, or to let people cool down.</li>
<li><strong>Accommodating:</strong> Unassertive and cooperative. Neglecting your own concerns to satisfy the other party. Use when you realize you are wrong, when the issue matters more to the other party, or to build social credit for future issues.</li>
</ul>

<h3>Steps for Resolving Conflict</h3>
<ol>
<li><strong>Address it early:</strong> Small conflicts become big problems when ignored. Address issues before they escalate.</li>
<li><strong>Meet privately:</strong> Discuss conflicts one-on-one, not in front of others. Public confrontations increase defensiveness.</li>
<li><strong>Listen first:</strong> Let each party explain their perspective without interruption. Use active listening techniques.</li>
<li><strong>Identify the real issue:</strong> Often the surface conflict masks a deeper issue — respect, recognition, fairness, workload.</li>
<li><strong>Find common ground:</strong> Identify areas of agreement. Start with shared goals or values.</li>
<li><strong>Generate solutions:</strong> Brainstorm options together. Let both parties contribute to the solution.</li>
<li><strong>Agree on specific actions:</strong> Define who will do what by when. Vague agreements lead to continued conflict.</li>
<li><strong>Follow up:</strong> Check in after implementation to ensure the resolution is working.</li>
</ol>

<h3>Communication During Conflict</h3>
<ul>
<li><strong>Use "I" statements:</strong> "I feel frustrated when deadlines are missed" instead of "You always miss deadlines." This reduces defensiveness.</li>
<li><strong>Be specific:</strong> Focus on specific behaviors, not personality. "When you interrupted me in the meeting" not "You are disrespectful."</li>
<li><strong>Avoid absolutes:</strong> "Always" and "never" are rarely accurate and increase defensiveness.</li>
<li><strong>Stay solution-focused:</strong> "How can we fix this?" is more productive than "Whose fault is it?"</li>
</ul>

<h3>Building a Conflict-Resilient Team</h3>
<ul>
<li><strong>Establish team norms:</strong> Agree on how the team will handle disagreements before conflicts arise.</li>
<li><strong>Clarify roles and responsibilities:</strong> Many conflicts arise from unclear expectations. Define who does what.</li>
<li><strong>Create safe communication channels:</strong> Team members should feel safe raising concerns without fear of retaliation.</li>
<li><strong>Regular check-ins:</strong> Address small issues before they become big problems.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Conflict is inevitable — the goal is to manage it constructively, not eliminate it.</li>
<li>Task conflict can be healthy; relationship conflict is destructive and must be addressed.</li>
<li>Five conflict approaches: competing, collaborating, compromising, avoiding, accommodating.</li>
<li>Address conflicts early, listen first, find common ground, and agree on specific actions.</li>
<li>Use "I" statements, be specific, and focus on solutions rather than blame.</li>
<li>Build conflict-resilient teams through clear roles, norms, and safe communication channels.</li>
</ul>
`;

const LESSON_NEG_7_CONTENT = `
<h2>Salary Negotiation</h2>

<h3>Why Salary Negotiation Matters</h3>
<p>Negotiating your salary is one of the highest-return activities in your career. A $5,000 increase in starting salary, compounded over a 30-year career with annual raises, can result in over $500,000 in additional lifetime earnings. Yet most people — especially in African markets where job scarcity creates fear of losing offers — accept the first salary without negotiation. Research shows that 70% of employers expect negotiation, and those who negotiate earn significantly more over their careers.</p>

<h3>Research Before You Negotiate</h3>
<ul>
<li><strong>Market rates:</strong> Research what similar roles pay in your city, industry, and experience level. Use Glassdoor, LinkedIn Salary, PayScale, and industry salary surveys.</li>
<li><strong>Company size and budget:</strong> Larger companies typically pay more. Startups may offer equity in addition to salary.</li>
<li><strong>Your value proposition:</strong> What skills, experience, and results do you bring? Quantify your achievements — "I increased sales by 30%" is more compelling than "I am a hard worker."</li>
<li><strong>The company's situation:</strong> Is the company growing or cutting costs? Are they desperate to fill the role? Understanding their constraints helps you calibrate your ask.</li>
</ul>

<h3>The Negotiation Conversation</h3>
<ol>
<li><strong>Express enthusiasm:</strong> Start by expressing genuine excitement about the role. "I am very excited about this opportunity and confident I can contribute significantly to the team."</li>
<li><strong>Let them make the first offer:</strong> If possible, let the employer state the salary first. This gives you information to work with. If pressed, provide a range based on your research.</li>
<li><strong>Anchor high:</strong> When you do name a number, anchor it at the high end of the market range. You can always come down, but you cannot go up from a low anchor.</li>
<li><strong>Justify your ask:</strong> Connect your salary request to your value. "Based on my experience in [specific skill] and the market rate for this role, I am looking for [amount]."</li>
<li><strong>Handle objections:</strong> If they say no, ask what it would take to reach your target. "I understand. What would I need to demonstrate to justify that salary?"</li>
<li><strong>Negotiate beyond salary:</strong> If salary is fixed, negotiate other benefits — signing bonus, additional vacation days, professional development budget, remote work flexibility, performance review timeline.</li>
</ol>

<h3>Common Negotiation Mistakes</h3>
<ul>
<li><strong>Apologizing for negotiating:</strong> Do not say "I am sorry to ask, but..." You have a right to negotiate.</li>
<li><strong>Accepting too quickly:</strong> Take at least 24 hours to consider any offer. "Thank you. I would like to review this and get back to you tomorrow."</li>
<li><strong>Sharing your current salary:</strong> In many markets, it is illegal for employers to ask about current salary. If asked, redirect to market rates and your value.</li>
<li><strong>Making it personal:</strong> Keep the negotiation professional and focused on value, not personal financial needs.</li>
<li><strong>Being dishonest:</strong> Do not fabricate competing offers or inflate your current salary. Honesty maintains credibility.</li>
</ul>

<h3>Negotiating a Raise</h3>
<p>For current employees seeking a raise:</p>

<ul>
<li><strong>Document your achievements:</strong> Keep a record of your accomplishments, positive feedback, and contributions.</li>
<li><strong>Time it right:</strong> Negotiate after a successful project, positive performance review, or when the company is doing well.</li>
<li><strong>Request a meeting:</strong> "I would like to discuss my compensation and career growth. Can we schedule a meeting?"</li>
<li><strong>Present your case:</strong> "Over the past year, I have [specific achievements]. Based on market rates and my contributions, I would like to discuss adjusting my salary to [amount]."</li>
<li><strong>Be prepared for no:</strong> If the answer is no, ask what you need to do to earn a raise in the future. "What goals would I need to hit to justify a salary increase?"</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Salary negotiation has enormous long-term financial impact — always negotiate.</li>
<li>Research market rates, company budget, and your value proposition before negotiating.</li>
<li>Anchor high, justify your ask, and negotiate beyond salary when needed.</li>
<li>Take 24 hours to consider any offer — do not accept immediately.</li>
<li>Document achievements and time your raise request strategically.</li>
<li>If the answer is no, ask what you need to do to earn a raise in the future.</li>
</ul>
`;

const LESSON_NEG_8_CONTENT = `
<h2>Cross-Cultural Negotiation</h2>

<h3>Negotiating Across Cultures</h3>
<p>Africa is the most culturally diverse continent, with over 2,000 languages and thousands of distinct cultural groups. Cross-cultural negotiation is a reality for anyone doing business across borders, regions, or ethnic groups within Africa. Understanding cultural differences in negotiation styles, communication patterns, and decision-making processes is essential for successful business relationships across the continent and with international partners.</p>

<h3>Cultural Dimensions in Negotiation</h3>
<ul>
<li><strong>Individualism vs. Collectivism:</strong> In individualistic cultures (common in urban, Western-influenced contexts), negotiators focus on personal gain and individual decision-making. In collectivist cultures (common in many African societies), group harmony, family consultation, and community impact influence decisions. Expect longer negotiation processes in collectivist cultures as decisions involve more stakeholders.</li>
<li><strong>High-context vs. Low-context communication:</strong> High-context cultures (most African, Asian, and Middle Eastern cultures) rely on implicit communication, relationships, and context. Much is communicated through tone, body language, and what is not said. Low-context cultures (US, Germany, Australia) value explicit, direct communication. In cross-cultural negotiations, be aware that directness may be perceived as rude, and indirectness may be perceived as evasive.</li>
<li><strong>Time orientation:</strong> Monochronic cultures (Western) view time as linear — schedules, deadlines, and agendas are important. Polychronic cultures (many African cultures) view time as flexible — relationships take precedence over schedules. Be patient with negotiations that take longer than expected.</li>
<li><strong>Power distance:</strong> High power distance cultures respect hierarchy and authority. Decisions are made by senior people, and challenging authority is inappropriate. Low power distance cultures value equality and participatory decision-making.</li>
</ul>

<h3>African Negotiation Customs</h3>
<ul>
<li><strong>Relationship first:</strong> In most African cultures, business relationships are built on personal trust. Invest time in getting to know the other party before discussing business. Share meals, attend social events, and build rapport.</li>
<li><strong>Indirect communication:</strong> Direct refusal is often considered rude. "I will think about it" or "It will be difficult" may mean no. Learn to read between the lines.</li>
<li><strong>Respect for elders:</strong> In many African cultures, age commands respect. Address senior people with appropriate titles and deference.</li>
<li><strong>Patience:</strong> Negotiations may take longer than expected. Rushing signals disrespect. Allow time for relationship building and consultation.</li>
<li><strong>Community impact:</strong> Decisions may be evaluated based on their impact on the broader community, not just the individuals involved.</li>
<li><strong>Gifting and hospitality:</strong> Gift-giving and hospitality are common in African business culture. Understand local customs around gifts — they build relationships but should not cross into bribery.</li>
</ul>

<h3>Negotiating with International Partners</h3>
<ul>
<li><strong>Research their culture:</strong> Before negotiating with international partners, learn about their communication style, decision-making process, and business customs.</li>
<li><strong>Adapt your style:</strong> If negotiating with a low-context culture, be more direct and explicit. If negotiating with a high-context culture, pay more attention to relationships and implicit communication.</li>
<li><strong>Use clear language:</strong> Avoid idioms, slang, and culturally specific references. Use simple, clear language that translates well.</li>
<li><strong>Confirm understanding:</strong> In cross-cultural negotiations, misunderstandings are common. Summarize agreements in writing and confirm understanding at each stage.</li>
</ul>

<h3>Building Cross-Cultural Competence</h3>
<ul>
<li><strong>Travel and experience:</strong> Expose yourself to different cultures through travel, work, or social connections.</li>
<li><strong>Read and learn:</strong> Books, articles, and documentaries about different cultures expand your understanding.</li>
<li><strong>Ask questions:</strong> When in doubt, ask about cultural norms. Most people appreciate genuine curiosity about their culture.</li>
<li><strong>Observe and adapt:</strong> Watch how local people negotiate and adapt your approach accordingly.</li>
<li><strong>Find cultural bridges:</strong> Identify shared values and experiences that transcend cultural differences.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cross-cultural negotiation is essential in Africa's diverse business environment.</li>
<li>Understand cultural dimensions: individualism/collectivism, high/low context, time orientation, power distance.</li>
<li>African negotiation customs emphasize relationships, patience, indirect communication, and community impact.</li>
<li>Research and adapt your style when negotiating with international partners.</li>
<li>Build cross-cultural competence through travel, learning, observation, and genuine curiosity.</li>
<li>When in doubt, ask about cultural norms — most people appreciate genuine interest in their culture.</li>
</ul>
`;

const LESSON_QA_1_CONTENT = `
<h2>What is Quality Assurance</h2>

<h3>Quality Is Not an Accident</h3>
<p>Quality Assurance (QA) is the systematic process of ensuring that products, services, and processes meet defined standards and customer expectations. QA is not about finding bugs after they happen — it is about preventing defects from occurring in the first place. In a world where one bad experience can destroy customer trust, quality is no longer optional. It is a competitive necessity.</p>

<p>For African youth, QA skills are increasingly valuable because businesses across the continent are building digital products — websites, mobile apps, software platforms — that must work reliably. Companies that invest in QA reduce costs (fixing bugs early is cheaper than fixing them after launch), improve customer satisfaction, and build reputations for reliability.</p>

<h3>QA vs. QC vs. Testing</h3>
<ul>
<li><strong>Quality Assurance (QA):</strong> Process-oriented — focuses on preventing defects by improving development and testing processes. QA is proactive.</li>
<li><strong>Quality Control (QC):</strong> Product-oriented — focuses on identifying defects in the finished product through inspection and testing. QC is reactive.</li>
<li><strong>Testing:</strong> The execution of software to find defects. Testing is a subset of QC.</li>
</ul>

<p><strong>Analogy:</strong> QA is like designing a kitchen to prevent food contamination (proper layout, hygiene protocols). QC is like inspecting dishes before they leave the kitchen. Testing is like tasting the food to find problems.</p>

<h3>The Cost of Poor Quality</h3>
<p>Defects become exponentially more expensive to fix the later they are discovered:</p>

<ul>
<li><strong>Requirements phase:</strong> $1 to fix. Change a requirement before any work begins.</li>
<li><strong>Design phase:</strong> $5-10 to fix. Modify a design before implementation.</li>
<li><strong>Development phase:</strong> $20-50 to fix. Fix a bug during coding.</li>
<li><strong>Testing phase:</strong> $100-500 to fix. Find and fix a bug during testing.</li>
<li><strong>Production (after launch):</strong> $1,000-10,000+ to fix. Fix a bug that reaches customers — including investigation, fix, testing, deployment, and customer communication.</li>
</ul>

<p>This is why QA investment pays for itself many times over. Preventing defects is always cheaper than fixing them.</p>

<h3>The QA Lifecycle</h3>
<ol>
<li><strong>Requirements review:</strong> QA reviews requirements for clarity, completeness, testability, and consistency before development begins.</li>
<li><strong>Test planning:</strong> Define what to test, how to test, when to test, and who will test. Create the test plan.</li>
<li><strong>Test case development:</strong> Write detailed test cases that define specific scenarios, inputs, expected results, and steps to reproduce.</li>
<li><strong>Test environment setup:</strong> Create the environment where testing will occur — devices, browsers, test data, configurations.</li>
<li><strong>Test execution:</strong> Run test cases, record results, and log defects.</li>
<li><strong>Defect management:</strong> Track defects from discovery through resolution. Prioritize fixes based on severity and impact.</li>
<li><strong>Regression testing:</strong> Re-test after fixes to ensure the fix did not introduce new problems.</li>
<li><strong>Release readiness:</strong> Confirm that the product meets quality standards before launch.</li>
</ol>

<h3>Quality Standards and Frameworks</h3>
<ul>
<li><strong>ISO 9001:</strong> International standard for quality management systems. Provides a framework for consistent quality across organizations.</li>
<li><strong>CMMI (Capability Maturity Model Integration):</strong> Framework for improving process maturity. Levels range from initial (ad hoc) to optimizing (continuous improvement).</li>
<li><strong>Agile QA:</strong> QA integrated into Agile development cycles — testing happens throughout development, not just at the end.</li>
<li><strong>Six Sigma:</strong> Methodology for reducing defects to 3.4 per million opportunities. Data-driven approach to quality improvement.</li>
</ul>

<h3>QA in Different Industries</h3>
<ul>
<li><strong>Software:</strong> Testing functionality, performance, security, and usability of software applications.</li>
<li><strong>Manufacturing:</strong> Inspecting products for defects, testing materials, and verifying compliance with specifications.</li>
<li><strong>Healthcare:</strong> Ensuring medical devices, pharmaceuticals, and procedures meet safety standards.</li>
<li><strong>Food and beverage:</strong> Testing food safety, quality, and compliance with health regulations.</li>
<li><strong>Construction:</strong> Inspecting materials, workmanship, and compliance with building codes.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Quality Assurance prevents defects; Quality Control finds them; Testing is a subset of QC.</li>
<li>Defects become exponentially more expensive to fix the later they are discovered.</li>
<li>QA investment pays for itself — preventing defects is cheaper than fixing them.</li>
<li>The QA lifecycle: requirements review, test planning, test case development, execution, defect management, regression testing.</li>
<li>Quality standards (ISO 9001, CMMI, Six Sigma) provide frameworks for consistent quality.</li>
<li>QA is relevant across industries — software, manufacturing, healthcare, food, construction.</li>
</ul>
`;

const LESSON_QA_2_CONTENT = `
<h2>Testing Types &amp; Methodologies</h2>

<h3>A Comprehensive Testing Approach</h3>
<p>Effective testing requires understanding different testing types, when to use them, and how they complement each other. No single testing type is sufficient — each reveals different kinds of defects. A comprehensive testing strategy combines multiple types to ensure thorough quality coverage.</p>

<h3>Testing by Level</h3>
<ul>
<li><strong>Unit Testing:</strong> Testing individual components or functions in isolation. The smallest testable parts of the software. Developers typically write unit tests. Fast to execute and easy to maintain.</li>
<li><strong>Integration Testing:</strong> Testing how multiple components work together. Verifies that interfaces between components are correct. Catches problems that unit tests miss — data format mismatches, incorrect API calls, timing issues.</li>
<li><strong>System Testing:</strong> Testing the complete, integrated system. Verifies that the entire application works as expected. Includes functional, performance, security, and usability testing.</li>
<li><strong>Acceptance Testing:</strong> Testing by end users or customers to verify the system meets their requirements. The final gate before production deployment.</li>
</ul>

<h3>Functional Testing Types</h3>
<ul>
<li><strong>Smoke Testing:</strong> Quick, high-level tests to verify the basic functionality works. "Does the application launch? Can I log in? Can I navigate to the main screens?" If smoke tests fail, deeper testing is unnecessary.</li>
<li><strong>Sanity Testing:</strong> Focused testing on specific functionality after a change. Verifies that a particular feature works after a bug fix or modification.</li>
<li><strong>Regression Testing:</strong> Re-testing existing functionality after changes to ensure nothing broke. Critical in software development where changes can have unexpected side effects.</li>
<li><strong>Exploratory Testing:</strong> Simultaneous learning and testing without predefined test cases. Testers explore the application intuitively, using experience and creativity to find defects that structured testing might miss.</li>
<li><strong>Monkey Testing:</strong> Random input testing without understanding the application. Enters random data, clicks random buttons, and follows random paths. Useful for finding crashes and edge cases.</li>
</ul>

<h3>Non-Functional Testing Types</h3>
<ul>
<li><strong>Performance Testing:</strong> Tests how the application performs under various conditions — load, stress, endurance, and spike testing. Measures response times, throughput, and resource usage.</li>
<li><strong>Security Testing:</strong> Identifies vulnerabilities and security weaknesses. Includes penetration testing, vulnerability scanning, and security code review.</li>
<li><strong>Usability Testing:</strong> Evaluates how easy and intuitive the application is to use. Observes real users completing tasks and identifies pain points.</li>
<li><strong>Compatibility Testing:</strong> Verifies the application works across different browsers, operating systems, devices, and network conditions.</li>
<li><strong>Accessibility Testing:</strong> Ensures the application is usable by people with disabilities — visual, motor, auditory, cognitive.</li>
<li><strong>Localization Testing:</strong> Verifies the application works correctly in different languages, regions, and cultural contexts.</li>
</ul>

<h3>Testing Methodologies</h3>
<ul>
<li><strong>Manual Testing:</strong> Human testers execute test cases without automation. Essential for usability, exploratory, and ad-hoc testing. Slower but more flexible.</li>
<li><strong>Automated Testing:</strong> Scripts and tools execute test cases automatically. Essential for regression, performance, and large-scale testing. Faster and more repeatable but requires upfront investment.</li>
<li><strong>Risk-Based Testing:</strong> Prioritizes testing based on risk — test high-risk areas more thoroughly. Efficient when time and resources are limited.</li>
<li><strong>Requirements-Based Testing:</strong> Tests are derived directly from requirements. Ensures all specified functionality is tested.</li>
<li><strong>Equivalence Partitioning:</strong> Divides input data into groups that should produce the same results. Tests one value from each group instead of testing every value.</li>
<li><strong>Boundary Value Analysis:</strong> Tests at the edges of input ranges — minimum, maximum, just above minimum, just below maximum. Most defects occur at boundaries.</li>
</ul>

<h3>Test Case Design</h3>
<p>A well-written test case includes:</p>
<ul>
<li><strong>Test case ID:</strong> Unique identifier for tracking.</li>
<li><strong>Description:</strong> What the test verifies.</li>
<li><strong>Preconditions:</strong> What must be true before executing the test.</li>
<li><strong>Test steps:</strong> Detailed steps to execute the test.</li>
<li><strong>Test data:</strong> Specific inputs to use.</li>
<li><strong>Expected result:</strong> What should happen if the software works correctly.</li>
<li><strong>Actual result:</strong> What actually happened (filled during execution).</li>
<li><strong>Status:</strong> Pass, fail, blocked, or skipped.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Testing by level: unit, integration, system, acceptance — each catches different defects.</li>
<li>Functional testing: smoke, sanity, regression, exploratory, and monkey testing.</li>
<li>Non-functional testing: performance, security, usability, compatibility, accessibility.</li>
<li>Testing methodologies: manual, automated, risk-based, requirements-based, equivalence partitioning, boundary value analysis.</li>
<li>A comprehensive strategy combines multiple testing types for thorough coverage.</li>
<li>Well-written test cases with clear steps, expected results, and status tracking are essential.</li>
</ul>
`;

const LESSON_QA_3_CONTENT = `
<h2>Manual Testing Techniques</h2>

<h3>The Art of Finding Bugs</h3>
<p>Manual testing is the process of manually executing test cases without using automation tools. While automated testing excels at repetitive, data-heavy tasks, manual testing remains essential for usability evaluation, exploratory testing, and scenarios requiring human judgment. For QA professionals, manual testing skills are the foundation upon which all other testing skills are built.</p>

<h3>Types of Manual Testing</h3>
<ul>
<li><strong>Ad-hoc testing:</strong> Informal testing without documentation or predefined test cases. Relies on the tester's intuition and experience. Good for quick defect discovery but not reproducible.</li>
<li><strong>Exploratory testing:</strong> Simultaneous learning, test design, and execution. Testers explore the application creatively, using charter-based sessions with specific areas to investigate. More structured than ad-hoc but still flexible.</li>
<li><strong>Scripted testing:</strong> Following predefined test cases step by step. Ensures consistent, repeatable testing. Essential for regulated environments and regression testing.</li>
</ul>

<h3>Test Case Writing Best Practices</h3>
<ul>
<li><strong>Clear and concise:</strong> Each step should be unambiguous. "Click the Submit button" not "Submit the form."</li>
<li><strong>Independent:</strong> Each test case should be self-contained, not dependent on other test cases.</li>
<li><strong>Traceable:</strong> Link test cases to requirements so you can verify all requirements are tested.</li>
<li><strong>Realistic test data:</strong> Use data that represents real-world scenarios, including edge cases.</li>
<li><strong>Expected results:</strong> Clearly define what "pass" looks like. Vague expected results lead to inconsistent testing.</li>
</ul>

<h3>Test Execution Techniques</h3>
<ul>
<li><strong>Pair testing:</strong> Two testers work together — one executes, one observes. Catches more defects through different perspectives.</li>
<li><strong>Peer review:</strong> Another tester reviews your test cases before execution. Catches gaps and ambiguities.</li>
<li><strong>Session-based testing:</strong> Time-boxed exploratory testing sessions (60-90 minutes) with specific missions. Balances structure with flexibility.</li>
<li><strong>Checklist-based testing:</strong> Use checklists of common defect types to ensure comprehensive coverage.</li>
</ul>

<h3>Bug Reporting</h3>
<p>A good bug report includes:</p>
<ul>
<li><strong>Title:</strong> Clear, concise summary of the defect.</li>
<li><strong>Description:</strong> Detailed explanation of the problem.</li>
<li><strong>Steps to reproduce:</strong> Exact steps to recreate the defect.</li>
<li><strong>Expected result:</strong> What should have happened.</li>
<li><strong>Actual result:</strong> What actually happened.</li>
<li><strong>Environment:</strong> Browser, OS, device, version, and any relevant configuration.</li>
<li><strong>Screenshots/videos:</strong> Visual evidence of the defect.</li>
<li><strong>Severity:</strong> How critical is the defect? (Critical, Major, Minor, Trivial)</li>
<li><strong>Priority:</strong> How urgently should it be fixed? (High, Medium, Low)</li>
</ul>

<h3>Severity vs. Priority</h3>
<ul>
<li><strong>Critical severity, high priority:</strong> System crash, data loss, security vulnerability. Fix immediately.</li>
<li><strong>Major severity, high priority:</strong> Core functionality broken. Fix before release.</li>
<li><strong>Minor severity, medium priority:</strong> Non-critical feature malfunction. Fix in next release.</li>
<li><strong>Trivial severity, low priority:</strong> Cosmetic issue, typo. Fix when convenient.</li>
<li><strong>Critical severity, low priority:</strong> Rare edge case that causes crash but affects very few users. Fix when resources allow.</li>
<li><strong>Minor severity, high priority:</strong> Small visual issue on a high-visibility page. Fix quickly despite low technical severity.</li>
</ul>

<h3>Test Coverage</h3>
<ul>
<li><strong>Requirements coverage:</strong> What percentage of requirements have corresponding test cases?</li>
<li><strong>Code coverage:</strong> What percentage of code is executed by tests? (Measured by automated tools)</li>
<li><strong>Defect coverage:</strong> Are all reported defects being retested?</li>
<li><strong>Risk coverage:</strong> Are high-risk areas tested more thoroughly?</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Manual testing remains essential for usability, exploratory, and judgment-based testing.</li>
<li>Write clear, independent, traceable test cases with realistic test data and defined expected results.</li>
<li>Bug reports should include clear titles, detailed descriptions, reproduction steps, and evidence.</li>
<li>Understand the difference between severity (impact) and priority (urgency).</li>
<li>Track test coverage across requirements, code, defects, and risk.</li>
<li>Pair testing and session-based testing combine structure with flexibility.</li>
</ul>
`;

const LESSON_QA_4_CONTENT = `
<h2>Introduction to Automated Testing</h2>

<h3>Why Automate Testing</h3>
<p>Automated testing uses scripts and tools to execute tests automatically. While manual testing requires a human to run each test case every time, automated tests can run thousands of tests in minutes, repeat consistently, and operate 24/7. Automation does not replace manual testing — it complements it, handling repetitive tasks so human testers can focus on creative and exploratory testing.</p>

<h3>When to Automate</h3>
<ul>
<li><strong>Repetitive tests:</strong> Regression tests that run every time code changes. Automating saves hours of manual effort.</li>
<li><strong>Data-intensive tests:</strong> Tests that require large datasets or many variations. Automated tests can generate and process data far faster than humans.</li>
<li><strong>Performance tests:</strong> Load, stress, and endurance tests that simulate thousands of users. Impossible to do manually.</li>
<li><strong>Stable features:</strong> Features that are unlikely to change soon. Automating unstable features wastes effort when tests need constant updating.</li>
<li><strong>Critical paths:</strong> Core business workflows that must work correctly. Automated tests provide continuous verification.</li>
</ul>

<h3>When NOT to Automate</h3>
<ul>
<li><strong>Exploratory testing:</strong> Human intuition and creativity cannot be automated.</li>
<li><strong>Usability testing:</strong> Assessing user experience requires human judgment.</li>
<li><strong>One-time tests:</strong> The cost of automation exceeds the benefit for tests run once.</li>
<li><strong>Rapidly changing features:</strong> Constant changes make automated tests expensive to maintain.</li>
<li><strong>Complex visual verification:</strong> Comparing screenshots pixel-by-pixel produces false positives. Visual regression tools exist but require careful configuration.</li>
</ul>

<h3>Types of Automated Tests</h3>
<ul>
<li><strong>Unit tests:</strong> Test individual functions or methods. Fast, cheap to write, and easy to maintain. Most automated tests should be unit tests.</li>
<li><strong>Integration tests:</strong> Test how components interact. Slower than unit tests but catch interface issues.</li>
<li><strong>End-to-end (E2E) tests:</strong> Test complete user workflows through the entire application. Slowest and most expensive to maintain but verify the full user experience.</li>
<li><strong>API tests:</strong> Test backend APIs directly without a user interface. Faster than E2E tests and more stable.</li>
<li><strong>Performance tests:</strong> Measure response times, throughput, and resource usage under various loads.</li>
</ul>

<h3>Testing Frameworks</h3>
<ul>
<li><strong>JavaScript:</strong> Jest (unit/integration), Cypress (E2E), Playwright (E2E), Mocha + Chai (unit/integration)</li>
<li><strong>Python:</strong> pytest (unit/integration), Selenium (E2E), Robot Framework (acceptance)</li>
<li><strong>Java:</strong> JUnit (unit), TestNG (unit/integration), Selenium (E2E), REST Assured (API)</li>
<li><strong>Mobile:</strong> Appium (cross-platform E2E), Espresso (Android), XCUITest (iOS)</li>
</ul>

<h3>The Test Pyramid</h3>
<p>The test pyramid recommends the distribution of test types:</p>
<ul>
<li><strong>Base (many):</strong> Unit tests — fast, cheap, reliable. 70% of your tests.</li>
<li><strong>Middle (some):</strong> Integration tests — verify component interactions. 20% of your tests.</li>
<li><strong>Top (few):</strong> E2E tests — verify complete workflows. 10% of your tests.</li>
</ul>

<p>This distribution optimizes for speed, reliability, and maintainability. Too many E2E tests slow down your test suite and increase maintenance costs.</p>

<h3>Writing Maintainable Automated Tests</h3>
<ul>
<li><strong>Independent tests:</strong> Each test should run independently, not depend on other tests.</li>
<li><strong>Readable tests:</strong> Test code should be as readable as documentation. Use descriptive test names.</li>
<li><strong>DRY principle:</strong> Do not repeat yourself. Use helper functions and shared setup code.</li>
<li><strong>Page Object Model:</strong> For UI tests, separate page structure from test logic. Changes in UI only require updates in one place.</li>
<li><strong>Continuous integration:</strong> Run automated tests automatically on every code change.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Automated testing complements manual testing — it does not replace it.</li>
<li>Automate repetitive, data-intensive, performance, and critical path tests.</li>
<li>The test pyramid: many unit tests, some integration tests, few E2E tests.</li>
<li>Write independent, readable, maintainable tests with descriptive names.</li>
<li>Use the Page Object Model for UI tests and the DRY principle for all tests.</li>
<li>Integrate automated tests into your CI/CD pipeline for continuous verification.</li>
</ul>
`;

const LESSON_QA_5_CONTENT = `
<h2>Bug Reporting &amp; Tracking</h2>

<h3>The Importance of Effective Bug Reporting</h3>
<p>A poorly written bug report wastes developer time, delays fixes, and creates frustration. A well-written bug report saves time, enables fast resolution, and improves the overall development process. For QA professionals, the ability to write clear, actionable bug reports is as important as the ability to find bugs.</p>

<h3>Bug Report Anatomy</h3>
<ul>
<li><strong>Title:</strong> Short, descriptive summary. "Login button unresponsive on Chrome 120" not "Login broken."</li>
<li><strong>Description:</strong> Brief explanation of the issue and its impact.</li>
<li><strong>Steps to reproduce:</strong> Numbered, detailed steps that anyone can follow to recreate the defect.</li>
<li><strong>Expected result:</strong> What should happen when the steps are followed.</li>
<li><strong>Actual result:</strong> What actually happens.</li>
<li><strong>Environment:</strong> Browser/OS/device/version, application version, network conditions.</li>
<li><strong>Screenshots/videos:</strong> Visual evidence. Annotate screenshots to highlight the issue.</li>
<li><strong>Logs:</strong> Console errors, network requests, or application logs that help diagnose the issue.</li>
<li><strong>Severity:</strong> Critical, Major, Minor, Trivial.</li>
<li><strong>Priority:</strong> High, Medium, Low.</li>
<li><strong>Status:</strong> New, Assigned, In Progress, Fixed, Verified, Closed, Reopened.</li>
</ul>

<h3>Bug Severity Classification</h3>
<ul>
<li><strong>Critical:</strong> System crash, data loss, security vulnerability, complete functionality failure. Application unusable.</li>
<li><strong>Major:</strong> Core functionality broken but workaround exists. Significant impact on user experience.</li>
<li><strong>Minor:</strong> Non-critical feature malfunction. Limited impact. Workaround available and easy.</li>
<li><strong>Trivial:</strong> Cosmetic issue, typo, visual inconsistency. No functional impact.</li>
</ul>

<h3>Bug Tracking Tools</h3>
<ul>
<li><strong>Jira:</strong> Industry standard for bug tracking and project management. Excellent for teams using Agile methodologies.</li>
<li><strong>GitHub Issues:</strong> Free, integrated with code repositories. Good for open-source and small teams.</li>
<li><strong>GitLab Issues:</strong> Similar to GitHub Issues with built-in CI/CD integration.</li>
<li><strong>Linear:</strong> Modern, fast issue tracker popular with startups. Clean interface and keyboard shortcuts.</li>
<li><strong>Bugzilla:</strong> Free, open-source bug tracker. Older but still used by some organizations.</li>
<li><strong>Trello:</strong> Simple boards can track bugs with lists for severity levels.</li>
</ul>

<h3>Bug Lifecycle</h3>
<ol>
<li><strong>New:</strong> Bug is reported and awaiting triage.</li>
<li><strong>Triaged:</strong> Bug has been reviewed, severity assigned, and developer notified.</li>
<li><strong>Assigned:</strong> Developer has accepted the bug and will work on it.</li>
<li><strong>In Progress:</strong> Developer is actively working on the fix.</li>
<li><strong>Fixed:</strong> Developer has implemented a fix. Awaiting verification.</li>
<li><strong>Verified:</strong> QA has tested the fix and confirmed it resolves the issue.</li>
<li><strong>Closed:</strong> Bug is resolved and no longer an issue.</li>
<li><strong>Reopened:</strong> The fix did not work or introduced new problems. Returns to In Progress.</li>
</ol>

<h3>Bug Reporting Best Practices</h3>
<ul>
<li><strong>One bug per report:</strong> Do not combine multiple issues in one report. Separate reports enable independent tracking and resolution.</li>
<li><strong>Be objective:</strong> Report facts, not opinions. "The button does not respond to clicks" not "The button is terrible."</li>
<li><strong>Reproduce before reporting:</strong> Confirm you can reproduce the bug consistently before reporting it.</li>
<li><strong>Check for duplicates:</strong> Search existing reports before creating new ones. Duplicates waste time.</li>
<li><strong>Provide complete information:</strong> Include all relevant details. Incomplete reports require back-and-forth communication.</li>
<li><strong>Use screenshots and videos:</strong> A picture is worth a thousand words. Videos are worth more.</li>
</ul>

<h3>Triage and Prioritization</h3>
<p>Bug triage is the process of reviewing reported bugs and deciding how to handle them:</p>
<ul>
<li><strong>Is it a bug?</strong> Confirm the behavior is actually incorrect, not a feature or user error.</li>
<li><strong>Can we reproduce it?</strong> If the bug cannot be reproduced, gather more information from the reporter.</li>
<li><strong>What is the severity?</strong> Assess impact on users and the business.</li>
<li><strong>What is the priority?</strong> Consider severity, frequency, affected user base, and business impact.</li>
<li><strong>Assign to the right person:</strong> Route to the developer most familiar with the affected area.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Well-written bug reports save time and enable fast resolution.</li>
<li>Include: title, description, steps to reproduce, expected/actual results, environment, screenshots, severity, priority.</li>
<li>Understand severity (impact) vs. priority (urgency) and classify bugs appropriately.</li>
<li>Use bug tracking tools (Jira, GitHub Issues, Linear) for systematic defect management.</li>
<li>Follow the bug lifecycle: new, triaged, assigned, in progress, fixed, verified, closed.</li>
<li>One bug per report, be objective, reproduce before reporting, and provide complete information.</li>
</ul>
`;

const LESSON_QA_6_CONTENT = `
<h2>QA in Agile Teams</h2>

<h3>Quality Is Built In, Not Bolted On</h3>
<p>In traditional waterfall development, testing happened at the end of the development cycle. This created a bottleneck where testers were rushed to find defects before release, and developers had already moved on to other projects. Agile development changes this by integrating QA throughout the development process — quality is built into every sprint, not checked at the end.</p>

<h3>QA in the Agile Workflow</h3>
<ul>
<li><strong>Sprint planning:</strong> QA participates in sprint planning to understand upcoming work and begin test planning early.</li>
<li><strong>Backlog refinement:</strong> QA reviews user stories for clarity, testability, and completeness. Ask questions before development begins.</li>
<li><strong>Development:</strong> QA works alongside developers during the sprint — writing test cases, setting up test environments, and testing completed features.</li>
<li><strong>Sprint review:</strong> QA demonstrates tested features to stakeholders and provides quality status updates.</li>
<li><strong>Sprint retrospective:</strong> QA contributes insights about quality issues, process improvements, and testing efficiency.</li>
</ul>

<h3>The Three Amigos</h3>
<p>The Three Amigos is a collaboration practice where three perspectives meet to discuss user stories before development:</p>
<ul>
<li><strong>Business (Product Owner):</strong> Defines what needs to be built and why.</li>
<li><strong>Development:</strong> Explains how it will be built and identifies technical constraints.</li>
<li><strong>Testing (QA):</strong> Identifies edge cases, quality criteria, and testing approaches.</li>
</ul>
<p>This meeting ensures shared understanding, catches ambiguities early, and produces better-defined user stories with clear acceptance criteria.</p>

<h3>Acceptance Criteria</h3>
<p>Every user story should have clear acceptance criteria — conditions that must be true for the story to be considered complete:</p>

<ul>
<li><strong>Given-When-Then format:</strong> "Given [context], when [action], then [expected result]." This format is clear, testable, and unambiguous.</li>
<li><strong>Example:</strong> "Given a logged-in user with items in their cart, when they click Checkout, then they see the payment page with order summary."</li>
<li><strong>Multiple criteria:</strong> A user story may have multiple acceptance criteria covering different scenarios.</li>
</ul>

<h3>Definition of Done</h3>
<p>The Definition of Done (DoD) is a shared checklist that must be true before any user story is considered complete:</p>

<ul>
<li>Code written and peer reviewed</li>
<li>Unit tests passing</li>
<li>Integration tests passing</li>
<li>Acceptance criteria met</li>
<li>QA testing completed</li>
<li>No critical or major defects open</li>
<li>Documentation updated</li>
<li>Deployed to staging environment</li>
</ul>

<h3>Shift-Left Testing</h3>
<p>Shift-left means testing earlier in the development process:</p>
<ul>
<li><strong>Test during development:</strong> QA writes test cases while developers write code. Testing begins as soon as features are complete.</li>
<li><strong>Automated testing in CI/CD:</strong> Automated tests run on every code commit, catching defects immediately.</li>
<li><strong>Test-driven development (TDD):</strong> Developers write tests before code. Ensures testability from the start.</li>
<li><strong>Requirements testing:</strong> QA reviews requirements for testability before development begins.</li>
</ul>

<h3>Measuring Quality in Agile</h3>
<ul>
<li><strong>Defect escape rate:</strong> How many defects reach production? Lower is better.</li>
<li><strong>Test coverage:</strong> What percentage of code is covered by automated tests?</li>
<li><strong>Sprint defect trends:</strong> Are defects increasing or decreasing over sprints?</li>
<li><strong>Time to fix:</strong> How quickly are defects resolved after being reported?</li>
<li><strong>Regression rate:</strong> How often do fixes introduce new defects?</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Agile integrates QA throughout the development process — quality is built in, not bolted on.</li>
<li>The Three Amigos practice ensures shared understanding before development begins.</li>
<li>Acceptance criteria should be clear, testable, and use Given-When-Then format.</li>
<li>Definition of Done ensures consistent quality standards for all completed work.</li>
<li>Shift-left testing catches defects earlier when they are cheaper to fix.</li>
<li>Measure quality with defect escape rate, test coverage, and sprint defect trends.</li>
</ul>
`;

const LESSON_QA_7_CONTENT = `
<h2>User Acceptance Testing</h2>

<h3>The Final Gate Before Launch</h3>
<p>User Acceptance Testing (UAT) is the final phase of testing where actual end users verify that the system meets their requirements and works in real-world scenarios. UAT is not about finding technical bugs — it is about confirming that the product does what users need it to do. This is the last opportunity to catch problems before the product reaches production.</p>

<h3>Why UAT Matters</h3>
<ul>
<li><strong>Validates business requirements:</strong> Technical testing confirms the software works correctly. UAT confirms it solves the right problem.</li>
<li><strong>User perspective:</strong> Developers and testers see the software differently than end users. UAT catches issues that technical testing misses.</li>
<li><strong>Builds confidence:</strong> When users validate the product, stakeholders gain confidence for launch.</li>
<li><strong>Reduces post-launch issues:</strong> Problems caught in UAT are cheaper and less embarrassing than problems caught after launch.</li>
</ul>

<h3>UAT Process</h3>
<ol>
<li><strong>Planning:</strong> Define UAT scope, timeline, participants, success criteria, and test scenarios.</li>
<li><strong>Preparation:</strong> Create test scenarios based on real business workflows. Set up test environment with realistic data.</li>
<li><strong>Execution:</strong> Users execute test scenarios, document results, and report issues.</li>
<li><strong>Evaluation:</strong> Analyze results against acceptance criteria. Determine if the product is ready for launch.</li>
<li><strong>Sign-off:</strong> Users formally accept or reject the product based on UAT results.</li>
</ol>

<h3>UAT Test Design</h3>
<ul>
<li><strong>Business scenarios:</strong> End-to-end workflows that users perform in their daily work.</li>
<li><strong>Edge cases:</strong> Unusual but realistic situations — what happens when things do not go as planned?</li>
<li><strong>Data scenarios:</strong> Test with different types of data — empty fields, maximum lengths, special characters.</li>
<li><strong>Integration scenarios:</strong> How the new system interacts with existing tools and processes.</li>
</ul>

<h3>UAT Best Practices</h3>
<ul>
<li><strong>Involve real users:</strong> Not managers or representatives — the actual people who will use the product daily.</li>
<li><strong>Provide training:</strong> Users need to understand the system well enough to test it meaningfully.</li>
<li><strong>Use realistic data:</strong> Test with data that represents actual usage patterns.</li>
<li><strong>Time-box UAT:</strong> Set a clear timeline (1-2 weeks typical). Extended UAT loses focus and momentum.</li>
<li><strong>Track issues systematically:</strong> Use the same bug tracking system as development for consistency.</li>
<li><strong>Get formal sign-off:</strong> Document acceptance or rejection with specific reasons.</li>
</ul>

<h3>UAT Sign-Off Criteria</h3>
<ul>
<li>All critical and major test scenarios pass.</li>
<li>No critical or major defects remain open.</li>
<li>Performance meets acceptable standards.</li>
<li>Users confirm the system meets their requirements.</li>
<li>Documentation and help materials are complete.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>UAT is the final validation that the product meets user requirements.</li>
<li>Involve real users, not representatives, in UAT execution.</li>
<li>Use business scenarios, edge cases, and realistic data for comprehensive testing.</li>
<li>Time-box UAT, track issues systematically, and get formal sign-off.</li>
<li>UAT success criteria: all critical scenarios pass, no major defects, user acceptance confirmed.</li>
</ul>
`;

const LESSON_QA_8_CONTENT = `
<h2>Building a QA Career</h2>

<h3>QA Is a Gateway to Tech</h3>
<p>Quality Assurance is one of the most accessible entry points into the technology industry. QA roles require less specialized training than software development, provide exposure to the entire software development process, and offer clear career progression paths. For African youth looking to enter tech, QA offers a practical starting point with strong growth potential.</p>

<h3>QA Career Paths</h3>
<ul>
<li><strong>Manual QA Tester:</strong> Entry-level role executing test cases, finding defects, and verifying fixes. Builds foundational testing knowledge.</li>
<li><strong>QA Analyst:</strong> Designs test strategies, writes test plans, and analyzes quality metrics. More analytical than execution-focused.</li>
<li><strong>Automation Engineer:</strong> Writes automated test scripts using programming languages and testing frameworks. Combines QA knowledge with development skills.</li>
<li><strong>QA Lead/Manager:</strong> Oversees the QA team, manages testing processes, and makes quality decisions. Combines technical knowledge with leadership skills.</li>
<li><strong>Performance Tester:</strong> Specializes in performance testing — load testing, stress testing, and optimization. Niche skill with high demand.</li>
<li><strong>Security Tester:</strong> Specializes in finding security vulnerabilities through penetration testing and security code review. High-value specialization.</li>
</ul>

<h3>Essential QA Skills</h3>
<ul>
<li><strong>Testing fundamentals:</strong> Test case design, test execution, defect reporting, and test automation concepts.</li>
<li><strong>Technical skills:</strong> Basic programming (for automation), SQL (for database testing), API testing, and command line.</li>
<li><strong>Tools:</strong> Jira, Git, browser developer tools, Postman (API testing), Selenium/Cypress (automation).</li>
<li><strong>Analytical thinking:</strong> Ability to think systematically about how software should behave.</li>
<li><strong>Communication:</strong> Writing clear bug reports, explaining quality status to stakeholders, and collaborating with developers.</li>
<li><strong>Domain knowledge:</strong> Understanding the specific industry — healthcare, finance, e-commerce, education.</li>
</ul>

<h3>Building Your QA Portfolio</h3>
<ul>
<li><strong>Personal projects:</strong> Test your own projects or open-source projects. Document your test plans, test cases, and findings.</li>
<li><strong>Certifications:</strong> ISTQB Foundation Level, Certified Software Tester (CSTE), or Certified Agile Tester (CAT) demonstrate knowledge.</li>
<li><strong>Blog or tutorials:</strong> Write about testing techniques, tools, and experiences. Demonstrates knowledge and communication skills.</li>
<li><strong>Open-source contribution:</strong> Contribute to testing frameworks or write tests for open-source projects.</li>
<li><strong>Freelance testing:</strong> Offer testing services to startups or small businesses. Real-world experience is invaluable.</li>
</ul>

<h3>Finding QA Jobs</h3>
<ul>
<li><strong>Job boards:</strong> LinkedIn, Indeed, Glassdoor, We Work Remotely. Search for "QA tester," "quality assurance," "software tester."</li>
<li><strong>Freelance platforms:</strong> Upwork, Fiverr, Testlio, UserTesting. Start with smaller projects to build reviews.</li>
<li><strong>Networking:</strong> Join QA communities, attend meetups, and connect with QA professionals on LinkedIn.</li>
<li><strong>Direct application:</strong> Apply to companies directly. Many companies have QA openings that are not publicly listed.</li>
<li><strong>Crowdtesting:</strong> Platforms like Testlio, UserTesting, and Testbirds offer paid testing opportunities.</li>
</ul>

<h3>Salary Expectations</h3>
<p>QA salaries vary by location, experience, and specialization:</p>
<ul>
<li><strong>Entry-level manual QA:</strong> $15,000-$30,000/year in African markets. Higher in international remote positions.</li>
<li><strong>Mid-level QA Analyst:</strong> $25,000-$50,000/year.</li>
<li><strong>Automation Engineer:</strong> $35,000-$70,000/year. Automation skills command premium salaries.</li>
<li><strong>QA Lead/Manager:</strong> $50,000-$100,000/year. Leadership roles with strategic responsibilities.</li>
<li><strong>Security/Performance Specialist:</strong> $40,000-$80,000/year. Specialized skills with high demand.</li>
</ul>

<h3>Continuous Learning</h3>
<ul>
<li><strong>Stay current:</strong> Testing tools and methodologies evolve rapidly. Follow testing blogs, podcasts, and conferences.</li>
<li><strong>Learn automation:</strong> Automation skills significantly increase earning potential and career options.</li>
<li><strong>Specialize:</strong> Develop expertise in a high-demand area — security, performance, accessibility, or mobile testing.</li>
<li><strong>Get certified:</strong> ISTQB and other certifications demonstrate knowledge and commitment to the profession.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>QA is an accessible entry point into the technology industry with strong growth potential.</li>
<li>Career paths: manual tester, QA analyst, automation engineer, QA lead, performance/security specialist.</li>
<li>Essential skills: testing fundamentals, basic programming, tools (Jira, Git, Selenium), communication.</li>
<li>Build your portfolio with personal projects, certifications, blog posts, and open-source contributions.</li>
<li>Automation skills significantly increase earning potential — invest in learning automation.</li>
<li>Stay current with testing trends and consider specializing in high-demand areas.</li>
</ul>
`;

const LESSON_DB_1_CONTENT = `
<h2>What is a Database</h2>

<h3>Data Is the Foundation of Every Application</h3>
<p>Every application you use — social media, e-commerce, banking, healthcare — stores data somewhere. A database is an organized collection of structured information stored electronically. Databases are the backbone of modern technology, and understanding how they work is essential for anyone building or managing digital systems. From storing customer records to tracking inventory to analyzing user behavior, databases power the data-driven world we live in.</p>

<p>For African youth pursuing careers in technology, database skills are foundational. Whether you become a developer, data analyst, system administrator, or business analyst, you will work with databases daily. The ability to design, query, and manage databases is one of the most valuable and transferable technical skills you can develop.</p>

<h3>Why Databases Exist</h3>
<p>Before databases, organizations stored data in flat files — text files, spreadsheets, or paper records. This approach has severe limitations:</p>

<ul>
<li><strong>Data redundancy:</strong> The same information stored in multiple places wastes space and creates inconsistencies.</li>
<li><strong>Data isolation:</strong> Data scattered across different files is difficult to query and analyze.</li>
<li><strong>No data integrity:</strong> Without centralized control, data can be corrupted or entered incorrectly.</li>
<li><strong>Security:</strong> Flat files offer limited access control. Anyone with file access can read all data.</li>
<li><strong>No concurrent access:</strong> Multiple users cannot safely access and modify flat files simultaneously.</li>
</ul>

<p>Databases solve all these problems through a Database Management System (DBMS) — software that manages data storage, access, and security.</p>

<h3>Types of Databases</h3>
<ul>
<li><strong>Relational databases (SQL):</strong> Store data in structured tables with defined relationships. Use SQL (Structured Query Language) for querying. Examples: MySQL, PostgreSQL, SQLite, Microsoft SQL Server. Most widely used type.</li>
<li><strong>NoSQL databases:</strong> Store data in flexible formats — documents, key-value pairs, graphs, or wide columns. Better for unstructured data and specific use cases. Examples: MongoDB, Redis, Cassandra, Neo4j.</li>
<li><strong>In-memory databases:</strong> Store data in memory for ultra-fast access. Used for caching and real-time applications. Examples: Redis, Memcached.</li>
<li><strong>Cloud databases:</strong> Databases hosted on cloud platforms — AWS RDS, Google Cloud SQL, Azure SQL Database. Managed services that handle maintenance, scaling, and backups.</li>
</ul>

<h3>Relational Database Concepts</h3>
<ul>
<li><strong>Tables:</strong> Data organized into rows (records) and columns (fields). Each table represents an entity — customers, products, orders.</li>
<li><strong>Rows (Records):</strong> Individual entries in a table. Each row represents one instance of the entity.</li>
<li><strong>Columns (Fields):</strong> Attributes of the entity. Each column has a data type — text, number, date, boolean.</li>
<li><strong>Primary Key:</strong> A unique identifier for each row. Ensures no two rows are identical. Example: customer_id.</li>
<li><strong>Foreign Key:</strong> A column that references the primary key of another table. Creates relationships between tables.</li>
<li><strong>Indexes:</strong> Data structures that speed up queries. Like a book index — instead of reading every page, you jump to the right page.</li>
</ul>

<h3>Database Examples in African Contexts</h3>
<ul>
<li><strong>M-Pesa:</strong> Stores millions of mobile money transactions, user accounts, and merchant records in databases that handle thousands of transactions per second.</li>
<li><strong>Jumia:</strong> Product catalogs, customer accounts, orders, reviews, and inventory — all managed in databases that support millions of users.</li>
<li><strong>Hospital records:</strong> Patient information, medical history, prescriptions, and appointments stored in healthcare databases.</li>
<li><strong>School management:</strong> Student records, grades, attendance, and fees tracked in educational databases.</li>
<li><strong>Agriculture:</strong> Crop yields, soil data, weather patterns, and market prices stored for agricultural analytics.</li>
</ul>

<h3>Choosing the Right Database</h3>
<ul>
<li><strong>Structured data with relationships:</strong> Relational (SQL) databases. Best for most business applications.</li>
<li><strong>Unstructured or rapidly changing data:</strong> NoSQL databases. Best for content management, real-time analytics, IoT.</li>
<li><strong>High-speed read/write:</strong> In-memory databases. Best for caching and session management.</li>
<li><strong>Managed hosting:</strong> Cloud databases. Best when you want to focus on application logic, not database administration.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Databases are organized collections of structured data that solve problems of redundancy, isolation, integrity, and security.</li>
<li>Relational (SQL) databases use structured tables with relationships — most widely used type.</li>
<li>NoSQL databases offer flexible data models for unstructured or rapidly changing data.</li>
<li>Key concepts: tables, rows, columns, primary keys, foreign keys, and indexes.</li>
<li>Choose the database type based on your data structure, access patterns, and scalability needs.</li>
<li>Database skills are foundational for nearly every technology career.</li>
</ul>
`;

const LESSON_DB_2_CONTENT = `
<h2>SQL Basics</h2>

<h3>The Language of Data</h3>
<p>SQL (Structured Query Language) is the standard language for communicating with relational databases. Whether you are retrieving customer information, analyzing sales data, updating records, or creating reports, SQL is the tool you use. Learning SQL is one of the most valuable skills in technology — it is used by developers, data analysts, business analysts, database administrators, and data scientists across every industry.</p>

<p>SQL is declarative — you tell the database what you want, not how to get it. The database figures out the most efficient way to retrieve your data. This makes SQL relatively easy to learn while being incredibly powerful.</p>

<h3>CRUD Operations</h3>
<p>Every database operation falls into one of four categories:</p>

<ul>
<li><strong>Create (INSERT):</strong> Add new records to a table.</li>
<li><strong>Read (SELECT):</strong> Retrieve data from one or more tables.</li>
<li><strong>Update (UPDATE):</strong> Modify existing records.</li>
<li><strong>Delete (DELETE):</strong> Remove records from a table.</li>
</ul>

<h3>SELECT — Reading Data</h3>
<p>The SELECT statement retrieves data from tables:</p>

<p><strong>Basic syntax:</strong></p>
<ul>
<li>SELECT column1, column2 FROM table_name;</li>
<li>SELECT * FROM customers; — retrieves all columns from the customers table</li>
<li>SELECT name, email FROM customers; — retrieves only name and email columns</li>
</ul>

<p><strong>Filtering with WHERE:</strong></p>
<ul>
<li>SELECT * FROM customers WHERE country = 'Nigeria';</li>
<li>SELECT * FROM orders WHERE amount > 100;</li>
<li>SELECT * FROM products WHERE category = 'Electronics' AND price < 500;</li>
</ul>

<p><strong>Sorting with ORDER BY:</strong></p>
<ul>
<li>SELECT * FROM products ORDER BY price ASC; — ascending (lowest first)</li>
<li>SELECT * FROM products ORDER BY price DESC; — descending (highest first)</li>
</ul>

<p><strong>Limiting results:</strong></p>
<ul>
<li>SELECT * FROM products LIMIT 10; — first 10 results</li>
<li>SELECT * FROM products LIMIT 10 OFFSET 20; — results 21-30</li>
</ul>

<h3>INSERT — Creating Data</h3>
<p>Adding new records to a table:</p>
<ul>
<li>INSERT INTO customers (name, email, country) VALUES ('Amara Diallo', 'amara@example.com', 'Senegal');</li>
<li>INSERT INTO orders (customer_id, product_id, amount) VALUES (1, 5, 250.00);</li>
</ul>

<h3>UPDATE — Modifying Data</h3>
<p>Changing existing records:</p>
<ul>
<li>UPDATE customers SET email = 'newemail@example.com' WHERE id = 1;</li>
<li>UPDATE products SET price = price * 1.10 WHERE category = 'Electronics'; — 10% price increase</li>
</ul>
<p><strong>Warning:</strong> UPDATE without a WHERE clause updates ALL rows. Always include a WHERE clause unless you intentionally want to update every record.</p>

<h3>DELETE — Removing Data</h3>
<p>Removing records from a table:</p>
<ul>
<li>DELETE FROM customers WHERE id = 1;</li>
<li>DELETE FROM orders WHERE order_date < '2023-01-01'; — delete old orders</li>
</ul>
<p><strong>Warning:</strong> DELETE without a WHERE clause deletes ALL rows. Always include a WHERE clause unless you intentionally want to delete everything.</p>

<h3>Aggregate Functions</h3>
<p>Functions that calculate values across multiple rows:</p>
<ul>
<li>COUNT(*) — counts the number of rows</li>
<li>SUM(amount) — calculates the total of a numeric column</li>
<li>AVG(price) — calculates the average</li>
<li>MAX(price) — finds the highest value</li>
<li>MIN(price) — finds the lowest value</li>
</ul>

<p><strong>Example:</strong> SELECT country, COUNT(*) as customer_count FROM customers GROUP BY country;</p>

<h3>GROUP BY and HAVING</h3>
<ul>
<li><strong>GROUP BY:</strong> Groups rows that share common values. Used with aggregate functions. Example: SELECT country, COUNT(*) FROM customers GROUP BY country; — counts customers per country.</li>
<li><strong>HAVING:</strong> Filters groups after aggregation. Like WHERE but for groups. Example: SELECT country, COUNT(*) FROM customers GROUP BY country HAVING COUNT(*) > 10; — countries with more than 10 customers.</li>
</ul>

<h3>Practical SQL Examples</h3>
<p><strong>Top 5 customers by total spending:</strong></p>
<p>SELECT c.name, SUM(o.amount) as total_spent FROM customers c JOIN orders o ON c.id = o.customer_id GROUP BY c.id ORDER BY total_spent DESC LIMIT 5;</p>

<p><strong>Products that have never been ordered:</strong></p>
<p>SELECT p.name FROM products p LEFT JOIN order_items oi ON p.id = oi.product_id WHERE oi.id IS NULL;</p>

<h3>Key Takeaways</h3>
<ul>
<li>SQL is the standard language for relational databases — essential for developers, analysts, and administrators.</li>
<li>CRUD operations: CREATE (INSERT), READ (SELECT), UPDATE, DELETE.</li>
<li>SELECT with WHERE, ORDER BY, and LIMIT retrieves and filters data.</li>
<li>Aggregate functions (COUNT, SUM, AVG, MAX, MIN) calculate across multiple rows.</li>
<li>GROUP BY groups rows for aggregation; HAVING filters groups.</li>
<li>Always use WHERE clauses with UPDATE and DELETE to avoid modifying all rows.</li>
</ul>
`;

const LESSON_DB_3_CONTENT = `
<h2>Designing Database Schemas</h2>

<h3>Why Schema Design Matters</h3>
<p>A database schema is the blueprint that defines how data is organized — what tables exist, what columns they contain, what data types are used, and how tables relate to each other. Good schema design ensures data integrity, query performance, and scalability. Poor schema design leads to data duplication, inconsistent data, slow queries, and costly refactoring. For African developers building applications, investing time in schema design upfront saves enormous headaches later.</p>

<h3>Steps to Design a Schema</h3>
<ol>
<li><strong>Identify entities:</strong> What are the main things you need to store data about? Customers, products, orders, employees, transactions.</li>
<li><strong>Define attributes:</strong> What information do you need for each entity? Customer: name, email, phone, address. Product: name, description, price, category.</li>
<li><strong>Identify relationships:</strong> How do entities relate? A customer places many orders. An order contains many products. An employee belongs to one department.</li>
<li><strong>Choose data types:</strong> Each column needs an appropriate data type — text, integer, decimal, date, boolean.</li>
<li><strong>Define primary keys:</strong> Every table needs a unique identifier.</li>
<li><strong>Set up foreign keys:</strong> Link related tables through foreign key references.</li>
<li><strong>Apply normalization:</strong> Organize data to reduce redundancy and improve integrity.</li>
</ol>

<h3>Entity-Relationship Modeling</h3>
<p>Entity-Relationship (ER) diagrams visually represent your schema:</p>

<ul>
<li><strong>Entities:</strong> Represented as rectangles. The main objects — Customer, Product, Order.</li>
<li><strong>Attributes:</strong> Represented as ovals. Properties of entities — name, email, price.</li>
<li><strong>Relationships:</strong> Represented as diamonds. How entities connect — Customer PLACES Order, Order CONTAINS Product.</li>
<li><strong>Cardinality:</strong> How many instances of each entity participate. One-to-one, one-to-many, many-to-many.</li>
</ul>

<h3>Relationship Types</h3>
<ul>
<li><strong>One-to-One (1:1):</strong> One record in Table A relates to exactly one record in Table B. Example: One user has one profile.</li>
<li><strong>One-to-Many (1:N):</strong> One record in Table A relates to many records in Table B. Example: One customer places many orders.</li>
<li><strong>Many-to-Many (M:N):</strong> Many records in Table A relate to many records in Table B. Requires a junction table. Example: Many students enroll in many courses.</li>
</ul>

<h3>Normalization</h3>
<p>Normalization organizes data to reduce redundancy and improve integrity:</p>

<ul>
<li><strong>First Normal Form (1NF):</strong> Each column contains atomic (indivisible) values. No repeating groups. Each row is unique.</li>
<li><strong>Second Normal Form (2NF):</strong> Meets 1NF. Every non-key column depends on the entire primary key.</li>
<li><strong>Third Normal Form (3NF):</strong> Meets 2NF. No transitive dependencies — non-key columns depend only on the primary key, not on other non-key columns.</li>
</ul>

<p><strong>Example of normalization:</strong></p>
<p>Before: An orders table with customer_name, customer_email, customer_phone (redundant if customer has multiple orders).</p>
<p>After: A customers table (id, name, email, phone) and an orders table (id, customer_id, amount, date). Customer information stored once, referenced by customer_id.</p>

<h3>Data Types</h3>
<ul>
<li><strong>INT:</strong> Whole numbers — IDs, quantities, counts.</li>
<li><strong>VARCHAR(n):</strong> Variable-length text up to n characters — names, emails, descriptions.</li>
<li><strong>TEXT:</strong> Long text — articles, comments, reviews.</li>
<li><strong>DECIMAL(p,s):</strong> Precise decimal numbers — prices, financial amounts. p = precision, s = scale.</li>
<li><strong>FLOAT/DOUBLE:</strong> Approximate decimal numbers — scientific calculations, coordinates.</li>
<li><strong>DATE:</strong> Calendar dates — birth dates, order dates.</li>
<li><strong>DATETIME:</strong> Date and time — timestamps, event scheduling.</li>
<li><strong>BOOLEAN:</strong> True/false values — active/inactive, yes/no.</li>
<li><strong>BLOB:</strong> Binary data — images, files, documents.</li>
</ul>

<h3>Design Best Practices</h3>
<ul>
<li><strong>Use surrogate keys:</strong> Auto-incrementing integer IDs as primary keys. Simple, fast, and stable.</li>
<li><strong>Name consistently:</strong> Use snake_case for table and column names (customer_orders, not CustomerOrders).</li>
<li><strong>Add timestamps:</strong> created_at and updated_at columns on every table help with auditing and debugging.</li>
<li><strong>Plan for nulls:</strong> Decide which columns can be NULL and which cannot.</li>
<li><strong>Document your schema:</strong> Create data dictionaries explaining what each table and column stores.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Schema design is the blueprint for data organization — invest time upfront.</li>
<li>Steps: identify entities, define attributes, identify relationships, choose data types, set keys, normalize.</li>
<li>Relationship types: one-to-one, one-to-many, many-to-many (requires junction table).</li>
<li>Normalization (1NF, 2NF, 3NF) reduces redundancy and improves integrity.</li>
<li>Choose appropriate data types and use consistent naming conventions.</li>
<li>Document your schema and plan for NULL values.</li>
</ul>
`;

const LESSON_DB_4_CONTENT = `
<h2>CRUD Operations</h2>

<h3>The Four Pillars of Data Management</h3>
<p>CRUD — Create, Read, Update, Delete — represents the four fundamental operations performed on data. Every application, from the simplest to-do list to the most complex enterprise system, performs these operations. Mastering CRUD is essential for anyone working with databases.</p>

<h3>CREATE — Adding Data</h3>
<p>INSERT statements add new records to tables:</p>

<ul>
<li>INSERT INTO users (name, email, password_hash, country) VALUES ('Kwame Asante', 'kwame@example.com', 'hashed_password', 'Ghana');</li>
<li>INSERT INTO products (name, description, price, category_id) VALUES ('African Print Dress', 'Beautiful handmade dress', 45.00, 3);</li>
</ul>

<p><strong>Inserting multiple rows:</strong></p>
<ul>
<li>INSERT INTO products (name, price, category) VALUES ('Shirt', 25.00, 1), ('Pants', 35.00, 1), ('Hat', 15.00, 2);</li>
</ul>

<p><strong>Inserting from another table:</strong></p>
<ul>
<li>INSERT INTO archived_orders SELECT * FROM orders WHERE order_date < '2023-01-01';</li>
</ul>

<h3>READ — Retrieving Data</h3>
<p>SELECT statements retrieve data with various filters and joins:</p>

<ul>
<li><strong>Simple retrieval:</strong> SELECT * FROM customers WHERE country = 'Kenya';</li>
<li><strong>Multiple conditions:</strong> SELECT * FROM orders WHERE status = 'pending' AND amount > 100;</li>
<li><strong>Pattern matching:</strong> SELECT * FROM customers WHERE name LIKE '%Diallo%';</li>
<li><strong>Date filtering:</strong> SELECT * FROM orders WHERE order_date BETWEEN '2024-01-01' AND '2024-12-31';</li>
<li><strong>IN clause:</strong> SELECT * FROM products WHERE category IN ('Electronics', 'Fashion');</li>
<li><strong>LIMIT and OFFSET:</strong> SELECT * FROM products ORDER BY created_at DESC LIMIT 20 OFFSET 40; — pagination</li>
</ul>

<h3>UPDATE — Modifying Data</h3>
<p>UPDATE statements change existing records:</p>

<ul>
<li>UPDATE users SET email = 'newemail@example.com' WHERE id = 42;</li>
<li>UPDATE products SET price = price * 0.90 WHERE category = 'Sale'; — 10% discount</li>
<li>UPDATE orders SET status = 'shipped', shipped_at = NOW() WHERE id = 1001;</li>
</ul>

<p><strong>Conditional updates:</strong></p>
<ul>
<li>UPDATE products SET price = CASE WHEN stock > 100 THEN price * 0.85 ELSE price * 0.95 END;</li>
</ul>

<p><strong>Important:</strong> Always test UPDATE queries with a SELECT first to verify which rows will be affected.</p>

<h3>DELETE — Removing Data</h3>
<p>DELETE statements remove records from tables:</p>

<ul>
<li>DELETE FROM cart_items WHERE user_id = 42 AND created_at < '2024-01-01';</li>
<li>DELETE FROM sessions WHERE expires_at < NOW();</li>
</ul>

<p><strong>Soft delete:</strong> Instead of physically removing rows, mark them as deleted. This preserves data for auditing and recovery.</p>
<ul>
<li>UPDATE users SET deleted_at = NOW() WHERE id = 42; — instead of DELETE</li>
<li>Use views or filters to exclude soft-deleted records from queries.</li>
</ul>

<h3>Transactions</h3>
<p>Transactions ensure that multiple operations are treated as a single unit — either all succeed or all fail:</p>

<ul>
<li>BEGIN TRANSACTION;</li>
<li>UPDATE accounts SET balance = balance - 500 WHERE id = 1;</li>
<li>UPDATE accounts SET balance = balance + 500 WHERE id = 2;</li>
<li>COMMIT; — both updates succeed</li>
<li>ROLLBACK; — if anything goes wrong, both updates are undone</li>
</ul>

<p><strong>Use cases:</strong> Financial transfers, inventory updates, order processing — any scenario where partial completion is unacceptable.</p>

<h3>Error Handling</h3>
<ul>
<li><strong>Duplicate key errors:</strong> Attempting to insert a record with a primary key that already exists. Handle with INSERT IGNORE or ON DUPLICATE KEY UPDATE.</li>
<li><strong>Foreign key violations:</strong> Attempting to delete a record that is referenced by another table. Handle with CASCADE, SET NULL, or RESTRICT.</li>
<li><strong>Data type errors:</strong> Inserting wrong data types. Validate input before database operations.</li>
<li><strong>Constraint violations:</strong> Not-null constraints, unique constraints, check constraints. Design constraints to enforce business rules.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>CRUD operations are the four fundamental data operations: Create, Read, Update, Delete.</li>
<li>INSERT adds new records; SELECT retrieves data; UPDATE modifies records; DELETE removes records.</li>
<li>Always use WHERE clauses with UPDATE and DELETE to avoid modifying unintended rows.</li>
<li>Transactions ensure atomicity — multiple operations succeed or fail together.</li>
<li>Soft deletes preserve data for auditing; physical deletes permanently remove records.</li>
<li>Handle errors gracefully — duplicate keys, foreign key violations, and constraint violations.</li>
</ul>
`;

const LESSON_DB_5_CONTENT = `
<h2>Joins &amp; Relationships</h2>

<h3>Connecting Data Across Tables</h3>
<p>Relational databases store data in separate tables to avoid redundancy, but the real power comes from connecting those tables through relationships. SQL JOINs combine rows from two or more tables based on related columns, enabling you to query data from multiple tables in a single query. Understanding joins is essential for working with any relational database.</p>

<h3>Types of JOINs</h3>

<p><strong>INNER JOIN:</strong> Returns only rows that have matching records in both tables.</p>
<ul>
<li>SELECT customers.name, orders.amount FROM customers INNER JOIN orders ON customers.id = orders.customer_id;</li>
<li>This returns only customers who have placed orders and only orders that belong to valid customers.</li>
</ul>

<p><strong>LEFT JOIN (LEFT OUTER JOIN):</strong> Returns all rows from the left table and matching rows from the right table. Non-matching rows show NULL for right table columns.</p>
<ul>
<li>SELECT customers.name, orders.amount FROM customers LEFT JOIN orders ON customers.id = orders.customer_id;</li>
<li>This returns all customers, including those who have never placed orders (orders columns will be NULL).</li>
</ul>

<p><strong>RIGHT JOIN (RIGHT OUTER JOIN):</strong> Returns all rows from the right table and matching rows from the left table.</p>
<ul>
<li>SELECT customers.name, orders.amount FROM customers RIGHT JOIN orders ON customers.id = orders.customer_id;</li>
<li>This returns all orders, including orders with invalid customer references (customer columns will be NULL).</li>
</ul>

<p><strong>FULL OUTER JOIN:</strong> Returns all rows from both tables. Non-matching rows show NULL for the missing side.</p>
<ul>
<li>SELECT customers.name, orders.amount FROM customers FULL OUTER JOIN orders ON customers.id = orders.customer_id;</li>
</ul>

<h3>JOIN Examples</h3>
<p><strong>Customers with their orders:</strong></p>
<p>SELECT c.name, c.email, o.order_date, o.total_amount FROM customers c INNER JOIN orders o ON c.id = o.customer_id ORDER BY o.order_date DESC;</p>

<p><strong>Products with their category names:</strong></p>
<p>SELECT p.name, p.price, c.category_name FROM products p INNER JOIN categories c ON p.category_id = c.id;</p>

<p><strong>Customers who have never ordered:</strong></p>
<p>SELECT c.name, c.email FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;</p>

<p><strong>Total spending per customer:</strong></p>
<p>SELECT c.name, SUM(o.total_amount) as total_spent FROM customers c LEFT JOIN orders o ON c.id = o.customer_id GROUP BY c.id ORDER BY total_spent DESC;</p>

<h3>Self JOINs</h3>
<p>Joining a table with itself — useful for hierarchical data:</p>
<ul>
<li>SELECT e.name as employee, m.name as manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.id;</li>
<li>Self-referencing foreign key: employee.manager_id references employee.id.</li>
</ul>

<h3>Cross JOINs</h3>
<p>Returns the Cartesian product — every row from the first table combined with every row from the second table:</p>
<ul>
<li>SELECT products.name, colors.color FROM products CROSS JOIN colors;</li>
<li>Useful for generating combinations — product variants, scheduling grids, test data.</li>
</ul>

<h3>Many-to-Many Relationships</h3>
<p>Many-to-many relationships require a junction (bridge) table:</p>

<p><strong>Example: Students and Courses</strong></p>
<ul>
<li>students table: id, name, email</li>
<li>courses table: id, title, instructor</li>
<li>enrollments table (junction): student_id, course_id, enrollment_date</li>
</ul>

<p><strong>Query:</strong> SELECT s.name, c.title FROM students s INNER JOIN enrollments e ON s.id = e.student_id INNER JOIN courses c ON e.course_id = c.id;</p>

<h3>Performance Considerations</h3>
<ul>
<li><strong>Index join columns:</strong> Columns used in JOIN conditions should be indexed for fast lookups.</li>
<li><strong>Join order:</strong> The order of tables in JOINs can affect performance. Start with the most restrictive filter.</li>
<li><strong>Avoid SELECT *:</strong> Only select the columns you need. This reduces memory usage and network transfer.</li>
<li><strong>Limit results:</strong> Use LIMIT for large result sets to reduce processing time.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>SQL JOINs combine data from multiple tables based on related columns.</li>
<li>INNER JOIN returns only matching rows; LEFT JOIN returns all left rows with matches.</li>
<li>Many-to-many relationships require junction tables.</li>
<li>Self JOINs handle hierarchical data — employees and managers, categories and subcategories.</li>
<li>Index join columns and avoid SELECT * for better query performance.</li>
<li>Understand join types to write correct queries — using the wrong join returns incorrect results.</li>
</ul>
`;

const LESSON_DB_6_CONTENT = `
<h2>Indexing &amp; Performance</h2>

<h3>Why Database Performance Matters</h3>
<p>As your data grows, queries that were fast with 1,000 rows become slow with 1,000,000 rows. Database performance directly affects application speed, user experience, and operational costs. Slow queries frustrate users, waste server resources, and can even crash systems under heavy load. Understanding indexing and query optimization is essential for building scalable applications.</p>

<h3>What Are Indexes</h3>
<p>An index is a data structure that speeds up data retrieval. Without an index, the database must scan every row to find matching records (full table scan). With an index, the database can jump directly to the relevant rows — like using a book index instead of reading every page.</p>

<ul>
<li><strong>Primary key indexes:</strong> Automatically created on primary key columns. Ensure uniqueness and fast lookups.</li>
<li><strong>Secondary indexes:</strong> Created on non-primary key columns. Speed up queries that filter, sort, or join on those columns.</li>
<li><strong>Composite indexes:</strong> Indexes on multiple columns. Speed up queries that filter on multiple columns together.</li>
<li><strong>Unique indexes:</strong> Ensure no duplicate values in the indexed column(s).</li>
<li><strong>Full-text indexes:</strong> Optimize text searching within large text columns.</li>
</ul>

<h3>When to Create Indexes</h3>
<ul>
<li><strong>WHERE clauses:</strong> Columns frequently used in WHERE conditions. Example: customers.country if you frequently filter by country.</li>
<li><strong>JOIN columns:</strong> Columns used in JOIN conditions. Example: orders.customer_id for joining customers and orders.</li>
<li><strong>ORDER BY columns:</strong> Columns used for sorting. Example: orders.order_date for chronological sorting.</li>
<li><strong>Foreign keys:</strong> Always index foreign key columns for efficient joins.</li>
</ul>

<h3>When NOT to Create Indexes</h3>
<ul>
<li><strong>Small tables:</strong> Indexes add overhead. For tables with fewer than 1,000 rows, full scans are often fast enough.</li>
<li><strong>Low-cardinality columns:</strong> Columns with few distinct values (boolean, gender) do not benefit from indexes.</li>
<li><strong>Frequently updated columns:</strong> Indexes slow down INSERT, UPDATE, and DELETE operations because the index must be updated too.</li>
<li><strong>Write-heavy tables:</strong> Tables with more writes than reads may perform better without many indexes.</li>
</ul>

<h3>Query Optimization Techniques</h3>
<ul>
<li><strong>Use EXPLAIN:</strong> Most databases support EXPLAIN or EXPLAIN ANALYZE to show how a query will be executed. Identify full table scans and slow operations.</li>
<li><strong>Avoid SELECT *:</strong> Only select the columns you need. This reduces I/O, memory, and network usage.</li>
<li><strong>Use appropriate data types:</strong> INT for IDs, VARCHAR with appropriate length for strings, DECIMAL for money. Smaller data types use less space and are faster.</li>
<li><strong>Filter early:</strong> Apply WHERE conditions as early as possible to reduce the number of rows processed.</li>
<li><strong>Limit results:</strong> Use LIMIT for large result sets. Do not retrieve 10,000 rows when you only need 10.</li>
<li><strong>Avoid functions on indexed columns:</strong> WHERE YEAR(order_date) = 2024 cannot use an index on order_date. Use WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01' instead.</li>
</ul>

<h3>Monitoring Performance</h3>
<ul>
<li><strong>Slow query log:</strong> Enable logging of queries that exceed a time threshold. Review regularly.</li>
<li><strong>EXPLAIN ANALYZE:</strong> Run EXPLAIN on slow queries to understand execution plans.</li>
<li><strong>Index usage statistics:</strong> Most databases track which indexes are used and which are not. Remove unused indexes.</li>
<li><strong>Connection pooling:</strong> Reuse database connections instead of creating new ones for each query.</li>
<li><strong>Caching:</strong> Cache frequent query results in memory (Redis, Memcached) to reduce database load.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Indexes speed up data retrieval by allowing the database to jump to relevant rows.</li>
<li>Index columns used in WHERE, JOIN, and ORDER BY clauses.</li>
<li>Do not over-index — indexes slow down write operations.</li>
<li>Use EXPLAIN to analyze query execution plans and identify bottlenecks.</li>
<li>Avoid SELECT *, use appropriate data types, and filter early.</li>
<li>Monitor slow queries, index usage, and connection patterns for ongoing performance optimization.</li>
</ul>
`;

const LESSON_DB_7_CONTENT = `
<h2>NoSQL Databases Overview</h2>

<h3>Beyond Relational</h3>
<p>NoSQL databases provide alternative data models for situations where relational databases are not optimal. The term "NoSQL" means "not only SQL" — these databases do not use traditional relational tables and SQL queries. Instead, they offer flexible data models designed for specific use cases: document storage, key-value caching, time-series data, and graph relationships. Understanding when to use NoSQL is essential for building modern, scalable applications.</p>

<h3>Types of NoSQL Databases</h3>

<p><strong>Document Databases:</strong></p>
<ul>
<li>Store data as JSON-like documents (BSON, JSON, or XML).</li>
<li>Each document can have different fields — no fixed schema required.</li>
<li>Best for: Content management, user profiles, product catalogs, any data that varies in structure.</li>
<li>Examples: MongoDB, CouchDB, Firebase Firestore.</li>
<li><strong>MongoDB example:</strong> { _id: 1, name: "Amara", email: "amara@example.com", orders: [{ product: "Dress", amount: 45 }, { product: "Hat", amount: 15 }] }</li>
</ul>

<p><strong>Key-Value Databases:</strong></p>
<ul>
<li>Store data as key-value pairs. Simplest NoSQL model.</li>
<li>Extremely fast for reads and writes.</li>
<li>Best for: Caching, session storage, shopping carts, configuration.</li>
<li>Examples: Redis, Memcached, Amazon DynamoDB.</li>
</ul>

<p><strong>Column-Family Databases:</strong></p>
<ul>
<li>Store data in columns rather than rows. Optimized for queries over large datasets.</li>
<li>Best for: Time-series data, IoT data, analytics, write-heavy workloads.</li>
<li>Examples: Apache Cassandra, HBase, ScyllaDB.</li>
</ul>

<p><strong>Graph Databases:</strong></p>
<ul>
<li>Store data as nodes (entities) and edges (relationships). Optimized for traversing relationships.</li>
<li>Best for: Social networks, recommendation engines, fraud detection, knowledge graphs.</li>
<li>Examples: Neo4j, Amazon Neptune, ArangoDB.</li>
</ul>

<h3>NoSQL vs. SQL: When to Use Which</h3>
<ul>
<li><strong>Use SQL when:</strong> Data is structured and consistent, relationships are important, ACID compliance is required, queries are complex and ad-hoc.</li>
<li><strong>Use NoSQL when:</strong> Data is unstructured or semi-structured, high write throughput is needed, horizontal scaling is required, schema flexibility is important, specific access patterns are known.</li>
</ul>

<h3>MongoDB: The Most Popular NoSQL Database</h3>
<ul>
<li><strong>Documents:</strong> JSON-like objects stored in collections (analogous to tables).</li>
<li><strong>Collections:</strong> Groups of documents (analogous to tables).</li>
<li><strong>Query language:</strong>find(), insertOne(), updateOne(), deleteOne() — JavaScript-based.</li>
<li><strong>Indexing:</strong> Supports indexes on any field for fast queries.</li>
<li><strong>Aggregation pipeline:</strong> Powerful data processing pipeline for complex queries.</li>
<li><strong>Free tier:</strong> MongoDB Atlas offers a free tier with 512MB storage.</li>
</ul>

<h3>Redis: The In-Memory Database</h3>
<ul>
<li><strong>Speed:</strong> Sub-millisecond response times because data is stored in memory.</li>
<li><strong>Data structures:</strong> Strings, lists, sets, sorted sets, hashes, and more.</li>
<li><strong>Use cases:</strong> Caching, session management, real-time leaderboards, pub/sub messaging, rate limiting.</li>
<li><strong>Persistence:</strong> Can persist data to disk for durability.</li>
<li><strong>Free tier:</strong> Redis Cloud offers a free tier with 30MB storage.</li>
</ul>

<h3>Polyglot Persistence</h3>
<p>Many applications use multiple database types — polyglot persistence:</p>
<ul>
<li>PostgreSQL for transactional data (users, orders, payments).</li>
<li>Redis for caching and session management.</li>
<li>MongoDB for content storage (blog posts, product descriptions).</li>
<li>Elasticsearch for full-text search.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>NoSQL databases offer alternative data models for specific use cases.</li>
<li>Four types: document (MongoDB), key-value (Redis), column-family (Cassandra), graph (Neo4j).</li>
<li>Use SQL for structured data with relationships; use NoSQL for flexible schemas and high throughput.</li>
<li>MongoDB is the most popular document database — free tier available on Atlas.</li>
<li>Redis is the fastest option for caching and real-time data.</li>
<li>Many applications use multiple database types (polyglot persistence).</li>
</ul>
`;

const LESSON_DB_8_CONTENT = `
<h2>Database Administration Basics</h2>

<h3>Keeping Databases Healthy</h3>
<p>Database Administration (DBA) is the practice of managing, maintaining, and securing databases to ensure they perform reliably, efficiently, and securely. Even small applications need basic database administration — backups, monitoring, user management, and performance tuning. For African developers and system administrators, DBA skills are valuable for maintaining the applications and services that businesses depend on.</p>

<h3>Backup and Recovery</h3>
<p>Data loss is catastrophic. Regular backups are non-negotiable:</p>

<ul>
<li><strong>Full backups:</strong> Complete copy of the entire database. Run weekly or monthly. Provides complete recovery capability but takes time and storage.</li>
<li><strong>Incremental backups:</strong> Only backup data changed since the last backup. Faster and uses less storage but requires all previous backups for recovery.</li>
<li><strong>Differential backups:</strong> Backup data changed since the last full backup. Balance between full and incremental.</li>
<li><strong>Point-in-time recovery:</strong> Transaction logs allow restoring the database to any point in time. Essential for production systems.</li>
</ul>

<p><strong>Backup best practices:</strong></p>
<ul>
<li>Follow the 3-2-1 rule: 3 copies of data, on 2 different media types, with 1 copy offsite.</li>
<li>Test restores regularly — a backup you cannot restore is worthless.</li>
<li>Automate backup schedules — do not rely on manual backups.</li>
<li>Monitor backup success — alert on failed backups immediately.</li>
</ul>

<h3>User Management and Security</h3>
<ul>
<li><strong>Principle of least privilege:</strong> Give users only the permissions they need. Developers do not need admin access. Analysts do not need write access.</li>
<li><strong>Role-based access control:</strong> Create roles (admin, read-only, read-write) and assign users to roles.</li>
<li><strong>Password policies:</strong> Strong passwords, regular rotation, no shared accounts.</li>
<li><strong>Network security:</strong> Restrict database access to specific IP addresses. Use firewalls and VPNs.</li>
<li><strong>Audit logging:</strong> Track who accessed the database and what they did. Essential for compliance and incident investigation.</li>
</ul>

<h3>Monitoring and Alerting</h3>
<ul>
<li><strong>Connection count:</strong> Monitor active connections. Too many connections can crash the database.</li>
<li><strong>Query performance:</strong> Track slow queries and identify trends.</li>
<li><strong>Disk usage:</strong> Monitor storage consumption. Alert when approaching capacity.</li>
<li><strong>CPU and memory:</strong> High utilization indicates performance problems or capacity needs.</li>
<li><strong>Replication lag:</strong> For replicated databases, monitor the delay between primary and replica.</li>
</ul>

<h3>Common DBA Tasks</h3>
<ul>
<li><strong>Capacity planning:</strong> Monitor growth trends and plan for future storage and performance needs.</li>
<li><strong>Index maintenance:</strong> Rebuild fragmented indexes regularly. Remove unused indexes.</li>
<li><strong>Database updates:</strong> Apply security patches and version upgrades during maintenance windows.</li>
<li><strong>Data cleanup:</strong> Archive old data, remove duplicates, and maintain data quality.</li>
<li><strong>Performance tuning:</strong> Optimize slow queries, adjust configuration parameters, and tune memory allocation.</li>
</ul>

<h3>Cloud Database Management</h3>
<p>Cloud databases (AWS RDS, Google Cloud SQL, Azure SQL) handle many DBA tasks automatically:</p>

<ul>
<li><strong>Automated backups:</strong> Cloud providers handle backup scheduling and storage.</li>
<li><strong>Patching:</strong> Security updates applied automatically during maintenance windows.</li>
<li><strong>Scaling:</strong> Vertical scaling (more CPU/RAM) and horizontal scaling (read replicas) with a few clicks.</li>
<li><strong>Monitoring:</strong> Built-in monitoring dashboards and alerting.</li>
<li><strong>High availability:</strong> Automatic failover to standby instances.</li>
</ul>

<p>Cloud databases reduce DBA workload but do not eliminate it — you still need to manage schema design, query optimization, user access, and application-level configuration.</p>

<h3>Disaster Recovery Planning</h3>
<ul>
<li><strong>Recovery Time Objective (RTO):</strong> Maximum acceptable downtime. How quickly must you restore service?</li>
<li><strong>Recovery Point Objective (RPO):</strong> Maximum acceptable data loss. How much data can you afford to lose?</li>
<li><strong>Backup strategy:</strong> Based on RTO and RPO. Lower RPO requires more frequent backups.</li>
<li><strong>Failover plan:</strong> Document step-by-step procedures for database recovery.</li>
<li><strong>Testing:</strong> Practice disaster recovery procedures regularly. Do not wait for an actual disaster to discover your plan does not work.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Regular backups are non-negotiable — follow the 3-2-1 rule and test restores.</li>
<li>Principle of least privilege — give users only the permissions they need.</li>
<li>Monitor connection count, query performance, disk usage, and CPU/memory.</li>
<li>Cloud databases handle many DBA tasks automatically but do not eliminate administration.</li>
<li>Plan for disasters with defined RTO, RPO, and tested recovery procedures.</li>
<li>Regular maintenance — index rebuilding, data cleanup, and performance tuning — keeps databases healthy.</li>
</ul>
`;

const LESSON_BCM_1_CONTENT = `
<h2>Professional Email Writing</h2>

<h3>Email Is Your Professional Identity</h3>
<p>Professional email communication is one of the most important skills in the modern workplace. Every email you send represents you and your organization. Poorly written emails damage credibility, create misunderstandings, and waste time. Well-written emails communicate professionalism, clarity, and respect for the reader's time. For African professionals working in global markets, email is often the primary communication channel with international colleagues, clients, and partners.</p>

<h3>Email Structure</h3>
<p>Every professional email should follow a clear structure:</p>

<ul>
<li><strong>Subject line:</strong> Clear, specific, and concise. "Q3 Sales Report — Review Needed by Friday" not "Report" or "Important." The subject line determines whether your email gets opened and prioritized.</li>
<li><strong>Salutation:</strong> Appropriate greeting based on relationship and formality. "Dear Mr. Okafor," for formal, "Hi Amina," for semi-formal, "Hello team," for group emails.</li>
<li><strong>Opening:</strong> State the purpose of your email in the first sentence. "I am writing to request..." or "Following up on our conversation about..."</li>
<li><strong>Body:</strong> Provide necessary context, details, and information. Use short paragraphs, bullet points, and numbered lists for readability.</li>
<li><strong>Call to action:</strong> Clearly state what you need from the reader. "Please review the attached report and provide feedback by Thursday."</li>
<li><strong>Closing:</strong> Professional sign-off. "Best regards," "Sincerely," "Thank you," followed by your name and contact information.</li>
</ul>

<h3>Email Tone and Etiquette</h3>
<ul>
<li><strong>Be professional:</strong> Avoid slang, emojis, and casual language in business emails. Write as you would speak in a professional setting.</li>
<li><strong>Be concise:</strong> Respect the reader's time. Get to the point quickly. Aim for emails that can be read in 2-3 minutes.</li>
<li><strong>Be polite:</strong> Use "please," "thank you," and "I appreciate your help." Politeness builds goodwill.</li>
<li><strong>Use proper grammar:</strong> Poor grammar and spelling errors undermine credibility. Proofread before sending.</li>
<li><strong>Avoid all caps:</strong> Writing in ALL CAPS is perceived as shouting.</li>
<li><strong>Use BCC for large groups:</strong> When emailing many people, use BCC to protect email addresses.</li>
</ul>

<h3>Email Reply Best Practices</h3>
<ul>
<li><strong>Reply promptly:</strong> Aim to respond within 24 hours, even if it is just to acknowledge receipt.</li>
<li><strong>Use Reply All sparingly:</strong> Only reply all when everyone needs to see your response.</li>
<li><strong>Quote relevant context:</strong> When replying to a long email, include the relevant portion for context.</li>
<li><strong>Keep threads organized:</strong> If the topic changes significantly, start a new email with a new subject line.</li>
</ul>

<h3>Writing Effective Request Emails</h3>
<p><strong>Template:</strong></p>
<ul>
<li>Subject: Request for [specific item/information]</li>
<li>Dear [Name],</li>
<li>I hope this email finds you well. I am writing to request [specific request].</li>
<li>[Context — why you need this, how it will be used]</li>
<li>[Specific details — what exactly you need, format, deadline]</li>
<li>[Why this matters or benefits the recipient]</li>
<li>I would appreciate your response by [date]. Please let me know if you need any additional information.</li>
<li>Thank you for your time and consideration.</li>
<li>Best regards,<br>[Your Name]</li>
</ul>

<h3>Writing Effective Follow-Up Emails</h3>
<ul>
<li><strong>First follow-up (3-5 days after initial email):</strong> "I wanted to follow up on my previous email regarding [topic]. I understand you are busy, but I would appreciate your response by [date]."</li>
<li><strong>Second follow-up (7-10 days later):</strong> "I am following up again regarding [topic]. If this is no longer relevant, please let me know. Otherwise, I would appreciate an update."</li>
<li><strong>Final follow-up:</strong> "I have not heard back regarding [topic]. I will assume this is not a priority at this time. Please reach out if you would like to revisit this in the future."</li>
</ul>

<h3>Email Tools and Features</h3>
<ul>
<li><strong>Scheduled sending:</strong> Write emails now, send later. Useful for different time zones.</li>
<li><strong>Templates:</strong> Save frequently sent emails as templates for consistency and speed.</li>
<li><strong>Signatures:</strong> Create a professional email signature with your name, title, company, phone, and relevant links.</li>
<li><strong>Filters and labels:</strong> Organize incoming emails automatically by sender, subject, or keywords.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Professional email communication builds credibility and represents you professionally.</li>
<li>Structure: clear subject line, appropriate greeting, purposeful opening, concise body, clear call to action, professional closing.</li>
<li>Be professional, concise, polite, and proofread before sending.</li>
<li>Reply promptly, use Reply All sparingly, and keep threads organized.</li>
<li>Write effective request and follow-up emails using templates.</li>
<li>Use email tools (scheduled sending, templates, signatures) for efficiency.</li>
</ul>
`;

const LESSON_BCM_2_CONTENT = `
<h2>Business Reports &amp; Proposals</h2>

<h3>Reports Communicate Findings; Proposals Sell Ideas</h3>
<p>Business reports and proposals are formal documents that communicate information, analysis, recommendations, or plans to stakeholders. Reports present findings and analysis. Proposals recommend courses of action. Both require clear writing, logical structure, and professional presentation. For African professionals, mastering these documents is essential for advancing in careers, securing funding, and driving organizational decisions.</p>

<h3>Business Report Structure</h3>
<ol>
<li><strong>Title page:</strong> Report title, author, date, and recipient.</li>
<li><strong>Executive summary:</strong> Brief overview of key findings and recommendations (2-3 paragraphs). Many readers only read this section.</li>
<li><strong>Table of contents:</strong> For reports longer than 5 pages.</li>
<li><strong>Introduction:</strong> Purpose, scope, methodology, and background.</li>
<li><strong>Findings/Analysis:</strong> Present data, analysis, and evidence. Organize by topic or theme.</li>
<li><strong>Conclusions:</strong> What the findings mean. Logical conclusions based on evidence.</li>
<li><strong>Recommendations:</strong> Specific, actionable steps based on conclusions.</li>
<li><strong>Appendices:</strong> Supporting data, charts, and detailed information.</li>
</ol>

<h3>Writing Effective Reports</h3>
<ul>
<li><strong>Know your audience:</strong> Executive readers need high-level summaries. Technical readers need detailed analysis. Write for your audience.</li>
<li><strong>Lead with conclusions:</strong> Do not bury findings. State the most important information first, then provide supporting details.</li>
<li><strong>Use data visualization:</strong> Charts, graphs, and tables communicate data more effectively than paragraphs of numbers.</li>
<li><strong>Be objective:</strong> Present facts and evidence. Avoid emotional language and personal opinions.</li>
<li><strong>Cite sources:</strong> Reference data sources, research, and expert opinions. Credibility requires evidence.</li>
</ul>

<h3>Business Proposal Structure</h3>
<ol>
<li><strong>Executive summary:</strong> The proposal's highlights. Persuasive overview that makes the reader want to continue.</li>
<li><strong>Problem statement:</strong> What problem does the reader have? Demonstrate you understand their challenge.</li>
<li><strong>Proposed solution:</strong> How will you solve the problem? Describe your approach, methodology, and deliverables.</li>
<li><strong>Timeline:</strong> When will work begin and end? Key milestones and deliverable dates.</li>
<li><strong>Budget:</strong> How much will it cost? Itemized costs with clear totals.</li>
<li><strong>Qualifications:</strong> Why you are the right person/company for this work. Relevant experience, expertise, and references.</li>
<li><strong>Terms and conditions:</strong> Payment terms, intellectual property, confidentiality, and other legal terms.</li>
</ol>

<h3>Writing Persuasive Proposals</h3>
<ul>
<li><strong>Focus on the reader's needs:</strong> The proposal should address their problem, not showcase your expertise.</li>
<li><strong>Be specific:</strong> Vague proposals lose to specific ones. "Increase sales by 15% through targeted social media campaigns" is better than "Improve marketing."</li>
<li><strong>Show, do not tell:</strong> Instead of "We are experienced," describe a relevant project you completed successfully.</li>
<li><strong>Address risks:</strong> Acknowledge potential challenges and explain how you will mitigate them. This demonstrates maturity and realism.</li>
<li><strong>Include testimonials:</strong> Quotes from satisfied clients build credibility.</li>
</ul>

<h3>Report and Proposal Formatting</h3>
<ul>
<li><strong>Professional fonts:</strong> Calibri, Arial, or Times New Roman in 11-12pt.</li>
<li><strong>Consistent headings:</strong> Use heading hierarchy (H1, H2, H3) for clear structure.</li>
<li><strong>White space:</strong> Do not fill every inch of the page. White space improves readability.</li>
<li><strong>Page numbers:</strong> Include page numbers on all pages except the title page.</li>
<li><strong>Headers and footers:</strong> Include document title, author, and date.</li>
<li><strong>Professional appearance:</strong> Clean formatting, consistent style, no typos.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Reports present findings and analysis; proposals recommend courses of action.</li>
<li>Report structure: executive summary, introduction, findings, conclusions, recommendations.</li>
<li>Proposal structure: problem statement, solution, timeline, budget, qualifications, terms.</li>
<li>Lead with conclusions, use data visualization, and write for your audience.</li>
<li>Focus proposals on the reader's needs, be specific, and address risks proactively.</li>
<li>Professional formatting — consistent fonts, headings, white space, and page numbers.</li>
</ul>
`;

const LESSON_BCM_3_CONTENT = `
<h2>Meeting Facilitation</h2>

<h3>Meetings Are Investments — Make Them Pay</h3>
<p>Every meeting costs money — the combined salaries of everyone in the room for the duration of the meeting. A one-hour meeting with 10 people earning $20/hour costs $200. Poorly run meetings are a massive waste of resources. Well-run meetings drive decisions, solve problems, and align teams. The difference is facilitation — the skill of guiding a group through productive discussion to achieve specific outcomes.</p>

<h3>Before the Meeting</h3>
<ul>
<li><strong>Purpose:</strong> Define why this meeting is necessary. Can this be resolved through email, a document, or a quick call? If so, cancel the meeting.</li>
<li><strong>Agenda:</strong> Create a clear agenda with topics, time allocations, and responsible presenters. Share it 24 hours in advance.</li>
<li><strong>Participants:</strong> Invite only people who need to be there. Decision-makers and contributors only. Informed observers can receive minutes instead.</li>
<li><strong>Materials:</strong> Prepare and distribute any documents, data, or presentations participants need to review beforehand.</li>
<li><strong>Logistics:</strong> Book the room, set up video conferencing, test technology, and ensure all participants can access the meeting.</li>
</ul>

<h3>During the Meeting</h3>
<ol>
<li><strong>Start on time:</strong> Begin at the scheduled time regardless of who is late. This respects punctual participants and sets expectations.</li>
<li><strong>Review the agenda:</strong> Start by confirming the agenda and any adjustments. Ensure everyone understands the meeting's purpose.</li>
<li><strong>Facilitate discussion:</strong> Keep conversation focused on the agenda. Redirect off-topic discussions: "That is important — let us schedule time to discuss it separately."</li>
<li><strong>Manage participation:</strong> Ensure all voices are heard. Draw out quiet participants: "Fatima, what is your perspective on this?" Manage dominant speakers politely.</li>
<li><strong>Take notes:</strong> Document key points, decisions, and action items. Use a designated note-taker or shared document.</li>
<li><strong>Manage time:</strong> Keep discussions on track. When time is up for a topic, summarize decisions and move on.</li>
<li><strong>Summarize decisions:</strong> At the end, review all decisions made and action items assigned.</li>
<li><strong>End on time:</strong> Respect participants' schedules by ending at the scheduled time.</li>
</ol>

<h3>Action Items and Follow-Up</h3>
<ul>
<li><strong>Assign owners:</strong> Every action item should have one owner responsible for completion.</li>
<li><strong>Set deadlines:</strong> Every action item should have a specific due date.</li>
<li><strong>Distribute minutes:</strong> Send meeting minutes within 24 hours with decisions, action items, and owners.</li>
<li><strong>Track completion:</strong> Follow up on action items before the next meeting.</li>
</ul>

<h3>Common Meeting Problems and Solutions</h3>
<ul>
<li><strong>Off-topic discussions:</strong> Create a "parking lot" for important but off-topic items. Address them separately.</li>
<li><strong>Dominant speakers:</strong> "Thank you, John. Let us hear from others as well."</li>
<li><strong>Silent participants:</strong> "I would like to hear from everyone. Maria, what are your thoughts?"</li>
<li><strong>No decisions made:</strong> End every discussion with a clear decision and assigned owner.</li>
<li><strong>Repeated meetings:</strong> If the same topic keeps being discussed without resolution, the issue needs deeper investigation or escalation.</li>
</ul>

<h3>Virtual Meeting Best Practices</h3>
<ul>
<li><strong>Camera on:</strong> Encourage cameras for engagement and nonverbal communication.</li>
<li><strong>Mute when not speaking:</strong> Reduces background noise.</li>
<li><strong>Use chat for questions:</strong Allows parallel discussion without interrupting the speaker.</li>
<li><strong>Record with consent:</strong> Record meetings for absent participants, with everyone's agreement.</li>
<li><strong>Shorter duration:</strong> Virtual meetings are more fatiguing. Keep them shorter — 30-45 minutes maximum.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Every meeting is an investment — define purpose, create agenda, invite only necessary participants.</li>
<li>Start on time, follow the agenda, facilitate discussion, and end on time.</li>
<li>Every meeting should produce clear action items with owners and deadlines.</li>
<li>Send meeting minutes within 24 hours and track action item completion.</li>
<li>Manage common problems — off-topic discussions, dominant speakers, silent participants.</li>
<li>Virtual meetings need extra facilitation — cameras on, mute when not speaking, shorter duration.</li>
</ul>
`;

const LESSON_BCM_4_CONTENT = `
<h2>Cross-Cultural Communication</h2>

<h3>Communicating Across Cultures</h3>
<p>Africa is the most linguistically and culturally diverse continent. Cross-cultural communication is not just an international business skill — it is a daily reality for Africans working across ethnic groups, regions, and borders. Misunderstandings arising from cultural differences can damage relationships, create conflicts, and cause missed opportunities. Understanding and adapting to different communication styles is essential for professional success.</p>

<h3>High-Context vs. Low-Context Communication</h3>
<ul>
<li><strong>High-context cultures:</strong> Most African, Asian, and Middle Eastern cultures. Communication relies on implicit messages, context, relationships, and nonverbal cues. Much is left unsaid. Direct refusal is considered rude — "I will think about it" may mean no.</li>
<li><strong>Low-context cultures:</strong> Most Western cultures (US, Germany, Australia). Communication is explicit, direct, and literal. What is said is what is meant. Directness is valued and expected.</li>
</ul>

<p><strong>Practical implications:</strong></p>
<ul>
<li>When communicating with high-context cultures, pay attention to what is not said, body language, and tone.</li>
<li>When communicating with low-context cultures, be explicit and direct. Do not expect them to read between the lines.</li>
</ul>

<h3>Communication Styles Across African Regions</h3>
<ul>
<li><strong>West Africa:</strong> Indirect communication is common. Respect for elders influences communication — younger people may be more deferential. Greetings and pleasantries precede business discussions.</li>
<li><strong>East Africa:</strong> Respectful, measured communication. Swahili culture emphasizes politeness ("Habari?" — How are you?) before business.</li>
<li><strong>Southern Africa:</strong> Ubuntu philosophy ("I am because we are") influences communication — community impact is considered in decisions.</li>
<li><strong>North Africa:</strong> Arabic communication patterns — relationship-focused, indirect, with emphasis on hospitality and respect.</li>
</ul>

<h3>Language Considerations</h3>
<ul>
<li><strong>English as a business language:</strong> English is the primary business language across much of Africa. However, proficiency varies. Use simple, clear English and avoid idioms that may not translate.</li>
<li><strong>Local languages:</strong> Learning basic greetings and phrases in local languages builds rapport and shows respect.</li>
<li><strong>Translation challenges:</strong> Direct translation often misses cultural nuances. When communicating across languages, verify understanding.</li>
<li><strong>Written vs. spoken:</strong> Written communication in non-native languages may be more formal and careful than spoken communication.</li>
</ul>

<h3>Nonverbal Communication</h3>
<ul>
<li><strong>Eye contact:</strong> In some cultures, direct eye contact shows confidence and honesty. In others, prolonged eye contact is disrespectful, especially with elders or superiors.</li>
<li><strong>Physical space:</strong> Personal space preferences vary. Some cultures are more comfortable with closer physical proximity.</li>
<li><strong>Hand gestures:</strong> Gestures that are innocent in one culture may be offensive in another. Research local customs.</li>
<li><strong>Time perception:</strong> Monochronic cultures value punctuality. Polychronic cultures view time flexibly. Both are valid — understand the context.</li>
</ul>

<h3>Building Cross-Cultural Communication Skills</h3>
<ul>
<li><strong>Listen more than you speak:</strong> Understanding comes from listening, not talking.</li>
<li><strong>Ask questions:</strong> When unsure, ask about cultural norms. Most people appreciate genuine curiosity.</li>
<li><strong>Avoid assumptions:</strong> Do not assume your cultural norms apply universally.</li>
<li><strong>Be patient:</strong> Cross-cultural communication takes more time. Allow for misunderstandings and clarifications.</li>
<li><strong>Build relationships:</strong> Invest time in getting to know colleagues as people, not just professionals.</li>
<li><strong>Adapt your style:</strong> Be flexible in your communication approach based on the cultural context.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Cross-cultural communication is essential in Africa's diverse business environment.</li>
<li>High-context cultures rely on implicit communication; low-context cultures value directness.</li>
<li>Communication styles vary across African regions — understand and adapt.</li>
<li>Use simple, clear English and avoid idioms when communicating across languages.</li>
<li>Nonverbal communication (eye contact, personal space, gestures) varies across cultures.</li>
<li>Build cross-cultural skills through listening, asking questions, patience, and relationship building.</li>
</ul>
`;

const LESSON_BCM_5_CONTENT = `
<h2>Crisis Communication</h2>

<h3>When Things Go Wrong</h3>
<p>Crisis communication is how organizations communicate during emergencies, scandals, disasters, or any situation that threatens their reputation, operations, or stakeholder trust. How you communicate during a crisis determines whether you emerge stronger or suffer lasting damage. For African businesses facing challenges — from supply chain disruptions to social media crises to regulatory issues — having a crisis communication plan is essential.</p>

<h3>Principles of Crisis Communication</h3>
<ul>
<li><strong>Speed:</strong> Communicate early and often. Silence creates a vacuum that rumors and speculation fill. Acknowledge the situation quickly, even if you do not have all the answers.</li>
<li><strong>Transparency:</strong> Be honest about what happened, what you know, and what you do not know. Cover-ups always make crises worse.</li>
<li><strong>Empathy:</strong> Acknowledge the impact on affected people. "We understand this is concerning and we are taking it seriously."</li>
<li><strong>Accountability:</strong> Take responsibility when appropriate. Do not blame others or make excuses.</li>
<li><strong>Consistency:</strong> All communications should deliver the same core message across all channels.</li>
</ul>

<h3>The Crisis Communication Plan</h3>
<ol>
<li><strong>Designate a spokesperson:</strong> One person delivers all public communications. This ensures consistency and prevents conflicting messages.</li>
<li><strong>Establish a crisis team:</strong> Core team responsible for assessing the situation, developing responses, and coordinating actions.</li>
<li><strong>Create holding statements:</strong> Pre-written template statements for common crisis scenarios. These can be customized quickly when a crisis occurs.</li>
<li><strong>Identify communication channels:</strong> Where will you communicate? Website, social media, press releases, email, direct calls to affected parties.</li>
<li><strong>Monitor coverage:</strong> Track media and social media coverage to understand public perception and respond to misinformation.</li>
<li><strong>Document everything:</strong> Keep records of all communications, decisions, and actions taken during the crisis.</li>
</ol>

<h3>Crisis Communication Template</h3>
<p><strong>Initial statement (within 24 hours):</strong></p>
<ul>
<li>"We are aware of [situation]."</li>
<li>"We are taking immediate action to [response]."</li>
<li>"The safety and trust of [stakeholders] is our top priority."</li>
<li>"We will provide updates as more information becomes available."</li>
<li>"For questions, please contact [contact information]."</li>
</ul>

<h3>Social Media Crisis Management</h3>
<ul>
<li><strong>Respond quickly:</strong> Social media crises spread fast. Respond within hours, not days.</li>
<li><strong>Move to private channels:</strong> For individual customer issues, move the conversation to direct messages or phone calls.</li>
<li><strong>Do not delete criticism:</strong> Deleting negative comments creates more backlash. Address them publicly and professionally.</li>
<li><strong>Correct misinformation:</strong> Politely correct false claims with facts and evidence.</li>
<li><strong>Pause scheduled content:</strong> Stop all scheduled social media posts during a crisis. Tone-deaf promotional content during a crisis damages credibility.</li>
</ul>

<h3>Stakeholder Communication</h3>
<ul>
<li><strong>Employees:</strong> Inform employees first. They need to know what happened and how to respond to questions. Provide talking points.</li>
<li><strong>Customers:</strong> Direct communication to affected customers. Explain what happened, what you are doing, and how it affects them.</li>
<li><strong>Media:</strong> Prepare press statements and make spokesperson available for questions.</li>
<li><strong>Regulators:</strong> Report to relevant authorities as required by law.</li>
<li><strong>Partners and suppliers:</strong> Inform business partners who may be affected.</li>
</ul>

<h3>Post-Crisis Recovery</h3>
<ul>
<li><strong>Conduct a post-mortem:</strong> What happened? What went well? What could be improved? Document lessons learned.</li>
<li><strong>Update the crisis plan:</strong> Revise your crisis communication plan based on lessons learned.</li>
<li><strong>Rebuild trust:</strong> Take concrete actions to address the root cause and prevent recurrence.</li>
<li><strong>Follow up with stakeholders:</strong> Provide updates on corrective actions taken.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Crisis communication requires speed, transparency, empathy, accountability, and consistency.</li>
<li>Have a crisis communication plan with designated spokesperson, crisis team, and holding statements.</li>
<li>Communicate early and often — silence creates a vacuum for rumors.</li>
<li>Social media crises require quick, public, professional responses — do not delete criticism.</li>
<li>Communicate with all stakeholders — employees first, then customers, media, and partners.</li>
<li>Post-crisis: conduct post-mortem, update plans, and rebuild trust through action.</li>
</ul>
`;

const LESSON_BCM_6_CONTENT = `
<h2>Internal Communication Tools</h2>

<h3>Connecting Your Team</h3>
<p>Internal communication tools enable teams to share information, collaborate on projects, and stay aligned on goals. Choosing and using the right tools dramatically improves team productivity, reduces misunderstandings, and builds a connected organizational culture. For African teams — especially remote and distributed teams — effective internal communication tools are essential for success.</p>

<h3>Messaging Platforms</h3>
<ul>
<li><strong>Slack:</strong> Channel-based messaging platform. Create channels for projects, departments, or topics. Integrates with hundreds of tools. Free tier available with 90-day message history.</li>
<li><strong>Microsoft Teams:</strong> Part of Microsoft 365. Combines messaging, video calls, and file sharing. Strong integration with Office apps.</li>
<li><strong>WhatsApp Groups:</strong> Most accessible tool for African teams. Create groups for projects or departments. Limitations: no channels, limited file sharing, no integration with other tools.</li>
<li><strong>Discord:</strong> Originally for gaming, increasingly used by businesses. Voice, video, and text channels. Free tier with unlimited messages.</li>
</ul>

<h3>Video Conferencing</h3>
<ul>
<li><strong>Zoom:</strong> Popular for video meetings. Free tier allows 40-minute meetings with up to 100 participants. Screen sharing, recording, breakout rooms.</li>
<li><strong>Google Meet:</strong> Free for Google account holders. 60-minute limit for free tier. Tight integration with Google Calendar.</li>
<li><strong>Microsoft Teams:</strong> Built-in video conferencing with chat, file sharing, and whiteboard.</li>
</ul>

<h3>Document Collaboration</h3>
<ul>
<li><strong>Google Workspace:</strong> Google Docs, Sheets, and Slides for real-time collaboration. Multiple people can edit simultaneously. Free for personal use.</li>
<li><strong>Microsoft 365:</strong> Word, Excel, and PowerPoint with real-time co-authoring. Industry standard for many businesses.</li>
<li><strong>Notion:</strong> Combined workspace for documents, databases, and project management. Free for personal use.</li>
</ul>

<h3>Project Management</h3>
<ul>
<li><strong>Trello:</strong> Visual task management with boards, lists, and cards. Free tier with unlimited boards.</li>
<li><strong>Asana:</strong> Structured project management with tasks, timelines, and portfolios. Free for up to 15 team members.</li>
<li><strong>Monday.com:</strong> Flexible work management platform with customizable workflows. Free tier available.</li>
</ul>

<h3>Choosing the Right Tools</h3>
<ul>
<li><strong>Team size:</strong> Small teams (under 10) may be fine with WhatsApp and Google Workspace. Larger teams need more structured tools.</li>
<li><strong>Budget:</strong> Free tiers are sufficient for most small teams. Paid plans unlock advanced features and remove limitations.</li>
<li><strong>Integration:</strong> Choose tools that integrate with each other. Slack integrates with Google Drive, Trello, and hundreds of other tools.</li>
<li><strong>Learning curve:</strong> Simpler tools get adopted faster. Complex tools may require training.</li>
<li><strong>Connectivity:</strong> Consider internet reliability in your area. Some tools work better on low-bandwidth connections.</li>
</ul>

<h3>Communication Norms</h3>
<ul>
<li><strong>Response time expectations:</strong> Define expected response times for each channel. Slack: 2 hours. Email: 24 hours. WhatsApp: 4 hours.</li>
<li><strong>Channel purpose:</strong> Define what each channel is for. #general for company announcements. #project-alpha for project discussions. #random for social chat.</li>
<li><strong>Meeting-free times:</strong> Designate times when no meetings are scheduled to allow focused work.</li>
<li><strong>Status updates:</strong> Use status features (Slack, Teams) to indicate availability — in a meeting, focused work, offline.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Internal communication tools connect teams and improve productivity.</li>
<li>Messaging (Slack, WhatsApp), video (Zoom, Meet), documents (Google Workspace), and project management (Trello, Asana) are the main categories.</li>
<li>Choose tools based on team size, budget, integration needs, and connectivity.</li>
<li>Establish communication norms — response times, channel purposes, meeting-free times.</li>
<li>Integrate tools for seamless workflows — choose tools that work together.</li>
</ul>
`;

const LESSON_BCM_7_CONTENT = `
<h2>Persuasive Business Writing</h3>

<h3>Writing That Moves People to Action</h3>
<p>Persuasive writing influences readers to think, feel, or act in a specific way. In business, persuasion is essential — convincing investors to fund your startup, persuading customers to buy your product, motivating employees to embrace change, or convincing stakeholders to approve your proposal. Persuasive writing is not manipulation — it is presenting your ideas compellingly and honestly to achieve mutually beneficial outcomes.</p>

<h3>The Principles of Persuasion</h3>
<ul>
<li><strong>Credibility (Ethos):</strong> Why should the reader trust you? Establish your expertise, experience, and track record. Cite sources and provide evidence.</li>
<li><strong>Logic (Logos):</strong> Present facts, data, and logical arguments. Use statistics, case studies, and reasoning to support your position.</li>
<li><strong>Emotion (Pathos):</strong> Connect with the reader's emotions. Stories, examples, and vivid language create emotional engagement.</li>
<li><strong>Urgency:</strong> Create a reason to act now rather than later. Deadlines, limited availability, or time-sensitive benefits drive action.</li>
</ul>

<h3>Persuasive Email Writing</h3>
<ul>
<li><strong>Subject line:</strong> Create curiosity or urgency. "How we increased sales by 40% in 3 months" not "Sales report."</li>
<li><strong>Opening hook:</strong> Grab attention immediately with a question, statistic, or bold statement.</li>
<li><strong>Benefits over features:</strong> Do not describe what something is — describe what it does for the reader. "Save 10 hours per week" not "Automated reporting."</li>
<li><strong>Social proof:</strong> "Trusted by 500+ businesses" or "As seen in Forbes" builds credibility.</li>
<li><strong>Clear call to action:</strong> Tell the reader exactly what to do next. "Schedule a 15-minute call" not "Let me know."</li>
</ul>

<h3>Persuasive Reports and Proposals</h3>
<ul>
<li><strong>Start with the problem:</strong> Demonstrate you understand the reader's challenge before presenting your solution.</li>
<li><strong>Quantify benefits:</strong> "Reduce costs by 30%" is more compelling than "Reduce costs."</li>
<li><strong>Address objections:</strong> Anticipate concerns and address them proactively. This demonstrates thoroughness and builds trust.</li>
<li><strong>Use case studies:</strong> Real examples of similar situations where your approach succeeded.</li>
<li><strong>Create urgency:</strong> "The market is moving fast — competitors are already adopting this approach."</li>
</ul>

<h3>Storytelling in Business Writing</h3>
<p>Stories are 22 times more memorable than facts alone:</p>
<ul>
<li><strong>Customer success stories:</strong> "When WasteX started, they struggled with customer acquisition. After implementing our solution, they increased signups by 200% in 6 months."</li>
<li><strong>Problem-solution narrative:</strong> Present the problem as a story, then position your solution as the resolution.</li>
<li><strong>Personal stories:</strong> Share relevant personal experiences that illustrate your points and build connection.</li>
</ul>

<h3>Writing Calls to Action</h3>
<ul>
<li><strong>Be specific:</strong> "Click here to schedule your free consultation" not "Contact us."</li>
<li><strong>Reduce friction:</strong> Make the action as easy as possible. "Reply with 'YES' and I will set everything up."</li>
<li><strong>Create urgency:</strong> "This offer expires Friday" or "Only 5 spots remaining."</li>
<li><strong>Offer value:</strong> "Download our free guide to doubling your productivity."</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Persuasive writing uses credibility (ethos), logic (logos), emotion (pathos), and urgency.</li>
<li>Focus on benefits over features — what does the reader gain?</li>
<li>Stories are 22 times more memorable than facts alone — use them in business writing.</li>
<li>Address objections proactively and use social proof to build credibility.</li>
<li>Calls to action should be specific, easy, urgent, and value-driven.</li>
<li>Persuasion is about honest, compelling communication — not manipulation.</li>
</ul>
`;

const LESSON_BCM_8_CONTENT = `
<h2>Communication Strategy</h2>

<h3>Strategic Communication Drives Results</h3>
<p>Communication strategy is the systematic planning of communication to achieve specific goals. It goes beyond writing good emails or giving good presentations — it is about aligning all organizational communication with business objectives, target audiences, and desired outcomes. For African businesses and professionals, a communication strategy ensures that every message, channel, and interaction contributes to organizational success.</p>

<h3>Developing a Communication Strategy</h3>
<ol>
<li><strong>Define objectives:</strong> What do you want to achieve? Increase brand awareness? Drive sales? Improve employee engagement? Attract investors?</li>
<li><strong>Identify audiences:</strong> Who needs to receive your message? Customers, employees, investors, media, regulators, community? Each audience requires different messages and channels.</li>
<li><strong>Key messages:</strong> What are the 3-5 core messages you want each audience to remember? Keep them simple, clear, and consistent.</li>
<li><strong>Channel selection:</strong> Which channels reach each audience most effectively? Social media, email, events, press releases, direct communication?</li>
<li><strong>Content calendar:</strong> Plan communication activities over time. Consistency beats sporadic bursts.</li>
<li><strong>Budget and resources:</strong> Allocate resources for content creation, tools, advertising, and personnel.</li>
<li><strong>Measurement:</strong> Define how you will measure success — metrics, KPIs, and reporting frequency.</li>
</ol>

<h3>Internal Communication Strategy</h3>
<ul>
<li><strong>Company updates:</strong> Regular all-hands meetings, newsletters, or intranet posts sharing company performance, strategy, and news.</li>
<li><strong>Team communication:</strong> Define norms for team-level communication — daily standups, weekly check-ins, project updates.</li>
<li><strong>Change communication:</strong> When implementing changes, communicate early, explain the why, address concerns, and provide support.</li>
<li><strong>Feedback channels:</strong> Create safe channels for employees to share feedback — surveys, suggestion boxes, open-door policies.</li>
</ul>

<h3>External Communication Strategy</h3>
<ul>
<li><strong>Brand voice:</strong> Define how your organization communicates — formal or casual, serious or playful, authoritative or approachable. Consistency builds recognition.</li>
<li><strong>Content strategy:</strong> Plan what content you will create, for which channels, and at what frequency. Content should educate, entertain, or inspire — not just promote.</li>
<li><strong>Media relations:</strong> Build relationships with journalists and media outlets. Provide newsworthy stories, expert commentary, and timely responses.</li>
<li><strong>Crisis communication:</strong> Have a plan for communicating during emergencies (see Lesson 5).</li>
</ul>

<h3>Measuring Communication Effectiveness</h3>
<ul>
<li><strong>Engagement metrics:</strong> Email open rates, social media likes/shares/comments, website traffic, event attendance.</li>
<li><strong>Reach metrics:</strong> Number of people who see your message — followers, subscribers, media mentions.</li>
<li><strong>Sentiment analysis:</strong> Are people responding positively or negatively to your communication?</li>
<li><strong>Business outcomes:</strong> Revenue growth, customer acquisition, employee retention, investor interest — the ultimate measures of communication success.</li>
</ul>

<h3>Communication Frameworks</h3>
<ul>
<li><strong>STAR:</strong> Situation, Task, Action, Result — for communicating achievements and case studies.</li>
<li><strong>PREP:</strong> Point, Reason, Example, Point — for structuring persuasive arguments.</li>
<li><strong>5 Ws and H:</strong> Who, What, When, Where, Why, How — for comprehensive information delivery.</li>
<li><strong>Inverted pyramid:</strong> Most important information first, supporting details second, background last — for news and reports.</li>
</ul>

<h3>Building a Communication Culture</h3>
<ul>
<li><strong>Lead by example:</strong> Leaders who communicate well set the standard for the organization.</li>
<li><strong>Train your team:</strong> Invest in communication skills training for all team members.</li>
<li><strong>Create guidelines:</strong> Document communication standards — email templates, brand voice guide, social media policy.</li>
<li><strong>Solicit feedback:</strong> Regularly ask stakeholders how your communication can improve.</li>
<li><strong>Iterate:</strong> Communication is not static. Continuously refine your approach based on results and feedback.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Communication strategy aligns all messaging with business objectives and target audiences.</li>
<li>Define objectives, identify audiences, develop key messages, select channels, and measure results.</li>
<li>Internal communication drives employee engagement; external communication builds brand and drives growth.</li>
<li>Define brand voice for consistency and use content strategy for planned, valuable communication.</li>
<li>Measure engagement, reach, sentiment, and business outcomes.</li>
<li>Build a communication culture through leadership, training, guidelines, and continuous improvement.</li>
</ul>
`;

async function main() {
  console.log('Seeding Courses 25-32...');

  const courses = [
    { title: 'Mobile App Development Basics', slug: 'mobile-app-dev', category: 'DigitalSkills', hours: 20, img: 'mobile-app-dev', lessons: [
      { title: 'How Mobile Apps Work', content: LESSON_MAD_1_CONTENT },
      { title: 'Choosing a Development Approach', content: LESSON_MAD_2_CONTENT },
      { title: 'Building Your First App (No-Code)', content: LESSON_MAD_3_CONTENT },
      { title: 'Introduction to React Native', content: LESSON_MAD_4_CONTENT },
      { title: 'UI/UX for Mobile Apps', content: LESSON_MAD_5_CONTENT },
      { title: 'Testing & Debugging', content: LESSON_MAD_6_CONTENT },
      { title: 'Publishing to App Stores', content: LESSON_MAD_7_CONTENT },
      { title: 'Monetizing Mobile Apps', content: LESSON_MAD_8_CONTENT },
    ]},
    { title: 'E-commerce & Online Selling', slug: 'ecommerce', category: 'Business', hours: 20, img: 'ecommerce', lessons: [
      { title: 'E-commerce Business Models', content: LESSON_ECM_1_CONTENT },
      { title: 'Setting Up an Online Store', content: LESSON_ECM_2_CONTENT },
      { title: 'Product Photography & Listings', content: LESSON_ECM_3_CONTENT },
      { title: 'Payment Processing in Africa', content: LESSON_ECM_4_CONTENT },
      { title: 'Order Fulfillment & Shipping', content: LESSON_ECM_5_CONTENT },
      { title: 'Digital Marketing for E-commerce', content: LESSON_ECM_6_CONTENT },
      { title: 'Customer Service Excellence', content: LESSON_ECM_7_CONTENT },
      { title: 'Scaling Your E-commerce Business', content: LESSON_ECM_8_CONTENT },
    ]},
    { title: 'Project Management with Free Tools', slug: 'pm-tools', category: 'ProfessionalSkills', hours: 16, img: 'pm-tools', lessons: [
      { title: 'Project Management Fundamentals', content: LESSON_PMT_1_CONTENT },
      { title: 'Using Trello for Project Management', content: LESSON_PMT_2_CONTENT },
      { title: 'Asana & Notion for Teams', content: LESSON_PMT_3_CONTENT },
      { title: 'Gantt Charts & Timelines', content: LESSON_PMT_4_CONTENT },
      { title: 'Agile with Free Tools', content: LESSON_PMT_5_CONTENT },
      { title: 'Collaboration & Communication', content: LESSON_PMT_6_CONTENT },
      { title: 'Reporting & Dashboards', content: LESSON_PMT_7_CONTENT },
      { title: 'Managing Remote Projects', content: LESSON_PMT_8_CONTENT },
    ]},
    { title: 'Accounting & Bookkeeping Basics', slug: 'accounting', category: 'Business', hours: 16, img: 'accounting', lessons: [
      { title: 'Accounting Principles', content: LESSON_ACT_1_CONTENT },
      { title: 'Bookkeeping Fundamentals', content: LESSON_ACT_2_CONTENT },
      { title: 'Financial Statements', content: LESSON_ACT_3_CONTENT },
      { title: 'Using Free Accounting Software', content: LESSON_ACT_4_CONTENT },
      { title: 'Tax Basics for Small Business', content: LESSON_ACT_5_CONTENT },
      { title: 'Cash Flow Management', content: LESSON_ACT_6_CONTENT },
      { title: 'Invoicing & Receivables', content: LESSON_ACT_7_CONTENT },
      { title: 'Financial Analysis for Decision Making', content: LESSON_ACT_8_CONTENT },
    ]},
    { title: 'Negotiation & Conflict Resolution', slug: 'negotiation', category: 'ProfessionalSkills', hours: 16, img: 'negotiation', lessons: [
      { title: 'Negotiation Fundamentals', content: LESSON_NEG_1_CONTENT },
      { title: 'Preparation & Strategy', content: LESSON_NEG_2_CONTENT },
      { title: 'Active Listening in Negotiations', content: LESSON_NEG_3_CONTENT },
      { title: 'Win-Win Approaches', content: LESSON_NEG_4_CONTENT },
      { title: 'Handling Difficult Negotiations', content: LESSON_NEG_5_CONTENT },
      { title: 'Conflict Resolution in the Workplace', content: LESSON_NEG_6_CONTENT },
      { title: 'Salary Negotiation', content: LESSON_NEG_7_CONTENT },
      { title: 'Cross-Cultural Negotiation', content: LESSON_NEG_8_CONTENT },
    ]},
    { title: 'Quality Assurance & Testing', slug: 'quality-assurance', category: 'DigitalSkills', hours: 16, img: 'quality-assurance', lessons: [
      { title: 'What is Quality Assurance', content: LESSON_QA_1_CONTENT },
      { title: 'Testing Types & Methodologies', content: LESSON_QA_2_CONTENT },
      { title: 'Manual Testing Techniques', content: LESSON_QA_3_CONTENT },
      { title: 'Introduction to Automated Testing', content: LESSON_QA_4_CONTENT },
      { title: 'Bug Reporting & Tracking', content: LESSON_QA_5_CONTENT },
      { title: 'QA in Agile Teams', content: LESSON_QA_6_CONTENT },
      { title: 'User Acceptance Testing', content: LESSON_QA_7_CONTENT },
      { title: 'Building a QA Career', content: LESSON_QA_8_CONTENT },
    ]},
    { title: 'Database Management Fundamentals', slug: 'database-management', category: 'DigitalSkills', hours: 16, img: 'database-management', lessons: [
      { title: 'What is a Database', content: LESSON_DB_1_CONTENT },
      { title: 'SQL Basics', content: LESSON_DB_2_CONTENT },
      { title: 'Designing Database Schemas', content: LESSON_DB_3_CONTENT },
      { title: 'CRUD Operations', content: LESSON_DB_4_CONTENT },
      { title: 'Joins & Relationships', content: LESSON_DB_5_CONTENT },
      { title: 'Indexing & Performance', content: LESSON_DB_6_CONTENT },
      { title: 'NoSQL Databases Overview', content: LESSON_DB_7_CONTENT },
      { title: 'Database Administration Basics', content: LESSON_DB_8_CONTENT },
    ]},
    { title: 'Business Communication', slug: 'business-communication', category: 'ProfessionalSkills', hours: 16, img: 'business-communication', lessons: [
      { title: 'Professional Email Writing', content: LESSON_BCM_1_CONTENT },
      { title: 'Business Reports & Proposals', content: LESSON_BCM_2_CONTENT },
      { title: 'Meeting Facilitation', content: LESSON_BCM_3_CONTENT },
      { title: 'Cross-Cultural Communication', content: LESSON_BCM_4_CONTENT },
      { title: 'Crisis Communication', content: LESSON_BCM_5_CONTENT },
      { title: 'Internal Communication Tools', content: LESSON_BCM_6_CONTENT },
      { title: 'Persuasive Business Writing', content: LESSON_BCM_7_CONTENT },
      { title: 'Communication Strategy', content: LESSON_BCM_8_CONTENT },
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

  console.log('\n✅ All 8 courses (25-32) seeded successfully!');
  seededCourses.forEach((c, i) => {
    console.log(`   Course ${i + 25}: ${c.title} (${c.id})`);
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
